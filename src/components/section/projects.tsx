import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    title: "Aplikasi Kasir (POS)",
    subtitle: "Next.js, TypeScript, MySQL",
    image: "/images/foto-project2.png",
    href: "/projects/aplikasi_kasir",
  },
  {
    title: "Sistem Peminjaman Buku",
    subtitle: "Next.js, MySQL",
    image: "/images/foto-project3.png",
    href: "/projects/sistem_peminjaman_buku",
  },
  {
    title: "Sistem Inventory Toko ZamZam",
    subtitle: "Laravel, Bootstrap, MySQL",
    image: "/images/foto-project1.png",
    href: "/projects/sistem_inventory",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-green-500">
            Proyek Pilihan
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-neutral-900">
            Karya Unggulan
          </h2>
        </div>

        <a
          href="https://github.com/darknebula-lgtm"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 transition hover:text-neutral-900"
        >
          Lihat Semua di GitHub
          <ArrowRight size={14} />
        </a>
      </div>

      <div className="mt-10 grid gap-7 md:grid-cols-3">
        {projects.map((project) => (
          <Link key={project.title} href={project.href} className="group block">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-neutral-200/70 bg-neutral-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="mt-4 flex items-start justify-between gap-3">
              <div>
                <h3 className="text-[15px] font-semibold text-neutral-900 transition-colors group-hover:text-green-600">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs text-neutral-500">
                  {project.subtitle}
                </p>
              </div>

              <ArrowRight
                size={16}
                className="mt-1 shrink-0 text-green-500 transition-transform duration-300 group-hover:translate-x-1"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
