import { HiMenu } from "react-icons/hi";
import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-[30] bg-black">
      {/* DESKTOP */}
      <div className="container mx-auto hidden items-center justify-between gap-5 py-4 md:flex">
        {/* BRAND */}
        <div className="font-bold tracking-[2px] text-white">My Portofolio</div>

        {/* NAV LINKS */}
        <nav className="flex items-center gap-7">
          <a
            href="#home"
            className="p-2 font-mono text-[14px] text-white/65 transition hover:text-white"
          >
            Home
          </a>
          <a
            href="#case-studies"
            className="p-2 font-mono text-[14px] text-white/65 transition hover:text-white"
          >
            Case Studies
          </a>
          <a
            href="#about-me"
            className="p-2 font-mono text-[14px] text-white/65 transition hover:text-white"
          >
            About Me
          </a>
          <a
            href="#experience"
            className="p-2 font-mono text-[14px] text-white/65 transition hover:text-white"
          >
            Experience
          </a>
          <a
            href="#get-in-touch"
            className="p-2 font-mono text-[14px] text-white/65 transition hover:text-white"
          >
            Get In Touch
          </a>
        </nav>
        <div className="flex items-center gap-3 text-white/50">
          <span className="text-[14px] font-bold opacity-90">in</span>
          <span className="text-[14px] font-bold opacity-90">
            <FaWhatsapp />
          </span>
          <span className="text-[14px] font-bold opacity-90">
            <FaInstagram />
          </span>
        </div>
      </div>

      {/* MOBILE */}
      <div className="flex items-center justify-between px-4 py-4 text-white md:hidden">
        <p className="font-bold tracking-[2px]">My Portofolio</p>
        <HiMenu className="text-2xl opacity-80" />
      </div>
    </header>
  );
};

export default Navbar;
