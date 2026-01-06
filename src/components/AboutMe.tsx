import ReactIcon from "./icons/ReactIcon";
import TypeScriptIcon from "./icons/TypeScriptIcon";
import GitHubIcon from "./icons/GitHubIcon";
import PowerBIIcon from "./icons/PowerBIIcon";
import PowerAppsIcon from "./icons/PowerAppsIcon";
import HtmlIcon from "./icons/HtmlIcon";
import CssIcon from "./icons/CssIcon";
import JavaScriptIcon from "./icons/JavaScriptIcon";
import TailwindIcon from "./icons/TailwindIcon";
import PowerAutomateIcon from "./icons/PowerAutomateIcon";


const skills = [
  { name: "React", icon: ReactIcon },
  { name: "TypeScript", icon: TypeScriptIcon },
  { name: "GitHub", icon: GitHubIcon },
  { name: "Power BI", icon: PowerBIIcon },
  { name: "Power Apps", icon: PowerAppsIcon },
  { name: "HTML", icon: HtmlIcon },
  { name: "CSS", icon: CssIcon},
  { name: "JavaScript", icon: JavaScriptIcon },
  { name: "Tailwind", icon: TailwindIcon },
  { name: "Power Automate", icon: PowerAutomateIcon },
];

const AboutMe = () => {
  return (
    <section id="about" className="bg-[#080808] py-20 text-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-24">
          
          {/* LEFT - PHOTO */}
          <div className="flex justify-center">
            <div className="h-[240px] w-[240px] overflow-hidden rounded-2xl border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.6)] md:h-[360px] md:w-[360px]">
              <img
                src="/profile1.jpg"
                alt="About me"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* RIGHT - CONTENT */}
          <div className="flex flex-col gap-6">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              About Me
            </h2>

            <p className="max-w-xl font-mono text-base leading-relaxed text-white/70">
              I’m a Full Stack Software Developer with experience in building
              internal manufacturing systems, digital dashboards, and modern web
              applications. I focus on clean code, scalable architecture, and
              user-friendly interfaces.
            </p>

            <p className="max-w-xl font-mono text-base leading-relaxed text-white/70">
              Currently working at <span className="text-white">PT Toyota Motor Manufacturing Indonesia</span>,
              I often bridge production needs with digital solutions using web
              technologies and Microsoft Power Platform.
            </p>

          </div>
        </div>

                              {/* SKILLS */}
            <div className="mt-24">
              <h3 className="mb-4 font-extrabold text-md text-white/80">
                Core Skills
              </h3>

              <div className="grid  gap-3 md:grid-cols-5">
                {skills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      className="group flex items-center gap-2 rounded-lg border border-white/[0.04] bg-white/[0.03] px-4 py-3 text-white/60 transition hover:border-white/10 hover:bg-white/[0.06] hover:text-white"
                    >
                      <Icon />
                      <span className="text-sm font-semibold">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
      </div>
    </section>
  );
};

export default AboutMe;
