import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import BrandLogo from "@/components/brand-logo";
import { GithubIcon, InstagramIcon } from "@/components/social-icons";

const quickLinks = [
  { label: "Tentang", href: "/#about" },
  { label: "Keahlian", href: "/#skills" },
  { label: "Proyek", href: "/#projects" },
  { label: "Proses", href: "/#process" },
  { label: "Kredensial", href: "/#credentials" },
];

const skillLinks = [
  { label: "Frontend Development", href: "/#skills" },
  { label: "Data Analisis & Science", href: "/#skills" },
  { label: "Database Management", href: "/#skills" },
  { label: "Responsive Design", href: "/#skills" },
];

const projectLinks = [
  { label: "Aplikasi Kasir (POS)", href: "/projects/aplikasi_kasir" },
  { label: "Sistem Peminjaman Buku", href: "/projects/sistem_peminjaman_buku" },
  { label: "Sistem Inventory", href: "/projects/sistem_inventory" },
  { label: "Unduh CV", href: "/CV.pdf", download: true },
];

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <BrandLogo variant="dark" />

            <p className="mt-4 max-w-xs text-xs leading-relaxed text-neutral-400">
              Mahasiswa Sistem Informasi yang membangun aplikasi web yang rapi,
              cepat, dan bermanfaat bagi banyak orang.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://github.com/darknebula-lgtm"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-800 bg-neutral-900 text-neutral-300 transition hover:border-neutral-600 hover:bg-neutral-800 hover:text-white"
              >
                <GithubIcon size={16} />
              </a>

              <a
                href="https://www.instagram.com/virgysyahri"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-800 bg-neutral-900 text-neutral-300 transition hover:border-neutral-600 hover:bg-neutral-800 hover:text-white"
              >
                <InstagramIcon size={16} />
              </a>

              <a
                href="mailto:vsyahry@gmail.com"
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-800 bg-neutral-900 text-neutral-300 transition hover:border-neutral-600 hover:bg-neutral-800 hover:text-white"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* 4 link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h3 className="text-xs font-semibold text-white">Navigasi</h3>
              <ul className="mt-4 space-y-2.5 text-xs">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-white">Keahlian</h3>
              <ul className="mt-4 space-y-2.5 text-xs">
                {skillLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-white">Proyek</h3>
              <ul className="mt-4 space-y-2.5 text-xs">
                {projectLinks.map((link) => (
                  <li key={link.label}>
                    {link.download ? (
                      <a
                        href={link.href}
                        download="CV-Virgy-Syahry.pdf"
                        className="transition hover:text-white"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="transition hover:text-white"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-white">Hubungi Saya</h3>
              <ul className="mt-4 space-y-3 text-xs">
                <li>
                  <a
                    href="mailto:vsyahry@gmail.com"
                    className="inline-flex items-center gap-2 transition hover:text-white"
                  >
                    <Mail size={14} className="shrink-0 text-green-500" />
                    <span className="truncate">vsyahry@gmail.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+6281210256530"
                    className="inline-flex items-center gap-2 transition hover:text-white"
                  >
                    <Phone size={14} className="shrink-0 text-green-500" />
                    <span>0812-1025-6530</span>
                  </a>
                </li>
                <li className="inline-flex items-start gap-2">
                  <MapPin
                    size={14}
                    className="mt-0.5 shrink-0 text-green-500"
                  />
                  <span>Depok, Jawa Barat</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-neutral-800/80 pt-7 text-[11px] text-neutral-500 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} Virgy Syahry. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/darknebula-lgtm"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-neutral-300"
            >
              GitHub
            </a>
            <a
              href="https://www.instagram.com/virgysyahri"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-neutral-300"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
