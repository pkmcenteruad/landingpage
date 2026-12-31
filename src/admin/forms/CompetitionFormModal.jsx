import { useState } from 'react';
import { X } from 'lucide-react';

// Modal Form Perlombaan di Admin
export default function CompetitionFormModal({ initial, departments, onSave, onClose }) {
  const [title, setTitle] = useState(initial?.title || '');
  const [fullName, setFullName] = useState(initial?.fullName || '');
  const [departmentId, setDepartmentId] = useState(
    initial?.departmentId || departments[0]?.id || 'saintek'
  );
  const [image, setImage] = useState(
    initial?.image ||
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80'
  );
  const [summary, setSummary] = useState(initial?.summary || '');
  const [description, setDescription] = useState(initial?.description || '');
  const [fieldsText, setFieldsText] = useState((initial?.fields || []).join('\n'));
  const [reqText, setReqText] = useState((initial?.requirements || []).join('\n'));
  const [timelineText, setTimelineText] = useState(
    (initial?.timeline || []).map((t) => `${t.phase} | ${t.date}`).join('\n')
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const deptObj = departments.find((d) => d.id === departmentId);
    const shortDeptName = (deptObj?.name || 'Saintek')
      .replace(/^Departemen\s+/i, '')
      .replace(/\s*\(.*?\)\s*/g, '')
      .trim();

    onSave({
      id: initial?.id || `comp-${Date.now()}`,
      title: title.trim(),
      fullName: fullName.trim() || title.trim(),
      departmentId,
      departmentName: shortDeptName,
      image: image.trim(),
      summary: summary.trim(),
      description: description.trim() || summary.trim(),
      fields: fieldsText.split('\n').map((s) => s.trim()).filter(Boolean),
      requirements: reqText.split('\n').map((s) => s.trim()).filter(Boolean),
      timeline: timelineText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [phase, date] = line.split('|').map((s) => s.trim());
          return { phase: phase || 'Tahapan', date: date || '-' };
        }),
      guideUrl: initial?.guideUrl || '#panduan'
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
            {initial ? 'Ubah Perlombaan' : 'Tambah Perlombaan'}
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
                Singkatan / Judul
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
                Departemen Menaungi
              </label>
              <select
                value={departmentId}
                onChange={(e) => setDepartmentId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
              >
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
              Nama Lengkap Kompetisi
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
              URL Gambar Thumbnail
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
              Ringkasan Kartu
            </label>
            <textarea
              rows={2}
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
              Deskripsi Lengkap
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
                Bidang / Skema (1 per baris)
              </label>
              <textarea
                rows={4}
                value={fieldsText}
                onChange={(e) => setFieldsText(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-xs text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
                Persyaratan (1 per baris)
              </label>
              <textarea
                rows={4}
                value={reqText}
                onChange={(e) => setReqText(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-xs text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
              Jadwal Tahapan (Format: Tahap | Waktu)
            </label>
            <textarea
              rows={3}
              value={timelineText}
              onChange={(e) => setTimelineText(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-xs text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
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
              Simpan Perubahan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
