import { Home as HomeIcon, ChevronRight, ArrowRight, Phone, MapPin, ExternalLink, Clock } from 'lucide-react';
import { CITIES } from '../data/citiesData';
import { SITE_INFO } from '../data/siteData';

interface ServiceAreaPageProps {
  onNavigate: (route: string) => void;
}

export function ServiceAreaPage({ onNavigate }: ServiceAreaPageProps) {
  return (
    <div>
      <section className="bg-[#232323] text-white border-b-4 border-[#F96D14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <nav aria-label="Fil d'Ariane" className="flex items-center gap-1.5 text-xs text-neutral-400 mb-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-white inline-flex items-center gap-1"
            >
              <HomeIcon className="w-3.5 h-3.5" />
              Accueil
            </a>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-500" />
            <span className="text-[#FB923C] font-semibold">Zone d’intervention</span>
          </nav>

          <h1 className="font-display font-black text-3xl sm:text-5xl tracking-tight mb-4 max-w-3xl">
            Zone d’intervention : Boissy-Saint-Léger &amp; Val-de-Marne (94)
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
            Domiciliée au 5 allée des Hêtres à Boissy-Saint-Léger (94470), SKartRenov intervient notamment à Sucy-en-Brie et dans les communes voisines du Val-de-Marne selon la nature de votre projet.
          </p>
        </div>
      </section>

      <section className="py-8 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[#232323]">
            <span className="inline-flex items-center gap-2 font-semibold">
              <MapPin className="w-4 h-4 text-[#C2410C] shrink-0" />
              {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
            </span>
            <span className="inline-flex items-center gap-2 text-neutral-600 tabular-nums">
              <Clock className="w-4 h-4 text-neutral-400 shrink-0" />
              {SITE_INFO.hoursShort}
            </span>
          </div>
          <a
            href={SITE_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#C2410C] hover:text-[#9A3412] font-semibold whitespace-nowrap shrink-0 transition-colors"
          >
            <span>Ouvrir dans Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      <section className="py-14 bg-white border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-sm font-semibold text-[#C2410C] mb-1.5">Pages locales</p>
            <h2 className="font-display font-extrabold text-3xl text-[#232323]">
              Communes autour de Boissy-Saint-Léger
            </h2>
            <p className="text-sm text-neutral-600 mt-2">
              Sélectionnez votre commune pour consulter les prestations proposées et accéder au formulaire pré-rempli.
            </p>
          </div>

          <div className="overflow-x-auto border border-neutral-200 rounded-md">
            <table className="w-full text-left border-collapse text-sm">
              <thead className="bg-[#232323] text-white">
                <tr>
                  <th className="py-3.5 px-4 font-display font-bold">Commune</th>
                  <th className="py-3.5 px-4 font-display font-bold">Code postal</th>
                  <th className="py-3.5 px-4 font-display font-bold">Département</th>
                  <th className="py-3.5 px-4 font-display font-bold">Distance / Temps</th>
                  <th className="py-3.5 px-4 font-display font-bold">Prestations clés</th>
                  <th className="py-3.5 px-4 font-display font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 bg-white">
                {CITIES.map((city) => (
                  <tr key={city.slug} className="hover:bg-orange-50/40 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-[#232323] whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-[#C2410C] shrink-0" />
                        {city.name}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 tabular-nums text-neutral-700">{city.postalCode}</td>
                    <td className="py-3.5 px-4 text-neutral-700 whitespace-nowrap">{city.department}</td>
                    <td className="py-3.5 px-4 tabular-nums text-neutral-600 whitespace-nowrap">
                      {city.distanceFromBase} · {city.driveTime}
                    </td>
                    <td className="py-3.5 px-4 text-neutral-600 text-xs max-w-xs">
                      {city.targetKeywords.slice(0, 2).join(', ')}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <a
                        href={city.route}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(city.route);
                        }}
                        className="inline-flex items-center gap-1 text-[#C2410C] hover:text-[#9A3412] font-bold text-xs"
                      >
                        Voir la page
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 bg-[#232323] text-white rounded-md p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-xl sm:text-2xl mb-1.5">
                Votre projet se situe dans une commune voisine ?
              </h3>
              <p className="text-sm text-neutral-300">
                Appelez le <span className="tabular-nums font-semibold text-white">{SITE_INFO.phoneDisplay}</span> ou écrivez à <span className="text-[#FB923C]">{SITE_INFO.email}</span> pour vérifier la faisabilité.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#C2410C] hover:bg-[#9A3412] text-white font-semibold text-sm rounded-sm tabular-nums"
              >
                <Phone className="w-4 h-4" />
                {SITE_INFO.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => onNavigate('/contact-devis')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white hover:bg-neutral-100 text-[#232323] font-bold text-sm rounded-sm"
              >
                Demander un devis
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
