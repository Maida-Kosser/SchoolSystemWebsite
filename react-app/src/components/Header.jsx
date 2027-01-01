import { useEffect, useRef, useState } from 'react';
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenu, NavbarMenuItem, NavbarMenuToggle, Link } from '@heroui/react';
import { image } from '../data/school';
import { pageLinks } from '../data/navigation';

export default function Header({ activePage = 'home' }) {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  const headerRef = useRef(null);
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    function closeOutside(event) {
      if (!headerRef.current?.contains(event.target) && !event.target.closest('.school-menu')) setMenuOpen(false);
    }
    function closeOnEscape(event) { if (event.key === 'Escape') setMenuOpen(false); }
    function closeOnResize() { if (window.innerWidth >= 1024) setMenuOpen(false); }
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    window.addEventListener('resize', closeOnResize);
    return () => { document.removeEventListener('pointerdown', closeOutside); document.removeEventListener('keydown', closeOnEscape); window.removeEventListener('resize', closeOnResize); };
  }, [isMenuOpen]);
  function navigationLink(item) {
    return <Link href={item.href} onPress={() => setMenuOpen(false)} className={`nav-link ${activePage === item.id ? 'active' : ''}`} aria-current={activePage === item.id ? 'page' : undefined}>{item.label}</Link>;
  }
  return <div ref={headerRef}><Navbar position="static" maxWidth="xl" isMenuOpen={isMenuOpen} onMenuOpenChange={setMenuOpen} className={`school-navbar ${isMenuOpen ? 'menu-open' : ''} ${scrolled ? 'scrolled' : ''}`} classNames={{ wrapper: 'school-navbar-inner' }}>
    <NavbarBrand><Link href="./" className="brand" onPress={() => setMenuOpen(false)}><img src={image(isMenuOpen || scrolled ? 'dark-logo.png' : 'light-logo.png')} alt="" /><span>GSG <small>Government School for Girls</small></span></Link></NavbarBrand>
    <NavbarContent justify="end" className="hidden lg:flex gap-1">{pageLinks.filter((item) => ['home', 'admissions', 'updates', 'contact'].includes(item.id)).map((item) => <NavbarItem key={item.id}>{navigationLink(item)}</NavbarItem>)}<NavbarItem><details className="nav-dropdown"><summary className="nav-link">Explore <span aria-hidden="true">⌄</span></summary><div className="nav-dropdown-menu">{[{ title: 'Our School', ids: ['about', 'faculty'] }, { title: 'Learning & Life', ids: ['classes', 'life', 'activities', 'opportunities'] }].map((group) => <div key={group.title}><strong className="nav-group-title">{group.title}</strong>{pageLinks.filter((item) => group.ids.includes(item.id)).map((item) => <a key={item.id} href={item.href} aria-current={activePage === item.id ? 'page' : undefined}>{item.label}</a>)}</div>)}</div></details></NavbarItem></NavbarContent>
    <NavbarContent justify="end" className="lg:hidden"><NavbarMenuToggle aria-label={isMenuOpen ? 'Close navigation' : 'Open navigation'} className="menu-toggle" icon={<span className={`hamburger ${isMenuOpen ? 'is-open' : ''}`} aria-hidden="true"><span /><span /><span /></span>} /></NavbarContent>
    <NavbarMenu className="school-menu">{pageLinks.filter((item) => item.id !== 'portal').map((item) => <NavbarMenuItem key={item.id}>{navigationLink(item)}</NavbarMenuItem>)}</NavbarMenu>
  </Navbar></div>;
}
