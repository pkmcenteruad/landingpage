import { useState, useEffect, useCallback } from 'react';
import { STORAGE_KEYS, DEFAULT_HERO, DEFAULT_BRANDING, DEFAULT_ABOUT } from './config/constants';
import { DEFAULT_DEPARTMENTS } from './data/departments';
import { DEFAULT_COMPETITIONS } from './data/competitions';
import { DEFAULT_ARTICLES } from './data/articles';
import { DEFAULT_FEEDBACK } from './data/feedbacks';
import { loadSiteData, saveSiteData, subscribeSiteData, getAdminSession, signOutAdmin } from './services/siteData';
import { loadStorage, saveStorage } from './utils/storage';
import Navbar from './components/layout/Navbar.jsx';
import CompetitionModal from './components/modals/CompetitionModal.jsx';
import HeroSection from './sections/HeroSection.jsx';
import AboutSection from './sections/AboutSection.jsx';
import DepartmentsSection from './sections/DepartmentsSection.jsx';
import CompetitionsSection from './sections/CompetitionsSection.jsx';
import NewsSection from './sections/NewsSection.jsx';
import FeedbackSection from './sections/FeedbackSection.jsx';
import DepartmentDetailView from './pages/DepartmentDetailView.jsx';
import ArticleDetailView from './pages/ArticleDetailView.jsx';
import AdminLoginScreen from './admin/AdminLoginScreen.jsx';
import AdminDashboard from './admin/AdminDashboard.jsx';
import Footer from './components/layout/Footer.jsx';

