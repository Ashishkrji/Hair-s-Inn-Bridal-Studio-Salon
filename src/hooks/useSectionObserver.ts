import { useEffect } from 'react';

export function useSectionObserver() {
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    
    // Default title fallback
    const defaultTitle = "Hair's Inn Bridal Studio & Salon | Premium Beauty Services in Ludhiana";
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            const sectionNames: Record<string, string> = {
              home: "Home",
              about: "About Us",
              services: "Services",
              bridal: "Bridal Makeup",
              gallery: "Gallery",
              reviews: "Reviews",
              book: "Book Appointment",
            };
            const sectionName = sectionNames[id];
            if (sectionName) {
              document.title = `${sectionName} | Hair's Inn Bridal Studio & Salon`;
            }
          }
        });
      },
      { rootMargin: '-40% 0px -60% 0px' }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
      document.title = defaultTitle;
    };
  }, []);
}
