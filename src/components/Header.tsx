"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { countries, regions } from "@/lib/data";
import ThemeToggle from "./ThemeToggle";
import styles from "./Header.module.css";

const assetBasePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const reviewsUrl = process.env.NEXT_PUBLIC_REVIEWS_TG_URL?.trim() || "";
const validReviewsUrl = /^https:\/\/t\.me\/[a-zA-Z0-9_+/-]+$/.test(reviewsUrl) ? reviewsUrl : "";
const popularCountries = [
  { href: "/visas#europe", name: "Шенген" },
  { href: "/visas/schengen-russia/", name: "Шенген в России" },
  { href: "/visas/usa", name: "США" },
  { href: "/visas/uk", name: "Великобритания" },
  { href: "/visas/australia", name: "Австралия" },
  { href: "/visas/new-zealand", name: "Новая Зеландия" },
  { href: "/visas/canada", name: "Канада" },
  { href: "/visas/japan", name: "Япония" },
];

const IconSearch = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="10.7" cy="10.7" r="6.4" stroke="currentColor" strokeWidth="1.7" /><path d="m15.6 15.6 5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" /></svg>;

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [visasOpen, setVisasOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setVisasOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMobileOpen(false); setVisasOpen(false); setSearchOpen(false); }
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      // The desktop menu is hidden on phones. Taps inside the mobile dropdown
      // must not close it on pointerdown before its links receive the click.
      const insideDesktopMenu = menuRef.current?.contains(target) ?? false;
      const insideMobileMenu = mobileNavRef.current?.contains(target) ?? false;
      if (!insideDesktopMenu && !insideMobileMenu) setVisasOpen(false);
      if (searchRef.current && !searchRef.current.contains(target)) setSearchOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onPointer); };
  }, []);

  const closeAll = () => { setVisasOpen(false); setMobileOpen(false); setSearchOpen(false); };
  const searchResults = [
    ...regions.map((region) => ({ name: region.title, href: `/visas#${region.slug}`, type: "География" })),
    ...countries.map((country) => ({ name: country.name, href: `/visas/${country.slug}`, type: "Страна" })),
    ...regions.flatMap((region) => region.countries
      .filter((destination) => !destination.slug)
      .map((destination) => ({ name: destination.name, href: "/contacts#contact-form", type: "Направление" }))),
  ].filter((item) => item.name.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <header className={`${styles.header} ${pathname === "/" ? styles.referenceHomeHeader : ""}`}>
      <div className={`container ${styles.inner}`}>
        <nav className={styles.desktopNav} aria-label="Основная навигация">
          <div className={styles.dropdownAnchor} ref={menuRef}>
            <button type="button" className={`${styles.navLink} ${pathname.startsWith("/visas") ? styles.active : ""}`}
              aria-expanded={visasOpen} aria-controls="visas-menu" onClick={() => { setVisasOpen(!visasOpen); setSearchOpen(false); }}>
              Визы <span aria-hidden="true" className={styles.chevron}>⌄</span>
            </button>
            {visasOpen && (
              <div className={styles.dropdown} id="visas-menu">
                <div><p className={styles.menuHeading}>Популярные направления</p>{popularCountries.map((country) => <Link key={country.href} href={country.href} onClick={closeAll}>{country.name}</Link>)}<Link className={styles.allLink} href="/visas" onClick={closeAll}>Все направления ↗</Link></div>
              </div>
            )}
          </div>
          <Link className={styles.navLink} href="/consultation">Консультация</Link>
          <Link className={styles.navLink} href="/contacts">Контакты</Link>
          {validReviewsUrl ? <a className={styles.navLink} href={validReviewsUrl} target="_blank" rel="noopener noreferrer">Отзывы ↗</a> : <span className={`${styles.navLink} ${styles.pendingLink}`} title="Ссылка на Telegram-канал отзывов ещё не добавлена">Отзывы</span>}
          <Link className={styles.navLink} href="/about">О нас</Link>
        </nav>
        <Link className={styles.brand} href="/" aria-label="VIZERA — на главную" title="На главную" onClick={closeAll}><img className={styles.brandWordmark} src={`${assetBasePath}/images/vizera-header-wordmark.png`} width={146} height={42} alt="" /></Link>
        <div className={styles.actions}>
          <div className={styles.searchAnchor} ref={searchRef}>
            <button type="button" className={styles.searchButton} aria-label="Поиск направлений" aria-expanded={searchOpen} aria-controls="site-search" onClick={() => { setSearchOpen(!searchOpen); setVisasOpen(false); }}><IconSearch /></button>
            {searchOpen && <div className={styles.searchPanel} id="site-search"><label htmlFor="destination-search">Найти направление</label><input autoFocus id="destination-search" type="search" placeholder="Страна или регион" value={query} onChange={(event) => setQuery(event.target.value)} /><div className={styles.searchResults}>{searchResults.length ? searchResults.slice(0, 10).map((item) => <Link href={item.href} key={item.href} onClick={closeAll}><span>{item.name}</span><small>{item.type}</small></Link>) : <p>По вашему запросу направлений не найдено.</p>}</div></div>}
          </div>
          <ThemeToggle className={styles.themeToggle} />
          <Link className={styles.desktopCta} href="/contacts#contact-form">Оставить заявку</Link>
          <button type="button" className={styles.mobileToggle} aria-expanded={mobileOpen} aria-controls="mobile-navigation" aria-label={mobileOpen ? "Закрыть меню" : "Открыть меню"} onClick={() => setMobileOpen(!mobileOpen)}><span /><span /><span /></button>
        </div>
      </div>
      {mobileOpen && <nav ref={mobileNavRef} className={styles.mobileNav} id="mobile-navigation" aria-label="Мобильная навигация">
        <Link onClick={closeAll} href="/">Главная</Link><Link onClick={closeAll} href="/visas">Все направления</Link>
        <button className={styles.mobileSubToggle} type="button" onClick={() => setVisasOpen(!visasOpen)} aria-expanded={visasOpen} aria-controls="mobile-popular-directions">Популярные направления <span>{visasOpen ? "−" : "+"}</span></button>
        {visasOpen && <div className={styles.mobileSub} id="mobile-popular-directions">{popularCountries.map((country) => <Link key={country.href} href={country.href} onClick={closeAll}>{country.name}</Link>)}</div>}
        <Link onClick={closeAll} href="/consultation">Консультация</Link><Link onClick={closeAll} href="/contacts">Контакты</Link>{validReviewsUrl ? <a href={validReviewsUrl} target="_blank" rel="noopener noreferrer" onClick={closeAll}>Отзывы ↗</a> : <span className={styles.pendingLink} title="Ссылка на Telegram-канал отзывов ещё не добавлена">Отзывы</span>}<Link onClick={closeAll} href="/about">О нас</Link><Link className={styles.mobileContact} onClick={closeAll} href="/contacts#contact-form">Оставить заявку ↗</Link>
      </nav>}
    </header>
  );
}
