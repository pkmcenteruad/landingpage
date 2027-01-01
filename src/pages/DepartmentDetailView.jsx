import {
  ArrowRight,
  ArrowLeft,
  Users,
  FileText,
  CheckCircle2
} from 'lucide-react';
import ScrollReveal from '../components/common/ScrollReveal.jsx';

// Halaman Detail Departemen Penuh
export default function DepartmentDetailView({ department, competitions, onBack, onSelectCompetition }) {
  const managedCompetitions = competitions.filter((c) =>
    department.competitionIds.includes(c.id)
  );
  const members = Array.isArray(department.members) ? department.members : [];
  const shouldAutoScrollMembers = members.length > 3;
  const memberGroups = shouldAutoScrollMembers ? [members, members] : [members];
  const memberScrollDuration = Math.max(18, members.length * 5);

  return (
    <div className="min-h-screen bg-[#F0F3F1] pt-28 pb-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-[#2C2B28] neu-btn mb-8"
        >
          <ArrowLeft size={14} />
          Kembali ke Beranda
        </button>

        {/* Header Departemen dengan Thumbnail */}
        <ScrollReveal>
          <div className="rounded-[2rem] bg-[#F0F3F1] neu-card p-5 sm:p-8 mb-7">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
              <div className="md:col-span-5">
                <div className="p-2 rounded-2xl bg-[#F0F3F1] neu-inset-sm">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#D7D3CB]">
                    <img
                      src={department.thumbnail}
                      alt={department.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
              <div className="md:col-span-7">
                <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#2C2B28] mb-3">
                  {department.name}
                </h1>
                <p className="text-[15px] text-[#636058] leading-relaxed">
                  {department.fullDesc}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
          {/* Tugas Pokok */}
          <div className="lg:col-span-7 rounded-3xl bg-[#F0F3F1] neu-card p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-[#2C2B28] mb-5 flex items-center gap-2.5">
              <FileText size={18} className="text-[#176b5b]" />
              Tugas Pokok & Fokus Kerja
            </h2>
            <ul className="space-y-3.5">
              {department.jobDesc.map((task, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-[#636058] leading-relaxed p-3.5 rounded-2xl bg-[#F0F3F1] neu-inset-sm"
                >
                  <CheckCircle2 size={16} className="text-[#176b5b] shrink-0 mt-0.5" />
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pengurus */}
          <div className="lg:col-span-5 rounded-3xl bg-[#F0F3F1] neu-card p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-[#2C2B28] mb-5 flex items-center gap-2.5">
              <Users size={18} className="text-[#f26b4f]" />
              Susunan Pengurus
            </h2>
            <div
              className={`relative ${shouldAutoScrollMembers ? 'max-h-[340px] overflow-hidden officials-marquee-wrapper' : 'max-h-[340px] overflow-y-auto'}`}
              aria-label="Daftar pengurus departemen"
            >
              <div
                className={shouldAutoScrollMembers ? 'officials-marquee-track' : ''}
                style={shouldAutoScrollMembers ? { '--officials-scroll-duration': `${memberScrollDuration}s` } : undefined}
              >
                {memberGroups.map((group, groupIndex) => (
                  <div
                    key={groupIndex}
                    aria-hidden={shouldAutoScrollMembers && groupIndex > 0}
                    className="flex flex-col gap-4"
                  >
                    {group.map((member, idx) => (
                      <div
                        key={`${member.name}-${idx}`}
                        className="p-4 rounded-2xl bg-[#F0F3F1] neu-inset-sm leading-relaxed"
                      >
                        <div className="text-sm font-semibold leading-snug text-[#2C2B28]">{member.name}</div>
                        <div className="text-xs text-[#176b5b] font-semibold mt-1 leading-snug">{member.role}</div>
                        {member.prodi && (
                          <div className="text-xs text-[#514E47] mt-2 leading-snug">Program Studi: {member.prodi}</div>
                        )}
                        {member.faculty && (
                          <div className="text-xs text-[#514E47] mt-1 leading-snug">Fakultas: {member.faculty}</div>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Lomba Naungan */}
        <div>
          <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#2C2B28] mb-5">
            Perlombaan yang Dinaungi
          </h2>
          {managedCompetitions.length === 0 ? (
            <div className="rounded-3xl bg-[#F0F3F1] neu-inset p-8 text-center text-sm text-[#636058]">
              Belum ada perlombaan yang ditautkan ke departemen ini.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
              {managedCompetitions.map((comp) => (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => onSelectCompetition(comp)}
                  className="text-left rounded-3xl bg-[#F0F3F1] neu-card-hover p-3.5 flex flex-col"
                >
                  <div className="p-1.5 rounded-2xl bg-[#F0F3F1] neu-inset-sm mb-4">
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#D7D3CB]">
                      <img
                        src={comp.image}
                        alt={comp.fullName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="px-1.5 pb-1 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-[#2C2B28] mb-1">
                        {comp.title}
                      </h3>
                      <p className="text-xs text-[#636058] line-clamp-2 mb-4">
                        {comp.fullName}
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#176b5b]">
                      Detail Lomba
                      <ArrowRight size={13} />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
