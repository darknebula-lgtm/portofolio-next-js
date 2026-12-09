const steps = [
  {
    number: "01",
    title: "Analisis",
    desc: "Memahami kebutuhan pengguna, tujuan sistem, dan alur bisnis.",
  },
  {
    number: "02",
    title: "Perancangan",
    desc: "Merancang struktur database, arsitektur aplikasi, dan alur fitur.",
  },
  {
    number: "03",
    title: "Desain UI",
    desc: "Membuat antarmuka yang bersih, responsif, dan nyaman digunakan.",
  },
  {
    number: "04",
    title: "Pengembangan",
    desc: "Membangun aplikasi dengan kode yang rapi, cepat, dan terstruktur.",
  },
  {
    number: "05",
    title: "Uji & Rilis",
    desc: "Memvalidasi fungsionalitas sistem hingga siap digunakan pengguna.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="border-y border-neutral-100 bg-neutral-50/40 py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-green-500">
          Proses Kerja
        </p>
        <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-neutral-900">
          Alur Pengembangan
        </h2>

        <div className="relative mt-12">
          {/* Connecting line on desktop */}
          <div
            aria-hidden="true"
            className="absolute top-5 right-10 left-5 hidden h-px bg-neutral-200 md:block"
          />

          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-5 md:gap-6">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                <div className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-xs font-bold text-neutral-800 shadow-xs">
                  {step.number}
                </div>

                <h3 className="mt-5 text-[15px] font-semibold text-neutral-900">
                  {step.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-neutral-500">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
