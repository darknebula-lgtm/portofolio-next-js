import { ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";

const points = [
  "Berfokus pada kebutuhan pengguna",
  "Tampilan bersih dan modern",
  "Kode rapi dan mudah dikembangkan",
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-20 lg:py-24">
      <div className="grid items-center gap-12 md:grid-cols-12">
        {/* Left mockup preview */}
        <div className="md:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-neutral-200/70 bg-neutral-100 shadow-[0_14px_40px_rgba(0,0,0,0.05)]">
            <Image
              src="/images/foto-about.svg"
              alt="Ilustrasi mockup aplikasi web Virgy Syahry"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Right text */}
        <div className="md:col-span-6 md:pl-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-green-500">
            Tentang Saya
          </p>

          <h2 className="mt-3 text-3xl font-bold leading-snug tracking-tight text-neutral-900 sm:text-4xl">
            Saya suka memecahkan masalah lewat teknologi.
          </h2>

          <p className="mt-4 text-[15px] leading-relaxed text-neutral-500">
            Sebagai mahasiswa Sistem Informasi Universitas Bina Sarana
            Informatika, saya belajar mengubah kebutuhan nyata menjadi aplikasi
            web yang sederhana, indah, dan berfungsi dengan baik.
          </p>

          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li
                key={point}
                className="flex items-center gap-3 text-sm font-medium text-neutral-700"
              >
                <CheckCircle2
                  size={18}
                  className="shrink-0 text-green-500"
                />
                {point}
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2.5 rounded-lg bg-neutral-900 px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-neutral-800"
          >
            Kenalan Lebih Jauh
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
