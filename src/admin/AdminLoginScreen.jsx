import { useState } from 'react';
import { ArrowLeft, Lock, Eye, EyeOff } from 'lucide-react';
import { ADMIN_DEMO_CREDENTIALS } from '../config/constants';

export default function AdminLoginScreen({ onLogin, onExit }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      username.trim() === ADMIN_DEMO_CREDENTIALS.username &&
      password === ADMIN_DEMO_CREDENTIALS.password
    ) {
      setError('');
      onLogin();
    } else {
      setError('Nama pengguna atau kata sandi tidak sesuai.');
    }
  };

  return (
    <div className="min-h-screen bg-[#E8E5DF] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-[2rem] bg-[#E8E5DF] neu-card p-8 sm:p-10">
        <div className="w-14 h-14 rounded-2xl bg-[#E8E5DF] neu-inset-sm flex items-center justify-center mx-auto mb-5 text-[#176b5b]">
          <Lock size={22} />
        </div>

        <h1 className="text-2xl font-semibold text-center text-[#2C2B28] tracking-tight mb-1.5">
          Panel Pengelola
        </h1>
        <p className="text-xs text-center text-[#636058] mb-7">
          PKM Center Universitas Ahmad Dahlan
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#2C2B28] mb-2">
              Nama Pengguna
            </label>
            <input
              type="text"
              required
              autoFocus
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="w-full px-4 py-3 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#2C2B28] mb-2">
              Kata Sandi
            </label>
            <div className="relative">
              <input
                type={showPass ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                className="w-full pl-4 pr-11 py-3 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
              />
              <button
                type="button"
                onClick={() => setShowPass((p) => !p)}
                aria-label="Tampilkan sandi"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#636058] hover:text-[#176b5b]"
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="text-xs text-[#c84b32] font-medium px-3 py-2 rounded-xl bg-[#E8E5DF] neu-inset-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-full bg-[#176b5b] text-[#F5F4F0] text-sm font-semibold hover:bg-[#125649] transition-colors shadow-[4px_6px_16px_rgba(23,107,91,0.28)]"
          >
            Masuk ke Dashboard
          </button>
        </form>

        <div className="mt-6 p-3.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm text-[11px] text-[#636058] leading-relaxed">
          <span className="font-semibold text-[#2C2B28]">Kredensial uji coba lokal:</span>{' '}
          pengguna <code className="font-semibold text-[#176b5b]">admin</code>, sandi{' '}
          <code className="font-semibold text-[#176b5b]">pkm2026</code>.
        </div>

        <button
          type="button"
          onClick={onExit}
          className="mt-6 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full text-xs font-medium text-[#636058] neu-btn"
        >
          <ArrowLeft size={14} />
          Kembali ke Halaman Utama
        </button>
      </div>
    </div>
  );
}
