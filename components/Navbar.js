"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const links = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/wireless-design", label: "Wireless Design" },
    { href: "/monitoring", label: "Monitoring" },
    { href: "/community-wifi", label: "Community WiFi" },
    { href: "/about", label: "About" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "bg-bgsurface/80 backdrop-blur-2xl border-b border-white/[0.06] shadow-[0_1px_0_rgba(255,255,255,0.03)]"
          : "bg-transparent border-b border-transparent"
      }`}
      style={{
        boxShadow: scrolled
          ? "inset 0 -1px 0 rgba(255,255,255,0.04), 0 4px 30px -10px rgba(0,0,0,0.3)"
          : "none",
      }}
    >
      <nav className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/logo.PNG"
            alt="HaloLink Logo"
            width={32}
            height={32}
            className="rounded-md"
          />
          <span className="font-semibold tracking-[0.15em] text-[11px] uppercase text-zinc-300 group-hover:text-white transition-colors duration-300">
            HaloLink Systems
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-0.5">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <div className="relative px-3 py-1.5" key={link.href}>
                <Link
                  href={link.href}
                  className={`text-[13px] tracking-wide transition-colors duration-200 ${
                    isActive
                      ? "text-white font-medium"
                      : "text-zinc-500 hover:text-zinc-200"
                  }`}
                >
                  {link.label}
                </Link>

                {isActive && (
                  <motion.div
                    layoutId="navbar-underline"
                    className="absolute left-2 right-2 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-gold/80 via-goldLight to-gold/80"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  />
                )}
              </div>
            );
          })}

          <Link
            href="/contact"
            className="ml-5 halo-button text-xs py-2 px-5"
          >
            Get in Touch
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-zinc-400 hover:text-white transition-colors duration-200 focus:outline-none"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5"
          >
            {open ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-bgsurface/95 backdrop-blur-2xl border-t border-white/[0.04] overflow-hidden"
          >
            <div className="flex flex-col px-6 py-6 gap-1">
              {links.map((link, i) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: i * 0.05,
                      type: "spring",
                      stiffness: 200,
                      damping: 20,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={`block py-2.5 text-sm tracking-wide transition-colors duration-200 ${
                        isActive
                          ? "text-gold font-medium"
                          : "text-zinc-500 hover:text-zinc-200"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: links.length * 0.05,
                  type: "spring",
                  stiffness: 200,
                  damping: 20,
                }}
              >
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="halo-button text-center text-sm mt-4 block"
                >
                  Get in Touch
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
