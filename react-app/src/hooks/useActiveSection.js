import { useEffect, useState } from 'react';
import { navLinks } from '../data/school';

// Keep navigation in sync with the visible section.
export default function useActiveSection() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function updateNavigation() {
      const position = window.scrollY + 150;
      const current = [...navLinks].reverse().find(([id]) => {
        const section = document.getElementById(id);
        return section && section.offsetTop <= position;
      });
      setIsScrolled(window.scrollY > 50);
      if (current) setActiveSection(current[0]);
    }

    updateNavigation();
    window.addEventListener('scroll', updateNavigation, { passive: true });
    return () => window.removeEventListener('scroll', updateNavigation);
  }, []);

  return { activeSection, isScrolled };
}
