import { useState } from 'react';
import {
  X,
  BookOpen,
  Calendar,
  Download,
  CheckCircle2
} from 'lucide-react';

// Modal Detail Lomba
export default function CompetitionModal({ competition, onClose }) {
  const [downloaded, setDownloaded] = useState(false);

  if (!competition) return null;

  const handleDownloadGuide = () => {
    const externalGuide = typeof competition.guideUrl === 'string'
      && /^https?:\/\//i.test(competition.guideUrl);
    if (externalGuide) {
      window.open(competition.guideUrl, '_blank', 'noopener,noreferrer');
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 2600);
      return;
    }

    const lines = [
      competition.fullName || competition.title,
      '',
      'DESKRIPSI',
      competition.description || competition.summary || '',
      '',
      'BIDANG / SKEMA',
      ...(competition.fields || []).map((item) => `- ${item}`),
      '',
      'PERSYARATAN UMUM',
      ...(competition.requirements || []).map((item) => `- ${item}`),
      '',
      'JADWAL',
      ...(competition.timeline || []).map((item) => `- ${item.phase}: ${item.date}`)
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(competition.title || 'panduan').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase()}-panduan.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#2C2B28]/45 backdrop-blur-[4px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[2rem] bg-[#F0F3F1] neu-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 sm:h-60 w-full overflow-hidden rounded-t-[2rem] bg-[#1F2422]">
          <img
            src={competition.image}
            alt={competition.fullName}
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17221F]/88 via-[#17221F]/35 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#F0F3F1] text-[#2C2B28] flex items-center justify-center shadow-md hover:text-[#c84b32] transition-colors"
          >
            <X size={18} />
          </button>
          <div className="absolute bottom-5 left-6 right-6 text-[#F5F4F0]">
            <span className="inline-block px-3 py-1 rounded-full bg-[#f26b4f] text-[#1F1E1B] text-[10px] font-semibold uppercase tracking-wider mb-2">
              Departemen {competition.departmentName}
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em]">
              {competition.title} — {competition.fullName}
            </h2>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-xs font-semibold text-[#636058] uppercase tracking-wider mb-2">
              Deskripsi Program
            </h3>
            <p className="text-sm sm:text-[15px] text-[#2C2B28]/85 leading-relaxed">
              {competition.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl p-5 bg-[#F0F3F1] neu-inset-sm">
              <h4 className="text-sm font-semibold text-[#2C2B28] mb-3 flex items-center gap-2">
                <BookOpen size={15} className="text-[#176b5b]" />
                Bidang / Skema
              </h4>
              <ul className="space-y-2">
                {(Array.isArray(competition.fields) ? competition.fields : []).map((field, idx) => (
                  <li key={idx} className="text-xs text-[#636058] flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#176b5b] mt-1.5 shrink-0" />
                    <span>{field}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl p-5 bg-[#F0F3F1] neu-inset-sm">
              <h4 className="text-sm font-semibold text-[#2C2B28] mb-3 flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#f26b4f]" />
                Persyaratan Umum
              </h4>
              <ul className="space-y-2">
                {(Array.isArray(competition.requirements) ? competition.requirements : []).map((req, idx) => (
                  <li key={idx} className="text-xs text-[#636058] flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f26b4f] mt-1.5 shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold text-[#636058] uppercase tracking-wider mb-3 flex items-center gap-2">
              <Calendar size={14} className="text-[#176b5b]" />
              Jadwal Tahapan
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(Array.isArray(competition.timeline) ? competition.timeline : []).map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#F0F3F1] neu-inset-sm"
                >
                  <span className="text-xs font-medium text-[#2C2B28]">{step.phase}</span>
                  <span className="text-[11px] font-semibold text-[#176b5b] whitespace-nowrap">
                    {step.date}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-[#D3CFC7] flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleDownloadGuide}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#176b5b] text-[#F5F4F0] text-xs font-semibold hover:bg-[#125649] transition-colors shadow-[4px_6px_14px_rgba(23,107,91,0.28)]"
            >
              <Download size={14} />
              {downloaded
                ? 'Tautan panduan disiapkan'
                : 'Unduh Buku Panduan'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-xs font-medium text-[#636058] neu-btn"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
