import { useState } from 'react';
import { X } from 'lucide-react';
import ImageUploadField from '../components/ImageUploadField.jsx';

// Modal Form Departemen di Admin
export default function DepartmentFormModal({ initial, competitions, onSave, onClose }) {
  const [name, setName] = useState(initial?.name || '');
  const [badge, setBadge] = useState(initial?.badge || 'Aktif');
  const [thumbnail, setThumbnail] = useState(
    initial?.thumbnail ||
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=80'
  );
  const [shortDesc, setShortDesc] = useState(initial?.shortDesc || '');
  const [fullDesc, setFullDesc] = useState(initial?.fullDesc || '');
  const [jobDesc, setJobDesc] = useState(
    (initial?.jobDesc || []).length > 0 ? initial.jobDesc : ['']
  );
  const [members, setMembers] = useState(
    (initial?.members || []).length > 0
      ? initial.members
      : [{ name: '', role: '', prodi: '', faculty: '' }]
  );
  const [competitionIds, setCompetitionIds] = useState(initial?.competitionIds || []);

  const toggleComp = (id) => {
    setCompetitionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    const cleanedJobDesc = jobDesc.map((item) => item.trim()).filter(Boolean);
    const cleanedMembers = members
      .map((member) => ({
        name: member.name?.trim() || '',
        role: member.role?.trim() || '',
        prodi: member.prodi?.trim() || '',
        faculty: member.faculty?.trim() || ''
      }))
      .filter((member) => member.name);

    onSave({
      id: initial?.id || `dept-${Date.now()}`,
      name: name.trim(),
      badge: badge.trim() || 'Aktif',
      thumbnail: thumbnail.trim(),
      shortDesc: shortDesc.trim(),
      fullDesc: fullDesc.trim() || shortDesc.trim(),
      jobDesc: cleanedJobDesc,
      members: cleanedMembers,
      competitionIds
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
            {initial ? 'Ubah Departemen' : 'Tambah Departemen'}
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
                Nama Departemen
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
                Label Status
              </label>
              <input
                type="text"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                placeholder="Aktif · 3 Lomba"
                className="w-full px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
              />
            </div>
          </div>

          <ImageUploadField
            label="Foto Departemen"
            value={thumbnail}
            onChange={setThumbnail}
            folder="departments"
          />

          <div>
            <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
              Deskripsi Singkat (Kartu)
            </label>
            <textarea
              rows={2}
              required
              value={shortDesc}
              onChange={(e) => setShortDesc(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
              Deskripsi Lengkap (Halaman Detail)
            </label>
            <textarea
              rows={3}
              value={fullDesc}
              onChange={(e) => setFullDesc(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
              Tugas Pokok
            </label>
            <div className="space-y-2">
              {jobDesc.map((item, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={item}
                    onChange={(event) => setJobDesc((prev) =>
                      prev.map((value, itemIndex) =>
                        itemIndex === index ? event.target.value : value
                      )
                    )}
                    placeholder={`Tugas ${index + 1}`}
                    className="flex-1 px-4 py-2.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm"
                  />
                  {jobDesc.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setJobDesc((prev) => prev.filter((_, itemIndex) => itemIndex !== index))}
                      className="px-3 rounded-2xl neu-btn text-[#c84b32]"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => setJobDesc((prev) => [...prev, ''])}
                className="text-xs font-semibold text-[#176b5b]"
              >
                + Tambah tugas
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
              Struktur Pengurus
            </label>
            <div className="space-y-3">
              {members.map((member, index) => (
                <div key={index} className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-3 rounded-2xl neu-inset-sm">
                  {[
                    ['name', 'Nama pengurus'],
                    ['role', 'Jabatan'],
                    ['prodi', 'Program studi'],
                    ['faculty', 'Fakultas']
                  ].map(([field, placeholder]) => (
                    <input
                      key={field}
                      type="text"
                      value={member[field] || ''}
                      onChange={(event) => setMembers((prev) =>
                        prev.map((value, memberIndex) =>
                          memberIndex === index
                            ? { ...value, [field]: event.target.value }
                            : value
                        )
                      )}
                      placeholder={placeholder}
                      className="w-full px-3 py-2 rounded-xl bg-[#E8E5DF] neu-inset-sm text-xs"
                    />
                  ))}
                  {members.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setMembers((prev) => prev.filter((_, memberIndex) => memberIndex !== index))}
                      className="sm:col-span-2 text-[11px] text-[#c84b32] text-right"
                    >
                      Hapus pengurus
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => setMembers((prev) => [...prev, { name: '', role: '', prodi: '', faculty: '' }])}
                className="text-xs font-semibold text-[#176b5b]"
              >
                + Tambah pengurus
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2C2B28] mb-2">
              Perlombaan yang Dinaungi
            </label>
            <div className="flex flex-wrap gap-2">
              {competitions.map((comp) => {
                const selected = competitionIds.includes(comp.id);
                return (
                  <button
                    key={comp.id}
                    type="button"
                    onClick={() => toggleComp(comp.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                      selected
                        ? 'bg-[#176b5b] text-[#F5F4F0]'
                        : 'text-[#636058] neu-btn'
                    }`}
                  >
                    {comp.title}
                  </button>
                );
              })}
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
