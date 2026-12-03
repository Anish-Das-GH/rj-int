import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import LeadFormCard from '../components/LeadFormCard';
import Toast from '../components/ui/Toast';

export default function CreateLead() {
  const [toast, setToast] = useState(null);

  return (
    <div className="min-h-screen bg-[#F4F6F9] font-sans text-slate-900">
      <Toast toast={toast} onClose={() => setToast(null)} />

      <div className="mx-auto max-w-[1180px] px-4 py-6 sm:px-6 lg:px-8">
        {/* Page Header + Thin Divider */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3.5">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            {SITE_CONTENT.createLead.title}
          </h1>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-white hover:text-[#0B1F3A] focus:outline-none focus:ring-2 focus:ring-blue-500/30"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to {SITE_CONTENT.brand.name}</span>
          </Link>
        </header>

        {/* Main White Card */}
        <main className="mt-5">
          <LeadFormCard
            id="create-lead-form"
            showCardHeader={false}
            draftStorageKey="rjit_create_lead_draft_v1"
            onSuccessToast={setToast}
          />
        </main>
      </div>
    </div>
  );
}
