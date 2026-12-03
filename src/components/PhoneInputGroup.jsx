import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { PHONE_COUNTRIES } from '../lib/phoneCountries';

export default function PhoneInputGroup({
  countryIso,
  countryCode,
  phoneNumber,
  onSelectCountry,
  onChangeCountryCode,
  onChangePhoneNumber,
  hasError = false,
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef(null);
  const searchInputRef = useRef(null);

  const selectedCountry = useMemo(() => {
    return (
      PHONE_COUNTRIES.find((c) => c.iso === countryIso) || PHONE_COUNTRIES[0]
    );
  }, [countryIso]);

  const filteredCountries = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return PHONE_COUNTRIES;
    return PHONE_COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.iso.toLowerCase().includes(q) ||
        c.code.includes(q)
    );
  }, [search]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (open && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <div
        className={`flex h-11 sm:h-10 w-full items-stretch rounded-md border bg-white transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/20 ${
          hasError ? 'border-red-400' : 'border-slate-300'
        }`}
      >
        {/* Country Flag Dropdown Button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-label={`Selected country: ${selectedCountry.name} (+${selectedCountry.code})`}
          className="flex shrink-0 items-center gap-1 rounded-l-md px-2 text-sm transition hover:bg-slate-50 focus:outline-none"
        >
          <span role="img" aria-hidden="true">
            {selectedCountry.flag}
          </span>
          <ChevronDown
            className="h-3.5 w-3.5 text-slate-400"
            aria-hidden="true"
          />
        </button>

        {/* "+" Prefix Box */}
        <span
          aria-hidden="true"
          className="flex shrink-0 select-none items-center border-l border-slate-200 bg-slate-50 px-2 text-sm text-slate-600"
        >
          +
        </span>

        {/* Country Code Input */}
        <input
          type="text"
          inputMode="numeric"
          aria-label="Country code"
          value={countryCode}
          onChange={(e) =>
            onChangeCountryCode(e.target.value.replace(/\D/g, ''))
          }
          maxLength={4}
          className="w-10 shrink-0 border-l border-slate-200 bg-white px-1 text-center text-base text-slate-800 focus:outline-none sm:text-sm"
        />

        {/* Phone Number Input */}
        <input
          id="lead-phone-number"
          type="tel"
          inputMode="numeric"
          aria-label="Phone number"
          placeholder="9592107373"
          value={phoneNumber}
          onChange={(e) =>
            onChangePhoneNumber(e.target.value.replace(/\D/g, ''))
          }
          className="min-w-0 flex-1 rounded-r-md border-l border-slate-200 bg-white px-2.5 text-base text-slate-800 placeholder:text-slate-400 focus:outline-none sm:text-sm"
        />
      </div>

      {/* Searchable Country Dropdown */}
      {open && (
        <div className="absolute left-0 top-full z-30 mt-1.5 w-full max-w-[18rem] overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">
          <div className="border-b border-slate-100 p-2">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search country or code..."
                className="w-full rounded-md border border-slate-200 py-1.5 pl-8 pr-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          <ul
            role="listbox"
            aria-label="Select country"
            className="max-h-56 overflow-y-auto py-1"
          >
            {filteredCountries.length === 0 ? (
              <li className="px-3 py-2 text-xs text-slate-400">
                No matching countries
              </li>
            ) : (
              filteredCountries.map((country) => (
                <li key={country.iso}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={country.iso === countryIso}
                    onClick={() => {
                      onSelectCountry(country);
                      setOpen(false);
                      setSearch('');
                    }}
                    className={`flex w-full items-center justify-between px-3 py-2 text-left text-xs transition hover:bg-blue-50 ${
                      country.iso === countryIso
                        ? 'bg-blue-50/70 font-semibold text-blue-700'
                        : 'text-slate-700'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span className="text-base">{country.flag}</span>
                      <span className="truncate">{country.name}</span>
                    </span>
                    <span className="ml-2 shrink-0 text-slate-500">
                      +{country.code}
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
