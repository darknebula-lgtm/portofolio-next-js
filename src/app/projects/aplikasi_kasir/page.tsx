import Navbar from "@/components/layout/navbar";
import Footer from "@/components/section/footer";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  CreditCard,
  LayoutDashboard,
  Package,
  Receipt,
  Users,
} from "lucide-react";

const features = [
  {
    icon: LayoutDashboard,
    title: "Login dan Autentikasi",
    description:
      "Mengelola akses pengguna melalui proses login sebelum menggunakan aplikasi.",
  },
  {
    icon: Package,
    title: "Manajemen Produk",
    description:
      "Mengelola data produk yang digunakan dalam proses transaksi penjualan.",
  },
  {
    icon: Users,
    title: "Manajemen Pengguna",
    description:
      "Mengelola pengguna yang memiliki akses ke dalam sistem.",
  },
  {
    icon: Receipt,
    title: "Transaksi Penjualan",
    description:
      "Memproses transaksi penjualan produk melalui sistem kasir.",
  },
  {
    icon: CreditCard,
    title: "Pengelolaan Pembayaran",
    description:
      "Mendukung pencatatan pembayaran menggunakan metode yang tersedia.",
  },
  {
    icon: BarChart3,
    title: "Laporan dan Grafik Penjualan",
    description:
      "Menyajikan laporan penjualan dan grafik pendapatan untuk membantu pemantauan bisnis.",
  },
];

const technologies = ["Next.js", "TypeScript", "MySQL"];

export default function POSProjectPage() {
  return (
<>      
<Navbar />
    <main className="min-h-screen bg-[#fafafa] px-6 pb-20 pt-14">
      <div className="mx-auto max-w-5xl">

        {/* Back Button */}
        <Link
          href="/#projects"
          className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-neutral-500 transition hover:text-green-600"
        >
          <ArrowLeft size={17} />
          Kembali ke Portfolio
        </Link>

        {/* Project Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-green-500">
            Detail Proyek
          </p>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-neutral-900 md:text-5xl">
            Aplikasi Kasir (POS)
          </h1>

          <p className="mt-5 text-sm leading-7 text-neutral-500 md:text-base">
            Aplikasi kasir berbasis web yang dirancang untuk membantu
            pengelolaan produk, pengguna, transaksi penjualan, pembayaran,
            serta pemantauan laporan penjualan dalam satu sistem.
          </p>

          {/* Technology Tags */}
          <div className="mt-6 flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-600"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        
{/* Project Preview */}
        <div className="mt-12">
          <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
            <Image
              src="/images/foto-project2.png"
              alt="Screenshot Aplikasi Kasir POS"
              width={1200}
              height={800}
              className="h-auto w-full object-cover"
              priority
            />
          </div>

          <p className="mt-3 text-center text-xs text-neutral-400">
            Preview Sistem Aplikasi Kasir (POS)
          </p>
        </div>


        {/* About Project */}
        <section className="mt-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-green-500">
            Tentang Proyek
          </p>

          <h2 className="mt-3 text-2xl font-semibold text-neutral-900">
            Gambaran Umum
          </h2>

          <div className="mt-5 max-w-4xl space-y-4 text-sm leading-8 text-neutral-600 md:text-base">
            <p>
              Aplikasi Kasir atau Point of Sale (POS) merupakan aplikasi
              berbasis web yang digunakan untuk membantu proses operasional
              penjualan. Sistem ini menyediakan beberapa fungsi utama,
              mulai dari pengelolaan produk dan pengguna hingga pencatatan
              transaksi pembayaran.
            </p>

            <p>
              Selain proses transaksi, aplikasi ini juga menyediakan
              laporan penjualan dan grafik pendapatan sehingga informasi
              penjualan dapat dipantau melalui dashboard aplikasi.
            </p>
          </div>
        </section>

        {/* Features */}
        <section className="mt-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-green-500">
            Fitur Aplikasi
          </p>

          <h2 className="mt-3 text-2xl font-semibold text-neutral-900">
            Fitur Utama
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-neutral-200/80 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-neutral-900/5"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
                    <Icon size={21} />
                  </div>

                  <h3 className="mt-5 text-sm font-semibold text-neutral-900">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-neutral-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Technologies */}
        <section className="mt-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-green-500">
            Development
          </p>

          <h2 className="mt-3 text-2xl font-semibold text-neutral-900">
            Teknologi yang Digunakan
          </h2>

          <div className="mt-6 flex flex-wrap gap-3">
            {technologies.map((technology) => (
              <div
                key={technology}
                className="rounded-xl border border-neutral-200 bg-white px-5 py-3 text-sm font-medium text-neutral-700"
              >
                {technology}
              </div>
            ))}
          </div>
        </section>

        {/* Back to Projects */}
        <div className="mt-20 border-t border-neutral-200 pt-8">
          <Link
            href="/#projects"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-neutral-700 transition hover:text-green-600"
          >
            Lihat Proyek Lainnya
            <ArrowUpRight
              size={17}
              className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>

      </div>
    </main>
    <Footer />
</>
  );
}
