import { useState } from 'react';
import { ArrowLeft, Lock, Eye, EyeOff } from 'lucide-react';
import { signInAdmin } from '../services/siteData';

export default function AdminLoginScreen({ onLogin, onExit }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const result = await signInAdmin(email.trim(), password);
    setLoading(false);
    if (result.ok) {
      onLogin(result.user);
      return;
    }
    setError(
      result.reason === 'not-configured'
        ? 'Koneksi Supabase belum dikonfigurasi.'
        : 'Email atau kata sandi tidak sesuai, atau akun belum dikonfirmasi.'
    );
  };

  return (
    <div className="min-h-screen bg-[#F0F3F1] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-[2rem] bg-[#F0F3F1] neu-card p-8 sm:p-10">
        <div className="w-14 h-14 rounded-2xl bg-[#F0F3F1] neu-inset-sm flex items-center justify-center mx-auto mb-5 text-[#176b5b]">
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
              Email Akun Supabase
            </label>
            <input
              type="email"
              required
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@domain.ac.id"
              className="w-full px-4 py-3 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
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
                className="w-full pl-4 pr-11 py-3 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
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
            <div className="text-xs text-[#c84b32] font-medium px-3 py-2 rounded-xl bg-[#F0F3F1] neu-inset-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full bg-[#176b5b] text-[#F5F4F0] text-sm font-semibold hover:bg-[#125649] transition-colors shadow-[4px_6px_16px_rgba(23,107,91,0.28)]"
          >
            {loading ? 'Memeriksa akun...' : 'Masuk ke Dashboard'}
          </button>
        </form>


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
