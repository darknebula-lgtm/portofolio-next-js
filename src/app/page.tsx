import { ArrowRight, Mail } from "lucide-react";
import { GithubIcon, InstagramIcon } from "@/components/social-icons";
import Navbar from "@/components/layout/navbar";
import Hero from "@/components/section/hero";
import About from "@/components/section/about";
import Skills from "@/components/section/skills";
import Projects from "@/components/section/projects";
import Process from "@/components/section/process";
import Credentials from "@/components/section/credentials";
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
        <Process />
        <Credentials />

        {/* Contact / Let's Work Together CTA Band */}
        <section
          id="contact"
          className="relative overflow-hidden border-t border-neutral-100 bg-neutral-50/70 py-20"
        >
          {/* Subtle decorative dot pattern on the right matching the reference */}
          <div
            aria-hidden="true"
            className="bg-dot-grid pointer-events-none absolute right-6 bottom-4 h-36 w-56 opacity-60"
          />

          <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-green-500">
                Get In Touch
              </p>

              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
                Punya proyek dalam pikiran?
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-500 md:text-[15px]">
                Saya senang membantu mewujudkan ide Anda menjadi aplikasi yang
                nyata. Jangan ragu untuk menghubungi saya.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="https://github.com/darknebula-lgtm"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-700 shadow-2xs transition hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
                >
                  <GithubIcon size={15} />
                  GitHub
                </a>

                <a
                  href="https://www.instagram.com/virgysyahri"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-700 shadow-2xs transition hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
                >
                  <InstagramIcon size={15} />
                  Instagram
                </a>

                <a
                  href="mailto:vsyahry@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-700 shadow-2xs transition hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
                >
                  <Mail size={15} />
                  vsyahry@gmail.com
                </a>
              </div>
            </div>

            <a
              href="mailto:vsyahry@gmail.com"
              className="inline-flex shrink-0 items-center gap-2.5 rounded-lg bg-neutral-900 px-7 py-3.5 text-sm font-medium text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-neutral-800"
            >
              Hubungi Saya
              <ArrowRight size={16} />
            </a>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
