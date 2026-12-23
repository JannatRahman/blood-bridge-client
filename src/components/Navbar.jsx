"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaUser, FaSignOutAlt, FaThLarge, FaBars, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import toast from "react-hot-toast";
import { authClient, useSession } from "@/lib/auth-client";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/");
    toast('Logged Out');
  };

  const getLinkClass = (path, exact = true) => {
    const isActive = exact ? pathname === path : pathname.startsWith(path);
    const base = "relative z-10 text-xs font-medium tracking-wide transition-colors duration-200 px-5 py-2.5 rounded-full text-center";
    if (isActive) {
      return `${base} text-white`;
    }
    return `${base} text-rose-200/75 hover:text-white`;
  };

  const renderNavPill = (isActive) =>
    isActive ? (
      <motion.span
        layoutId="navbar-active-pill"
        transition={{ type: "spring", stiffness: 380, damping: 32 }}
        className="absolute inset-0 -z-10 rounded-full bg-white/15 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] border border-white/10"
      />
    ) : null;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 backdrop-blur-md px-6 py-4 bg-[#7D0A0A]/92 dark:bg-[#2a0608]/95 dark:border-rose-900/30">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* LOGO SECTION */}
        <div className="flex items-center gap-3">
          <div className="h-8 flex items-center justify-center transform rotate-12">
            <Logo />
          </div>
          <Link href={'/'} className="flex items-center gap-2 group">
            {/* Modern Drop/Bridge Icon */}
           

            {/* Typographic Logo */}
            <div className="font-sans tracking-tight text-white">
              <span className="text-xl font-extrabold tracking-wide">BLOOD</span>
              <span className="text-xl font-light text-white/90">BRIDGE</span>
            </div>
          </Link>
        </div>

        {/* CENTER NAVIGATION LINKS (DESKTOP) */}
        <div className="hidden md:flex items-center bg-black/30 border border-white/10 p-1 rounded-full shadow-inner">
          <Link href="/" className={getLinkClass("/")}>
            {renderNavPill(pathname === "/")}
            Home
          </Link>
          <Link href="/requests" className={getLinkClass("/requests")}>
            {renderNavPill(pathname === "/requests")}
            Donation Requests
          </Link>

          {session && session?.user && (
            <Link
              href={`/funding`}
              className={getLinkClass("/funding", false)}
            >
              {renderNavPill(pathname.startsWith("/funding"))}
              Funding
            </Link>
          )}
        </div>

        {/* RIGHT ACTIONS (DESKTOP) */}
        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle variant="navbar" />
          {!session && (
            <div className="flex gap-5">
              <Link href='/login'>
                <button className="relative inline-flex items-center justify-center text-sm font-medium text-white bg-black/20 hover:bg-black/40 h-10 px-7 rounded-full border border-white/10 transition shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] active:scale-[0.98]">
                  Login
                </button>
              </Link>
              <Link
                href='/register'
                className="relative inline-flex bg-[#BF3131] items-center justify-center text-sm font-medium text-white hover:bg-[#7D0A0A] h-10 px-6 rounded-full border border-white/10 transition shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] active:scale-[0.98]">
                Sign Up
              </Link>
            </div>
          )}

          {session && session?.user && (
            (() => {
              const userRole = session.user.role || 'Donor';
              return (
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center transition-transform hover:scale-105 outline-none focus:outline-none cursor-pointer"
                  >
                    <p className="p-3 text-white text-xs">Welcome, {session.user.name}</p>
                    <Image
                      width={36}
                      height={36}
                      className="w-9 h-9 rounded-full object-cover border border-white/20 shadow-md"
                      src={session.user.image || "/fallback-avatar.png"}
                      alt={`${session.user.name || 'User'}'s profile picture`}
                    />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.96 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute right-0 mt-3 w-56 origin-top-right border border-white/10 rounded-2xl shadow-2xl backdrop-blur-xl py-2 z-50 bg-[#610808] dark:bg-slate-900 dark:border-slate-700"
                      >
                        <div className="px-4 py-2.5 border-b border-white/10 mb-1.5 cursor-default">
                          <p className="text-[10px] text-rose-300 font-bold uppercase tracking-wider">
                            {userRole} Account
                          </p>
                          <p className="font-bold text-white text-sm mt-0.5">{session.user.name}</p>
                          <p className="text-[11px] text-rose-200/70 truncate mt-0.5">{session.user.email}</p>
                        </div>

                        <Link
                          href={`/dashboard/${userRole.toLowerCase()}`}
                          onClick={() => setDropdownOpen(false)}
                          className="w-full flex items-center gap-2.5 px-4 py-2.5 text-left text-xs font-semibold text-rose-100 hover:text-white hover:bg-white/10 transition-colors"
                        >
                          <FaThLarge className="text-rose-300 text-sm shrink-0" />
                          <span>My Dashboard</span>
                        </Link>

                        <div className="border-t border-white/10 my-1.5" />

                        <button
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 px-4 py-2.5 text-left text-xs font-semibold text-rose-200 hover:text-white hover:bg-red-500/20 transition-colors cursor-pointer"
                        >
                          <FaSignOutAlt className="text-sm shrink-0" />
                          <span>Log Out</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })()
          )}
        </div>

        {/* MOBILE HAMBURGER BUTTON */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle variant="navbar-compact" />
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white text-xl p-2 focus:outline-none cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden mt-4 border border-white/10 rounded-2xl p-4 flex flex-col gap-3 shadow-xl bg-[#610808] dark:bg-slate-900 dark:border-slate-700 origin-top"
          >
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-2 rounded-xl text-sm transition-colors ${pathname === "/" ? "bg-white/15 text-white" : "text-rose-200/80 hover:bg-white/10 hover:text-white"}`}
            >
              Home
            </Link>
            <Link
              href="/requests"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-4 py-2 rounded-xl text-sm transition-colors ${pathname === "/requests" ? "bg-white/15 text-white" : "text-rose-200/80 hover:bg-white/10 hover:text-white"}`}
            >
              Donation Requests
            </Link>


            {session && session?.user && (
              <Link
                href={`/dashboard/${(session.user.role || 'Donor').toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2 rounded-xl text-sm transition-colors ${pathname.startsWith("/dashboard") ? "bg-white/15 text-white" : "text-rose-200/80 hover:bg-white/10 hover:text-white"}`}
              >
                Dashboard
              </Link>
            )}

            <div className="border-t border-white/10 my-1"></div>

            {/* Authentication states for mobile drawer */}
            {!session ? (
              <div className="flex flex-col gap-2">
                <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="w-full">
                  <button className="w-full text-center text-xs font-medium text-white bg-white/10 hover:bg-white/20 py-3 rounded-xl border border-white/10 cursor-pointer active:scale-[0.98] transition-all">
                    Login
                  </button>
                </Link>
                <Link href="/register" onClick={() => setMobileMenuOpen(false)} className="w-full">
                  <button className="w-full text-center text-xs font-medium text-white bg-[#BF3131] hover:bg-[#9c2525] py-3 rounded-xl border border-white/10 cursor-pointer active:scale-[0.98] transition-all">
                    Sign Up
                  </button>
                </Link>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold text-rose-200 bg-red-500/10 hover:bg-red-500/20 active:scale-[0.98] transition-all cursor-pointer"
              >
                <FaSignOutAlt className="text-sm" />
                <span>Log Out</span>
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}