import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "Case Studies", href: "#case-studies" },
    { name: "About Me", href: "#about-me" },
    { name: "Experience", href: "#experience" },
    { name: "Get In Touch", href: "#get-in-touch" },
  ];

  return (
    <header className="sticky top-0 z-30 bg-black/70 backdrop-blur border-b border-white/5">
      {/* ===== DESKTOP ===== */}
      <div className="container mx-auto hidden items-center justify-between gap-5 py-4 md:flex">
        {/* BRAND */}
        <div className="font-bold tracking-[2px] text-white">
          My Portfolio
        </div>

        {/* NAV LINKS */}
        <nav className="flex items-center gap-7">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="p-2 font-mono text-[14px] text-white/65 transition hover:text-white"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* SOCIAL */}
        <div className="flex items-center gap-3 text-white/50">
          <span className="text-[14px] font-bold opacity-90">in</span>
          <FaWhatsapp />
          <FaInstagram />
        </div>
      </div>

      {/* ===== MOBILE ===== */}
      <div className="flex items-center justify-between px-4 py-4 text-white md:hidden">
        <p className="font-bold tracking-[2px]">My Portfolio</p>

        <button onClick={() => setOpen(!open)}>
          {open ? (
            <HiX className="text-2xl" />
          ) : (
            <HiMenu className="text-2xl" />
          )}
        </button>
      </div>

      {/* ===== MOBILE MENU ===== */}
      {open && (
        <div className="md:hidden">
          <div className="flex flex-col gap-4 border-t border-white/5 bg-black px-6 py-6">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="
                  font-mono text-sm
                  text-white/70
                  transition hover:text-white
                "
              >
                {link.name}
              </a>
            ))}

            <div className="mt-4 flex gap-4 text-white/50">
              <FaWhatsapp />
              <FaInstagram />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
