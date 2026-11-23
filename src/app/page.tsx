import Navbar from "@/components/layout/navbar";
import Hero from "@/components/section/hero";
import About from "@/components/section/about";
import Skills from "@/components/section/skills";
import Projects from "@/components/section/projects";
import Footer from "@/components/section/footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />

        {/* Contact Section */}
        <section
          id="contact"
          className="mx-auto max-w-6xl px-6 py-20"
        >
          <div className="rounded-3xl border border-neutral-200/80 bg-white/70 p-8 shadow-[0_10px_40px_rgba(0,0,0,0.04)] backdrop-blur-xl md:p-12">
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              
              {/* Contact Text */}
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-green-500">
                  Get In Touch
                </p>

                <h2 className="text-3xl font-bold tracking-tight text-neutral-900 md:text-4xl">
                  Punya proyek dalam pikiran?
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-7 text-neutral-500 md:text-base">
                  Saya senang membantu mewujudkan ide Anda menjadi aplikasi
                  yang nyata. Jangan ragu untuk menghubungi saya.
                </p>
              </div>

              {/* Email Button */}
              <a
                href="mailto:vsyahry@gmail.com"
                className="inline-flex shrink-0 items-center gap-3 rounded-full bg-neutral-900 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-neutral-900/10 transition duration-300 hover:-translate-y-1 hover:bg-neutral-700"
              >
                Hubungi Saya
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            </div>

            {/* Social Media */}
            <div className="mt-10 border-t border-neutral-200 pt-7">
              <p className="mb-4 text-sm font-medium text-neutral-500">
                Find me on
              </p>

              <div className="flex flex-wrap items-center gap-3">

                {/* GitHub */}
                <a
                  href="https://github.com/darknebula-lgtm"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.64-1.24-1.64-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.2 3.26.92.1-.72.39-1.2.71-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/virgysyahri"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r=".5" fill="currentColor" />
                  </svg>
                </a>

              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
