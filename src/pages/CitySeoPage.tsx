import {
  Home as HomeIcon,
  ChevronRight,
  Phone,
  ArrowRight,
  MapPin,
  Clock,
  Mail,
} from 'lucide-react';
import { CitySeoPage, CITIES, getCityBySlug } from '../data/citiesData';
import { SITE_INFO } from '../data/siteData';
import { SafeImage } from '../components/SafeImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { QuoteForm } from '../components/QuoteForm';

interface CitySeoPageViewProps {
  city: CitySeoPage;
  onNavigate: (route: string) => void;
}

export function CitySeoPageView({ city, onNavigate }: CitySeoPageViewProps) {
  const nearbyCities = city.nearbySlugs
    .map((slug) => getCityBySlug(slug))
    .filter((c): c is CitySeoPage => Boolean(c));

  const otherCities = CITIES.filter(
    (c) => c.slug !== city.slug && !city.nearbySlugs.includes(c.slug)
  );

  const scrollToForm = () => {
    const el = document.getElementById('devis-ville');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#232323] text-white border-b-4 border-[#F96D14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <nav aria-label="Fil d'Ariane" className="flex flex-wrap items-center gap-1.5 text-xs text-neutral-400 mb-4">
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
              <a
                href="/zone-intervention"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/zone-intervention');
                }}
                className="hover:text-white"
              >
                Zone d’intervention
              </a>
              <ChevronRight className="w-3.5 h-3.5 text-neutral-500" />
              <span className="text-[#FB923C] font-semibold">Rénovation {city.name}</span>
            </nav>

            <p className="text-xs sm:text-sm font-semibold text-[#FB923C] mb-3 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {city.name} ({city.postalCode}) · {city.department}
              </span>
            </p>

            <h1 className="font-display font-black text-3xl sm:text-5xl leading-[1.08] tracking-tight mb-5">
              {city.h1}
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl mb-7">
              {city.heroIntro}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#C2410C] hover:bg-[#9A3412] text-white font-semibold text-sm sm:text-base rounded-sm transition-colors whitespace-nowrap"
              >
                <span>Demander un devis à {city.name}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white hover:bg-neutral-100 text-[#232323] font-bold text-sm sm:text-base rounded-sm transition-colors tabular-nums whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#C2410C]" />
                {SITE_INFO.phoneDisplay}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-neutral-300 pt-4 border-t border-[#36383C] tabular-nums">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#F96D14]" />
                {city.distanceFromBase} ({city.driveTime})
              </span>
              <span>{SITE_INFO.hoursShort}</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-md overflow-hidden border border-[#3E4147] relative">
              <SafeImage
                src={city.localProject.image}
                alt={city.localProject.imageAlt}
                loading="eager"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#232323]/92 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs font-semibold text-[#FB923C]">Exemple de projet</p>
                <p className="font-display font-bold text-base leading-snug">
                  {city.localProject.title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Local Context & Neighborhoods */}
      <section className="py-14 sm:py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#C2410C] mb-2">Proximité locale · {city.postalCode}</p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#232323] mb-4">
              {city.localContextTitle}
            </h2>
            <p className="text-base text-neutral-700 leading-relaxed mb-6">
              {city.localContextBody}
            </p>

            <div className="bg-neutral-50 border border-neutral-200 rounded-md p-5 mb-6">
              <h3 className="font-display font-bold text-base text-[#232323] mb-2">
                Types de biens accompagnés à {city.name}
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{city.housingTypes}</p>
            </div>

            <div>
              <h3 className="font-display font-bold text-base text-[#232323] mb-2.5">
                Quartiers &amp; secteurs
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {city.neighborhoods.join(' · ')}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <article className="border border-neutral-200 rounded-md overflow-hidden bg-neutral-50">
              <div className="aspect-[4/3] overflow-hidden">
                <SafeImage
                  src={city.localProject.image}
                  alt={city.localProject.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold text-[#C2410C] mb-1">
                  Illustration · {city.name} ({city.postalCode})
                </p>
                <h3 className="font-display font-bold text-lg text-[#232323] mb-2">
                  {city.localProject.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                  {city.localProject.description}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/realisations')}
                  className="text-xs font-bold text-[#C2410C] hover:text-[#9A3412] inline-flex items-center gap-1"
                >
                  Voir tous les exemples
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Priority Services in this City */}
      <section className="py-14 bg-neutral-100 border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-sm font-semibold text-[#C2410C] mb-1.5">Travaux couverts</p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#232323]">
              Prestations de rénovation à {city.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {city.priorityServices.map((srv, idx) => (
              <div
                key={srv.title}
                className="bg-white border border-neutral-200 rounded-md p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-bold text-[#C2410C] mb-1.5 tabular-nums">0{idx + 1}</p>
                  <h3 className="font-display font-bold text-xl text-[#232323] mb-2">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-4">{srv.detail}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(srv.targetRoute)}
                  className="self-start inline-flex items-center gap-1.5 text-sm font-semibold text-[#C2410C] hover:text-[#9A3412]"
                >
                  <span>En savoir plus</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Local FAQ */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-[#C2410C] mb-1.5">Questions fréquentes · {city.name}</p>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#232323] mb-7">
            Rénovation à {city.name} ({city.postalCode})
          </h2>
          <FaqAccordion items={city.faqs} />
        </div>
      </section>

      {/* Prefilled Local Quote Form */}
      <section id="devis-ville" className="py-16 bg-[#232323] text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#FB923C] mb-2">
              {city.name} ({city.postalCode})
            </p>
            <h2 className="font-display font-black text-3xl sm:text-4xl leading-tight mb-4">
              Demandez votre devis à {city.name}
            </h2>
            <p className="text-base text-neutral-300 leading-relaxed mb-6">
              Échangez avec SKartRenov pour étudier votre projet de rénovation intérieure, cuisine, salle de bains, façade / ITE ou extérieurs.
            </p>
            <div className="space-y-3">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-3 text-white font-display font-black text-3xl hover:text-[#FB923C] tabular-nums"
              >
                <span className="inline-flex items-center justify-center w-11 h-11 bg-[#C2410C] rounded-sm shrink-0">
                  <Phone className="w-5 h-5 text-white" />
                </span>
                {SITE_INFO.phoneDisplay}
              </a>
              <a
                href={SITE_INFO.emailHref}
                className="flex items-center gap-2 text-sm text-neutral-200 hover:text-[#FB923C]"
              >
                <Mail className="w-4 h-4 text-[#F96D14]" />
                {SITE_INFO.email}
              </a>
              <p className="text-sm text-neutral-400 tabular-nums">{SITE_INFO.hoursDetail}</p>
            </div>
          </div>
          <div className="lg:col-span-7 text-[#232323]">
            <QuoteForm
              defaultCity={city.name}
              title={`Votre devis à ${city.name}`}
              subtitle={`Commune pré-sélectionnée : ${city.name} (${city.postalCode})`}
            />
          </div>
        </div>
      </section>

      {/* Internal SEO Linking to Nearby Cities */}
      <section className="py-12 bg-neutral-50 border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-xl text-[#232323] mb-5">
            Communes voisines de {city.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
            {nearbyCities.map((nc) => (
              <a
                key={nc.slug}
                href={nc.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(nc.route);
                }}
                className="bg-white border border-neutral-200 hover:border-[#F96D14] rounded-sm p-4 transition-colors flex items-center justify-between gap-2"
              >
                <div>
                  <p className="font-display font-bold text-sm text-[#232323]">
                    Rénovation {nc.name}
                  </p>
                  <p className="text-xs text-neutral-500 tabular-nums">{nc.postalCode} · {nc.driveTime}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#C2410C] shrink-0" />
              </a>
            ))}
          </div>

          {otherCities.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-neutral-600 pt-3 border-t border-neutral-200">
              <span className="font-semibold text-[#232323]">Autres communes :</span>
              {otherCities.map((oc) => (
                <a
                  key={oc.slug}
                  href={oc.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(oc.route);
                  }}
                  className="hover:text-[#C2410C] hover:underline font-medium"
                >
                  {oc.name} ({oc.postalCode})
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
