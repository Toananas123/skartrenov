import { Phone, Mail, MapPin, Clock, ExternalLink, ArrowRight } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { CITIES } from '../data/citiesData';

interface FooterProps {
  onNavigate: (route: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const linkClick = (e: React.MouseEvent, route: string) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-[#232323] text-neutral-300 border-t-4 border-[#F96D14] pb-16 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Col 1: Brand & NAP */}
          <div>
            <a
              href="/"
              onClick={(e) => linkClick(e, '/')}
              aria-label={SITE_INFO.brandName}
              className="inline-block mb-5"
            >
              <img
                src={SITE_INFO.logoUrl}
                alt={SITE_INFO.brandName}
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </a>
            <p className="text-sm leading-relaxed text-neutral-300 mb-5">
              {SITE_INFO.slogan}
            </p>
            <div className="space-y-2.5 text-sm">
              <a
                href={SITE_INFO.phoneHref}
                className="flex items-center gap-2.5 text-white font-bold text-base hover:text-[#FB923C] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#F96D14] shrink-0" />
                {SITE_INFO.phoneDisplay}
              </a>
              <a
                href={SITE_INFO.emailHref}
                className="flex items-center gap-2.5 text-neutral-200 hover:text-[#FB923C] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#F96D14] shrink-0" />
                {SITE_INFO.email}
              </a>
              <p className="flex items-start gap-2.5 text-neutral-300">
                <MapPin className="w-4 h-4 text-[#F96D14] shrink-0 mt-0.5" />
                <span>
                  {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
                </span>
              </p>
              <p className="flex items-start gap-2.5 text-neutral-400">
                <Clock className="w-4 h-4 text-[#F96D14] shrink-0 mt-0.5" />
                <span className="tabular-nums">{SITE_INFO.hoursDetail}</span>
              </p>
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#FB923C] hover:text-white font-medium pt-1 transition-colors"
              >
                <span>Lire les avis Google</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">
              Nos prestations
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/renovation-interieure" onClick={(e) => linkClick(e, '/renovation-interieure')} className="hover:text-white transition-colors">
                  Rénovation immobilière complète
                </a>
              </li>
              <li>
                <a href="/renovation-interieure" onClick={(e) => linkClick(e, '/renovation-interieure')} className="hover:text-white transition-colors">
                  Plomberie et salles de bains
                </a>
              </li>
              <li>
                <a href="/renovation-interieure" onClick={(e) => linkClick(e, '/renovation-interieure')} className="hover:text-white transition-colors">
                  Cuisine sur mesure de A à Z
                </a>
              </li>
              <li>
                <a href="/renovation-interieure" onClick={(e) => linkClick(e, '/renovation-interieure')} className="hover:text-white transition-colors">
                  Électricité, plâtrerie, sols &amp; murs
                </a>
              </li>
              <li>
                <a href="/renovation-interieure" onClick={(e) => linkClick(e, '/renovation-interieure')} className="hover:text-white transition-colors">
                  Menuiseries et isolation
                </a>
              </li>
              <li className="pt-2 border-t border-[#36383C]">
                <a href="/facade-exterieurs" onClick={(e) => linkClick(e, '/facade-exterieurs')} className="hover:text-white transition-colors">
                  Ravalement de façade &amp; ITE
                </a>
              </li>
              <li>
                <a href="/facade-exterieurs" onClick={(e) => linkClick(e, '/facade-exterieurs')} className="hover:text-white transition-colors">
                  Terrasses, clôtures &amp; portails
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: SEO Cities Mesh */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">
              Zone d’intervention (94)
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm">
              {CITIES.map((city) => (
                <li key={city.slug}>
                  <a
                    href={city.route}
                    onClick={(e) => linkClick(e, city.route)}
                    className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-[#FB923C] transition-colors"
                  >
                    <span>Rénovation {city.name}</span>
                    <span className="text-neutral-500 text-xs tabular-nums">({city.postalCode})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Navigation & CTA */}
          <div>
            <h3 className="font-display font-bold text-white text-base mb-4">
              Parlez-nous de votre projet
            </h3>
            <p className="text-sm text-neutral-300 leading-relaxed mb-4">
              Particuliers et professionnels dans le Val-de-Marne : présentez votre besoin pour échanger sur la faisabilité et obtenir un devis.
            </p>
            <div className="space-y-2.5">
              <a
                href="/contact-devis"
                onClick={(e) => linkClick(e, '/contact-devis')}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#C2410C] hover:bg-[#9A3412] text-white text-sm font-semibold rounded-sm transition-colors"
              >
                Demander un devis
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-[#313337] hover:bg-[#3E4046] text-white text-sm font-semibold rounded-sm transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#F96D14]" />
                {SITE_INFO.phoneDisplay}
              </a>
            </div>
            <ul className="mt-6 space-y-1.5 text-xs text-neutral-400">
              <li>
                <a href="/realisations" onClick={(e) => linkClick(e, '/realisations')} className="hover:text-white transition-colors">
                  Galerie d’exemples et réalisations
                </a>
              </li>
              <li>
                <a href="/zone-intervention" onClick={(e) => linkClick(e, '/zone-intervention')} className="hover:text-white transition-colors">
                  Carte de la zone d’intervention
                </a>
              </li>
              <li>
                <a href="/mentions-legales" onClick={(e) => linkClick(e, '/mentions-legales')} className="hover:text-white transition-colors">
                  Mentions légales &amp; confidentialité
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#36383C] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {SITE_INFO.legalName} — SIREN {SITE_INFO.siren} · Boissy-Saint-Léger (94470).
          </p>
          <p>{SITE_INFO.addressNote}</p>
        </div>
      </div>
    </footer>
  );
}
