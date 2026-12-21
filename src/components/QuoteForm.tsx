import { useState, useEffect } from 'react';
import { CheckCircle2, Phone, ShieldCheck, ArrowRight, Paperclip, X } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';
import { CITIES } from '../data/citiesData';

interface QuoteFormProps {
  defaultCity?: string;
  defaultService?: string;
  compact?: boolean;
  title?: string;
  subtitle?: string;
}

interface StoredQuote {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  service: string;
  clientType: 'particulier' | 'professionnel';
  message: string;
  attachmentNames: string[];
  marketingOptIn: boolean;
  submittedAt: string;
}

const SERVICE_OPTIONS = [
  'Rénovation immobilière complète',
  'Salle de bains / plomberie',
  'Cuisine sur mesure',
  'Électricité / plâtrerie / revêtements',
  'Menuiseries / isolation intérieure',
  'Façade / isolation extérieure (ITE)',
  'Aménagement extérieur (terrasse, clôture, portail)',
  'Rénovation de locaux professionnels',
  'Autre projet',
];

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 Mo

export function QuoteForm({
  defaultCity = 'Boissy-Saint-Léger',
  defaultService = 'Rénovation immobilière complète',
  compact = false,
  title = 'Présentez-nous votre projet',
  subtitle = 'Décrivez votre besoin pour échanger avec SKartRenov et recevoir une étude personnalisée.',
}: QuoteFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState(defaultCity);
  const [service, setService] = useState(defaultService);
  const [clientType, setClientType] = useState<'particulier' | 'professionnel'>('particulier');
  const [message, setMessage] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState('');
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<StoredQuote | null>(null);

  useEffect(() => {
    setCity(defaultCity);
  }, [defaultCity]);

  useEffect(() => {
    setService(defaultService);
  }, [defaultService]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError('');
    const selected = Array.from(e.target.files || []);
    const valid: File[] = [];
    for (const file of selected) {
      if (file.size > MAX_FILE_SIZE) {
        setFileError(`« ${file.name} » dépasse la limite de 5 Mo.`);
        continue;
      }
      valid.push(file);
    }
    setFiles((prev) => [...prev, ...valid].slice(0, 3));
    e.target.value = '';
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) {
      next.name = 'Veuillez indiquer votre nom et prénom.';
    }
    const cleanPhone = phone.replace(/[\s.-]/g, '');
    const cleanEmail = email.trim();

    if (!cleanPhone && !cleanEmail) {
      next.phone = 'Indiquez un téléphone ou une adresse e-mail.';
      next.email = 'Indiquez une adresse e-mail ou un téléphone.';
    } else {
      if (cleanPhone && !/^(\+33|0)[1-9]\d{8}$/.test(cleanPhone)) {
        next.phone = 'Numéro français invalide (ex. 06 12 34 56 78).';
      }
      if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        next.email = 'Adresse e-mail invalide.';
      }
    }

    if (!city.trim()) {
      next.city = 'Indiquez la commune du chantier.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const entry: StoredQuote = {
      id: `SK-${Date.now().toString().slice(-6)}`,
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city,
      service,
      clientType,
      message: message.trim(),
      attachmentNames: files.map((f) => f.name),
      marketingOptIn,
      submittedAt: new Date().toLocaleString('fr-FR'),
    };

    try {
      const existing = JSON.parse(localStorage.getItem('skartrenov_quotes') || '[]') as StoredQuote[];
      localStorage.setItem('skartrenov_quotes', JSON.stringify([entry, ...existing.slice(0, 19)]));
    } catch {
      // Ignore storage quota errors
    }

    setSubmitted(entry);
  };

  if (submitted) {
    return (
      <div className="bg-white border border-neutral-200 rounded-lg p-6 sm:p-8 shadow-sm">
        <div className="flex items-start gap-3.5 mb-5">
          <div className="w-11 h-11 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display font-bold text-xl text-[#232323]">
              Demande enregistrée
            </h3>
            <p className="text-sm text-neutral-600 mt-0.5 tabular-nums">
              Référence {submitted.id} · {submitted.submittedAt}
            </p>
          </div>
        </div>

        <div className="bg-neutral-50 border border-neutral-200 rounded-md p-4 text-sm text-neutral-700 space-y-1.5 mb-6">
          <p><strong className="text-[#232323]">Nom :</strong> {submitted.name} ({submitted.clientType})</p>
          {submitted.phone && (
            <p><strong className="text-[#232323]">Téléphone :</strong> <span className="tabular-nums">{submitted.phone}</span></p>
          )}
          {submitted.email && (
            <p><strong className="text-[#232323]">E-mail :</strong> {submitted.email}</p>
          )}
          <p><strong className="text-[#232323]">Commune :</strong> {submitted.city}</p>
          <p><strong className="text-[#232323]">Projet :</strong> {submitted.service}</p>
          {submitted.attachmentNames.length > 0 && (
            <p><strong className="text-[#232323]">Pièces jointes :</strong> {submitted.attachmentNames.join(', ')}</p>
          )}
        </div>

        <p className="text-sm text-neutral-600 leading-relaxed mb-5">
          Pour échanger directement sur votre chantier ou convenir d’une visite, vous pouvez aussi contacter SKartRenov par téléphone ou par e-mail ({SITE_INFO.email}) :
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={SITE_INFO.phoneHref}
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#C2410C] hover:bg-[#9A3412] text-white font-semibold rounded-sm text-sm transition-colors tabular-nums"
          >
            <Phone className="w-4 h-4" />
            Appeler {SITE_INFO.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(null);
              setName('');
              setPhone('');
              setEmail('');
              setMessage('');
              setFiles([]);
              setMarketingOptIn(false);
              setErrors({});
            }}
            className="px-4 py-3 border border-neutral-300 hover:bg-neutral-50 text-[#232323] font-semibold rounded-sm text-sm transition-colors"
          >
            Nouvelle demande
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-white border border-neutral-200 rounded-lg shadow-sm ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      <div className="mb-5">
        <h3 className="font-display font-extrabold text-xl sm:text-2xl text-[#232323]">
          {title}
        </h3>
        <p className="text-sm text-neutral-600 mt-1">{subtitle}</p>
      </div>

      {/* Segmented client type */}
      <div className="grid grid-cols-2 gap-1 p-1 bg-neutral-100 rounded-md mb-4">
        <button
          type="button"
          onClick={() => setClientType('particulier')}
          className={`py-2 text-xs sm:text-sm font-semibold rounded transition-colors ${
            clientType === 'particulier'
              ? 'bg-white text-[#232323] shadow-sm'
              : 'text-neutral-600 hover:text-[#232323]'
          }`}
        >
          Particulier
        </button>
        <button
          type="button"
          onClick={() => setClientType('professionnel')}
          className={`py-2 text-xs sm:text-sm font-semibold rounded transition-colors ${
            clientType === 'professionnel'
              ? 'bg-white text-[#232323] shadow-sm'
              : 'text-neutral-600 hover:text-[#232323]'
          }`}
        >
          Professionnel
        </button>
      </div>

      <div className="space-y-3.5">
        <div>
          <label htmlFor={`qf-name-${compact ? 'c' : 'f'}`} className="block text-xs font-semibold text-[#232323] mb-1">
            Nom et prénom *
          </label>
          <input
            id={`qf-name-${compact ? 'c' : 'f'}`}
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
            }}
            placeholder="Ex. Claire Martin"
            className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-[#232323] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#F96D14] focus:border-[#F96D14] ${
              errors.name ? 'border-red-600' : 'border-neutral-300'
            }`}
          />
          {errors.name && <p className="text-xs text-red-700 mt-1 font-medium">{errors.name}</p>}
        </div>

        <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-3.5`}>
          <div>
            <label htmlFor={`qf-phone-${compact ? 'c' : 'f'}`} className="block text-xs font-semibold text-[#232323] mb-1">
              Téléphone (si rappel souhaité)
            </label>
            <input
              id={`qf-phone-${compact ? 'c' : 'f'}`}
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone || errors.email) setErrors((prev) => ({ ...prev, phone: '', email: '' }));
              }}
              placeholder="06 00 00 00 00"
              className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-[#232323] placeholder:text-neutral-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F96D14] focus:border-[#F96D14] ${
                errors.phone ? 'border-red-600' : 'border-neutral-300'
              }`}
            />
            {errors.phone && <p className="text-xs text-red-700 mt-1 font-medium">{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor={`qf-email-${compact ? 'c' : 'f'}`} className="block text-xs font-semibold text-[#232323] mb-1">
              E-mail (ou alternatif au téléphone)
            </label>
            <input
              id={`qf-email-${compact ? 'c' : 'f'}`}
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email || errors.phone) setErrors((prev) => ({ ...prev, email: '', phone: '' }));
              }}
              placeholder="vous@exemple.fr"
              className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-sm text-[#232323] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#F96D14] focus:border-[#F96D14] ${
                errors.email ? 'border-red-600' : 'border-neutral-300'
              }`}
            />
            {errors.email && <p className="text-xs text-red-700 mt-1 font-medium">{errors.email}</p>}
          </div>
        </div>

        <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-3.5`}>
          <div>
            <label htmlFor={`qf-city-${compact ? 'c' : 'f'}`} className="block text-xs font-semibold text-[#232323] mb-1">
              Commune du chantier *
            </label>
            <select
              id={`qf-city-${compact ? 'c' : 'f'}`}
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-sm text-[#232323] focus:outline-none focus:ring-2 focus:ring-[#F96D14] focus:border-[#F96D14]"
            >
              {CITIES.map((c) => (
                <option key={c.slug} value={c.name}>
                  {c.name} ({c.postalCode})
                </option>
              ))}
              <option value="Autre commune (Val-de-Marne / Île-de-France)">Autre commune (94 / Île-de-France)</option>
            </select>
          </div>

          <div>
            <label htmlFor={`qf-service-${compact ? 'c' : 'f'}`} className="block text-xs font-semibold text-[#232323] mb-1">
              Type de projet *
            </label>
            <select
              id={`qf-service-${compact ? 'c' : 'f'}`}
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-sm text-[#232323] focus:outline-none focus:ring-2 focus:ring-[#F96D14] focus:border-[#F96D14]"
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor={`qf-msg-${compact ? 'c' : 'f'}`} className="block text-xs font-semibold text-[#232323] mb-1">
            Description du projet
          </label>
          <textarea
            id={`qf-msg-${compact ? 'c' : 'f'}`}
            rows={compact ? 3 : 4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Nature des pièces ou extérieurs, surface approximative, calendrier souhaité..."
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-sm text-[#232323] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#F96D14] focus:border-[#F96D14] resize-y"
          />
        </div>

        {/* Optional attachment (photos / plans) */}
        <div>
          <label
            htmlFor={`qf-files-${compact ? 'c' : 'f'}`}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#232323] hover:text-[#C2410C] cursor-pointer transition-colors"
          >
            <Paperclip className="w-4 h-4 text-[#C2410C]" />
            <span>Ajouter des photos ou plans (facultatif, max 3 fichiers · 5 Mo)</span>
          </label>
          <input
            id={`qf-files-${compact ? 'c' : 'f'}`}
            type="file"
            multiple
            accept="image/*,.pdf"
            onChange={handleFileChange}
            className="sr-only"
          />
          {fileError && <p className="text-xs text-red-700 mt-1 font-medium">{fileError}</p>}
          {files.length > 0 && (
            <ul className="mt-2 space-y-1">
              {files.map((f, idx) => (
                <li key={`${f.name}-${idx}`} className="flex items-center justify-between text-xs text-neutral-700 bg-neutral-50 border border-neutral-200 px-3 py-1.5 rounded-sm">
                  <span className="truncate">{f.name}</span>
                  <button
                    type="button"
                    onClick={() => removeFile(idx)}
                    aria-label={`Retirer ${f.name}`}
                    className="ml-2 text-neutral-500 hover:text-[#C2410C]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* RGPD Notice & optional opt-in */}
        <div className="pt-1 space-y-2 text-xs text-neutral-500 leading-relaxed">
          <p>
            Les informations recueillies servent uniquement à traiter votre demande de devis auprès de SKartRenov et ne sont jamais revendues.
          </p>
          <label className="flex items-start gap-2 cursor-pointer text-neutral-600">
            <input
              type="checkbox"
              checked={marketingOptIn}
              onChange={(e) => setMarketingOptIn(e.target.checked)}
              className="mt-0.5 accent-[#C2410C] rounded-sm"
            />
            <span>J’accepte d’être recontacté(e) pour des informations ultérieures liées à mon projet (facultatif).</span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-[#C2410C] hover:bg-[#9A3412] active:bg-[#7C2D12] text-white font-semibold text-sm sm:text-base rounded-sm transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F96D14] focus-visible:ring-offset-2"
        >
          <span>Envoyer ma demande de devis</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-neutral-500">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#232323] shrink-0" />
            Données confidentielles (RGPD)
          </span>
          <a
            href={SITE_INFO.phoneHref}
            className="font-bold text-[#C2410C] hover:text-[#9A3412] tabular-nums"
          >
            Ou appeler : {SITE_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    </form>
  );
}
