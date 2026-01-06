import { HiChevronRight } from "react-icons/hi";
import ReactIcon from "./icons/ReactIcon";
import TypeScriptIcon from "./icons/TypeScriptIcon";
import GitHubIcon from "./icons/GitHubIcon";
import PowerBIIcon from "./icons/PowerBIIcon";
import PowerAppsIcon from "./icons/PowerAppsIcon";
// import { icons } from "lucide-react";

const logos = [
  { name: "React", icons: ReactIcon },
  { name: "Typescript", icons: TypeScriptIcon },
  { name: "GitHub", icons: GitHubIcon },
  { name: "Power Apps", icons: PowerAppsIcon },
  { name: "Power BI", icons: PowerBIIcon },
];

const Jumbotron = () => {
  return (
    <section className="py[-10px] bg-[#080808] text-white">
      <div className="container mx-auto flex min-h-screen flex-col px-4 py-16 md:py-22">
        {/* ===== HERO ===== */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-24">
          {/* LEFT */}
          <div className="order-2 flex flex-col justify-center gap-6 md:order-1">
            <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">
              I'M ZAENAL <br />
              ARIFIN.
            </h1>

            <p className="max-w-xl font-mono text-base leading-relaxed text-white/70">
              I'm a Full Stack Software Developer at PT Toyota Motor
              Manufacturing Indonesia
            </p>

            <button className="group flex w-full items-center justify-center gap-2 rounded-md border border-green-400/40 bg-linear-to-b from-[#54b435] to-[#39921f] px-10 py-4 text-lg font-bold shadow-[0_0_60px_rgba(84,180,53,0.22)] transition hover:-translate-y-1 hover:shadow-[0_0_80px_rgba(84,180,53,0.35)] md:w-fit 
            "><a href="#get-in-touch">
              Let’s get started
              </a>
              <HiChevronRight className="text-xl transition group-hover:translate-x-1" />
            </button>
          </div>

          {/* RIGHT */}
          <div className="order-1 flex items-center justify-center md:order-2">
            <div className="h-55 w-55 overflow-hidden rounded-full border-4 border-white/5 shadow-[0_10px_40px_rgba(0,0,0,0.6)] md:h-90 md:w-90">
              <img
                src="/profile3.jpeg"
                alt="thumbnail"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* ===== PARTNERS ===== */}
        <div className="mt-20">
          <h3 className="mb-5 font-mono text-[16px] text-white/80">
            Technologies I Work With
          </h3>

          <div className="grid grid-cols-2 items-center gap-4.5 md:grid-cols-5">
            {logos.map((logo) => {
              const Icon = logo.icons;

              return (
                <div
                  key={logo.name}
                  className="group flex h-18 items-center justify-center gap-2 rounded-[10px] border border-white/3 bg-white/2 text-white/40 transition hover:border-white/10 hover:bg-white/4 hover:text-white"
                >
                  <Icon />
                  <span className="text-[13px] font-bold opacity-70 group-hover:opacity-100">
                    {logo.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* ===== FOOTER ===== */}
        <footer className="mt-12 border-t border-white/3 py-6.5 text-white/60">
          <div className="flex flex-col items-center justify-between gap-2 text-center md:flex-row">
            <p>© {new Date().getFullYear()} Zaenal Arifin — My Portfolio</p>

            <div className="flex gap-2.5 md:gap-4.5">
              <a
                href="#privacy"
                className="text-[14px] text-white/55 transition hover:text-white"
              >
                Privacy
              </a>
              <a
                href="#terms"
                className="text-[14px] text-white/55 transition hover:text-white"
              >
                Terms
              </a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default Jumbotron;
