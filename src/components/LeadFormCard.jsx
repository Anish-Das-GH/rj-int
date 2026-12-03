import { useEffect, useMemo, useRef, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Calendar, Clock, Loader2, PlusCircle } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import { createLeadSchema } from '../lib/validation';
import {
  computeFollowUpFromInterval,
  ddmmyyyyToIso,
  isoToDdmmyyyy,
  time12To24,
  time24To12,
} from '../lib/dateHelpers';
import PhoneInputGroup from './PhoneInputGroup';
import RichTextEditor from './RichTextEditor';

function buildDefaultValues() {
  const initialFollowUp = computeFollowUpFromInterval('+1 hour') || {
    date: '03-12-2026',
    time: '10:15 AM',
  };

  return {
    name: '',
    email: '',
    countryIso: 'US',
    countryCode: '1',
    phoneNumber: '',
    interactionType: 'International Query',
    initialStatus: 'Pending Quote',
    priority: 'Low !',
    followUpInterval: '+1 hour',
    followUpDate: initialFollowUp.date,
    followUpTime: initialFollowUp.time,
    notesHtml: '',
    notesText: '',
    placeLead: 'Assign to Self',
    contactType: 'IB',
  };
}

function loadDraftSafely(storageKey) {
  if (!storageKey) return null;
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return { ...buildDefaultValues(), ...parsed };
    }
    return null;
  } catch {
    return null;
  }
}

