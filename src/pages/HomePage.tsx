import { Phone, Mail, ArrowRight, MapPin, ExternalLink, Check } from 'lucide-react';
import {
  SITE_INFO,
  IMAGES,
  INTERIOR_SERVICES,
  EXTERIOR_SERVICES,
  PROJECTS,
  GOOGLE_SATISFACTION_THEMES,
  PROCESS_STEPS,
  HOME_FAQS,
  CLIENT_PROFILES,
} from '../data/siteData';
import { CITIES } from '../data/citiesData';
import { SafeImage } from '../components/SafeImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { QuoteForm } from '../components/QuoteForm';

interface HomePageProps {
  onNavigate: (route: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const scrollToDevis = () => {
    const el = document.getElementById('devis-rapide');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* 1. HERO FULL-BLEED */}
      <section className="relative bg-[#232323] text-white overflow-hidden min-h-[640px] lg:min-h-[720px] flex items-center">
        <SafeImage
          src={IMAGES.heroInterior}
          alt="Rénovation intérieure moderne réalisée avec parquet en chêne et grandes baies vitrées anthracite"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Voile noir clair (charcoal) assurant contraste WCAG AA */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#232323]/92 via-[#232323]/72 to-[#232323]/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#232323]/55 via-transparent to-[#232323]/45"
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-32 pb-16 sm:pt-40 sm:pb-24">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#FB923C] tracking-wide mb-4">
              Boissy-Saint-Léger &amp; Val-de-Marne (94)
            </p>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-tight text-white mb-6">
              Entreprise de rénovation à Boissy-Saint-Léger et dans le Val-de-Marne.
            </h1>

            <p className="text-base sm:text-lg text-neutral-100 leading-relaxed max-w-xl mb-9 font-normal">
              {SITE_INFO.valueProposition}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={scrollToDevis}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#C2410C] hover:bg-[#9A3412] active:bg-[#7C2D12] text-white font-semibold text-base rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
              >
                <span>Demander un devis</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white hover:bg-neutral-100 text-[#232323] font-bold text-base rounded-sm transition-colors tabular-nums whitespace-nowrap shrink-0"
              >
                <Phone className="w-5 h-5 text-[#C2410C]" />
                <span>{SITE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. NOS DEUX PÔLES DE TRAVAUX */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#232323] tracking-tight leading-tight">
              Travaux intérieurs, façade, ITE et extérieurs
            </h2>
            <p className="text-base text-neutral-600 mt-3 leading-relaxed">
              {SITE_INFO.shortIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
            {/* Pôle Intérieur */}
            <article className="flex flex-col border-b border-neutral-200 pb-8 lg:border-b-0 lg:pb-0">
              <div className="aspect-[16/10] overflow-hidden bg-neutral-100 mb-6 rounded-sm">
                <SafeImage
                  src={IMAGES.kitchen}
                  alt="Rénovation intérieure et cuisine sur mesure avec meubles anthracite et plan clair"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#232323] mb-3">
                Rénovation intérieure &amp; aménagements
              </h3>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mb-5">
                Rénovation complète d’appartements, maisons et locaux : salles de bains, cuisines sur mesure, électricité, plomberie, plâtrerie, revêtements, menuiseries et isolation.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#232323] border-t border-neutral-200 pt-5 mb-7">
                {INTERIOR_SERVICES.map((s) => (
                  <li key={s.id} className="py-1 border-b border-neutral-100">
                    {s.shortTitle}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('/renovation-interieure')}
                className="self-start inline-flex items-center gap-2 px-6 py-3 bg-[#C2410C] hover:bg-[#9A3412] text-white font-semibold text-sm rounded-sm transition-colors"
              >
                <span>Découvrir nos prestations intérieures</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>

            {/* Pôle Façade, ITE & Extérieurs */}
            <article className="flex flex-col">
              <div className="aspect-[16/10] overflow-hidden bg-neutral-100 mb-6 rounded-sm">
                <SafeImage
                  src={IMAGES.terrace}
                  alt="Terrasse extérieure en bois et clôture aluminium anthracite"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#232323] mb-3">
                Façade, ITE &amp; aménagements extérieurs
              </h3>
              <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mb-5">
                Ravalement et embellissement de façades, isolation thermique par l’extérieur (ITE), création de terrasses bois ou dalles, pose de portails électriques, clôtures et portes de garage.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#232323] border-t border-neutral-200 pt-5 mb-7">
                {EXTERIOR_SERVICES.map((s) => (
                  <li key={s.id} className="py-1 border-b border-neutral-100">
                    {s.shortTitle}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onNavigate('/facade-exterieurs')}
                className="self-start inline-flex items-center gap-2 px-6 py-3 bg-[#232323] hover:bg-[#C2410C] text-white font-semibold text-sm rounded-sm transition-colors"
              >
                <span>Voir façade, ITE &amp; extérieurs</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* 3. BANDEAU D'APPEL ORANGE */}
      <section className="bg-[#C2410C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl mb-1.5">
              Un projet de rénovation à étudier ?
            </h2>
            <p className="text-orange-100 text-sm sm:text-base tabular-nums">
              {SITE_INFO.hoursShort} · {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#232323] hover:bg-[#1B1C1E] text-white font-bold text-base rounded-sm transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-5 h-5 text-[#F96D14]" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={scrollToDevis}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-neutral-100 text-[#232323] font-bold text-sm rounded-sm transition-colors whitespace-nowrap"
            >
              <span>Demander un devis</span>
              <ArrowRight className="w-4 h-4 text-[#C2410C]" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. EXEMPLES & RÉALISATIONS */}
      <section className="py-16 sm:py-24 bg-neutral-50 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#232323] tracking-tight">
                Exemples de projets dans le Val-de-Marne
              </h2>
              <p className="text-base text-neutral-600 mt-2">
                Aperçu des prestations couvertes : rénovation complète, salle de bains, cuisine sur mesure, façade / ITE et aménagements extérieurs.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/realisations')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#C2410C] hover:text-[#9A3412] whitespace-nowrap shrink-0"
            >
              <span>Filtrer par prestation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10">
            {PROJECTS.map((project) => (
              <article key={project.id} className="group flex flex-col">
                <div className="aspect-[4/3] overflow-hidden bg-neutral-200 mb-4 rounded-sm">
                  <SafeImage
                    src={project.image}
                    alt={project.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="text-xs font-semibold text-neutral-500 mb-1.5">
                  <span className="text-[#C2410C]">{project.categoryLabel}</span>
                  <span aria-hidden="true"> · </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/renovation-${project.citySlug}`)}
                    className="hover:text-[#C2410C] hover:underline transition-colors"
                  >
                    {project.city}
                  </button>
                </p>
                <h3 className="font-display font-bold text-xl text-[#232323] leading-snug mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {project.summary}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-xs text-neutral-500">
            Visuels d’illustration représentatifs des prestations proposées ; photos de chantiers réels communicables sur demande.
          </p>
        </div>
      </section>

      {/* 5. PARTICULIERS & PROFESSIONNELS */}
      <section className="py-16 sm:py-20 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#232323] tracking-tight">
              Particuliers et professionnels
            </h2>
            <p className="text-base text-neutral-600 mt-2">
              Deux parcours adaptés selon la nature de votre bien et l’ampleur des travaux envisagés.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CLIENT_PROFILES.map((profile, idx) => (
              <div
                key={profile.title}
                className={`p-7 rounded-sm border ${
                  idx === 0
                    ? 'bg-neutral-50 border-neutral-200'
                    : 'bg-[#232323] border-[#36383C] text-white'
                }`}
              >
                <p className={`text-xs font-semibold mb-1.5 ${idx === 0 ? 'text-[#C2410C]' : 'text-[#FB923C]'}`}>
                  {profile.subtitle}
                </p>
                <h3 className="font-display font-bold text-2xl mb-3">
                  {profile.title}
                </h3>
                <p className={`text-sm leading-relaxed mb-5 ${idx === 0 ? 'text-neutral-600' : 'text-neutral-300'}`}>
                  {profile.description}
                </p>
                <ul className="space-y-2 text-sm mb-6">
                  {profile.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${idx === 0 ? 'text-[#C2410C]' : 'text-[#F96D14]'}`} />
                      <span className={idx === 0 ? 'text-[#232323]' : 'text-neutral-200'}>{item}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact-devis')}
                  className={`inline-flex items-center gap-2 text-sm font-semibold ${
                    idx === 0
                      ? 'text-[#C2410C] hover:text-[#9A3412]'
                      : 'text-[#FB923C] hover:text-white'
                  }`}
                >
                  <span>Présenter mon projet</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MÉTHODE & RETOURS CLIENTS (NOIR CLAIR) */}
      <section className="py-16 sm:py-24 bg-[#232323] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Méthode */}
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight mb-8">
              Notre déroulement de projet
            </h2>
            <ol className="divide-y divide-[#36383C] border-t border-b border-[#36383C]">
              {PROCESS_STEPS.map((step) => (
                <li key={step.number} className="py-5 flex gap-5">
                  <span className="font-display font-bold text-xl text-[#F96D14] tabular-nums shrink-0 w-8">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-semibold text-base text-white mb-1">{step.title}</h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Retours clients Google */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-8">
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
                Ce que soulignent les avis clients
              </h2>
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#FB923C] hover:text-white font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Lire les avis Google</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {GOOGLE_SATISFACTION_THEMES.map((theme, idx) => (
                <div
                  key={theme.title}
                  className="bg-[#2C2E32] border border-[#3E4147] p-6 rounded-sm flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#FB923C] mb-2 tabular-nums">
                      Point clé 0{idx + 1}
                    </p>
                    <h3 className="font-display font-bold text-lg text-white mb-2">
                      {theme.title}
                    </h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">
                      {theme.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-xs text-neutral-400">
              Les notes et avis clients étant évolutifs, nous invitons chaque visiteur à consulter directement la fiche Google actualisée de SKartRenov.
            </p>
          </div>
        </div>
      </section>

      {/* 7. ZONE D'INTERVENTION */}
      <section className="py-16 sm:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#232323] tracking-tight">
                Zone d’intervention autour de Boissy-Saint-Léger
              </h2>
              <p className="text-base text-neutral-600 mt-3 leading-relaxed">
                SKartRenov est domiciliée à Boissy-Saint-Léger (94470) et intervient notamment à Sucy-en-Brie et dans les communes voisines du Val-de-Marne.
              </p>
            </div>
            <div className="text-sm text-neutral-600 md:text-right shrink-0">
              <p className="font-semibold text-[#232323]">
                {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
              </p>
              <a
                href={SITE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 text-[#C2410C] hover:text-[#9A3412] font-semibold transition-colors"
              >
                <span>Voir sur Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-neutral-200">
            {CITIES.map((city) => (
              <a
                key={city.slug}
                href={city.route}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(city.route);
                }}
                className="group p-5 border-r border-b border-neutral-200 hover:bg-orange-50/50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-neutral-500 tabular-nums mb-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#C2410C] shrink-0" />
                    {city.postalCode} · {city.driveTime}
                  </p>
                  <h3 className="font-display font-bold text-lg text-[#232323] group-hover:text-[#C2410C] transition-colors">
                    Rénovation {city.name}
                  </h3>
                </div>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C2410C]">
                  Consulter la page
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="py-16 sm:py-20 bg-neutral-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#232323] tracking-tight mb-8">
            Questions fréquentes
          </h2>
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      {/* 9. CONTACT & DEVIS */}
      <section id="devis-rapide" className="py-16 sm:py-24 bg-[#232323] text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#FB923C] mb-2">Contact direct</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight leading-tight mb-5">
              Un projet de rénovation intérieure ou extérieure ?
            </h2>
            <p className="text-base text-neutral-300 leading-relaxed mb-8">
              Présentez-nous vos travaux à Boissy-Saint-Léger, Sucy-en-Brie ou dans les communes voisines du Val-de-Marne pour convenir d’un échange.
            </p>

            <div className="space-y-4 border-t border-[#36383C] pt-6">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-3 text-white font-display font-bold text-3xl sm:text-4xl hover:text-[#FB923C] transition-colors tabular-nums"
              >
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-sm bg-[#C2410C] shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </span>
                {SITE_INFO.phoneDisplay}
              </a>
              <a
                href={SITE_INFO.emailHref}
                className="flex items-center gap-2.5 text-base text-neutral-200 hover:text-[#FB923C] transition-colors"
              >
                <Mail className="w-5 h-5 text-[#F96D14] shrink-0" />
                {SITE_INFO.email}
              </a>
              <p className="text-sm text-neutral-400 tabular-nums">{SITE_INFO.hoursDetail}</p>
              <p className="text-sm text-neutral-300">
                {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 text-[#232323]">
            <QuoteForm />
          </div>
        </div>
      </section>
    </div>
  );
}
