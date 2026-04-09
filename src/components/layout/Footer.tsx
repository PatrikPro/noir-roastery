import { BRAND, NAV_LINKS } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-espresso border-t border-walnut/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <p className="font-serif text-2xl font-bold tracking-wider text-ivory mb-3">
              {BRAND.name}
            </p>
            <p className="text-steam/40 text-xs tracking-[0.25em] uppercase mb-5">
              {BRAND.tagline}
            </p>
            <p className="text-steam/50 text-sm leading-relaxed max-w-xs">
              Pražíme výběrovou kávu v malých dávkách. Každé zrno má svůj
              příběh, každý šálek svůj ritual.
            </p>
          </div>

          <div>
            <p className="text-crema/70 text-xs tracking-[0.25em] uppercase font-medium mb-5">
              Navigace
            </p>
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-steam/50 hover:text-crema text-sm transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-crema/70 text-xs tracking-[0.25em] uppercase font-medium mb-5">
              Kontakt
            </p>
            <div className="space-y-3 text-sm text-steam/50">
              <p>{BRAND.address}</p>
              <p>{BRAND.phone}</p>
              <p>{BRAND.email}</p>
              <p className="text-crema/60">{BRAND.instagram}</p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-walnut/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-steam/30 text-xs">
            &copy; {new Date().getFullYear()} {BRAND.name}. Všechna práva
            vyhrazena.
          </p>
          <p className="text-steam/20 text-xs">
            Výběrová káva &middot; Praha
          </p>
        </div>
      </div>
    </footer>
  );
}
