import Navbar from "@/components/layout/navbar";
import Footer from "@/components/section/footer";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  Boxes,
  ClipboardList,
  FileText,
  Package,
  PackageMinus,
  PackagePlus,
  Tags,
} from "lucide-react";

const inventoryFeatures = [
  {
    icon: Tags,
    title: "Manajemen Kategori",
    description:
      "Mengelola kategori barang untuk mengelompokkan produk berdasarkan jenisnya.",
  },
  {
    icon: Package,
    title: "Manajemen Produk",
    description:
      "Mengelola informasi produk, termasuk data dan persediaan barang.",
  },
  {
    icon: PackagePlus,
    title: "Barang Masuk",
    description:
      "Mencatat barang yang masuk sehingga perubahan persediaan dapat dipantau.",
  },
  {
    icon: PackageMinus,
    title: "Barang Keluar",
    description:
      "Mencatat barang yang keluar untuk membantu memantau jumlah persediaan.",
  },
  {
    icon: FileText,
    title: "Laporan Inventory",
    description:
      "Menyediakan laporan terkait data persediaan serta aktivitas barang masuk dan keluar.",
  },
];

const spkFeatures = [
  {
    icon: BarChart3,
    title: "Analisis PROMETHEE",
    description:
      "Menggunakan metode PROMETHEE untuk membandingkan alternatif barang berdasarkan kriteria yang telah ditentukan.",
  },
  {
    icon: ClipboardList,
    title: "Perhitungan Kriteria",
    description:
      "Mempertimbangkan tingkat penjualan, harga barang, dan jumlah stok sebagai dasar penilaian.",
  },
  {
    icon: Boxes,
    title: "Prioritas Restok",
    description:
      "Menghasilkan peringkat prioritas restok berdasarkan nilai Net Flow sehingga barang yang lebih membutuhkan restok dapat diketahui.",
  },
];

const technologies = ["Laravel", "Bootstrap", "MySQL"];

export default function InventoryProjectPage() {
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
            Sistem Informasi Inventory Toko ZamZam
          </h1>

          <p className="mt-5 text-sm leading-7 text-neutral-500 md:text-base">
            Sistem informasi berbasis web yang dikembangkan untuk membantu
            pengelolaan persediaan barang, pencatatan barang masuk dan keluar,
            serta dilengkapi Sistem Pendukung Keputusan (SPK) menggunakan
            metode PROMETHEE untuk menentukan prioritas restok barang.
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
              src="/images/foto-project1.png"
              alt="Screenshot Sistem Informasi Inventory Toko ZamZam"
              width={1200}
              height={800}
              className="h-auto w-full object-cover"
              priority
            />
          </div>

          <p className="mt-3 text-center text-xs text-neutral-400">
            Preview Sistem Informasi Inventory Toko ZamZam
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
              Sistem Informasi Inventory Toko ZamZam merupakan aplikasi
              berbasis web yang dikembangkan untuk membantu pengelolaan
              persediaan barang. Sistem ini menyediakan pengelolaan kategori
              dan produk, pencatatan barang masuk dan barang keluar, serta
              pembuatan laporan inventory.
            </p>

            <p>
              Selain fungsi pengelolaan inventory, aplikasi ini dilengkapi
              dengan Sistem Pendukung Keputusan (SPK) untuk menentukan
              prioritas restok barang. Sistem tersebut menggunakan metode
              PROMETHEE dengan mempertimbangkan beberapa kriteria sehingga
              menghasilkan peringkat barang berdasarkan prioritas restok.
            </p>
          </div>
        </section>

        {/* Inventory Features */}
        <section className="mt-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-green-500">
            Fitur Sistem
          </p>

          <h2 className="mt-3 text-2xl font-semibold text-neutral-900">
            Manajemen Inventory
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {inventoryFeatures.map((feature) => {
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

        {/* SPK Features */}
        <section className="mt-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-green-500">
            Sistem Pendukung Keputusan
          </p>

          <h2 className="mt-3 text-2xl font-semibold text-neutral-900">
            SPK Prioritas Restok dengan PROMETHEE
          </h2>

          <p className="mt-4 max-w-4xl text-sm leading-8 text-neutral-600 md:text-base">
            Fitur SPK digunakan untuk membantu menentukan urutan prioritas
            barang yang perlu direstok. Metode PROMETHEE melakukan
            perbandingan antaralternatif berdasarkan kriteria dan bobot
            penilaian yang telah ditentukan.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {spkFeatures.map((feature) => {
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

          {/* PROMETHEE Criteria */}
          <div className="mt-6 rounded-2xl border border-neutral-200 bg-white p-6">
            <h3 className="text-sm font-semibold text-neutral-900">
              Kriteria Penilaian
            </h3>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div>
                <p className="text-sm font-medium text-neutral-800">
                  Tingkat Penjualan
                </p>
                <p className="mt-1 text-xs text-neutral-500">
                  Semakin tinggi penjualan, semakin baik.
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-neutral-800">
                  Harga Barang
                </p>
                <p className="mt-1 text-xs text-neutral-500">
                  Harga yang lebih murah mendapatkan preferensi lebih baik.
                </p>
              </div>

              <div>
                <p className="text-sm font-medium text-neutral-800">
                  Jumlah Stok
                </p>
                <p className="mt-1 text-xs text-neutral-500">
                  Stok yang lebih rendah menjadi prioritas lebih tinggi.
                </p>
              </div>
            </div>

            <p className="mt-5 border-t border-neutral-100 pt-4 text-xs leading-6 text-neutral-500">
              Hasil akhir perhitungan ditentukan berdasarkan nilai Net Flow
              untuk menghasilkan peringkat prioritas restok barang.
            </p>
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
