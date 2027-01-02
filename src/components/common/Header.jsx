import Icon from "./Icon";
import { useEffect, useRef, useState } from "react";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
  Link,
} from "@heroui/react";
import { image } from "../../data/school";
import { pageLinks } from "../../data/navigation";

const exploreIcons = {
  about: "school",
  faculty: "users",
  classes: "graduation",
  life: "community",
  activities: "activities",
  opportunities: "opportunity",
};

export default function Header({ activePage = "home" }) {
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [exploreOpen, setExploreOpen] = useState(false);
  const exploreRef = useRef(null);
  useEffect(() => {
    if (!exploreOpen) return undefined;
    const outside = (event) => {
      if (!exploreRef.current?.contains(event.target)) setExploreOpen(false);
    };
    const escape = (event) => {
      if (event.key === "Escape") setExploreOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [exploreOpen]);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const headerRef = useRef(null);
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    function closeOutside(event) {
      if (
        !headerRef.current?.contains(event.target) &&
        !event.target.closest(".school-menu")
      )
        setMenuOpen(false);
    }
    function closeOnEscape(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }
    function closeOnResize() {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnResize);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnResize);
    };
  }, [isMenuOpen]);
  function navigationLink(item) {
    return (
      <Link
        href={item.href}
        onPress={() => setMenuOpen(false)}
        className={`nav-link ${activePage === item.id ? "active" : ""}`}
        aria-current={activePage === item.id ? "page" : undefined}
      >
        {item.label}
      </Link>
    );
  }
  return (
    <div ref={headerRef}>
      <Navbar
        position="static"
        maxWidth="xl"
        isMenuOpen={isMenuOpen}
        onMenuOpenChange={setMenuOpen}
        className={`school-navbar ${isMenuOpen ? "menu-open" : ""} ${scrolled ? "scrolled" : ""}`}
        classNames={{ wrapper: "school-navbar-inner" }}
      >
        <NavbarBrand>
          <Link href="./" className="brand" onPress={() => setMenuOpen(false)}>
            <img src={image("light-logo.png")} alt="" />
            <span>
              GSG <small>Government School for Girls</small>
            </span>
          </Link>
        </NavbarBrand>
        <NavbarContent justify="end" className="hidden lg:flex gap-1">
          {pageLinks
            .filter((item) => ["home", "admissions"].includes(item.id))
            .map((item) => (
              <NavbarItem key={item.id}>{navigationLink(item)}</NavbarItem>
            ))}
          <NavbarItem>
            <div
              className={`nav-dropdown ${exploreOpen ? "is-open" : ""}`}
              ref={exploreRef}
            >
              <button
                type="button"
                className={`nav-link explore-trigger ${exploreIcons[activePage] ? "active" : ""}`}
                aria-expanded={exploreOpen}
                aria-controls="explore-menu"
                onClick={() => setExploreOpen(!exploreOpen)}
              >
                Explore
                <svg className="dropdown-chevron" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
              </button>
              <div
                id="explore-menu"
                className="nav-dropdown-menu"
                inert={!exploreOpen ? "" : undefined}
                aria-hidden={!exploreOpen}
              >
                {[
                  { title: "Our School", ids: ["about", "faculty"] },
                  {
                    title: "Learning & Life",
                    ids: ["classes", "life", "activities", "opportunities"],
                  },
                ].map((group) => (
                  <div key={group.title}>
                    <strong className="nav-group-title">{group.title}</strong>
                    {pageLinks
                      .filter((item) => group.ids.includes(item.id))
                      .map((item) => (
                        <a
                          key={item.id}
                          href={item.href}
                          onClick={() => setExploreOpen(false)}
                          aria-current={
                            activePage === item.id ? "page" : undefined
                          }
                        >
                          <span className="explore-icon" aria-hidden="true">
                            <Icon name={exploreIcons[item.id]} />
                          </span>
                          <span>
                            <b>{item.label}</b>
                            <small>
                              {
                                {
                                  about: "Our story and vision",
                                  faculty: "Meet our teachers",
                                  classes: "Learning at every stage",
                                  life: "Discover school life",
                                  activities: "Learning beyond lessons",
                                  opportunities: "Explore opportunities",
                                }[item.id]
                              }
                            </small>
                          </span>
                          <svg className="explore-arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                        </a>
                      ))}
                  </div>
                ))}
              </div>
            </div>
          </NavbarItem>
          {pageLinks
            .filter((item) => ["updates", "contact"].includes(item.id))
            .map((item) => (
              <NavbarItem key={item.id}>{navigationLink(item)}</NavbarItem>
            ))}
        </NavbarContent>
        <NavbarContent justify="end" className="lg:hidden">
          <NavbarMenuToggle
            aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
            className="menu-toggle"
            icon={
              <span
                className={`hamburger ${isMenuOpen ? "is-open" : ""}`}
                aria-hidden="true"
              >
                <span />
                <span />
                <span />
              </span>
            }
          />
        </NavbarContent>
        <NavbarMenu className="school-menu">
          {pageLinks
            .filter((item) => item.id !== "portal")
            .map((item) => (
              <NavbarMenuItem key={item.id}>
                {navigationLink(item)}
              </NavbarMenuItem>
            ))}
        </NavbarMenu>
      </Navbar>
    </div>
  );
}
