import { useEffect, useState } from 'react';
import {
  MessageSquare,
  Layers,
  Trophy,
  Newspaper,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  LayoutDashboard,
  Search,
  Check,
  RotateCcw,
  ExternalLink,
  ShieldCheck,
  Image as ImageIcon,
  Upload,
  Cloud
} from 'lucide-react';
import ConfirmDialog from '../components/common/ConfirmDialog.jsx';
import DepartmentFormModal from './forms/DepartmentFormModal.jsx';
import CompetitionFormModal from './forms/CompetitionFormModal.jsx';
import ArticleFormModal from './forms/ArticleFormModal.jsx';
import { uploadSiteImage } from '../services/siteData';
import ImageUploadField from './components/ImageUploadField.jsx';

// Dashboard Utama Admin Terpisah
export default function AdminDashboard({
  departments,
  competitions,
  articles,
  feedbacks,
  hero,
  branding,
  about,
  databaseStatus,
  onSaveHero,
  onSaveBranding,
  onSaveAbout,
  onSaveDepartment,
  onDeleteDepartment,
  onSaveCompetition,
  onDeleteCompetition,
  onSaveArticle,
  onDeleteArticle,
  onDeleteArticleComment,
  onUpdateFeedbackStatus,
  onDeleteFeedback,
  onResetDefaults,
  onExitToSite,
  onLogout
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [feedbackFilter, setFeedbackFilter] = useState('Semua');

  const [deptModal, setDeptModal] = useState({ open: false, data: null });
  const [compModal, setCompModal] = useState({ open: false, data: null });
  const [artModal, setArtModal] = useState({ open: false, data: null });
  const [confirmState, setConfirmState] = useState({
    open: false,
    title: '',
    description: '',
    onConfirm: () => {}
  });
  const [toast, setToast] = useState('');
  const [heroDraft, setHeroDraft] = useState(hero);
  const [brandingDraft, setBrandingDraft] = useState(branding);
  const [aboutDraft, setAboutDraft] = useState(about);
  const [isUploadingHeroImage, setIsUploadingHeroImage] = useState(false);

  useEffect(() => {
    setHeroDraft(hero);
  }, [hero]);
  useEffect(() => {
    setBrandingDraft(branding);
  }, [branding]);
  useEffect(() => {
    setAboutDraft(about);
  }, [about]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const navTabs = [
    { id: 'overview', label: 'Ringkasan', icon: LayoutDashboard },
    { id: 'hero', label: 'Tampilan Hero', icon: ImageIcon },
    { id: 'about', label: 'Section Tentang', icon: Layers },
    { id: 'branding', label: 'Logo & Identitas', icon: ShieldCheck },
    { id: 'departments', label: 'Departemen', icon: Layers, count: departments.length },
    { id: 'competitions', label: 'Perlombaan', icon: Trophy, count: competitions.length },
    { id: 'articles', label: 'Berita & Prestasi', icon: Newspaper, count: articles.length },
    {
      id: 'feedbacks',
      label: 'Saran & Komentar',
      icon: MessageSquare,
      count: feedbacks.filter((f) => f.status === 'Baru').length || feedbacks.length
    }
  ];

  const query = searchQuery.toLowerCase().trim();

  const filteredDepartments = departments.filter(
    (d) =>
      d.name.toLowerCase().includes(query) ||
      d.shortDesc.toLowerCase().includes(query)
  );

  const filteredCompetitions = competitions.filter(
    (c) =>
      c.title.toLowerCase().includes(query) ||
      c.fullName.toLowerCase().includes(query) ||
      c.departmentName.toLowerCase().includes(query)
  );

  const filteredArticles = articles.filter(
    (a) =>
      a.title.toLowerCase().includes(query) ||
      a.category.toLowerCase().includes(query)
  );

  const filteredFeedbacks = feedbacks.filter((f) => {
    const matchStatus = feedbackFilter === 'Semua' || f.status === feedbackFilter;
    const matchQuery =
      !query ||
      f.name.toLowerCase().includes(query) ||
      f.message.toLowerCase().includes(query);
    return matchStatus && matchQuery;
  });

  const openConfirmDelete = (title, description, action) => {
    setConfirmState({
      open: true,
      title,
      description,
      onConfirm: () => {
        action();
        setConfirmState((prev) => ({ ...prev, open: false }));
      }
    });
  };

  const newFeedbackCount = feedbacks.filter((f) => f.status === 'Baru').length;

  return (
    <div className="min-h-screen bg-[#F0F3F1] text-[#2C2B28]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Topbar Admin */}
        <header className="rounded-3xl bg-[#F0F3F1] neu-card px-5 py-4 flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#F0F3F1] neu-inset-sm flex items-center justify-center text-[#176b5b]">
              <ShieldCheck size={19} />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-semibold tracking-tight leading-none">
                Admin PKM Center UAD
              </h1>
              <p className="text-[11px] text-[#636058] mt-1">
                Pengelolaan konten terpisah ·{' '}
                {databaseStatus === 'connected'
                  ? 'Terhubung ke Supabase'
                  : databaseStatus === 'checking'
                    ? 'Memeriksa database'
                    : databaseStatus === 'local'
                      ? 'Mode penyimpanan lokal'
                      : 'Database belum siap'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onExitToSite}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-[#176b5b] neu-btn"
            >
              <ExternalLink size={13} />
              Lihat Situs
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-[#c84b32] neu-btn"
            >
              <LogOut size={13} />
              Keluar
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar Navigasi Admin */}
          <aside className="lg:col-span-3 rounded-3xl bg-[#F0F3F1] neu-card p-3 sm:p-4">
            <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0">
              {navTabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      setSearchQuery('');
                    }}
                    className={`shrink-0 lg:w-full flex items-center justify-between gap-3 px-4 py-3 rounded-2xl text-xs font-semibold transition-all ${
                      active
                        ? 'bg-[#176b5b] text-[#F5F4F0] shadow-[3px_5px_12px_rgba(23,107,91,0.22)]'
                        : 'text-[#636058] hover:text-[#176b5b]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon size={15} />
                      {tab.label}
                    </span>
                    {typeof tab.count === 'number' && (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] ${
                          active
                            ? 'bg-white/20 text-white'
                            : 'bg-[#F0F3F1] neu-inset-sm text-[#176b5b]'
                        }`}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="hidden lg:block mt-6 pt-5 border-t border-[#D3CFC7] px-2">
              <button
                type="button"
                onClick={() =>
                  openConfirmDelete(
                    'Pulihkan Data Awal?',
                    'Semua perubahan departemen, lomba, artikel, dan masukan lokal akan dikembalikan ke data awal.',
                    () => {
                      onResetDefaults();
                      showToast('Data awal dipulihkan.');
                    }
                  )
                }
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl text-[11px] font-medium text-[#636058] neu-btn"
              >
                <RotateCcw size={13} />
                Pulihkan Data Awal
              </button>
            </div>
          </aside>

          {/* Konten Utama Admin */}
          <main className="lg:col-span-9 space-y-6">
            {toast && (
              <div className="px-4 py-3 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-xs font-semibold text-[#176b5b] flex items-center gap-2">
                <Check size={14} />
                {toast}
              </div>
            )}

            {/* TAB: RINGKASAN */}
            {activeTab === 'overview' && (
              <>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'Departemen', value: departments.length, icon: Layers, accent: 'text-[#176b5b]' },
                    { label: 'Perlombaan', value: competitions.length, icon: Trophy, accent: 'text-[#c84b32]' },
                    { label: 'Artikel', value: articles.length, icon: Newspaper, accent: 'text-[#176b5b]' },
                    { label: 'Masukan Baru', value: newFeedbackCount, icon: MessageSquare, accent: 'text-[#c84b32]' }
                  ].map((stat) => {
                    const Icon = stat.icon;
                    return (
                      <div key={stat.label} className="rounded-3xl bg-[#F0F3F1] neu-card p-5">
                        <div className="w-9 h-9 rounded-xl bg-[#F0F3F1] neu-inset-sm flex items-center justify-center mb-3">
                          <Icon size={17} className={stat.accent} />
                        </div>
                        <div className={`text-3xl font-semibold ${stat.accent}`}>
                          {stat.value}
                        </div>
                        <div className="text-xs text-[#636058] mt-1 font-medium">{stat.label}</div>
                      </div>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="rounded-3xl bg-[#F0F3F1] neu-card p-6">
                    <h2 className="text-base font-semibold text-[#2C2B28] mb-4">
                      Aksi Cepat
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('departments');
                          setDeptModal({ open: true, data: null });
                        }}
                        className="flex items-center gap-2 px-4 py-3 rounded-2xl text-xs font-semibold text-[#2C2B28] neu-btn"
                      >
                        <Plus size={14} className="text-[#176b5b]" />
                        Departemen Baru
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('competitions');
                          setCompModal({ open: true, data: null });
                        }}
                        className="flex items-center gap-2 px-4 py-3 rounded-2xl text-xs font-semibold text-[#2C2B28] neu-btn"
                      >
                        <Plus size={14} className="text-[#f26b4f]" />
                        Lomba Baru
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTab('articles');
                          setArtModal({ open: true, data: null });
                        }}
                        className="flex items-center gap-2 px-4 py-3 rounded-2xl text-xs font-semibold text-[#2C2B28] neu-btn"
                      >
                        <Plus size={14} className="text-[#176b5b]" />
                        Artikel Baru
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('feedbacks')}
                        className="flex items-center gap-2 px-4 py-3 rounded-2xl text-xs font-semibold text-[#2C2B28] neu-btn"
                      >
                        <MessageSquare size={14} className="text-[#f26b4f]" />
                        Tinjau Masukan
                      </button>
                    </div>
                  </div>

                  <div className="rounded-3xl bg-[#F0F3F1] neu-card p-6">
                    <h2 className="text-base font-semibold text-[#2C2B28] mb-4">
                      Masukan Terbaru
                    </h2>
                    <div className="space-y-3">
                      {feedbacks.slice(0, 3).map((fb) => (
                        <div key={fb.id} className="p-3.5 rounded-2xl bg-[#F0F3F1] neu-inset-sm">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="font-semibold text-[#2C2B28]">{fb.name}</span>
                            <span className="text-[10px] font-semibold text-[#176b5b]">
                              {fb.status}
                            </span>
                          </div>
                          <p className="text-xs text-[#636058] line-clamp-2">{fb.message}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* TAB: HERO */}
            {activeTab === 'hero' && (
              <div className="rounded-3xl bg-[#F0F3F1] neu-card p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-[#2C2B28]">Edit Tampilan Hero</h2>
                    <p className="text-xs text-[#636058] mt-0.5">
                      Ubah gambar latar, teks utama, deskripsi, dan tombol pada bagian pertama situs.
                    </p>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-semibold ${
                    databaseStatus === 'connected'
                      ? 'text-[#176b5b] bg-[#F0F3F1] neu-inset-sm'
                      : 'text-[#c84b32] bg-[#F0F3F1] neu-inset-sm'
                  }`}>
                    <Cloud size={12} />
                    {databaseStatus === 'connected' ? 'Tersinkron Supabase' : 'Belum tersinkron'}
                  </span>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                  <div className="xl:col-span-7 space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
                        Label Atas
                      </label>
                      <input
                        type="text"
                        value={heroDraft.badge}
                        onChange={(e) => setHeroDraft((prev) => ({ ...prev, badge: e.target.value }))}
                        className="w-full px-4 py-3 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
                        Judul Utama
                      </label>
                      <textarea
                        rows={3}
                        value={heroDraft.headline}
                        onChange={(e) => setHeroDraft((prev) => ({ ...prev, headline: e.target.value }))}
                        className="w-full px-4 py-3 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
                        Deskripsi
                      </label>
                      <textarea
                        rows={4}
                        value={heroDraft.description}
                        onChange={(e) => setHeroDraft((prev) => ({ ...prev, description: e.target.value }))}
                        className="w-full px-4 py-3 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
                          Teks Tombol Utama
                        </label>
                        <input
                          type="text"
                          value={heroDraft.primaryButtonText}
                          onChange={(e) => setHeroDraft((prev) => ({ ...prev, primaryButtonText: e.target.value }))}
                          className="w-full px-4 py-3 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
                          Teks Tombol Kedua
                        </label>
                        <input
                          type="text"
                          value={heroDraft.secondaryButtonText}
                          onChange={(e) => setHeroDraft((prev) => ({ ...prev, secondaryButtonText: e.target.value }))}
                          className="w-full px-4 py-3 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="xl:col-span-5 space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#2C2B28] mb-1.5">
                        Gambar Latar
                      </label>
                      <div className="p-2 rounded-2xl bg-[#F0F3F1] neu-inset-sm mb-3">
                        <img
                          src={heroDraft.image}
                          alt="Pratinjau hero"
                          className="w-full aspect-[16/10] rounded-xl object-cover"
                        />
                      </div>

                      <label className="inline-flex w-full cursor-pointer items-center justify-center gap-2 px-4 py-3 rounded-2xl text-xs font-semibold text-[#176b5b] neu-btn">
                        <Upload size={14} />
                        {isUploadingHeroImage ? 'Mengunggah gambar...' : 'Unggah Gambar ke Supabase'}
                        <input
                          type="file"
                          accept="image/png,image/jpeg,image/webp"
                          className="hidden"
                          disabled={isUploadingHeroImage}
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            setIsUploadingHeroImage(true);
                            const result = await uploadSiteImage(file);
                            setIsUploadingHeroImage(false);
                            if (result.ok) {
                              setHeroDraft((prev) => ({ ...prev, image: result.url }));
                              showToast('Gambar berhasil diunggah.');
                            } else {
                              showToast(`Unggah gagal: ${result.reason}`);
                            }
                            e.target.value = '';
                          }}
                        />
                      </label>

                      <label className="block text-[11px] text-[#636058] mt-3 mb-1.5">
                        atau gunakan URL gambar
                      </label>
                      <input
                        type="url"
                        value={heroDraft.image}
                        onChange={(e) => setHeroDraft((prev) => ({ ...prev, image: e.target.value }))}
                        className="w-full px-4 py-3 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-xs focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-6 mt-6 border-t border-[#D3CFC7]">
                  <button
                    type="button"
                    onClick={() => setHeroDraft(hero)}
                    className="px-5 py-2.5 rounded-full text-xs font-medium text-[#636058] neu-btn"
                  >
                    Batalkan
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!heroDraft.headline.trim() || !heroDraft.description.trim()) return;
                      onSaveHero({
                        ...heroDraft,
                        headline: heroDraft.headline.trim(),
                        description: heroDraft.description.trim(),
                        badge: heroDraft.badge.trim(),
                        image: heroDraft.image.trim()
                      });
                      showToast('Tampilan hero diperbarui.');
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#176b5b] text-[#F5F4F0] text-xs font-semibold hover:bg-[#125649] transition-colors"
                  >
                    Simpan Tampilan Hero
                  </button>
                </div>
              </div>
            )}

            {/* TAB: BRANDING */}
            {activeTab === 'branding' && (
              <div className="rounded-3xl bg-[#F0F3F1] neu-card p-5 sm:p-7">
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-[#2C2B28]">Logo & Identitas Situs</h2>
                  <p className="text-xs text-[#636058] mt-0.5">
                    Atur logo navigasi, nama singkat, keterangan navbar, dan ikon tab browser.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">Nama pada Navbar</label>
                      <input
                        type="text"
                        value={brandingDraft.navTitle}
                        onChange={(e) => setBrandingDraft((prev) => ({ ...prev, navTitle: e.target.value }))}
                        className="w-full px-4 py-3 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">Keterangan pada Navbar</label>
                      <input
                        type="text"
                        value={brandingDraft.navSubtitle}
                        onChange={(e) => setBrandingDraft((prev) => ({ ...prev, navSubtitle: e.target.value }))}
                        className="w-full px-4 py-3 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm"
                      />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <ImageUploadField
                      label="Logo Navbar"
                      value={brandingDraft.navLogo}
                      onChange={(url) => setBrandingDraft((prev) => ({ ...prev, navLogo: url }))}
                      folder="branding"
                      previewClassName="aspect-square max-h-28"
                    />
                    <ImageUploadField
                      label="Ikon Web / Favicon"
                      value={brandingDraft.favicon}
                      onChange={(url) => setBrandingDraft((prev) => ({ ...prev, favicon: url }))}
                      folder="branding"
                      previewClassName="aspect-square max-h-20"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-6 mt-6 border-t border-[#D3CFC7]">
                  <button type="button" onClick={() => setBrandingDraft(branding)} className="px-5 py-2.5 rounded-full text-xs neu-btn">
                    Batalkan
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSaveBranding({
                        navTitle: brandingDraft.navTitle.trim(),
                        navSubtitle: brandingDraft.navSubtitle.trim(),
                        navLogo: brandingDraft.navLogo.trim(),
                        favicon: brandingDraft.favicon.trim()
                      });
                      showToast('Identitas situs diperbarui.');
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#176b5b] text-white text-xs font-semibold"
                  >
                    Simpan Identitas
                  </button>
                </div>
              </div>
            )}

            {/* TAB: TENTANG */}
            {activeTab === 'about' && (
              <div className="rounded-3xl bg-[#F0F3F1] neu-card p-5 sm:p-7">
                <div className="mb-6">
                  <h2 className="text-xl font-semibold text-[#2C2B28]">Edit Section Tentang</h2>
                  <p className="text-xs text-[#636058] mt-0.5">
                    Perbarui foto, penjelasan, dan tautan media sosial.
                  </p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                  <div className="lg:col-span-7 space-y-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">Label kecil</label>
                      <input type="text" value={aboutDraft.badge} onChange={(e) => setAboutDraft((prev) => ({ ...prev, badge: e.target.value }))} className="w-full px-4 py-3 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">Judul section</label>
                      <textarea rows={3} value={aboutDraft.headline} onChange={(e) => setAboutDraft((prev) => ({ ...prev, headline: e.target.value }))} className="w-full px-4 py-3 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">Paragraf pertama</label>
                      <textarea rows={3} value={aboutDraft.paragraphOne} onChange={(e) => setAboutDraft((prev) => ({ ...prev, paragraphOne: e.target.value }))} className="w-full px-4 py-3 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">Paragraf kedua</label>
                      <textarea rows={3} value={aboutDraft.paragraphTwo} onChange={(e) => setAboutDraft((prev) => ({ ...prev, paragraphTwo: e.target.value }))} className="w-full px-4 py-3 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm" />
                    </div>
                  </div>
                  <div className="lg:col-span-5 space-y-4">
                    <ImageUploadField
                      label="Foto Section Tentang"
                      value={aboutDraft.image}
                      onChange={(url) => setAboutDraft((prev) => ({ ...prev, image: url }))}
                      folder="about"
                      previewClassName="aspect-[4/3]"
                    />
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">Keterangan foto</label>
                      <input type="text" value={aboutDraft.imageCaption} onChange={(e) => setAboutDraft((prev) => ({ ...prev, imageCaption: e.target.value }))} className="w-full px-4 py-3 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm" />
                    </div>
                    <div className="space-y-3 pt-2">
                      <h3 className="text-xs font-semibold text-[#2C2B28]">Tautan media sosial</h3>
                      {[
                        ['youtube', 'YouTube'],
                        ['instagram', 'Instagram'],
                        ['tiktok', 'TikTok']
                      ].map(([key, label]) => (
                        <div key={key}>
                          <label className="block text-[11px] text-[#514E47] mb-1">{label}</label>
                          <input
                            type="url"
                            value={aboutDraft.socialLinks?.[key] || ''}
                            onChange={(e) => setAboutDraft((prev) => ({
                              ...prev,
                              socialLinks: { ...prev.socialLinks, [key]: e.target.value }
                            }))}
                            placeholder={`URL akun ${label}`}
                            className="w-full px-4 py-2.5 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-xs"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex justify-end gap-3 pt-6 mt-6 border-t border-[#D3CFC7]">
                  <button type="button" onClick={() => setAboutDraft(about)} className="px-5 py-2.5 rounded-full text-xs neu-btn">Batalkan</button>
                  <button type="button" onClick={() => { onSaveAbout(aboutDraft); showToast('Section tentang diperbarui.'); }} className="px-6 py-2.5 rounded-full bg-[#176b5b] text-white text-xs font-semibold">
                    Simpan Section Tentang
                  </button>
                </div>
              </div>
            )}

            {/* TAB: DEPARTEMEN */}
            {activeTab === 'departments' && (
              <div className="rounded-3xl bg-[#F0F3F1] neu-card p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-[#2C2B28]">Kelola Departemen</h2>
                    <p className="text-xs text-[#636058] mt-0.5">
                      Perbarui foto thumbnail, deskripsi, pengurus, dan lomba naungan.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDeptModal({ open: true, data: null })}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#176b5b] text-[#F5F4F0] text-xs font-semibold hover:bg-[#125649] transition-colors"
                  >
                    <Plus size={14} />
                    Tambah Departemen
                  </button>
                </div>

                <div className="relative mb-5">
                  <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#636058]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari nama departemen..."
                    className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
                  />
                </div>

                <div className="space-y-3.5">
                  {filteredDepartments.map((dept) => (
                    <div
                      key={dept.id}
                      className="rounded-2xl p-3.5 sm:p-4 bg-[#F0F3F1] neu-inset-sm flex flex-col sm:flex-row sm:items-center gap-4"
                    >
                      <img
                        src={dept.thumbnail}
                        alt={dept.name}
                        className="w-full sm:w-28 h-24 sm:h-20 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="text-sm font-semibold text-[#2C2B28]">{dept.name}</h3>
                          <span className="text-[10px] font-semibold text-[#176b5b]">
                            {dept.badge}
                          </span>
                        </div>
                        <p className="text-xs text-[#636058] line-clamp-2">{dept.shortDesc}</p>
                        <p className="text-[11px] text-[#636058] mt-1.5">
                          {dept.members.length} pengurus · {dept.competitionIds.length} lomba tertaut
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setDeptModal({ open: true, data: dept })}
                          className="w-9 h-9 rounded-full neu-btn-circle flex items-center justify-center text-[#176b5b]"
                          aria-label={`Ubah ${dept.name}`}
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            openConfirmDelete(
                              'Hapus Departemen?',
                              `Departemen "${dept.name}" akan dihapus dari halaman publik.`,
                              () => {
                                onDeleteDepartment(dept.id);
                                showToast('Departemen dihapus.');
                              }
                            )
                          }
                          className="w-9 h-9 rounded-full neu-btn-circle flex items-center justify-center text-[#c84b32]"
                          aria-label={`Hapus ${dept.name}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: PERLOMBAAN */}
            {activeTab === 'competitions' && (
              <div className="rounded-3xl bg-[#F0F3F1] neu-card p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-[#2C2B28]">Kelola Perlombaan</h2>
                    <p className="text-xs text-[#636058] mt-0.5">
                      Atur daftar kompetisi, persyaratan, skema bidang, dan jadwal tahapan.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCompModal({ open: true, data: null })}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#176b5b] text-[#F5F4F0] text-xs font-semibold hover:bg-[#125649] transition-colors"
                  >
                    <Plus size={14} />
                    Tambah Lomba
                  </button>
                </div>

                <div className="relative mb-5">
                  <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#636058]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari nama perlombaan..."
                    className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
                  />
                </div>

                <div className="space-y-3.5">
                  {filteredCompetitions.map((comp) => (
                    <div
                      key={comp.id}
                      className="rounded-2xl p-3.5 sm:p-4 bg-[#F0F3F1] neu-inset-sm flex flex-col sm:flex-row sm:items-center gap-4"
                    >
                      <img
                        src={comp.image}
                        alt={comp.fullName}
                        className="w-full sm:w-28 h-24 sm:h-20 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="text-sm font-semibold text-[#2C2B28]">{comp.title}</h3>
                          <span className="text-[10px] font-semibold text-[#c84b32]">
                            {comp.departmentName}
                          </span>
                        </div>
                        <p className="text-xs text-[#176b5b] font-medium mb-1">{comp.fullName}</p>
                        <p className="text-xs text-[#636058] line-clamp-1">{comp.summary}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setCompModal({ open: true, data: comp })}
                          className="w-9 h-9 rounded-full neu-btn-circle flex items-center justify-center text-[#176b5b]"
                          aria-label={`Ubah ${comp.title}`}
                        >
                          <Pencil size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            openConfirmDelete(
                              'Hapus Perlombaan?',
                              `Perlombaan "${comp.title}" akan dihapus dari daftar publik.`,
                              () => {
                                onDeleteCompetition(comp.id);
                                showToast('Perlombaan dihapus.');
                              }
                            )
                          }
                          className="w-9 h-9 rounded-full neu-btn-circle flex items-center justify-center text-[#c84b32]"
                          aria-label={`Hapus ${comp.title}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: BERITA & PRESTASI */}
            {activeTab === 'articles' && (
              <div className="rounded-3xl bg-[#F0F3F1] neu-card p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-[#2C2B28]">
                      Kelola Berita & Prestasi
                    </h2>
                    <p className="text-xs text-[#636058] mt-0.5">
                      Publikasikan artikel kegiatan atau capaian serta kelola komentar masuk.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setArtModal({ open: true, data: null })}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#176b5b] text-[#F5F4F0] text-xs font-semibold hover:bg-[#125649] transition-colors"
                  >
                    <Plus size={14} />
                    Terbitkan Artikel
                  </button>
                </div>

                <div className="relative mb-5">
                  <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#636058]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari judul atau kategori..."
                    className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-sm text-[#2C2B28] focus:outline-none focus:ring-2 focus:ring-[#176b5b]/25"
                  />
                </div>

                <div className="space-y-4">
                  {filteredArticles.map((art) => (
                    <div key={art.id} className="rounded-2xl p-4 bg-[#F0F3F1] neu-inset-sm space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                        <img
                          src={art.image}
                          alt={art.title}
                          className="w-full sm:w-28 h-24 sm:h-20 rounded-xl object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="text-[10px] font-semibold uppercase tracking-wide text-[#176b5b]">
                              {art.category}
                            </span>
                            <span className="text-[11px] text-[#636058]">{art.date}</span>
                          </div>
                          <h3 className="text-sm font-semibold text-[#2C2B28] leading-snug">
                            {art.title}
                          </h3>
                          <p className="text-[11px] text-[#636058] mt-1">
                            {art.author} · {art.comments.length} komentar
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setArtModal({ open: true, data: art })}
                            className="w-9 h-9 rounded-full neu-btn-circle flex items-center justify-center text-[#176b5b]"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              openConfirmDelete(
                                'Hapus Artikel?',
                                `Artikel "${art.title}" beserta komentarnya akan dihapus.`,
                                () => {
                                  onDeleteArticle(art.id);
                                  showToast('Artikel dihapus.');
                                }
                              )
                            }
                            className="w-9 h-9 rounded-full neu-btn-circle flex items-center justify-center text-[#c84b32]"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      {art.comments.length > 0 && (
                        <div className="pt-3 border-t border-[#D3CFC7] space-y-2">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#636058]">
                            Moderasi Komentar
                          </p>
                          {art.comments.map((cm) => (
                            <div
                              key={cm.id}
                              className="flex items-start justify-between gap-3 text-xs pl-3 border-l-2 border-[#176b5b]/35"
                            >
                              <div>
                                <span className="font-semibold text-[#2C2B28]">{cm.name}: </span>
                                <span className="text-[#636058]">{cm.text}</span>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  onDeleteArticleComment(art.id, cm.id);
                                  showToast('Komentar dihapus.');
                                }}
                                className="text-[#c84b32] hover:opacity-75 shrink-0"
                                aria-label="Hapus komentar"
                              >
                                <Trash2 size={13} />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: SARAN & KOMENTAR */}
            {activeTab === 'feedbacks' && (
              <div className="rounded-3xl bg-[#F0F3F1] neu-card p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div>
                    <h2 className="text-xl font-semibold text-[#2C2B28]">
                      Kelola Saran & Komentar
                    </h2>
                    <p className="text-xs text-[#636058] mt-0.5">
                      Tinjau aspirasi mahasiswa yang masuk melalui halaman utama.
                    </p>
                  </div>
                  <div className="flex gap-1.5 p-1 rounded-full bg-[#F0F3F1] neu-inset-sm">
                    {['Semua', 'Baru', 'Ditinjau'].map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setFeedbackFilter(status)}
                        className={`px-3.5 py-1 rounded-full text-xs font-medium transition-all ${
                          feedbackFilter === status
                            ? 'bg-[#176b5b] text-[#F5F4F0]'
                            : 'text-[#636058] hover:text-[#176b5b]'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3.5">
                  {filteredFeedbacks.length === 0 ? (
                    <div className="p-8 rounded-2xl bg-[#F0F3F1] neu-inset-sm text-center text-xs text-[#636058]">
                      Tidak ada masukan sesuai filter.
                    </div>
                  ) : (
                    filteredFeedbacks.map((fb) => (
                      <div key={fb.id} className="rounded-2xl p-4 sm:p-5 bg-[#F0F3F1] neu-inset-sm">
                        <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-semibold text-[#2C2B28]">
                                {fb.name}
                              </span>
                              <span className="text-[10px] font-semibold text-[#c84b32]">
                                {fb.category}
                              </span>
                              <span className="text-[10px] font-semibold text-[#176b5b]">
                                · {fb.status}
                              </span>
                            </div>
                            <div className="text-[11px] text-[#636058] mt-0.5">
                              {fb.createdAt}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {fb.status !== 'Ditinjau' && (
                              <button
                                type="button"
                                onClick={() => {
                                  onUpdateFeedbackStatus(fb.id, 'Ditinjau');
                                  showToast('Ditandai telah ditinjau.');
                                }}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-semibold text-[#176b5b] neu-btn"
                              >
                                <Check size={12} />
                                Tandai Ditinjau
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() =>
                                openConfirmDelete(
                                  'Hapus Masukan?',
                                  `Masukan dari "${fb.name}" akan dihapus permanen.`,
                                  () => {
                                    onDeleteFeedback(fb.id);
                                    showToast('Masukan dihapus.');
                                  }
                                )
                              }
                              className="w-8 h-8 rounded-full neu-btn-circle flex items-center justify-center text-[#c84b32]"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                        <p className="text-sm text-[#2C2B28]/85 leading-relaxed">{fb.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Modal Form Admin */}
      {deptModal.open && (
        <DepartmentFormModal
          initial={deptModal.data}
          competitions={competitions}
          onClose={() => setDeptModal({ open: false, data: null })}
          onSave={(payload) => {
            onSaveDepartment(payload);
            setDeptModal({ open: false, data: null });
            showToast('Departemen tersimpan.');
          }}
        />
      )}

      {compModal.open && (
        <CompetitionFormModal
          initial={compModal.data}
          departments={departments}
          onClose={() => setCompModal({ open: false, data: null })}
          onSave={(payload) => {
            onSaveCompetition(payload);
            setCompModal({ open: false, data: null });
            showToast('Perlombaan tersimpan.');
          }}
        />
      )}

      {artModal.open && (
        <ArticleFormModal
          initial={artModal.data}
          onClose={() => setArtModal({ open: false, data: null })}
          onSave={(payload) => {
            onSaveArticle(payload);
            setArtModal({ open: false, data: null });
            showToast('Artikel tersimpan.');
          }}
        />
      )}

      <ConfirmDialog
        open={confirmState.open}
        title={confirmState.title}
        description={confirmState.description}
        onConfirm={confirmState.onConfirm}
        onCancel={() => setConfirmState((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}
