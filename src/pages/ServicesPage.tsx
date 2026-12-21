import { Phone, Check, ArrowRight, Home as HomeIcon, ChevronRight } from 'lucide-react';
import { INTERIOR_SERVICES, EXTERIOR_SERVICES, SITE_INFO, IMAGES } from '../data/siteData';
import { CITIES } from '../data/citiesData';
import { SafeImage } from '../components/SafeImage';
import { FaqAccordion, FaqEntry } from '../components/FaqAccordion';
import { QuoteForm } from '../components/QuoteForm';

interface ServicesPageProps {
  mode: 'interieur' | 'exterieur';
  onNavigate: (route: string) => void;
}

const INTERIOR_FAQS: FaqEntry[] = [
  {
    question: 'Pouvez-vous intervenir sur une seule pièce (salle de bains ou cuisine) ?',
    answer:
      'Oui. SKartRenov réalise aussi bien des travaux ciblés (rénovation de salle de bains, installation de cuisine sur mesure, sols et murs) que des rénovations complètes de logements ou locaux professionnels.',
  },
  {
    question: 'Assurez-vous les raccordements d’eau et d’électricité pour une cuisine ?',
    answer:
      'Oui, l’installation de cuisine intègre l’implantation du plan de travail, la pose d’évier, les évacuations et les raccordements de plomberie et d’électricité prévus au devis.',
  },
  {
    question: 'Quels revêtements de sols et murs posez-vous ?',
    answer:
      'Pour les murs : peinture, faïence, crépi et revêtements décoratifs. Pour les sols : carrelage, parquet, PVC/lino et moquette selon la pièce et votre usage.',
  },
];

const EXTERIOR_FAQS: FaqEntry[] = [
  {
    question: 'Quelle est la différence entre un ravalement simple et une ITE ?',
    answer:
      'Le ravalement nettoie, répare et embellit la façade existante. L’isolation thermique par l’extérieur (ITE) ajoute une enveloppe isolante avant la finition pour réduire les déperditions de chaleur et améliorer le confort.',
  },
  {
    question: 'Quels matériaux proposez-vous pour les terrasses extérieures ?',
    answer:
      'Selon votre terrain et vos préférences esthétiques, nous étudions des terrasses en bois naturel, composite ou dalles extérieures.',
  },
  {
    question: 'Installez-vous les portails électriques et clôtures en même temps ?',
    answer:
      'Oui, la création de terrasse peut être combinée avec la pose de clôtures, portails motorisés et portes de garage pour harmoniser l’ensemble de vos extérieurs.',
  },
];

