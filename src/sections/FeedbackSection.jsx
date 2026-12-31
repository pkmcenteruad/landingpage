import { useState, useMemo } from 'react';
import { MessageSquare, Send, Pause, Play } from 'lucide-react';
import ScrollReveal from '../components/common/ScrollReveal.jsx';

// Section 6: Kolom Saran dan Komentar (Daftar Kanan Auto-Scroll)
export default function FeedbackSection({ feedbacks, onAddFeedback }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Saran');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    onAddFeedback({
      id: `fb-${Date.now()}`,
      name: name.trim(),
      category,
      message: message.trim(),
      createdAt: 'Baru saja',
      status: 'Baru'
    });

    setName('');
    setCategory('Saran');
    setMessage('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  // Gandakan daftar agar animasi scroll vertikal berjalan mulus tanpa jeda kosong
  const shouldScroll = feedbacks.length >= 2;
  const baseList = useMemo(() => {
    if (!shouldScroll) return feedbacks;
    return feedbacks.length >= 4 ? feedbacks : [...feedbacks, ...feedbacks];
  }, [feedbacks, shouldScroll]);

  const scrollDuration = Math.max(18, baseList.length * 6.5);
  const trackKey = `${feedbacks.length}-${feedbacks[0]?.id || 'empty'}`;

  return (
    <section id="saran" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form di Kiri */}
          <ScrollReveal className="lg:col-span-5">
            <div className="rounded-[2rem] bg-[#F0F3F1] neu-card p-6 sm:p-8">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0F3F1] neu-inset-sm text-[11px] font-semibold uppercase tracking-wider text-[#c84b32] mb-4">
                <MessageSquare size={13} className="text-[#f26b4f]" />
                Aspirasi Mahasiswa
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-[#2C2B28] mb-2">
                Saran & Komentar
              </h2>
              <p className="text-xs sm:text-sm text-[#636058] mb-6 leading-relaxed">
                Sampaikan masukan, pertanyaan, atau catatan untuk peningkatan layanan
                PKM Center UAD.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#2C2B28] mb-2">
                    Nama dan Fakultas
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Aisyah · FTI"
                    className="w-full px-4 py-3 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm text-[#2C2B28] placeholder-[#7B776F] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C2B28] mb-2">
                    Kategori
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['Saran', 'Pertanyaan', 'Apresiasi'].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                          category === cat
                            ? 'bg-[#f26b4f] text-[#1F1E1B] shadow-[2px_4px_10px_rgba(242,107,79,0.28)]'
                            : 'text-[#636058] neu-btn'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2C2B28] mb-2">
                    Pesan
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan saran, pertanyaan, atau apresiasi Anda..."
                    className="w-full px-4 py-3 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm text-[#2C2B28] placeholder-[#7B776F] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#176b5b] text-[#F5F4F0] text-sm font-semibold hover:bg-[#125649] transition-colors shadow-[4px_6px_16px_rgba(23,107,91,0.28)]"
                >
                  <Send size={15} />
                  Kirim Masukan
                </button>

                {submitted && (
                  <p className="text-xs text-[#176b5b] font-semibold text-center">
                    Masukan Anda telah disimpan.
                  </p>
                )}
              </form>
            </div>
          </ScrollReveal>

          {/* Daftar Komentar di Kanan (Efek Auto-Scroll Vertikal) */}
          <ScrollReveal delay={110} className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 mb-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#636058]">
                Masukan Terbaru ({feedbacks.length})
              </h3>
              {shouldScroll && (
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-semibold text-[#176b5b] neu-btn"
                >
                  {isPaused ? <Play size={11} /> : <Pause size={11} />}
                  {isPaused ? 'Lanjutkan Gulir' : 'Jeda Gulir'}
                </button>
              )}
            </div>

            {feedbacks.length === 0 ? (
              <div className="rounded-3xl bg-[#F0F3F1] neu-inset-sm p-8 text-center text-xs text-[#636058]">
                Belum ada masukan yang dikirim.
              </div>
            ) : !shouldScroll ? (
              <div className="space-y-4">
                {feedbacks.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-3xl bg-[#F0F3F1] neu-card p-5 sm:p-6 border-l-4 border-[#176b5b]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <div className="flex items-center gap-2.5">
                        <span className="text-sm font-semibold text-[#2C2B28]">
                          {item.name}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#F0F3F1] neu-inset-sm ${
                            item.category === 'Saran'
                              ? 'text-[#176b5b]'
                              : item.category === 'Apresiasi'
                              ? 'text-[#c84b32]'
                              : 'text-[#636058]'
                          }`}
                        >
                          {item.category}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#636058]">{item.createdAt}</span>
                    </div>
                    <p className="text-sm text-[#636058] leading-relaxed">{item.message}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div
                className="relative max-h-[540px] overflow-hidden -mx-3 px-3 py-2 feedback-marquee-wrapper"
                aria-label="Daftar saran dan komentar bergulir otomatis"
              >
                {/* Efek gradasi lembut atas & bawah menyatu dengan dasar abu */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-10 z-10 bg-gradient-to-b from-[#F0F3F1] to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 z-10 bg-gradient-to-t from-[#F0F3F1] to-transparent" />

                <div
                  key={trackKey}
                  className={`feedback-marquee-track ${isPaused ? 'is-paused' : ''}`}
                  style={{ '--scroll-duration': `${scrollDuration}s` }}
                  onTouchStart={() => setIsPaused(true)}
                  onTouchEnd={() => setIsPaused(false)}
                >
                  {[...baseList, ...baseList].map((item, idx) => (
                    <div key={`${item.id}-${idx}`} className="pb-4">
                      <div
                        className={`rounded-3xl bg-[#F0F3F1] neu-card p-5 sm:p-6 border-l-4 ${
                          item.category === 'Apresiasi'
                            ? 'border-[#f26b4f]'
                            : 'border-[#176b5b]'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                          <div className="flex items-center gap-2.5">
                            <span className="text-sm font-semibold text-[#2C2B28]">
                              {item.name}
                            </span>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#F0F3F1] neu-inset-sm ${
                                item.category === 'Saran'
                                  ? 'text-[#176b5b]'
                                  : item.category === 'Apresiasi'
                                  ? 'text-[#c84b32]'
                                  : 'text-[#636058]'
                              }`}
                            >
                              {item.category}
                            </span>
                          </div>
                          <span className="text-[11px] text-[#636058]">{item.createdAt}</span>
                        </div>
                        <p className="text-sm text-[#636058] leading-relaxed">{item.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {shouldScroll && (
              <p className="mt-2 px-1 text-[11px] text-[#636058]">
                Arahkan kursor atau sentuh kartu untuk menjeda sementara saat membaca.
              </p>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