export default function LeadFormCard({
  id,
  showCardHeader = false,
  prefilledDestination = '',
  prefilledInquiry = null,
  draftStorageKey = 'rjit_create_lead_draft_v1',
  onSuccessToast,
  className = '',
}) {
  const [editorResetSignal, setEditorResetSignal] = useState(0);
  const datePickerRef = useRef(null);
  const timePickerRef = useRef(null);

  const initialValues = useMemo(
    () => loadDraftSafely(draftStorageKey) || buildDefaultValues(),
    [draftStorageKey]
  );

  const {
    register,
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createLeadSchema),
    defaultValues: initialValues,
  });

  const watchedValues = watch();
  const priorityValue = watchedValues.priority;
  const countryIso = watchedValues.countryIso;
  const countryCode = watchedValues.countryCode;
  const phoneNumber = watchedValues.phoneNumber;
  const followUpDate = watchedValues.followUpDate;
  const followUpTime = watchedValues.followUpTime;

  // Prefill Notes & Interaction Type when a destination card is clicked on Home
  useEffect(() => {
    if (!prefilledDestination) return;
    const noteLine = `Destination inquiry: ${prefilledDestination}`;
    setValue('interactionType', 'International Query', { shouldValidate: true });
    setValue('notesHtml', `<p>${noteLine}</p>`, { shouldValidate: true });
    setValue('notesText', noteLine, { shouldValidate: true });
    setEditorResetSignal((prev) => prev + 1);
  }, [prefilledDestination, setValue]);

  // Prefill Notes & Interaction Type when a service inquiry CTA is clicked
  useEffect(() => {
    if (!prefilledInquiry?.noteText) return;
    setValue(
      'interactionType',
      prefilledInquiry.interactionType || 'International Query',
      { shouldValidate: true }
    );
    setValue('notesHtml', `<p>${prefilledInquiry.noteText}</p>`, {
      shouldValidate: true,
    });
    setValue('notesText', prefilledInquiry.noteText, { shouldValidate: true });
    setEditorResetSignal((prev) => prev + 1);
  }, [prefilledInquiry, setValue]);

  // Persist draft in localStorage (safe try/catch)
  useEffect(() => {
    if (!draftStorageKey) return;
    try {
      window.localStorage.setItem(
        draftStorageKey,
        JSON.stringify(watchedValues)
      );
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [draftStorageKey, watchedValues]);

  const priorityColorClass = useMemo(() => {
    const match = SITE_CONTENT.createLead.priorities.find(
      (p) => p.value === priorityValue
    );
    return match ? match.colorClass : 'text-slate-800';
  }, [priorityValue]);

  const handleIntervalChange = (e) => {
    const nextInterval = e.target.value;
    setValue('followUpInterval', nextInterval, { shouldValidate: true });
    if (nextInterval !== 'Custom') {
      const computed = computeFollowUpFromInterval(nextInterval);
      if (computed) {
        setValue('followUpDate', computed.date, { shouldValidate: true });
        setValue('followUpTime', computed.time, { shouldValidate: true });
      }
    }
  };

  const handleManualDateChange = (nextDate) => {
    setValue('followUpDate', nextDate, { shouldValidate: true });
    setValue('followUpInterval', 'Custom', { shouldValidate: true });
  };

  const handleManualTimeChange = (nextTime) => {
    setValue('followUpTime', nextTime, { shouldValidate: true });
    setValue('followUpInterval', 'Custom', { shouldValidate: true });
  };

  const openNativePicker = (ref) => {
    if (!ref.current) return;
    if (typeof ref.current.showPicker === 'function') {
      try {
        ref.current.showPicker();
        return;
      } catch {
        // Fallback below
      }
    }
    ref.current.focus();
    ref.current.click();
  };

  const onSubmit = async (data) => {
    const payload = {
      name: data.name,
      email: data.email || null,
      phone: {
        countryCode: data.countryCode,
        number: data.phoneNumber,
      },
      interactionType: data.interactionType,
      initialStatus: data.initialStatus,
      priority: data.priority,
      followUp: {
        interval: data.followUpInterval,
        date: data.followUpDate,
        time: data.followUpTime,
        timezone: 'America/Edmonton',
      },
      notesHtml: data.notesHtml,
      notesText: data.notesText,
      placeLead: data.placeLead,
      contactType: data.contactType,
    };

    // NOTE: connect to a real API later
    await new Promise((resolve) => setTimeout(resolve, 650));
    console.log('Create Lead payload:', payload);

    if (draftStorageKey) {
      try {
        window.localStorage.removeItem(draftStorageKey);
      } catch {
        // Ignore storage errors
      }
    }

    const freshDefaults = buildDefaultValues();
    reset(freshDefaults);
    setEditorResetSignal((prev) => prev + 1);

    if (onSuccessToast) {
      onSuccessToast({
        id: Date.now(),
        title: 'Lead created successfully',
        description: 'Submitted payload logged locally (no backend connected).',
        details: [
          { label: 'Name', value: payload.name },
          {
            label: 'Phone',
            value: `+${payload.phone.countryCode} ${payload.phone.number}`,
          },
          { label: 'Type', value: payload.interactionType },
          {
            label: 'Follow-up (MT)',
            value: `${payload.followUp.date} · ${payload.followUp.time}`,
          },
          {
            label: 'Routing',
            value: `${payload.placeLead} (${payload.contactType})`,
          },
        ],
      });
    }
  };

  const inputClass = (hasError = false) =>
    `h-11 sm:h-10 w-full rounded-md border bg-white px-3 text-base sm:text-sm text-slate-800 placeholder:text-slate-400 transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${
      hasError ? 'border-red-400' : 'border-slate-300'
    }`;

  return (
    <form
      id={id}
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={`scroll-mt-24 rounded-xl border border-slate-200/80 bg-white p-5 text-left text-slate-900 shadow-sm sm:p-7 ${className}`}
    >
      {showCardHeader && (
        <div className="mb-5 border-b border-slate-200 pb-3.5">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            {SITE_CONTENT.createLead.title}
          </h2>
        </div>
      )}

      <div className="grid grid-cols-1 gap-x-5 gap-y-4 md:grid-cols-3">
        {/* Row 1: Name *, Email, Phone Number * */}
        <div>
          <label
            htmlFor={`${id || 'lead'}-name`}
            className="mb-1.5 block text-xs font-medium text-slate-700"
          >
            Name <span className="text-red-500">*</span>
          </label>
          <input
            id={`${id || 'lead'}-name`}
            type="text"
            placeholder="Enter name"
            aria-invalid={Boolean(errors.name)}
            className={inputClass(Boolean(errors.name))}
            {...register('name')}
          />
          {errors.name && (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${id || 'lead'}-email`}
            className="mb-1.5 block text-xs font-medium text-slate-700"
          >
            Email
          </label>
          <input
            id={`${id || 'lead'}-email`}
            type="email"
            placeholder="Enter email"
            aria-invalid={Boolean(errors.email)}
            className={inputClass(Boolean(errors.email))}
            {...register('email')}
          />
          {errors.email && (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="lead-phone-number"
            className="mb-1.5 block text-xs font-medium text-slate-700"
          >
            Phone Number <span className="text-red-500">*</span>
          </label>
          <PhoneInputGroup
            countryIso={countryIso}
            countryCode={countryCode}
            phoneNumber={phoneNumber}
            hasError={Boolean(errors.countryCode || errors.phoneNumber)}
            onSelectCountry={(country) => {
              setValue('countryIso', country.iso, {
                shouldValidate: true,
              });
              setValue('countryCode', country.code, {
                shouldValidate: true,
              });
            }}
            onChangeCountryCode={(code) =>
              setValue('countryCode', code, { shouldValidate: true })
            }
            onChangePhoneNumber={(num) =>
              setValue('phoneNumber', num, { shouldValidate: true })
            }
          />
          {(errors.countryCode || errors.phoneNumber) && (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {errors.countryCode?.message || errors.phoneNumber?.message}
            </p>
          )}
        </div>

        {/* Row 2: Interaction Type *, Initial Status, Priority */}
        <div>
          <label
            htmlFor={`${id || 'lead'}-interaction-type`}
            className="mb-1.5 block text-xs font-medium text-slate-700"
          >
            Interaction Type <span className="text-red-500">*</span>
          </label>
          <select
            id={`${id || 'lead'}-interaction-type`}
            aria-invalid={Boolean(errors.interactionType)}
            className={inputClass(Boolean(errors.interactionType))}
            {...register('interactionType')}
          >
            {SITE_CONTENT.createLead.interactionTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.interactionType && (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {errors.interactionType.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${id || 'lead'}-initial-status`}
            className="mb-1.5 block text-xs font-medium text-slate-700"
          >
            Initial Status
          </label>
          <select
            id={`${id || 'lead'}-initial-status`}
            className={inputClass()}
            {...register('initialStatus')}
          >
            {SITE_CONTENT.createLead.initialStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`${id || 'lead'}-priority`}
            className="mb-1.5 block text-xs font-medium text-slate-700"
          >
            Priority
          </label>
          <select
            id={`${id || 'lead'}-priority`}
            className={`${inputClass()} font-medium ${priorityColorClass}`}
            {...register('priority')}
          >
            {SITE_CONTENT.createLead.priorities.map((p) => (
              <option
                key={p.value}
                value={p.value}
                className={`font-medium ${p.colorClass}`}
              >
                {p.label}
              </option>
            ))}
          </select>
        </div>

        {/* Row 3: Follow-up Interval, Follow-up Date, Time (MT) */}
        <div>
          <label
            htmlFor={`${id || 'lead'}-followup-interval`}
            className="mb-1.5 block text-xs font-medium text-slate-700"
          >
            Follow-up Interval
          </label>
          <select
            id={`${id || 'lead'}-followup-interval`}
            className={inputClass()}
            value={watchedValues.followUpInterval}
            onChange={handleIntervalChange}
          >
            {SITE_CONTENT.createLead.followUpIntervals.map((interval) => (
              <option key={interval} value={interval}>
                {interval}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={`${id || 'lead'}-followup-date`}
            className="mb-1.5 block text-xs font-medium text-slate-700"
          >
            Follow-up Date
          </label>
          <div className="relative">
            <input
              id={`${id || 'lead'}-followup-date`}
              type="text"
              placeholder="DD-MM-YYYY"
              value={followUpDate}
              onChange={(e) => handleManualDateChange(e.target.value)}
              aria-invalid={Boolean(errors.followUpDate)}
              className={`${inputClass(Boolean(errors.followUpDate))} pr-9`}
            />
            <input
              ref={datePickerRef}
              type="date"
              tabIndex={-1}
              aria-hidden="true"
              value={ddmmyyyyToIso(followUpDate)}
              onChange={(e) => {
                const formatted = isoToDdmmyyyy(e.target.value);
                if (formatted) handleManualDateChange(formatted);
              }}
              className="pointer-events-none absolute right-2 top-1/2 h-5 w-5 -translate-y-1/2 opacity-0"
            />
            <button
              type="button"
              onClick={() => openNativePicker(datePickerRef)}
              aria-label="Choose follow-up date"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-blue-600 focus:outline-none"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          {errors.followUpDate && (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {errors.followUpDate.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${id || 'lead'}-followup-time`}
            className="mb-1.5 block text-xs font-medium text-slate-700"
          >
            Time (MT)
          </label>
          <div className="relative">
            <input
              id={`${id || 'lead'}-followup-time`}
              type="text"
              placeholder="10:15 AM"
              value={followUpTime}
              onChange={(e) => handleManualTimeChange(e.target.value)}
              aria-invalid={Boolean(errors.followUpTime)}
              className={`${inputClass(Boolean(errors.followUpTime))} pr-9`}
            />
            <input
              ref={timePickerRef}
              type="time"
              tabIndex={-1}
              aria-hidden="true"
              value={time12To24(followUpTime)}
              onChange={(e) => {
                const formatted = time24To12(e.target.value);
                if (formatted) handleManualTimeChange(formatted);
              }}
              className="pointer-events-none absolute right-2 top-1/2 h-5 w-5 -translate-y-1/2 opacity-0"
            />
            <button
              type="button"
              onClick={() => openNativePicker(timePickerRef)}
              aria-label="Choose follow-up time in Mountain Time"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-blue-600 focus:outline-none"
            >
              <Clock className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          {errors.followUpTime && (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {errors.followUpTime.message}
            </p>
          )}
        </div>

        {/* Notes * (full width) */}
        <div className="md:col-span-3">
          <label className="mb-1.5 block text-xs font-medium text-slate-700">
            Notes <span className="text-red-500">*</span>
          </label>
          <Controller
            name="notesHtml"
            control={control}
            render={({ field }) => (
              <RichTextEditor
                valueHtml={field.value}
                hasError={Boolean(errors.notesText)}
                resetSignal={editorResetSignal}
                onChange={({ html, text }) => {
                  field.onChange(html);
                  setValue('notesText', text, { shouldValidate: true });
                }}
              />
            )}
          />
          {errors.notesText && (
            <p role="alert" className="mt-1 text-xs text-red-600">
              {errors.notesText.message}
            </p>
          )}
        </div>
      </div>

      {/* Bottom Section: Place lead & Contact type */}
      <div className="mt-5 flex flex-wrap items-start gap-8">
        {/* Place lead */}
        <fieldset>
          <legend className="mb-2 text-xs font-semibold text-slate-700">
            Place lead
          </legend>
          <div className="flex flex-wrap items-center gap-4 py-2">
            {SITE_CONTENT.createLead.placeLeadOptions.map((option) => (
              <label
                key={option}
                className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700"
              >
                <input
                  type="radio"
                  value={option}
                  className="h-4 w-4 border-slate-300 text-blue-600 focus:ring-blue-500"
                  {...register('placeLead')}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Contact type */}
        <fieldset>
          <legend className="mb-2 text-xs font-semibold text-slate-700">
            Contact type
          </legend>
          <div className="flex flex-wrap items-stretch gap-3">
            {SITE_CONTENT.createLead.contactTypeGroups.map((group) => (
              <div
                key={group.groupLabel}
                className="rounded-md border border-slate-200 bg-white px-3 py-2"
              >
                <span className="mb-1.5 block text-[11px] font-medium text-slate-400">
                  {group.groupLabel}
                </span>
                <div className="flex items-center gap-3.5">
                  {group.options.map((opt) => (
                    <label
                      key={opt}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-sm text-slate-700"
                    >
                      <input
                        type="radio"
                        value={opt}
                        className="h-4 w-4 border-slate-300 text-blue-600 focus:ring-blue-500"
                        {...register('contactType')}
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </fieldset>
      </div>

      {/* Footer Divider + Create Lead Button */}
      <div className="mt-6 flex justify-end border-t border-slate-200 pt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-md bg-[#3B82F6] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Creating...</span>
            </>
          ) : (
            <>
              <PlusCircle className="h-4 w-4" aria-hidden="true" />
              <span>Create Lead</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