export function ServicesPage({ mode, onNavigate }: ServicesPageProps) {
  const isInterior = mode === 'interieur';
  const services = isInterior ? INTERIOR_SERVICES : EXTERIOR_SERVICES;
  const faqs = isInterior ? INTERIOR_FAQS : EXTERIOR_FAQS;
  const heroImage = isInterior ? IMAGES.kitchen : IMAGES.facadeIte;
  const heroTitle = isInterior
    ? 'Rénovation intérieure, cuisines et salles de bains (94)'
    : 'Façade, isolation extérieure (ITE) et aménagements extérieurs';
  const heroSubtitle = isInterior
    ? 'Rénovation immobilière complète, électricité, plomberie, plâtrerie, revêtements de sols et murs, menuiseries, isolation et cuisine sur mesure à Boissy-Saint-Léger et alentours.'
    : 'Ravalement de façade, isolation thermique par l’extérieur (ITE), terrasses bois ou dalles, clôtures, portails électriques et portes de garage dans le Val-de-Marne.';

  return (
    <div>
      {/* Breadcrumb + Hero Banner */}
      <section className="bg-[#232323] text-white border-b-4 border-[#F96D14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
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
              <span className="text-[#FB923C] font-semibold">
                {isInterior ? 'Rénovation intérieure' : 'Façade & extérieurs'}
              </span>
            </nav>

            <h1 className="font-display font-black text-3xl sm:text-5xl leading-[1.08] tracking-tight mb-5">
              {heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl mb-7">
              {heroSubtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#devis-page"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C2410C] hover:bg-[#9A3412] text-white font-semibold text-sm rounded-sm transition-colors"
              >
                Demander un devis
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-neutral-100 text-[#232323] font-bold text-sm rounded-sm transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#C2410C]" />
                {SITE_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-md overflow-hidden border border-[#3E4147]">
              <SafeImage src={heroImage} alt={heroTitle} loading="eager" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Quick Anchor Bar */}
      <div className="bg-neutral-100 border-b border-neutral-200 sticky top-20 z-20 hidden md:block">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center gap-6 overflow-x-auto py-3">
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-xs font-bold text-neutral-700 hover:text-[#C2410C] whitespace-nowrap shrink-0 transition-colors"
            >
              {s.index}. {s.shortTitle}
            </a>
          ))}
        </div>
      </div>

      {/* Detailed Service Chapters */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
          {services.map((service, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                id={service.id}
                key={service.id}
                className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-14 border-b border-neutral-200 last:border-b-0 last:pb-0"
              >
                <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[4/3] rounded-md overflow-hidden border border-neutral-200 bg-neutral-100">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : ''}`}>
                  <p className="text-sm font-semibold text-[#C2410C] mb-2 tabular-nums">
                    Prestation {service.index} · {isInterior ? 'Rénovation intérieure' : 'Façade & extérieurs'}
                  </p>
                  <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#232323] mb-3">
                    {service.title}
                  </h2>
                  <p className="text-base text-neutral-700 leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-neutral-700">
                        <Check className="w-4 h-4 text-[#C2410C] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="bg-neutral-50 border border-neutral-200 rounded-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs sm:text-sm text-neutral-600">
                      <p><strong className="text-[#232323]">Adapté pour :</strong> {service.idealFor}</p>
                      <p className="mt-1"><strong className="text-[#232323]">Délai :</strong> {service.estimatedDelay}</p>
                    </div>
                    <a
                      href="#devis-page"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs sm:text-sm font-semibold rounded-sm whitespace-nowrap shrink-0 transition-colors"
                    >
                      Devis sur mesure
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Cross-link to the other pillar + Cities */}
      <section className="py-12 bg-neutral-100 border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <h2 className="font-display font-extrabold text-2xl text-[#232323] mb-2">
              {isInterior
                ? 'Pensez aussi à la façade, l’ITE et vos extérieurs'
                : 'Complétez votre projet par la rénovation intérieure'}
            </h2>
            <p className="text-sm text-neutral-600 mb-4">
              Découvrez l’ensemble des lots complémentaires proposés par SKartRenov dans le Val-de-Marne.
            </p>
            <button
              type="button"
              onClick={() => onNavigate(isInterior ? '/facade-exterieurs' : '/renovation-interieure')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#232323] hover:bg-[#C2410C] text-white text-sm font-semibold rounded-sm transition-colors"
            >
              <span>{isInterior ? 'Voir façade, ITE & extérieurs' : 'Voir la rénovation intérieure'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-6">
            <p className="text-xs font-bold text-[#232323] mb-3">
              Communes autour de Boissy-Saint-Léger :
            </p>
            <div className="flex flex-wrap gap-2">
              {CITIES.map((city) => (
                <a
                  key={city.slug}
                  href={city.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(city.route);
                  }}
                  className="px-3 py-1.5 bg-white border border-neutral-300 hover:border-[#F96D14] hover:text-[#C2410C] text-xs font-semibold text-[#232323] rounded-sm transition-colors"
                >
                  {city.name} ({city.postalCode})
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-extrabold text-3xl text-[#232323] mb-8">
            Questions fréquentes sur {isInterior ? 'la rénovation intérieure' : 'la façade & les extérieurs'}
          </h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* Embedded Quote CTA */}
      <section id="devis-page" className="py-16 bg-[#232323] text-white scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="font-display font-black text-3xl sm:text-4xl mb-3">
              Demandez votre devis {isInterior ? 'rénovation intérieure' : 'façade / extérieurs'}
            </h2>
            <p className="text-neutral-300 text-base">
              Appelez le <a href={SITE_INFO.phoneHref} className="font-bold text-[#FB923C] underline tabular-nums">{SITE_INFO.phoneDisplay}</a> ou décrivez votre projet ci-dessous.
            </p>
          </div>
          <div className="text-[#232323]">
            <QuoteForm
              defaultService={isInterior ? 'Rénovation immobilière complète' : 'Façade / isolation extérieure (ITE)'}
              title={`Devis ${isInterior ? 'rénovation intérieure' : 'façade, ITE & extérieurs'}`}
              subtitle="Boissy-Saint-Léger, Sucy-en-Brie et Val-de-Marne (94)."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
