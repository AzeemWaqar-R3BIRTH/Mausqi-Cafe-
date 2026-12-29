import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, X } from 'lucide-react';
import {
  AGENCY_INFO,
  BookingFormValues,
  validateBookingForm,
} from '../data/proposalData';
import { CoBrandLockup } from './SeamlessLogos';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedAddOnTitles: string[];
}

const SLOT_OPTIONS = [
  'Tomorrow · 4:00 PM PKT (In-Person at Mausqi Café)',
  'Tomorrow · 8:30 PM PKT (Google Meet / Call)',
  'This Week · 5:30 PM PKT (In-Person Tasting & Walkthrough)',
  'Weekend · 4:30 PM PKT (Founders Briefing)',
];

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  selectedAddOnTitles,
}) => {
  const [form, setForm] = useState<BookingFormValues>({
    name: '',
    role: '',
    phone: '',
    preferredSlot: SLOT_OPTIONS[0],
    notes: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof BookingFormValues, string>>
  >({});
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateBookingForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  const whatsappSummary = encodeURIComponent(
    `Hi Rex Media, this is ${form.name} (${form.role}) from Mausqi Café. I reviewed the growth proposal and would like to schedule our briefing for: ${form.preferredSlot}.${
      selectedAddOnTitles.length > 0
        ? ` Selected add-ons: ${selectedAddOnTitles.join(', ')}.`
        : ''
    }`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
    >
      <div className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#D9A86C]/30 bg-[#210406] p-6 text-[#F5EBD0] shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close booking dialog"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D9A86C]/25 text-[#E7D8BE] hover:bg-[#41090C]"
        >
          <X className="h-4 w-4" />
        </button>

        <CoBrandLockup surface="dark" size="sm" />

        {!submitted ? (
          <>
            <h2
              id="booking-modal-title"
              className="mt-5 font-display text-3xl font-semibold text-[#F5EBD0]"
            >
              Schedule Mausqi Café Strategy Walkthrough
            </h2>
            <p className="mt-1.5 text-sm text-[#C9B9A3]">
              Meet with Rex Media in person at Zulfiqar Street 1 or online to finalise Month 1 shoot dates and hero dishes.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-medium text-[#E7D8BE]"
                  >
                    Your Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="e.g. Hamza Siddiqui"
                    className="mt-1.5 w-full rounded-lg border border-[#D9A86C]/30 bg-[#2A0608] px-3.5 py-2.5 text-sm text-[#F5EBD0] placeholder:text-[#C9B9A3]/50 focus:border-[#D9A86C] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-[#F4A29E]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-role"
                    className="block text-xs font-medium text-[#E7D8BE]"
                  >
                    Role at Mausqi Café
                  </label>
                  <input
                    id="booking-role"
                    type="text"
                    value={form.role}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, role: e.target.value }))
                    }
                    placeholder="e.g. Founder / Managing Partner"
                    className="mt-1.5 w-full rounded-lg border border-[#D9A86C]/30 bg-[#2A0608] px-3.5 py-2.5 text-sm text-[#F5EBD0] placeholder:text-[#C9B9A3]/50 focus:border-[#D9A86C] focus:outline-none"
                  />
                  {errors.role && (
                    <p className="mt-1 text-xs text-[#F4A29E]">{errors.role}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-xs font-medium text-[#E7D8BE]"
                >
                  WhatsApp or Mobile Number
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  placeholder="+92 300 0000000"
                  className="mt-1.5 w-full rounded-lg border border-[#D9A86C]/30 bg-[#2A0608] px-3.5 py-2.5 text-sm text-[#F5EBD0] placeholder:text-[#C9B9A3]/50 focus:border-[#D9A86C] focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-[#F4A29E]">{errors.phone}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-slot"
                  className="block text-xs font-medium text-[#E7D8BE]"
                >
                  Preferred Meeting Format &amp; Window
                </label>
                <select
                  id="booking-slot"
                  value={form.preferredSlot}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      preferredSlot: e.target.value,
                    }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#D9A86C]/30 bg-[#2A0608] px-3.5 py-2.5 text-sm text-[#F5EBD0] focus:border-[#D9A86C] focus:outline-none"
                >
                  {SLOT_OPTIONS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
                {errors.preferredSlot && (
                  <p className="mt-1 text-xs text-[#F4A29E]">
                    {errors.preferredSlot}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-xs font-medium text-[#E7D8BE]"
                >
                  Priority Dishes or Goals to Discuss (Optional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  value={form.notes}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  placeholder="Share hero items, upcoming menu drops, or questions..."
                  className="mt-1.5 w-full rounded-lg border border-[#D9A86C]/30 bg-[#2A0608] px-3.5 py-2 text-sm text-[#F5EBD0] placeholder:text-[#C9B9A3]/50 focus:border-[#D9A86C] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <a
                  href={AGENCY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#D9A86C] hover:underline"
                >
                  Or message {AGENCY_INFO.phoneDisplay} directly
                </a>
                <button
                  type="submit"
                  className="rounded-lg bg-[#D9A86C] px-6 py-2.5 text-sm font-semibold text-[#210406] hover:bg-[#E7BA82]"
                >
                  Confirm Review Request
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="mt-6 space-y-4">
            <div className="flex items-center gap-3 text-[#D9A86C]">
              <CheckCircle2 className="h-7 w-7 shrink-0" />
              <h2
                id="booking-modal-title"
                className="font-display text-3xl font-semibold text-[#F5EBD0]"
              >
                Review Request Prepared
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#E7D8BE]">
              Thank you, <strong className="text-[#F5EBD0]">{form.name}</strong>. Your walkthrough request for{' '}
              <span className="text-[#D9A86C]">{form.preferredSlot}</span> is ready. Send directly via WhatsApp or email to lock the calendar invite with our strategy lead.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`${AGENCY_INFO.whatsappUrl}?text=${whatsappSummary}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D9A86C] px-5 py-2.5 text-sm font-semibold text-[#210406] hover:bg-[#E7BA82]"
              >
                <span>Send via WhatsApp</span>
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${AGENCY_INFO.email}?subject=${encodeURIComponent(
                  'Mausqi Café × Rex Media — Strategy Review Request'
                )}&body=${whatsappSummary}`}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D9A86C]/40 px-5 py-2.5 text-sm font-medium text-[#F5EBD0] hover:bg-[#41090C]"
              >
                <span>Open in Email</span>
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="rounded-lg px-4 py-2.5 text-sm text-[#C9B9A3] hover:text-[#F5EBD0]"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
