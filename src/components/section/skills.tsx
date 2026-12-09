import {
  ArrowRight,
  BarChart3,
  Database,
  Layout,
  Smartphone,
} from "lucide-react";

const skills = [
  {
    icon: Layout,
    title: "Frontend Development",
    desc: "Membuat antarmuka responsif dengan Next.js, React, Laravel, dan Tailwind CSS.",
  },
  {
    icon: BarChart3,
    title: "Data Analisis & Science",
    desc: "Mengolah dan menganalisis data serta membangun model prediksi untuk membantu pengambilan keputusan.",
  },
  {
    icon: Database,
    title: "Database Management",
    desc: "Merancang dan mengelola struktur data relasional dengan MySQL secara terstruktur.",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    desc: "Tampilan tetap nyaman, rapi, dan konsisten dipakai di HP, tablet, maupun desktop.",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="bg-neutral-50/50 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-green-500">
              Keahlian
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-neutral-900">
              Apa yang bisa saya kerjakan
            </h2>
          </div>

          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 transition hover:text-neutral-900"
          >
            Lihat Proyek
            <ArrowRight size={14} />
          </a>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-2xl border border-neutral-200/70 bg-white p-7 text-center shadow-[0_4px_24px_rgba(0,0,0,0.03)] transition duration-300 hover:-translate-y-1 hover:border-neutral-300/80 hover:shadow-[0_12px_32px_rgba(0,0,0,0.06)]"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-500 transition-transform duration-300 group-hover:scale-105">
                <Icon size={24} strokeWidth={1.8} />
              </div>

              <h3 className="mt-5 text-[15px] font-semibold text-neutral-900">
                {title}
              </h3>

              <p className="mt-2.5 text-xs leading-relaxed text-neutral-500">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
