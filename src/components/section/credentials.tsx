import { Award, Download, GraduationCap, LineChart } from "lucide-react";

const credentials = [
  {
    icon: GraduationCap,
    summary:
      "Mendalami perancangan sistem informasi, manajemen basis data relasional, dan pengembangan aplikasi web modern selama studi akademik.",
    title: "Universitas Bina Sarana Informatika",
    subtitle: "S1 Sistem Informasi • Sep 2023 – Sekarang",
  },
  {
    icon: Award,
    summary:
      "Menyelesaikan sertifikasi Database Design and Programming untuk memperkuat fondasi arsitektur data dan pemrograman terstruktur.",
    title: "Digital Talent Academy",
    subtitle: "Database Design & Programming • Feb – Jul 2024",
  },
  {
    icon: LineChart,
    summary:
      "Mengikuti pelatihan Data Analytic serta mengerjakan penelitian prediksi harga beras menggunakan metode Regresi Linier di Orange Data Mining.",
    title: "RevoU & Proyek Riset",
    subtitle: "Mini Course Data Analytic & Data Mining • 2024–2026",
  },
];

export default function Credentials() {
  return (
    <section id="credentials" className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-green-500">
            Latar Belakang
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-neutral-900">
            Pendidikan &amp; Sertifikasi
          </h2>
        </div>

        <a
          href="/CV.pdf"
          download="CV-Virgy-Syahry.pdf"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 transition hover:text-neutral-900"
        >
          Unduh CV Lengkap
          <Download size={14} className="text-green-500" />
        </a>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {credentials.map(({ icon: Icon, summary, title, subtitle }) => (
          <div
            key={title}
            className="flex flex-col justify-between rounded-2xl border border-neutral-200/70 bg-white p-7 shadow-[0_4px_24px_rgba(0,0,0,0.03)] transition duration-300 hover:-translate-y-1 hover:border-neutral-300/80 hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600 ring-1 ring-green-500/15">
                <Icon size={20} />
              </div>

              <div>
                <span className="block text-xl font-bold leading-none text-green-400">
                  &ldquo;
                </span>
                <p className="mt-1 text-xs leading-relaxed text-neutral-600">
                  {summary}
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-neutral-100 pt-4 pl-15">
              <p className="text-xs font-semibold text-neutral-900">
                — {title}
              </p>
              <p className="mt-0.5 text-[11px] text-neutral-400">{subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
