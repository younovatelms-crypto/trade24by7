import { Link } from "react-router-dom";
import nav from "../../data/nav.json";
import { FiTwitter, FiMessageCircle, FiSend } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="relative bg-bg-coal border-t border-graphite pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row justify-between gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-9 h-9 rounded-full border-2 border-brand-red flex items-center justify-center font-display font-black text-brand-red text-sm">
                C
              </span>
              <span className="font-display font-extrabold text-white">{nav.brand.name}</span>
            </div>
            <p className="text-sm text-silver max-w-xs">{nav.brand.tagline}</p>
          </div>

          <div className="flex gap-16">
            <div>
              <p className="font-display font-semibold text-white mb-4 text-sm">Navigate</p>
              <ul className="space-y-2">
                {nav.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-sm text-silver hover:text-brand-red transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-display font-semibold text-white mb-4 text-sm">Community</p>
              <div className="flex gap-3">
                {[FiSend, FiTwitter, FiMessageCircle].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-9 h-9 rounded-full border border-silver-border flex items-center justify-center text-silver hover:border-neon-cyan hover:text-neon-cyan transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-graphite pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-silver-border">
          <p>© 2026 CodeCroupier. All rights reserved.</p>
          <p>Game of chance. Please bet responsibly.</p>
        </div>
      </div>
    </footer>
  );
}
