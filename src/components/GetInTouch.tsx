import { HiMail } from "react-icons/hi";
import { FaLinkedin, FaGithub, FaWhatsapp} from "react-icons/fa";

const GetInTouch = () => {
  return (
    <section id="contact" className="bg-[#080808] min-h-[100vh] mt-12 py-32 text-white">
      <div className="container mx-auto px-4">

        {/* ===== TITLE ===== */}
        <div className="mb-20 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Get In Touch
          </h2>
          <p className="mt-3 max-w-xl mx-auto font-mono text-white/60">
            Have a project, collaboration, or just want to say hi?
            Feel free to reach out.
          </p>
        </div>

        {/* ===== CONTENT ===== */}
        <div className="mx-auto max-w-3xl rounded-xl border border-white/[0.05] bg-white/[0.03] p-8 md:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">

          {/* CONTACT INFO */}
          <div className="mb-10 flex flex-col gap-4 text-center">
            <a
              href="mailto:arif4321456789@gmail.com"
              className="group flex items-center justify-center gap-3 text-white/70 transition hover:text-white"
            >
              <HiMail className="text-xl text-green-400" />
              <span className="font-mono">arif4321456789@gmail.com</span>
            </a>

            <div className="flex justify-center gap-6">
              <a
                href="https://github.com/username"
                target="_blank"
                className="text-white/60 transition hover:text-white"
              >
                <FaGithub className="text-2xl" />
              </a>

              <a
                href="https://linkedin.com/in/username"
                target="_blank"
                className="text-white/60 transition hover:text-white"
              >
                <FaLinkedin className="text-2xl" />
              </a>
              <a
                href="https://wa.me/6285742291388"
                target="_blank"
                className="text-white/60 transition hover:text-white"
              >
                <FaWhatsapp className="text-2xl" />
              </a>
            </div>
          </div>

          {/* CTA */}
          <div className="flex justify-center">
            <a
              href="mailto:arif4321456789@gmail.com"
              className="
                inline-flex items-center gap-2
                rounded-md
                border border-green-400/40
                bg-gradient-to-b from-[#54b435] to-[#39921f]
                px-8 py-4
                text-lg font-bold
                text-black
                shadow-[0_0_50px_rgba(84,180,53,0.25)]
                transition hover:-translate-y-1
                hover:shadow-[0_0_70px_rgba(84,180,53,0.4)]
              "
            >
              Let’s Talk
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default GetInTouch;
