import { useState } from 'react';
import { Upload } from 'lucide-react';
import { uploadSiteImage } from '../../services/siteData';

export default function ImageUploadField({
  label,
  value,
  onChange,
  folder = 'section',
  previewClassName = 'aspect-[16/9]'
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  return (
    <div className="space-y-2.5">
      <label className="block text-xs font-semibold text-[#2C2B28]">
        {label}
      </label>
      {value && (
        <div className="p-1.5 rounded-2xl bg-[#F0F3F1] neu-inset-sm">
          <img
            src={value}
            alt={`Pratinjau ${label.toLowerCase()}`}
            className={`${previewClassName} w-full rounded-xl object-cover`}
          />
        </div>
      )}
      <label className="inline-flex w-full cursor-pointer items-center justify-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-semibold text-[#176b5b] neu-btn">
        <Upload size={14} />
        {uploading ? 'Mengunggah...' : 'Unggah foto dari perangkat'}
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          disabled={uploading}
          onChange={async (event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            setUploading(true);
            setError('');
            const result = await uploadSiteImage(file, folder);
            setUploading(false);
            if (result.ok) onChange(result.url);
            else setError(result.reason);
            event.target.value = '';
          }}
        />
      </label>
      <input
        type="url"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="atau tempel URL gambar"
        className="w-full px-4 py-2.5 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-xs text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
      />
      {error && <p className="text-[11px] text-[#c84b32]">{error}</p>}
    </div>
  );
}
