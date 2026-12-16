import LeadForm from './LeadForm';
import { site } from '@/lib/data';

export default function ContactSection({ region }) {
  const contacts = [
    ['Sales', site.salesPhone, site.salesWa],
    ['HR & Careers', site.hrPhone, site.hrWa],
  ];

  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-[1fr_1.2fr]">
      <div className="space-y-6">
        <h2 className="text-2xl font-extrabold">Let&apos;s talk about your growth</h2>
        <p className="text-gray-600">
          Tell us about your brand and goals. Our team will get back to you shortly.
        </p>
        <div className="space-y-3">
          {contacts.map(([label, phone, wa]) => (
            <div key={label} className="rounded-2xl border bg-brand-50 p-5">
              <p className="text-sm font-semibold text-brand-700">{label}</p>
              <p className="mt-1 font-bold">{phone}</p>
              <div className="mt-3 flex gap-2">
                <a href={`tel:${phone}`} className="rounded-full bg-brand-600 px-4 py-1.5 text-sm text-white">Call</a>
                <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer"
                   className="rounded-full border border-brand-600 px-4 py-1.5 text-sm text-brand-700">WhatsApp</a>
              </div>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-500">Main Branch: Block D, South Extension I, New Delhi</p>
      </div>

      <div className="rounded-3xl border bg-white p-6 shadow-sm sm:p-8">
        <LeadForm region={region} />
      </div>
    </section>
  );
}