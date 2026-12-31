// Dialog Konfirmasi Custom (pengganti window.confirm)
export default function ConfirmDialog({ open, title, description, confirmLabel = 'Hapus', onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#2C2B28]/40 backdrop-blur-[3px]"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-[#F0F3F1] p-6 sm:p-7 neu-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-semibold text-[#2C2B28] mb-2">{title}</h3>
        <p className="text-sm text-[#636058] leading-relaxed mb-6">{description}</p>
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-full text-xs font-medium text-[#636058] neu-btn"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-[#c84b32] hover:bg-[#ad3e27] transition-colors shadow-[4px_6px_14px_rgba(200,75,50,0.28)]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
