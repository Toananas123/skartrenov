import { Home as HomeIcon, ChevronRight } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

interface LegalPageProps {
  onNavigate: (route: string) => void;
}

export function LegalPage({ onNavigate }: LegalPageProps) {
  return (
    <div>
      <section className="bg-[#232323] text-white border-b-4 border-[#F96D14]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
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
            <span className="text-[#FB923C] font-semibold">Mentions légales</span>
          </nav>
          <h1 className="font-display font-black text-3xl sm:text-4xl tracking-tight">
            Mentions légales &amp; confidentialité
          </h1>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 text-sm sm:text-base text-neutral-700 leading-relaxed">
          <div>
            <h2 className="font-display font-bold text-xl text-[#232323] mb-3">
              1. Identification de l’entreprise
            </h2>
            <p className="space-y-1">
              <strong>Nom commercial / dénomination :</strong> {SITE_INFO.brandName} / {SITE_INFO.legalName}<br />
              <strong>Forme juridique :</strong> {SITE_INFO.legalForm}<br />
              <strong>Dirigeant :</strong> {SITE_INFO.director}<br />
              <strong>Capital social :</strong> <span className="tabular-nums">{SITE_INFO.capital}</span><br />
              <strong>Date de création :</strong> {SITE_INFO.foundingDate}<br />
              <strong>SIREN :</strong> <span className="tabular-nums">{SITE_INFO.siren}</span><br />
              <strong>SIRET :</strong> <span className="tabular-nums">{SITE_INFO.siret}</span><br />
              <strong>RCS :</strong> {SITE_INFO.rcs}<br />
              <strong>TVA intracommunautaire :</strong> <span className="tabular-nums">{SITE_INFO.tva}</span><br />
              <strong>Code APE / Activité principale :</strong> {SITE_INFO.ape}<br />
              <strong>Adresse du siège :</strong> {SITE_INFO.streetAddress}, {SITE_INFO.postalCode} {SITE_INFO.city}, France<br />
              <strong>Téléphone :</strong> <a href={SITE_INFO.phoneHref} className="text-[#C2410C] font-semibold tabular-nums hover:underline">{SITE_INFO.phoneDisplay}</a><br />
              <strong>E-mail :</strong> <a href={SITE_INFO.emailHref} className="text-[#C2410C] font-semibold hover:underline">{SITE_INFO.email}</a><br />
              <strong>Site de référence :</strong> {SITE_INFO.website}<br />
              <strong>Horaires publiés :</strong> {SITE_INFO.hoursDetail}.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-[#232323] mb-2">
              2. Gestion des demandes de devis et données personnelles (RGPD)
            </h2>
            <p>
              Les informations saisies dans le formulaire de contact et de devis (nom et prénom, téléphone, e-mail, commune du chantier, type et description du projet, éventuelles pièces jointes) sont utilisées exclusivement pour étudier et traiter votre demande auprès de {SITE_INFO.brandName}. Elles ne sont ni revendues ni cédées à des tiers.
            </p>
            <p className="mt-2">
              Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d’un droit d’accès, de rectification et de suppression de vos données personnelles en nous contactant par e-mail à <a href={SITE_INFO.emailHref} className="text-[#C2410C] font-semibold hover:underline">{SITE_INFO.email}</a> ou par téléphone au <span className="tabular-nums font-semibold">{SITE_INFO.phoneDisplay}</span>.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-[#232323] mb-2">
              3. Propriété intellectuelle
            </h2>
            <p>
              L’ensemble des contenus rédactionnels, structures et éléments graphiques (notamment la marque et le logo {SITE_INFO.brandName}) présents sur ce site sont réservés à l’usage exclusif de {SITE_INFO.legalName}. Toute reproduction sans autorisation préalable est interdite.
            </p>
          </div>

          <div>
            <h2 className="font-display font-bold text-xl text-[#232323] mb-2">
              4. Avis clients et visuels présentés
            </h2>
            <p>
              Les avis clients étant susceptibles d’évoluer dans le temps, aucune note chiffrée figée n’est affichée sur le site ; les avis actualisés sont consultables directement sur la fiche Google officielle de {SITE_INFO.brandName}. Les photographies présentées illustrent les différents types de travaux de rénovation proposés et sont appelées à être complétées par des photos de chantiers validées par l’entreprise.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
