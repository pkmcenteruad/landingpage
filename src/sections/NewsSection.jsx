import { useState, useMemo } from 'react';
import { ArrowRight, Newspaper, Clock } from 'lucide-react';
import ScrollReveal from '../components/common/ScrollReveal.jsx';

// Section 5: Berita dan Prestasi
export default function NewsSection({ articles, onSelectArticle }) {
  const [filter, setFilter] = useState('Semua');
  const categories = ['Semua', 'Berita', 'Kegiatan', 'Prestasi'];

  const filtered = useMemo(() => {
    if (filter === 'Semua') return articles;
    return articles.filter((a) => a.category === filter);
  }, [articles, filter]);

  return (
    <section id="berita" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8E5DF] neu-inset-sm text-[11px] font-semibold uppercase tracking-wider text-[#176b5b] mb-4">
              <Newspaper size={13} className="text-[#f26b4f]" />
              Publikasi & Kabar
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#2C2B28]">
              Berita dan Prestasi
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 p-1.5 rounded-full bg-[#E8E5DF] neu-inset-sm self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  filter === cat
                    ? 'bg-[#176b5b] text-[#F5F4F0] shadow-[2px_4px_10px_rgba(23,107,91,0.28)]'
                    : 'text-[#636058] hover:text-[#176b5b]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filtered.map((article, idx) => (
            <ScrollReveal key={`${filter}-${article.id}`} delay={idx * 75} className="h-full">
              <article className="h-full rounded-[1.8rem] bg-[#E8E5DF] neu-card-hover p-4 flex flex-col justify-between">
                <div>
                  <div className="p-1.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm mb-4">
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#D7D3CB]">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="px-1.5">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-[#E8E5DF] neu-inset-sm ${
                          article.category === 'Prestasi'
                            ? 'text-[#c84b32]'
                            : 'text-[#176b5b]'
                        }`}
                      >
                        {article.category}
                      </span>
                      <span className="text-[11px] text-[#636058] flex items-center gap-1">
                        <Clock size={12} />
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold tracking-[-0.015em] text-[#2C2B28] leading-snug mb-2">
                      {article.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#636058] leading-relaxed mb-4">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-1.5">
                  <div className="text-[11px] text-[#636058] pb-3.5 mb-3.5 border-b border-[#D3CFC7] flex items-center justify-between">
                    <span>{article.author}</span>
                    <span>{article.date}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#176b5b] hover:text-[#c84b32] transition-colors"
                  >
                    Baca Selengkapnya
                    <ArrowRight size={14} />
                  </button>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
