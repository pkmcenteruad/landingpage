import { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  MessageSquare,
  Send,
  User
} from 'lucide-react';
import { formatDateID } from '../utils/format';

// Halaman Detail Artikel
export default function ArticleDetailView({ article, onBack, onAddComment }) {
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim()) return;
    onAddComment(article.id, {
      id: `cm-${Date.now()}`,
      name: commentName.trim(),
      date: formatDateID(),
      text: commentText.trim()
    });
    setCommentName('');
    setCommentText('');
  };

  return (
    <div className="min-h-screen bg-[#E8E5DF] pt-28 pb-24 px-4 sm:px-6">
      <article className="max-w-3xl mx-auto">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-[#2C2B28] neu-btn mb-8"
        >
          <ArrowLeft size={14} />
          Kembali ke Beranda
        </button>

        <div className="rounded-[2rem] bg-[#E8E5DF] neu-card p-5 sm:p-8 mb-8">
          <div className="p-2 rounded-2xl bg-[#E8E5DF] neu-inset-sm mb-6">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#D7D3CB]">
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#636058] mb-4">
            <span
              className={`px-3 py-1 rounded-full font-semibold bg-[#E8E5DF] neu-inset-sm ${
                article.category === 'Prestasi'
                  ? 'text-[#c84b32]'
                  : 'text-[#176b5b]'
              }`}
            >
              {article.category}
            </span>
            <span className="flex items-center gap-1">
              <User size={13} /> {article.author}
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={13} /> {article.date}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#2C2B28] leading-tight mb-6">
            {article.title}
          </h1>

          <div className="space-y-4 text-[15px] sm:text-base text-[#2C2B28]/85 leading-relaxed">
            {(Array.isArray(article.content) ? article.content : []).map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>

        {/* Kolom Komentar Artikel */}
        <div className="rounded-[2rem] bg-[#E8E5DF] neu-card p-6 sm:p-8">
          <h2 className="text-lg font-semibold text-[#2C2B28] mb-5 flex items-center gap-2">
            <MessageSquare size={18} className="text-[#176b5b]" />
            Komentar ({Array.isArray(article.comments) ? article.comments.length : 0})
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4 mb-8">
            <input
              type="text"
              required
              value={commentName}
              onChange={(e) => setCommentName(e.target.value)}
              placeholder="Nama Anda"
              className="w-full px-4 py-3 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] placeholder-[#7B776F] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
            />
            <textarea
              rows={3}
              required
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Tuliskan tanggapan atau pertanyaan Anda..."
              className="w-full px-4 py-3 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] placeholder-[#7B776F] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25 resize-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#176b5b] text-[#F5F4F0] text-xs font-semibold hover:bg-[#125649] transition-colors shadow-[4px_6px_14px_rgba(23,107,91,0.28)]"
            >
              <Send size={14} />
              Kirim Komentar
            </button>
          </form>

          {!Array.isArray(article.comments) || article.comments.length === 0 ? (
            <p className="text-xs text-[#636058] text-center py-6 rounded-2xl bg-[#E8E5DF] neu-inset-sm">
              Belum ada komentar pada artikel ini.
            </p>
          ) : (
            <div className="space-y-3">
              {article.comments.map((cm) => (
                <div key={cm.id} className="p-4 rounded-2xl bg-[#E8E5DF] neu-inset-sm">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-semibold text-[#2C2B28]">{cm.name}</span>
                    <span className="text-[11px] text-[#636058]">{cm.date}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#636058] leading-relaxed">{cm.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
