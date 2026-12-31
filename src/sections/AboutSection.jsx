import { ABOUT_IMAGE } from '../config/constants';
import ScrollReveal from '../components/common/ScrollReveal.jsx';

// Section 2: Tentang PKM Center
export default function AboutSection({ departmentCount, competitionCount }) {
  return (
    <section id="tentang" className="py-16 sm:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="rounded-[2rem] bg-[#E8E5DF] neu-card p-6 sm:p-10 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Foto di Kiri dengan Bingkai Inset Soft UI */}
              <div className="lg:col-span-6">
                <div className="p-2.5 rounded-[1.6rem] bg-[#E8E5DF] neu-inset">
                  <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-[#D7D3CB]">
                    <img
                      src={ABOUT_IMAGE}
                      alt="Diskusi dan pendampingan tim mahasiswa PKM Center UAD"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <p className="mt-3.5 text-xs text-[#636058] px-1">
                  Sesi pendampingan dan diskusi penyusunan gagasan lintas fakultas.
                </p>
              </div>

              {/* Penjelasan di Kanan */}
              <div className="lg:col-span-6 flex flex-col">
                <span className="self-start inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8E5DF] neu-inset-sm text-[11px] font-semibold uppercase tracking-wider text-[#176b5b] mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f26b4f]" />
                  Tentang Kami
                </span>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#2C2B28] leading-tight mb-5">
                  Mendampingi gagasan mahasiswa hingga tingkat nasional.
                </h2>
                <p className="text-[15px] sm:text-base text-[#636058] leading-relaxed mb-4">
                  PKM Center Universitas Ahmad Dahlan adalah unit pembinaan dan
                  fasilitasi kompetisi kemahasiswaan di bawah Biro Kemahasiswaan dan
                  Alumni (BIMAWA) UAD.
                </p>
                <p className="text-[15px] sm:text-base text-[#636058] leading-relaxed mb-8">
                  Kami menghubungkan mahasiswa dari berbagai fakultas dengan jadwal
                  lomba resmi, klinik proposal, serta jejaring dosen pembimbing agar
                  persiapan kompetisi berjalan lebih terarah.
                </p>

                {/* Ringkasan Statistik Soft UI */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                  <div className="rounded-2xl p-4 bg-[#E8E5DF] neu-inset-sm text-center sm:text-left">
                    <div className="text-2xl sm:text-3xl font-semibold text-[#176b5b]">
                      {competitionCount}
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#636058] mt-1 leading-snug">
                      Program lomba
                    </div>
                  </div>
                  <div className="rounded-2xl p-4 bg-[#E8E5DF] neu-inset-sm text-center sm:text-left">
                    <div className="text-2xl sm:text-3xl font-semibold text-[#c84b32]">
                      {departmentCount}
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#636058] mt-1 leading-snug">
                      Departemen aktif
                    </div>
                  </div>
                  <div className="rounded-2xl p-4 bg-[#E8E5DF] neu-inset-sm text-center sm:text-left">
                    <div className="text-2xl sm:text-3xl font-semibold text-[#2C2B28]">
                      11
                    </div>
                    <div className="text-[11px] sm:text-xs text-[#636058] mt-1 leading-snug">
                      Fakultas terjangkau
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
