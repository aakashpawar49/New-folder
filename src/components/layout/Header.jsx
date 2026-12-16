import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import profile from '@/data/profile';
import useActiveSection from '@/hooks/useActiveSection';

const SECTION_IDS = profile.navigation.map((item) => item.href.slice(1));

// Running header of the sheet: name, contents and the résumé, on every screen of the page.
const Header = () => {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open]);

  return (
    <header className="no-print sticky top-0 z-40 border-b-2 border-ink bg-paper">
      <div className="wrap flex h-(--header) items-center justify-between gap-4">
        <a href="#top" className="text-sm font-bold whitespace-nowrap" onClick={() => setOpen(false)}>
          {profile.name}
        </a>

        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex items-center gap-4 text-sm font-[650]">
            {profile.navigation.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  aria-current={active === item.href.slice(1) ? 'location' : undefined}
                  className="nav-link"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={profile.resumeUrl} download className="btn btn-solid btn-sm">
            <Download aria-hidden="true" className="h-3.5 w-3.5" />
            <span>
              Résumé<span className="max-sm:sr-only"> (PDF)</span>
            </span>
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="contents"
            onClick={() => setOpen((value) => !value)}
            className="btn btn-line btn-sm lg:hidden"
          >
            {open ? (
              <X aria-hidden="true" className="h-3.5 w-3.5" />
            ) : (
              <Menu aria-hidden="true" className="h-3.5 w-3.5" />
            )}
            Contents
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="contents"
          aria-label="Sections"
          className="absolute inset-x-0 top-full mt-0.5 border-b-2 border-ink bg-paper lg:hidden"
        >
          <ul className="wrap">
            {profile.navigation.map((item) => (
              <li key={item.name} className="border-b border-rule last:border-b-0">
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === item.href.slice(1) ? 'location' : undefined}
                  className="t-title block py-3.5 text-2xl"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
};

export default Header;
