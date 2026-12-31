import { ArrowUpRight, Layers, ChevronRight } from 'lucide-react';
import ScrollReveal from '../components/common/ScrollReveal.jsx';

// Section 3: Departemen (Dengan Foto Thumbnail di Setiap Card)
export default function DepartmentsSection({ departments, onSelectDepartment }) {
  return (
    <section id="departemen" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8E5DF] neu-inset-sm text-[11px] font-semibold uppercase tracking-wider text-[#176b5b] mb-4">
              <Layers size={13} className="text-[#f26b4f]" />
              Struktur Kerja
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#2C2B28]">
              Departemen PKM Center
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-[15px] text-[#636058] leading-relaxed">
            Pilih departemen untuk membaca tugas pokok, daftar pengurus, serta
            perlombaan yang berada di bawah koordinasinya.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept, index) => (
            <ScrollReveal key={dept.id} delay={index * 70} className="h-full">
              <button
                type="button"
                onClick={() => onSelectDepartment(dept)}
                className="group h-full w-full text-left rounded-[1.8rem] bg-[#E8E5DF] neu-card-hover p-4 sm:p-5 flex flex-col justify-between transition-all"
              >
                <div>
                  {/* Thumbnail Foto Departemen dalam bingkai inset */}
                  <div className="p-2 rounded-2xl bg-[#E8E5DF] neu-inset-sm mb-5">
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#D7D3CB]">
                      <img
                        src={dept.thumbnail}
                        alt={dept.name}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#E8E5DF]/92 backdrop-blur-sm text-[11px] font-semibold text-[#2C2B28] shadow-sm inline-flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#f26b4f]" />
                        {dept.badge}
                      </span>
                    </div>
                  </div>

                  <div className="px-1">
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#636058]">
                        0{index + 1} · Departemen
                      </span>
                      <div className="w-9 h-9 rounded-full bg-[#E8E5DF] neu-btn-circle flex items-center justify-center text-[#176b5b] group-hover:bg-[#176b5b] group-hover:text-[#F5F4F0] transition-colors">
                        <ArrowUpRight size={16} />
                      </div>
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#2C2B28] group-hover:text-[#176b5b] transition-colors mb-2 leading-snug">
                      {dept.name}
                    </h3>
                    <p className="text-sm text-[#636058] leading-relaxed">
                      {dept.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="mx-1 mt-5 pt-4 border-t border-[#D3CFC7] flex items-center justify-between text-xs font-semibold text-[#176b5b]">
                  <span>Lihat Detail Departemen</span>
                  <ChevronRight size={15} />
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
