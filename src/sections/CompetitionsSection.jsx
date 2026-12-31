import { useState, useMemo } from 'react';
import { ArrowUpRight, Trophy } from 'lucide-react';
import ScrollReveal from '../components/common/ScrollReveal.jsx';

// Section 4: Perlombaan
export default function CompetitionsSection({ competitions, departments, onSelectCompetition }) {
  const [selectedFilter, setSelectedFilter] = useState('Semua');

  const filterOptions = useMemo(() => {
    const names = Array.from(new Set(competitions.map((c) => c.departmentName))).filter(Boolean);
    return ['Semua', ...names];
  }, [competitions]);

  const filteredCompetitions = useMemo(() => {
    if (selectedFilter === 'Semua') return competitions;
    return competitions.filter((item) => item.departmentName === selectedFilter);
  }, [competitions, selectedFilter]);

  return (
    <section id="perlombaan" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8E5DF] neu-inset-sm text-[11px] font-semibold uppercase tracking-wider text-[#c84b32] mb-4">
              <Trophy size={13} className="text-[#f26b4f]" />
              {competitions.length} Program Kompetisi
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#2C2B28]">
              Perlombaan Naungan
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 p-1.5 rounded-full bg-[#E8E5DF] neu-inset-sm self-start md:self-auto">
            {filterOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSelectedFilter(option)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  selectedFilter === option
                    ? 'bg-[#176b5b] text-[#F5F4F0] shadow-[2px_4px_10px_rgba(23,107,91,0.28)]'
                    : 'text-[#636058] hover:text-[#176b5b]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredCompetitions.map((comp, idx) => (
            <ScrollReveal key={`${selectedFilter}-${comp.id}`} delay={idx * 55} className="h-full">
              <div className="h-full rounded-3xl bg-[#E8E5DF] neu-card-hover p-3.5 flex flex-col justify-between">
                <div>
                  <div className="p-1.5 rounded-2xl bg-[#E8E5DF] neu-inset-sm mb-4">
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#D7D3CB]">
                      <img
                        src={comp.image}
                        alt={comp.fullName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="px-1.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E8E5DF] neu-inset-sm text-[10px] font-semibold uppercase tracking-wider text-[#c84b32] mb-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#f26b4f]" />
                      {comp.departmentName}
                    </span>
                    <h3 className="text-lg font-semibold tracking-[-0.015em] text-[#2C2B28]">
                      {comp.title}
                    </h3>
                    <p className="text-[11px] font-medium text-[#176b5b] mb-2">
                      {comp.fullName}
                    </p>
                    <p className="text-xs text-[#636058] leading-relaxed line-clamp-3 mb-5">
                      {comp.summary}
                    </p>
                  </div>
                </div>

                <div className="px-1 pb-1">
                  <button
                    type="button"
                    onClick={() => onSelectCompetition(comp)}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold text-[#176b5b] neu-btn hover:bg-[#176b5b] hover:text-[#F5F4F0]"
                  >
                    Informasi Lengkap
                    <ArrowUpRight size={13} />
                  </button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