export default function App() {
  const [departments, setDepartments] = useState(() =>
    loadStorage(STORAGE_KEYS.departments, DEFAULT_DEPARTMENTS)
  );
  const [competitions, setCompetitions] = useState(() =>
    loadStorage(STORAGE_KEYS.competitions, DEFAULT_COMPETITIONS)
  );
  const [articles, setArticles] = useState(() =>
    loadStorage(STORAGE_KEYS.articles, DEFAULT_ARTICLES)
  );
  const [feedbacks, setFeedbacks] = useState(() =>
    loadStorage(STORAGE_KEYS.feedbacks, DEFAULT_FEEDBACK)
  );
  const [hero, setHero] = useState(() =>
    loadStorage('pkm_uad_hero_v1', DEFAULT_HERO)
  );
  const [branding, setBranding] = useState(() =>
    loadStorage('pkm_uad_branding_v1', DEFAULT_BRANDING)
  );
  const [about, setAbout] = useState(() =>
    loadStorage('pkm_uad_about_v1', DEFAULT_ABOUT)
  );
  const [databaseStatus, setDatabaseStatus] = useState('checking');
  const [isContentLoaded, setIsContentLoaded] = useState(false);

  // Navigasi publik
  const [activeSection, setActiveSection] = useState('beranda');
  const [selectedDepartmentId, setSelectedDepartmentId] = useState(null);
  const [selectedCompetition, setSelectedCompetition] = useState(null);
  const [selectedArticleId, setSelectedArticleId] = useState(null);

  // Mode Admin terpisah (tersembunyi dari landing page)
  const [isAdminRoute, setIsAdminRoute] = useState(
    () => typeof window !== 'undefined' && window.location.hash === '#admin'
  );
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() =>
    loadStorage(STORAGE_KEYS.adminAuth, false)
  );

  useEffect(() => {
    let active = true;
    getAdminSession().then((user) => {
      if (active && user) setIsAdminAuthenticated(true);
      if (active && !user) setIsAdminAuthenticated(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const openAdminMode = useCallback(() => {
    setIsAdminRoute(true);
    try {
      window.location.hash = 'admin';
    } catch {
      // Abaikan jika sandbox membatasi hash
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const exitAdminMode = useCallback(() => {
    setIsAdminRoute(false);
    try {
      if (window.location.hash === '#admin') {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } catch {
      // Abaikan
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  // Dengarkan hash URL `#admin` dan pintasan keyboard tersembunyi Ctrl/Cmd + Shift + A
  useEffect(() => {
    const onHashChange = () => {
      setIsAdminRoute(window.location.hash === '#admin');
    };
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        openAdminMode();
      }
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [openAdminMode]);

  // Simpan perubahan ke localStorage
  useEffect(() => saveStorage(STORAGE_KEYS.departments, departments), [departments]);
  useEffect(() => saveStorage(STORAGE_KEYS.competitions, competitions), [competitions]);
  useEffect(() => saveStorage(STORAGE_KEYS.articles, articles), [articles]);
  useEffect(() => saveStorage(STORAGE_KEYS.feedbacks, feedbacks), [feedbacks]);
  useEffect(() => saveStorage(STORAGE_KEYS.adminAuth, isAdminAuthenticated), [isAdminAuthenticated]);
  useEffect(() => saveStorage('pkm_uad_hero_v1', hero), [hero]);
  useEffect(() => saveStorage('pkm_uad_branding_v1', branding), [branding]);
  useEffect(() => saveStorage('pkm_uad_about_v1', about), [about]);

  useEffect(() => {
    if (!branding.favicon) return;
    let link = document.querySelector('link[rel="icon"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = branding.favicon;
  }, [branding.favicon]);

  useEffect(() => {
    let active = true;

    const applyRemoteContent = (content) => {
      if (!content) return;
      if (content.departments) setDepartments(content.departments);
      if (content.competitions) setCompetitions(content.competitions);
      if (content.articles) setArticles(content.articles);
      if (content.feedbacks) setFeedbacks(content.feedbacks);
      if (content.hero) setHero({ ...DEFAULT_HERO, ...content.hero });
      if (content.branding) setBranding({ ...DEFAULT_BRANDING, ...content.branding });
      if (content.about) setAbout({ ...DEFAULT_ABOUT, ...content.about });
    };

    loadSiteData().then((result) => {
      if (!active) return;
      if (result.ok) {
        applyRemoteContent(result.data);
        setDatabaseStatus('connected');
      } else {
        setDatabaseStatus(result.reason === 'not-configured' ? 'local' : 'error');
      }
      setIsContentLoaded(true);
    });

    const channel = subscribeSiteData(applyRemoteContent);
    return () => {
      active = false;
      if (channel) channel.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!isContentLoaded) return;

    const timeoutId = setTimeout(async () => {
      const result = await saveSiteData({
        departments,
        competitions,
        articles,
        feedbacks,
        hero,
        branding,
        about
      });
      setDatabaseStatus(result.ok ? 'connected' : (result.reason === 'not-configured' ? 'local' : 'error'));
    }, 650);

    return () => clearTimeout(timeoutId);
  }, [departments, competitions, articles, feedbacks, hero, branding, about, isContentLoaded]);

  // Load Poppins & GSAP
  useEffect(() => {
    if (!document.getElementById('poppins-font')) {
      const link = document.createElement('link');
      link.id = 'poppins-font';
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap';
      document.head.appendChild(link);
    }

    const loadScript = (id, src) =>
      new Promise((resolve) => {
        if (document.getElementById(id)) {
          resolve();
          return;
        }
        const s = document.createElement('script');
        s.id = id;
        s.src = src;
        s.async = true;
        s.onload = resolve;
        s.onerror = resolve;
        document.body.appendChild(s);
      });

    loadScript(
      'gsap-cdn',
      'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js'
    ).then(() =>
      loadScript(
        'gsap-st-cdn',
        'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js'
      )
    );
  }, []);

  // Scroll spy navigasi publik
  useEffect(() => {
    if (isAdminRoute || selectedDepartmentId || selectedArticleId) return;
    const sectionIds = ['beranda', 'tentang', 'departemen', 'perlombaan', 'berita', 'saran'];
    const onScroll = () => {
      const scrollPos = window.scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isAdminRoute, selectedDepartmentId, selectedArticleId]);

  const handleNavigate = (sectionId) => {
    if (selectedDepartmentId || selectedArticleId) {
      setSelectedDepartmentId(null);
      setSelectedArticleId(null);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // CRUD Handlers untuk Admin
  const handleSaveDepartment = (payload) => {
    setCompetitions((prev) =>
      prev.map((competition) => {
        if (payload.competitionIds.includes(competition.id)) {
          return {
            ...competition,
            departmentId: payload.id,
            departmentName: payload.name
          };
        }
        return competition.departmentId === payload.id
          ? {
              ...competition,
              departmentId: '',
              departmentName: 'Belum Ditautkan'
            }
          : competition;
      })
    );

    setDepartments((prev) =>
      prev.map((department) =>
        department.id === payload.id
          ? payload
          : {
              ...department,
              competitionIds: department.competitionIds.filter(
                (competitionId) => payload.competitionIds.includes(competitionId) === false
              )
            }
      )
    );
  };

  const handleDeleteDepartment = (id) => {
    setDepartments((prev) => prev.filter((d) => d.id !== id));
    setCompetitions((prev) =>
      prev.map((competition) =>
        competition.departmentId === id
          ? {
              ...competition,
              departmentId: '',
              departmentName: 'Belum Ditautkan'
            }
          : competition
      )
    );
    if (selectedDepartmentId === id) setSelectedDepartmentId(null);
  };

  const handleSaveCompetition = (payload) => {
    setCompetitions((prev) => {
      const exists = prev.some((c) => c.id === payload.id);
      return exists ? prev.map((c) => (c.id === payload.id ? payload : c)) : [...prev, payload];
    });

    setDepartments((prev) =>
      prev.map((department) => {
        const withoutPayload = department.competitionIds.filter(
          (competitionId) => competitionId !== payload.id
        );
        if (department.id === payload.departmentId) {
          return {
            ...department,
            competitionIds: withoutPayload.includes(payload.id)
              ? withoutPayload
              : [...withoutPayload, payload.id]
          };
        }
        return { ...department, competitionIds: withoutPayload };
      })
    );
  };

  const handleDeleteCompetition = (id) => {
    setCompetitions((prev) => prev.filter((c) => c.id !== id));
    setDepartments((prev) =>
      prev.map((d) => ({
        ...d,
        competitionIds: d.competitionIds.filter((cid) => cid !== id)
      }))
    );
  };

  const handleSaveArticle = (payload) => {
    setArticles((prev) => {
      const exists = prev.some((a) => a.id === payload.id);
      return exists
        ? prev.map((a) => (a.id === payload.id ? payload : a))
        : [payload, ...prev];
    });
  };

  const handleDeleteArticle = (id) => {
    setArticles((prev) => prev.filter((a) => a.id !== id));
    if (selectedArticleId === id) setSelectedArticleId(null);
  };

  const handleAddArticleComment = (articleId, comment) => {
    setArticles((prev) =>
      prev.map((a) =>
        a.id === articleId
          ? { ...a, comments: [...(Array.isArray(a.comments) ? a.comments : []), comment] }
          : a
      )
    );
  };

  const handleDeleteArticleComment = (articleId, commentId) => {
    setArticles((prev) =>
      prev.map((a) =>
        a.id === articleId
          ? { ...a, comments: a.comments.filter((c) => c.id !== commentId) }
          : a
      )
    );
  };

  const handleAddFeedback = (feedback) => {
    setFeedbacks((prev) => [feedback, ...prev]);
  };

  const handleUpdateFeedbackStatus = (id, status) => {
    setFeedbacks((prev) =>
      prev.map((f) => (f.id === id ? { ...f, status } : f))
    );
  };

  const handleDeleteFeedback = (id) => {
    setFeedbacks((prev) => prev.filter((f) => f.id !== id));
  };

  const handleResetDefaults = () => {
    setDepartments(DEFAULT_DEPARTMENTS);
    setCompetitions(DEFAULT_COMPETITIONS);
    setArticles(DEFAULT_ARTICLES);
    setFeedbacks(DEFAULT_FEEDBACK);
    setSelectedDepartmentId(null);
    setSelectedArticleId(null);
    setSelectedCompetition(null);
  };

  // Render Mode Admin sepenuhnya terpisah dari Landing Page
  if (isAdminRoute) {
    return (
      <div style={{ fontFamily: "'Poppins', sans-serif" }}>
        {isAdminAuthenticated ? (
          <AdminDashboard
            departments={departments}
            competitions={competitions}
            articles={articles}
            feedbacks={feedbacks}
            hero={hero}
            branding={branding}
            about={about}
            databaseStatus={databaseStatus}
            onSaveHero={setHero}
            onSaveBranding={setBranding}
            onSaveAbout={setAbout}
            onSaveDepartment={handleSaveDepartment}
            onDeleteDepartment={handleDeleteDepartment}
            onSaveCompetition={handleSaveCompetition}
            onDeleteCompetition={handleDeleteCompetition}
            onSaveArticle={handleSaveArticle}
            onDeleteArticle={handleDeleteArticle}
            onDeleteArticleComment={handleDeleteArticleComment}
            onUpdateFeedbackStatus={handleUpdateFeedbackStatus}
            onDeleteFeedback={handleDeleteFeedback}
            onResetDefaults={handleResetDefaults}
            onExitToSite={exitAdminMode}
            onLogout={() => {
              signOutAdmin();
              setIsAdminAuthenticated(false);
              exitAdminMode();
            }}
          />
        ) : (
          <AdminLoginScreen
            onLogin={() => setIsAdminAuthenticated(true)}
            onExit={exitAdminMode}
          />
        )}
      </div>
    );
  }

  const selectedDepartment =
    departments.find((d) => d.id === selectedDepartmentId) || null;
  const selectedArticle =
    articles.find((a) => a.id === selectedArticleId) || null;

  return (
    <div
      className="min-h-screen bg-[#F0F3F1] text-[#2C2B28] selection:bg-[#176b5b] selection:text-[#F5F4F0]"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        isSubPage={Boolean(selectedDepartment || selectedArticle)}
        branding={branding}
      />

      {selectedDepartment ? (
        <DepartmentDetailView
          department={selectedDepartment}
          competitions={competitions}
          onBack={() => {
            setSelectedDepartmentId(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSelectCompetition={(comp) => setSelectedCompetition(comp)}
        />
      ) : selectedArticle ? (
        <ArticleDetailView
          article={selectedArticle}
          onBack={() => {
            setSelectedArticleId(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onAddComment={handleAddArticleComment}
        />
      ) : (
        <main>
          <HeroSection
            hero={hero}
            onExplore={() => handleNavigate('perlombaan')}
            onAbout={() => handleNavigate('tentang')}
          />
          <AboutSection
            departmentCount={departments.length}
            competitionCount={competitions.length}
            about={about}
          />
          <DepartmentsSection
            departments={departments}
            onSelectDepartment={(dept) => {
              setSelectedDepartmentId(dept.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
          <CompetitionsSection
            competitions={competitions}
            departments={departments}
            onSelectCompetition={(comp) => setSelectedCompetition(comp)}
          />
          <NewsSection
            articles={articles}
            onSelectArticle={(article) => {
              setSelectedArticleId(article.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
          <FeedbackSection
            feedbacks={feedbacks}
            onAddFeedback={handleAddFeedback}
          />
        </main>
      )}

      <Footer onNavigate={handleNavigate} onSecretOpen={openAdminMode} />

      <CompetitionModal
        competition={selectedCompetition}
        onClose={() => setSelectedCompetition(null)}
      />
    </div>
  );
}
