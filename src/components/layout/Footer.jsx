import profile from '@/data/profile';
import { REVISION } from '@/lib/codes';

const YEAR = new Date().getFullYear();

const Footer = () => (
  <footer className="border-t-2 border-ink">
    <div className="wrap flex flex-col gap-2 py-5 text-sm sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {YEAR} {profile.name} · Rev. {REVISION}
      </p>
      <a href="#top" className="link no-print font-[650]">
        Back to top
      </a>
    </div>
  </footer>
);

export default Footer;
