import { useState } from 'react';
import { X } from 'lucide-react';
import { formatDateID } from '../../utils/format';

// Modal Form Berita & Prestasi di Admin
export default function ArticleFormModal({ initial, onSave, onClose }) {
  const [title, setTitle] = useState(initial?.title || '');
  const [category, setCategory] = useState(initial?.category || 'Berita');
  const [author, setAuthor] = useState(initial?.author || 'Redaksi PKM Center');
  const [date, setDate] = useState(initial?.date || formatDateID());
  const [readTime, setReadTime] = useState(initial?.readTime || '3 menit baca');
  const [image, setImage] = useState(
    initial?.image ||
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80'
  );
  const [excerpt, setExcerpt] = useState(initial?.excerpt || '');
  const [contentText, setContentText] = useState((initial?.content || []).join('\n\n'));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const content = contentText
      .split(/\n{2,}|\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    onSave({
      id: initial?.id || `art-${Date.now()}`,
      title: title.trim(),
      category,
      author: author.trim(),
      date: date.trim(),
      readTime: readTime.trim(),
      image: image.trim(),
      excerpt: excerpt.trim(),
      content: content.length > 0 ? content : [excerpt.trim()],
      comments: initial?.comments || []
    });
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#2C2B28]/42 backdrop-blur-[3px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[2rem] bg-[#E8E5DF] neu-modal p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-[#2C2B28]">
            {initial ? 'Ubah Artikel' : 'Terbitkan Artikel'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full neu-btn-circle flex items-center justify-center text-[#2C2B28]"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
              Judul Artikel
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
                Kategori
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
              >
                <option value="Berita">Berita</option>
                <option value="Kegiatan">Kegiatan</option>
                <option value="Prestasi">Prestasi</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
                Penulis
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
                Tanggal
              </label>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
                URL Gambar Sampul
              </label>
              <input
                type="url"
                required
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
                Estimasi Baca
              </label>
              <input
                type="text"
                value={readTime}
                onChange={(e) => setReadTime(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
              Ringkasan Singkat
            </label>
            <textarea
              rows={2}
              required
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
              Isi Artikel (Pisahkan paragraf dengan baris baru)
            </label>
            <textarea
              rows={5}
              required
              value={contentText}
              onChange={(e) => setContentText(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#D3CFC7]">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-full text-xs font-medium text-[#636058] neu-btn"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-[#176b5b] text-[#F5F4F0] text-xs font-semibold hover:bg-[#125649] transition-colors"
            >
              Simpan Artikel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
