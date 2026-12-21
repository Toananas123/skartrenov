import { Building2, Users, FileCheck2 } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

export function CertificationsStrip() {
  return (
    <section
      aria-label="Informations et engagements SKartRenov"
      className="bg-white border-t border-b border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-9">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-200">
          <div className="flex items-center justify-center md:justify-start gap-4 py-5 md:py-2 md:pr-8">
            <div className="w-12 h-12 rounded-sm bg-[#232323] text-[#F96D14] flex items-center justify-center shrink-0">
              <Building2 className="w-6 h-6" strokeWidth={1.8} />
            </div>
            <div>
              <p className="font-bold text-base sm:text-lg text-[#232323] leading-snug">
                Entreprise immatriculée
              </p>
              <p className="text-sm text-neutral-600 mt-0.5 tabular-nums">
                SIREN {SITE_INFO.siren} · Créée en 2020
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 py-5 md:py-2 md:px-8">
            <div className="w-12 h-12 rounded-sm bg-[#232323] text-[#F96D14] flex items-center justify-center shrink-0">
              <Users className="w-6 h-6" strokeWidth={1.8} />
            </div>
            <div>
              <p className="font-bold text-base sm:text-lg text-[#232323] leading-snug">
                Particuliers &amp; professionnels
              </p>
              <p className="text-sm text-neutral-600 mt-0.5">
                Logements, commerces et bureaux
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-end gap-4 py-5 md:py-2 md:pl-8">
            <div className="w-12 h-12 rounded-sm bg-[#232323] text-[#F96D14] flex items-center justify-center shrink-0">
              <FileCheck2 className="w-6 h-6" strokeWidth={1.8} />
            </div>
            <div>
              <p className="font-bold text-base sm:text-lg text-[#232323] leading-snug">
                Devis personnalisé
              </p>
              <p className="text-sm text-neutral-600 mt-0.5">
                Intérieur, façade, ITE &amp; extérieurs
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
