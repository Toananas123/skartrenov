import { useState } from 'react';
import { Home as HomeIcon, ChevronRight, ArrowRight, Phone } from 'lucide-react';
import { PROJECTS, SITE_INFO, ProjectItem } from '../data/siteData';
import { SafeImage } from '../components/SafeImage';

interface ProjectsPageProps {
  onNavigate: (route: string) => void;
}

const FILTERS: { id: 'all' | ProjectItem['category']; label: string }[] = [
  { id: 'all', label: 'Tous les projets' },
  { id: 'renovation', label: 'Rénovation complète' },
  { id: 'salle-de-bains', label: 'Salle de bains' },
  { id: 'cuisine', label: 'Cuisine' },
  { id: 'facade', label: 'Façade & ITE' },
  { id: 'exterieur', label: 'Extérieurs' },
];

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [filter, setFilter] = useState<'all' | ProjectItem['category']>('all');

  const filtered =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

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
            <span className="text-[#FB923C] font-semibold">Réalisations</span>
          </nav>

          <h1 className="font-display font-black text-3xl sm:text-5xl tracking-tight mb-4 max-w-3xl">
            Exemples de projets de rénovation dans le Val-de-Marne
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
            Filtrez par type de travaux pour découvrir l’éventail des prestations prises en charge par SKartRenov : rénovation complète, salle de bains, cuisine sur mesure, façade / ITE et aménagements extérieurs.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-sm border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#C2410C] text-white border-[#C2410C] shadow-sm'
                      : 'bg-white text-[#232323] border-neutral-300 hover:border-[#F96D14]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="bg-white border border-neutral-200 rounded-md overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-neutral-100">
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold text-neutral-500 mb-2">
                      <span className="text-[#C2410C] font-bold">{project.categoryLabel}</span>
                      <span aria-hidden="true"> · </span>
                      <a
                        href={`/renovation-${project.citySlug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/renovation-${project.citySlug}`);
                        }}
                        className="hover:text-[#C2410C] hover:underline"
                      >
                        {project.city}
                      </a>
                    </p>
                    <h2 className="font-display font-bold text-xl text-[#232323] mb-2">
                      {project.title}
                    </h2>
                    <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                      {project.summary}
                    </p>
                    <p className="text-xs font-medium text-neutral-600 bg-neutral-50 border border-neutral-200 rounded-sm px-3 py-2">
                      {project.beforeAfterNote}
                    </p>
                  </div>
                </div>
                <div className="px-6 py-4 bg-neutral-50 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <span className="text-neutral-600">{project.details[0]}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact-devis')}
                    className="font-bold text-[#C2410C] hover:text-[#9A3412] inline-flex items-center gap-1"
                  >
                    Projet similaire
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-xs text-neutral-500">
            Note : Les visuels affichés sont des illustrations représentatives des corps de métier couverts. Les photographies originales de chantiers réalisés avec accord clients peuvent être intégrées et communiquées sur demande.
          </p>
        </div>
      </section>

      <section className="py-14 bg-[#C2410C] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl mb-1.5">
              Un projet similaire dans le Val-de-Marne ?
            </h2>
            <p className="text-orange-100 text-sm sm:text-base">
              Échangeons sur vos attentes, vos délais et votre budget.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#232323] hover:bg-[#1B1C1E] text-white font-bold text-sm rounded-sm tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#F96D14]" />
              {SITE_INFO.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/contact-devis')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white hover:bg-neutral-100 text-[#232323] font-bold text-sm rounded-sm"
            >
              Demander un devis
              <ArrowRight className="w-4 h-4 text-[#C2410C]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
