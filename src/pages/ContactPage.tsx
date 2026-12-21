import { Home as HomeIcon, ChevronRight, Phone, Mail, MapPin, Clock, ExternalLink, Check } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { CITIES } from '../data/citiesData';
import { QuoteForm } from '../components/QuoteForm';

interface ContactPageProps {
  onNavigate: (route: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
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
            <span className="text-[#FB923C] font-semibold">Contact &amp; Devis</span>
          </nav>

          <h1 className="font-display font-black text-3xl sm:text-5xl tracking-tight mb-4 max-w-3xl">
            Contactez SKartRenov pour votre projet de rénovation
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
            Échangez par téléphone, par e-mail ou via le formulaire ci-dessous pour présenter vos travaux à Boissy-Saint-Léger et dans le Val-de-Marne (94).
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Direct Contact Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#C2410C] text-white rounded-md p-6 sm:p-8">
              <p className="text-xs font-semibold text-orange-100 mb-2">Contact direct</p>
              <h2 className="font-display font-extrabold text-2xl mb-4">
                Présentez votre projet
              </h2>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-3 font-display font-black text-3xl sm:text-4xl text-white hover:text-orange-100 transition-colors tabular-nums mb-4"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 bg-[#232323] rounded-sm shrink-0">
                  <Phone className="w-5 h-5 text-[#F96D14]" />
                </span>
                {SITE_INFO.phoneDisplay}
              </a>
              <a
                href={SITE_INFO.emailHref}
                className="flex items-center gap-2 text-sm font-medium text-white hover:text-orange-100 mb-4 break-all"
              >
                <Mail className="w-4 h-4 shrink-0" />
                {SITE_INFO.email}
              </a>
              <p className="text-sm text-orange-100 tabular-nums">
                {SITE_INFO.hoursDetail}
              </p>
            </div>

            <div className="bg-white border border-neutral-200 rounded-md p-6 space-y-4">
              <h3 className="font-display font-bold text-lg text-[#232323]">
                Coordonnées de l’entreprise
              </h3>

              <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-5 h-5 text-[#C2410C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#232323]">{SITE_INFO.legalName} ({SITE_INFO.brandName})</p>
                  <p className="text-neutral-600">
                    {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
                  </p>
                  <p className="text-xs text-neutral-500 mt-1 tabular-nums">
                    SIREN {SITE_INFO.siren} · {SITE_INFO.addressNote}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <Clock className="w-5 h-5 text-[#C2410C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#232323]">Horaires</p>
                  <p className="text-neutral-600 tabular-nums">{SITE_INFO.hoursDetail}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm">
                <ExternalLink className="w-5 h-5 text-[#C2410C] shrink-0 mt-0.5" />
                <div>
                  <a
                    href={SITE_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#C2410C] hover:underline"
                  >
                    Consulter la fiche et les avis Google
                  </a>
                  <p className="text-xs text-neutral-500">Itinéraire et avis clients actualisés</p>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-100 space-y-2 text-sm text-neutral-700">
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#C2410C] shrink-0" />
                  Rénovation intérieure, salle de bains &amp; cuisine
                </p>
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#C2410C] shrink-0" />
                  Façade, isolation extérieure (ITE) &amp; terrasses
                </p>
                <p className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#C2410C] shrink-0" />
                  Particuliers et professionnels
                </p>
              </div>
            </div>

            <div className="bg-white border border-neutral-200 rounded-md p-6">
              <h3 className="font-display font-bold text-base text-[#232323] mb-3">
                Communes d’intervention (94)
              </h3>
              <div className="flex flex-wrap gap-2">
                {CITIES.map((city) => (
                  <a
                    key={city.slug}
                    href={city.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(city.route);
                    }}
                    className="px-2.5 py-1 text-xs font-semibold bg-neutral-100 hover:bg-orange-50 hover:text-[#C2410C] text-[#232323] rounded-sm transition-colors"
                  >
                    {city.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Complete Quote Form */}
          <div className="lg:col-span-7">
            <QuoteForm
              title="Formulaire de demande de devis"
              subtitle="Décrivez votre projet de rénovation intérieure, cuisine, salle de bains, façade / ITE ou extérieurs."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
