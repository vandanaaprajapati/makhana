import { useEffect, useRef, useState } from "react"
import {
  FaBars,
  FaChevronDown,
  FaHandshake,
  FaTimes,
  FaInfoCircle
} from "react-icons/fa"
import { Link, NavLink } from "react-router-dom"
import { NAV_LINKS } from "./Navigation.jsx"
import logo from '../assets/logo.png'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState({})
  const [logoGlow, setLogoGlow] = useState(0)
  
  // State to control navbar visibility class
  const [isVisible, setIsVisible] = useState(true)

  const lastY = useRef(0)
  const lastTick = useRef(0)
  const glowDistance = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0
      const diff = y - lastY.current
      const now = performance.now()
      const dt = Math.max(16, now - lastTick.current || 16)

      if (Math.abs(diff) < 0.1) {
        lastY.current = y
        lastTick.current = now
        return
      }

      const scrollingUp = diff < 0
      const travel = Math.abs(diff) * (dt / 16)

      // Hide/Show Logic
      if (y < 10) {
        setIsVisible(true)
      } else if (diff > 10 && !scrollingUp) {
        setIsVisible(false)
      } else if (diff < -10 && scrollingUp) {
        setIsVisible(true)
      }

      // Existing Logo Glow Logic
      glowDistance.current += scrollingUp ? -travel * 1.25 : travel
      glowDistance.current = Math.max(0, Math.min(260, glowDistance.current))
      setLogoGlow(glowDistance.current / 260)

      lastY.current = y
      lastTick.current = now
    }

    lastY.current = window.scrollY || 0
    lastTick.current = performance.now()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className={`sticky top-0 z-50 border-b border-white/10 bg-[#041610] shadow-[0_12px_28px_-16px_rgba(0,0,0,0.75)] transition-transform duration-300 ease-in-out ${isVisible ? "translate-y-0" : "-translate-y-full"}`}>
      <div className="relative">
        <div
          className="pointer-events-none absolute inset-0 z-0"
          aria-hidden
          style={{
            background: "linear-gradient(102deg, #0a2f21 0%, #072419 52%, #03120d 100%)",
          }}
        />

        <div className="relative z-10 flex min-h-[5.35rem] items-stretch">
          <Link
            to="/"
            className="relative flex min-w-[13.4rem] items-center justify-center overflow-hidden px-4 sm:min-w-[15rem] sm:px-5"
            aria-label="Makhana Institute home"
          >
            <span
              className="absolute inset-0 z-0 bg-white"
              style={{
                clipPath: "polygon(0 0, calc(100% - 24px) 0, calc(100% - 6px) 50%, calc(100% - 24px) 100%, 0 100%)",
              }}
              aria-hidden
            />
            <span
              className="absolute inset-0 z-[1] bg-[#f5e6d3] transition-opacity duration-300 ease-out"
              style={{
                opacity: logoGlow,
                clipPath: "polygon(0 0, calc(100% - 24px) 0, calc(100% - 6px) 50%, calc(100% - 24px) 100%, 0 100%)",
              }}
              aria-hidden
            />
            
            <img
              src={logo}
              alt="Makhana Institute logo"
              className="relative z-[2] h-[3.15rem] w-auto max-w-[248px] object-contain sm:h-[3.55rem]"
            />
          </Link>

          <div className="ml-6 hidden min-w-0 flex-1 items-center justify-center lg:flex">
            <nav aria-label="Primary" className="flex min-w-0 items-stretch px-1 py-0.5">
              {NAV_LINKS.map((link, index) => {
                const Icon = link.icon || FaInfoCircle
                const hasSubmenu = link.isDropdown

                return (
                  <div key={index} className="group/nav relative flex items-stretch">
                    {index > 0 ? <span className="my-3 w-px bg-white/10" aria-hidden /> : null}
                    
                    {!hasSubmenu ? (
                      <NavLink
                        to={link.to}
                        end={link.to === "/"}
                        className={({ isActive }) =>
                          [
                            "mx-1 inline-flex min-w-[6.95rem] flex-col items-center justify-center gap-1.5 rounded px-2.5 py-[0.6rem] text-[9px] font-semibold uppercase tracking-[0.19em] transition",
                            isActive
                              ? "bg-white/10 text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)]"
                              : "text-[#f5e6d3]/88 hover:text-white",
                          ].join(" ")
                        }
                      >
                        <Icon className="h-[0.82rem] w-[0.82rem] text-white/70" />
                        <span>{link.display || link.label}</span>
                      </NavLink>
                    ) : (
                      /* DROP DOWN PARENT */
                      <div className="mx-1 cursor-pointer inline-flex min-w-[6.95rem] flex-col items-center justify-center gap-1.5 rounded px-2.5 py-[0.6rem] text-[9px] font-semibold uppercase tracking-[0.19em] text-[#f5e6d3]/88 hover:text-white transition">
                        <Icon className="h-[0.82rem] w-[0.82rem] text-white/70" />
                        <span className="inline-flex items-center gap-1.5">
                          {link.display || link.label}
                          <FaChevronDown className="h-[0.56rem] w-[0.56rem] transition-transform duration-300 group-hover/nav:rotate-180" />
                        </span>
                      </div>
                    )}

                    {/* DROP DOWN MENU */}
                    {hasSubmenu && (
                      <div className="pointer-events-none absolute left-1/2 top-full z-40 w-[17.5rem] -translate-x-1/2 pt-2 opacity-0 transition-all duration-300 group-hover/nav:pointer-events-auto group-hover/nav:opacity-100">
                        <div className="absolute top-0 left-0 h-4 w-full" />
                        
                        <div className="relative rounded-xl border border-white/10 bg-[#0a2a1c] p-2 shadow-xl">
                          <ul className="space-y-1">
                            {link.subLinks.map((sub, sIdx) => (
                              <li key={sub.to} className={sIdx < link.subLinks.length - 1 ? "border-b border-white/5 pb-1" : ""}>
                                <Link to={sub.to} className="block rounded-lg px-3 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-white/80 hover:bg-white/10 hover:text-white transition">
                                  {sub.display || sub.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </nav>
          </div>

          <div className="ml-auto flex items-center gap-2 pr-3 sm:pr-4">
            <Link
              to="/contact"
              className="group relative hidden min-h-[3.35rem] items-center gap-2 overflow-hidden rounded-lg border border-white/20 bg-white px-4 py-3 text-[10px] font-bold uppercase tracking-[0.17em] text-[#041610] shadow-md lg:inline-flex hover:bg-[#f5e6d3] transition"
            >
              <FaHandshake className="h-3.5 w-3.5" />
              Get a consultation
            </Link>

            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md border border-white/10 bg-white/5 p-2 text-white lg:hidden"
              onClick={() => setOpen(!open)}
            >
              {open ? <FaTimes className="h-4 w-4" /> : <FaBars className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/5 py-1.5 text-center text-[9px] font-semibold uppercase tracking-[0.31em] text-white/60">
        Field intelligence · Processing calipers · Market linkage
      </div>

      {/* MOBILE DROPDOWN */}
      <div id="mobile-nav" className={`border-t border-white/10 bg-[#0a2a1c] lg:hidden ${open ? "block" : "hidden"}`}>
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon || FaInfoCircle
            const hasSubmenu = link.isDropdown
            const isSubmenuOpen = Boolean(mobileSubmenuOpen[link.label])

            if (!hasSubmenu) {
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) => `flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold uppercase ${isActive ? "bg-white/10 text-white" : "text-white/70"}`}
                  onClick={() => setOpen(false)}
                >
                  <Icon className="h-4 w-4" />
                  <span>{link.display || link.label}</span>
                </NavLink>
              )
            }

            return (
              <div key={link.label} className="rounded-lg border border-white/5 bg-white/5">
                <div className="flex items-center justify-between pr-4">
                  <div className="flex items-center gap-3 px-4 py-3 text-sm font-semibold uppercase text-white/70">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{link.display || link.label}</span>
                  </div>
                  <button
                    onClick={() => setMobileSubmenuOpen((prev) => ({ ...prev, [link.label]: !prev[link.label] }))}
                    className="p-2 text-white/70"
                  >
                    <FaChevronDown className={`h-3 w-3 transition-transform ${isSubmenuOpen ? "rotate-180" : ""}`} />
                  </button>
                </div>
                {isSubmenuOpen && (
                  <ul className="px-3 pb-3">
                    {link.subLinks.map((sub) => (
                      <li key={sub.to} className="border-t border-white/5">
                        <Link to={sub.to} className="block px-3 py-2 text-xs uppercase text-white/60 hover:text-white" onClick={() => setOpen(false)}>
                          {sub.display || sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )
          })}
          <Link to="/contact" className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-bold uppercase text-[#041610]" onClick={() => setOpen(false)}>
            <FaHandshake className="h-5 w-5" />
            Get a consultation
          </Link>
        </nav>
      </div>
    </header>
  )
}