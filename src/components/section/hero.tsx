import { ArrowDown, ArrowRight, Download } from "lucide-react";
import Image from "next/image";

const techStack = [
  { name: "Next.js", tag: "NX" },
  { name: "React", tag: "RC" },
  { name: "Laravel", tag: "LV" },
  { name: "TypeScript", tag: "TS" },
  { name: "Tailwind CSS", tag: "TW" },
  { name: "MySQL", tag: "DB" },
  { name: "PHP", tag: "PH" },
  { name: "JavaScript", tag: "JS" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-12 pb-14 md:grid-cols-12 md:pt-16 md:pb-16">
        {/* Left copy column */}
        <div className="md:col-span-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-green-500">
            Web Developer &amp; Sistem Informasi
          </p>

          <h1 className="mt-4 text-4xl font-bold leading-[1.12] tracking-tight text-neutral-900 sm:text-5xl lg:text-[3.35rem]">
            Membangun aplikasi web yang berguna bagi banyak orang.
          </h1>

          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-neutral-500">
            Saya Virgy Syahry, mahasiswa Sistem Informasi yang suka membuat
            aplikasi web yang rapi, cepat, dan mudah digunakan.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 rounded-lg bg-neutral-900 px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-neutral-800"
            >
              Lihat Proyek
              <ArrowRight size={16} />
            </a>

            <a
              href="/CV.pdf"
              download="CV-Virgy-Syahry.pdf"
              className="inline-flex items-center gap-2.5 rounded-lg border border-neutral-200 bg-white px-5 py-3 text-sm font-medium text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-50"
            >
              Unduh CV
              <Download size={15} className="text-green-500" />
            </a>
          </div>

          <a
            href="#tech-stack"
            className="mt-12 inline-flex items-center gap-2 text-xs font-medium text-neutral-400 transition hover:text-neutral-700"
          >
            <ArrowDown size={14} className="text-neutral-400" />
            Scroll Down
          </a>
        </div>

        {/* Right portrait column matching circular soft backdrop + dot grid */}
        <div className="relative flex justify-center md:col-span-6 md:justify-end">
          <div className="relative flex h-80 w-80 items-center justify-center sm:h-[24rem] sm:w-[24rem] lg:h-[27rem] lg:w-[27rem]">
            {/* Subtle dot grid accent */}
            <div
              aria-hidden="true"
              className="bg-dot-grid-neutral pointer-events-none absolute -left-6 bottom-6 h-40 w-40 opacity-55"
            />

            {/* Soft light-gray circle backdrop */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-gradient-to-br from-neutral-100 via-neutral-100/80 to-neutral-200/60"
            />

            {/* Portrait image */}
            <div className="relative h-[92%] w-[92%] overflow-hidden rounded-full border-4 border-white shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
              <Image
                src="/images/foto-profil2.jpg"
                alt="Foto profil Virgy Syahry"
                fill
                priority
                sizes="(min-width: 1024px) 400px, 320px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Tech stack / logo strip */}
      <div
        id="tech-stack"
        className="border-y border-neutral-100 bg-neutral-50/70"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
            Teknologi yang saya gunakan
          </p>

          <ul className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {techStack.map((tech) => (
              <li
                key={tech.name}
                className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight text-neutral-500 transition hover:text-neutral-800"
              >
                <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-neutral-200/70 text-[9px] font-bold text-neutral-600">
                  {tech.tag}
                </span>
                {tech.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
