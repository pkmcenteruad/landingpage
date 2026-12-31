import { useState } from 'react';
import { X } from 'lucide-react';
import ImageUploadField from '../components/ImageUploadField.jsx';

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
  const [fields, setFields] = useState(
    (initial?.fields || []).length > 0 ? initial.fields : ['']
  );
  const [requirements, setRequirements] = useState(
    (initial?.requirements || []).length > 0 ? initial.requirements : ['']
  );
  const [timeline, setTimeline] = useState(
    (initial?.timeline || []).length > 0
      ? initial.timeline
      : [{ phase: '', date: '' }]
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
      fields: fields.map((item) => item.trim()).filter(Boolean),
      requirements: requirements.map((item) => item.trim()).filter(Boolean),
      timeline: timeline
        .map((item) => ({
          phase: item.phase?.trim() || 'Tahapan',
          date: item.date?.trim() || '-'
        }))
        .filter((item) => item.phase !== 'Tahapan' || item.date !== '-'),
      guideUrl: initial?.guideUrl || '#panduan'
    });
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#2C2B28]/42 backdrop-blur-[3px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[2rem] bg-[#F0F3F1] neu-modal p-6 sm:p-8"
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
                className="w-full px-4 py-2.5 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
                Departemen Menaungi
              </label>
              <select
                value={departmentId}
                onChange={(e) => setDepartmentId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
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
              className="w-full px-4 py-2.5 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
            />
          </div>

          <ImageUploadField
            label="Foto Perlombaan"
            value={image}
            onChange={setImage}
            folder="competitions"
          />

          <div>
            <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
              Ringkasan Kartu
            </label>
            <textarea
              rows={2}
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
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
              className="w-full px-4 py-2.5 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
                Bidang atau Skema
              </label>
              <div className="space-y-2">
                {fields.map((item, index) => (
                  <input
                    key={index}
                    type="text"
                    value={item}
                    onChange={(event) => setFields((prev) => prev.map((value, i) => i === index ? event.target.value : value))}
                    placeholder={`Skema ${index + 1}`}
                    className="w-full px-3 py-2 rounded-xl bg-[#F0F3F1] neu-inset-sm text-xs"
                  />
                ))}
                <button type="button" onClick={() => setFields((prev) => [...prev, ''])} className="text-xs font-semibold text-[#176b5b]">
                  + Tambah skema
                </button>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
                Persyaratan
              </label>
              <div className="space-y-2">
                {requirements.map((item, index) => (
                  <input
                    key={index}
                    type="text"
                    value={item}
                    onChange={(event) => setRequirements((prev) => prev.map((value, i) => i === index ? event.target.value : value))}
                    placeholder={`Persyaratan ${index + 1}`}
                    className="w-full px-3 py-2 rounded-xl bg-[#F0F3F1] neu-inset-sm text-xs"
                  />
                ))}
                <button type="button" onClick={() => setRequirements((prev) => [...prev, ''])} className="text-xs font-semibold text-[#176b5b]">
                  + Tambah persyaratan
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
              Jadwal Tahapan
            </label>
            <div className="space-y-2">
              {timeline.map((item, index) => (
                <div key={index} className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={item.phase}
                    onChange={(event) => setTimeline((prev) => prev.map((value, i) => i === index ? { ...value, phase: event.target.value } : value))}
                    placeholder="Nama tahapan"
                    className="px-3 py-2 rounded-xl bg-[#F0F3F1] neu-inset-sm text-xs"
                  />
                  <input
                    type="text"
                    value={item.date}
                    onChange={(event) => setTimeline((prev) => prev.map((value, i) => i === index ? { ...value, date: event.target.value } : value))}
                    placeholder="Waktu atau periode"
                    className="px-3 py-2 rounded-xl bg-[#F0F3F1] neu-inset-sm text-xs"
                  />
                </div>
              ))}
              <button type="button" onClick={() => setTimeline((prev) => [...prev, { phase: '', date: '' }])} className="text-xs font-semibold text-[#176b5b]">
                + Tambah tahapan
              </button>
            </div>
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
