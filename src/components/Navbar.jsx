import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { companyInfo } from '../data/mitagroData';

const navLinks = [
  { path: '/', label: 'Início' },
  { path: '/sobre', label: 'Sobre nós' },
  { path: '/projetos', label: 'Projetos' },
  { path: '/produtos', label: 'Produtos' },
  { path: '/servicos', label: 'Serviços' },
  { path: '/parceiros', label: 'Parceiros' },
  { path: '/galeria', label: 'Galeria' },
  { path: '/contactos', label: 'Contactos' },
];

// Spring-like easing used by every indicator
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

/**
 * "Liquid" transition: the leading edge of the pill travels faster than the
 * trailing edge, so the capsule stretches and then settles (Stripe / Apple feel).
 */
const liquid = (dir, slow = 560, fast = 300) =>
  dir === 'r'
    ? `left ${slow}ms ${EASE}, right ${fast}ms ${EASE}`
    : `left ${fast}ms ${EASE}, right ${slow}ms ${EASE}`;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const isHome = pathname === '/';
  const solid = !isHome || scrolled || open;

  const listRef = useRef(null);
  const itemRefs = useRef([]);
  const progressRef = useRef(null);
  const ctaRef = useRef(null);
  const prevActiveRef = useRef(null);

  const activeIndex = navLinks.findIndex((l) =>
    l.path === '/' ? pathname === '/' : pathname.startsWith(l.path)
  );

  const [active, setActive] = useState({ left: 0, right: 0, dir: 'r', animate: false, mounted: false });
  const [dashing, setDashing] = useState(false);
  const [hover, setHover] = useState({ left: 0, right: 0, dir: 'r', visible: false, instant: true, index: -1 });

  /* ---------- Geometry ---------- */
  const measure = useCallback((i) => {
    const list = listRef.current;
    const el = itemRefs.current[i];
    if (!list || !el) return null;
    // getBoundingClientRect is immune to offsetParent changes caused by the
    // entrance animation (transform/filter on <li>); it only shifts on Y.
    const lr = list.getBoundingClientRect();
    const er = el.getBoundingClientRect();
    const left = er.left - lr.left - list.clientLeft;
    return {
      left,
      right: list.clientWidth - left - er.width,
    };
  }, []);

  // Slide the active capsule whenever the route changes
  useLayoutEffect(() => {
    if (activeIndex < 0) return;
    const r = measure(activeIndex);
    if (!r) return;
    const isFirst = prevActiveRef.current === null || prevActiveRef.current === activeIndex;
    prevActiveRef.current = activeIndex;
    setActive((prev) => ({ ...r, dir: r.left >= prev.left ? 'r' : 'l', animate: !isFirst, mounted: true }));
    if (!isFirst) {
      // Dot stretches into a micro-dash while the capsule travels, then settles back
      setDashing(true);
      const t = setTimeout(() => setDashing(false), 520);
      return () => clearTimeout(t);
    }
  }, [activeIndex, measure]);

  // Keep indicators aligned on resize / font load (without animating)
  useEffect(() => {
    const realign = () => {
      if (activeIndex >= 0) {
        const r = measure(activeIndex);
        if (r) setActive((prev) => ({ ...prev, ...r, animate: false }));
      }
    };
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(realign) : null;
    if (ro && listRef.current) ro.observe(listRef.current);
    window.addEventListener('resize', realign);
    document.fonts?.ready?.then(realign);
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', realign);
    };
  }, [activeIndex, measure]);

  /* ---------- Hover pill ---------- */
  const handleEnter = (i) => {
    const r = measure(i);
    if (!r) return;
    setHover((prev) => ({
      ...r,
      index: i,
      visible: true,
      instant: !prev.visible, // first entry fades in place, then it slides
      dir: r.left >= prev.left ? 'r' : 'l',
    }));
  };
  const handleLeave = () => setHover((h) => ({ ...h, visible: false, instant: false, index: -1 }));

  /* ---------- Scroll state + progress line (no re-render per frame) ---------- */
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 40);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
        }
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  /* ---------- Magnetic CTA ---------- */
  const onCtaMove = (e) => {
    const el = ctaRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    el.style.transform = `translate(${x * 0.16}px, ${y * 0.3}px)`;
  };
  const onCtaLeave = () => {
    if (ctaRef.current) ctaRef.current.style.transform = '';
  };

  const wa = `https://wa.me/${companyInfo.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de falar com a equipa da Mitagro.')}`;

  const hoverOnActive = hover.index === activeIndex;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ease-out border-b ${
        solid
          ? 'bg-white border-slate-200/70 shadow-[0_1px_0_rgba(15,23,42,0.02),0_8px_30px_-12px_rgba(20,83,45,0.12)]'
          : 'bg-transparent border-transparent'
      }`}
    >
      <nav
        className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-[height] duration-500 ease-out ${
          scrolled ? 'h-16' : 'h-16 lg:h-[76px]'
        }`}
      >
        {/* Logo (unchanged) */}
        <Link
          to="/"
          className="flex items-center gap-2 nav-enter group shrink-0"
          style={{ animationDelay: '0ms' }}
          aria-label="Mitagro - Início"
        >
          <img
            src="/logo/mitagro.png"
            alt="Mitagro"
            className={`h-9 lg:h-10 w-auto object-contain transition duration-500 group-hover:scale-[1.03] ${
              solid ? '' : 'brightness-0 invert drop-shadow'
            }`}
          />
        </Link>

        {/* ---------------- Desktop navigation with liquid indicators ---------------- */}
        <ul
          ref={listRef}
          onMouseLeave={handleLeave}
          className="hidden lg:flex relative items-center gap-0.5 xl:gap-1"
        >
          {/* Hover pill: light outline that magnetically slides between items */}
          <span
            aria-hidden="true"
            className={`nav-liquid absolute top-1/2 h-9 rounded-full pointer-events-none ${
              solid
                ? 'bg-slate-900/[0.025] shadow-[inset_0_0_0_1px_rgba(22,101,52,0.16)]'
                : 'bg-white/10 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.28)]'
            }`}
            style={{
              left: hover.left,
              right: hover.right,
              opacity: hover.visible && !hoverOnActive ? 1 : 0,
              transform: `translateY(-50%) scale(${hover.visible ? 1 : 0.9})`,
              filter: hover.visible ? 'blur(0px)' : 'blur(2px)',
              transition: hover.instant
                ? `opacity 240ms ease, transform 360ms ${EASE}, filter 300ms ease`
                : `${liquid(hover.dir, 460, 240)}, opacity 240ms ease, transform 360ms ${EASE}, filter 300ms ease`,
            }}
          />

          {/* Active capsule: soft sage pill + glowing micro-dot */}
          <span
            aria-hidden="true"
            className={`nav-liquid absolute top-1/2 -translate-y-1/2 h-9 rounded-full pointer-events-none ${
              solid
                ? 'bg-[#E8F2EC] shadow-[inset_0_0_0_1px_rgba(22,101,52,0.08),0_1px_2px_rgba(20,83,45,0.06)]'
                : 'bg-white/[0.16] backdrop-blur-md shadow-[inset_0_0_0_1px_rgba(255,255,255,0.24)]'
            }`}
            style={{
              left: active.left,
              right: active.right,
              opacity: active.mounted && activeIndex >= 0 ? 1 : 0,
              transition: active.animate
                ? `${liquid(active.dir)}, background-color 400ms ease, opacity 300ms ease`
                : 'background-color 400ms ease, opacity 300ms ease',
            }}
          >
            <span
              className={`nav-dot absolute left-1/2 -translate-x-1/2 top-[calc(100%+6px)] h-[3px] rounded-full ${
                solid ? 'bg-agro-600' : 'bg-agro-300'
              }`}
              style={{
                width: dashing ? 16 : 3,
                transition: `width 420ms ${EASE}, background-color 400ms ease`,
              }}
            />
          </span>

          {navLinks.map((item, i) => (
            <li key={item.path} className="nav-enter" style={{ animationDelay: `${80 + i * 45}ms` }}>
              <NavLink
                ref={(el) => (itemRefs.current[i] = el)}
                to={item.path}
                end={item.path === '/'}
                onMouseEnter={() => handleEnter(i)}
                onFocus={() => handleEnter(i)}
                onBlur={handleLeave}
                className={({ isActive }) =>
                  `relative z-10 flex items-center h-9 px-3 xl:px-4 rounded-full text-[14px] xl:text-[14.5px] font-medium tracking-[-0.01em] whitespace-nowrap outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-agro-500/50 ${
                    solid
                      ? isActive
                        ? 'text-agro-800'
                        : 'text-slate-600 hover:text-slate-900'
                      : isActive
                        ? 'text-white'
                        : 'text-white/80 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* ---------------- CTA (magnetic + shine) ---------------- */}
        <div className="hidden lg:flex items-center nav-enter shrink-0" style={{ animationDelay: '480ms' }}>
          <a
            ref={ctaRef}
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            onMouseMove={onCtaMove}
            onMouseLeave={onCtaLeave}
            className={`group relative overflow-hidden inline-flex items-center gap-2 pl-2 pr-5 py-2 rounded-full text-[14px] font-semibold tracking-[-0.01em] transition-[transform,background-color,color,box-shadow] duration-300 ease-out active:scale-95 ${
              solid
                ? 'bg-agro-700 hover:bg-agro-800 text-white shadow-[0_8px_22px_-8px_rgba(21,128,61,0.6)] hover:shadow-[0_12px_28px_-8px_rgba(21,128,61,0.7)]'
                : 'bg-white text-agro-900 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.45)]'
            }`}
          >
            {/* Shine sweep */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-[20deg] bg-gradient-to-r from-transparent via-white/35 to-transparent translate-x-[-120%] group-hover:translate-x-[420%] transition-transform duration-[900ms] ease-out"
            />
            <span
              className={`relative grid place-items-center w-7 h-7 rounded-full transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110 ${
                solid ? 'bg-white/15' : 'bg-agro-50'
              }`}
            >
              <MessageCircle className="w-4 h-4" />
            </span>
            <span className="relative">Fale connosco</span>
          </a>
        </div>

        {/* ---------------- Mobile hamburger (morphs into X) ---------------- */}
        <button
          onClick={() => setOpen(!open)}
          className={`lg:hidden relative w-10 h-10 rounded-full grid place-items-center transition-colors duration-300 ${
            solid ? 'text-slate-800 hover:bg-slate-100' : 'text-white hover:bg-white/10'
          }`}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
        >
          <span className="relative block w-5 h-3.5">
            <span className={`absolute left-0 h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
            <span className={`absolute left-0 top-1.5 h-[2px] rounded-full bg-current transition-all duration-300 ${open ? 'w-0 opacity-0' : 'w-3.5 opacity-100'}`} />
            <span className={`absolute left-0 h-[2px] w-5 rounded-full bg-current transition-all duration-300 ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
          </span>
        </button>
      </nav>

      {/* Scroll progress micro-indicator */}
      <div
        aria-hidden="true"
        className={`absolute left-0 right-0 bottom-0 h-[2px] overflow-hidden transition-opacity duration-500 ${
          solid && scrolled ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          ref={progressRef}
          className="h-full origin-left bg-gradient-to-r from-agro-500 via-agro-600 to-harvest-400"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* ---------------- Mobile drawer (smooth height + staggered items) ---------------- */}
      <div
        className={`lg:hidden grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div className="bg-white border-t border-slate-100 max-h-[calc(100vh-4rem)] overflow-y-auto">
            <ul className="px-4 py-3 space-y-1">
              {navLinks.map((item, i) => (
                <li
                  key={item.path}
                  className="transition-all duration-500"
                  style={{
                    transitionDelay: open ? `${60 + i * 35}ms` : '0ms',
                    opacity: open ? 1 : 0,
                    transform: open ? 'translateY(0)' : 'translateY(-8px)',
                  }}
                >
                  <NavLink
                    to={item.path}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-4 py-3 rounded-2xl text-[15px] font-medium tracking-[-0.01em] transition-colors ${
                        isActive ? 'bg-[#E8F2EC] text-agro-800' : 'text-slate-700 hover:bg-slate-50'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.label}</span>
                        {isActive && <span className="nav-dot w-[5px] h-[5px] rounded-full bg-agro-600" />}
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="p-4 border-t border-slate-100">
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-agro-700 hover:bg-agro-800 text-white font-semibold py-3 rounded-full shadow-[0_8px_22px_-8px_rgba(21,128,61,0.6)] transition active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Fale connosco</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
