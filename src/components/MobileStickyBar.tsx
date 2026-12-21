import { Phone, FileText } from 'lucide-react';
import { SITE_INFO } from '../data/siteData';

interface MobileStickyBarProps {
  onNavigate: (route: string) => void;
}

export function MobileStickyBar({ onNavigate }: MobileStickyBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#232323]/98 backdrop-blur-sm border-t-2 border-[#F96D14] px-3 py-2 flex items-center gap-2.5 shadow-[0_-4px_20px_rgba(35,35,35,0.3)]">
      <a
        href={SITE_INFO.phoneHref}
        className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-3 bg-[#C2410C] active:bg-[#9A3412] text-white text-sm font-semibold rounded-sm tabular-nums whitespace-nowrap"
      >
        <Phone className="w-4 h-4 shrink-0" />
        <span>Appeler</span>
      </a>
      <button
        type="button"
        onClick={() => onNavigate('/contact-devis')}
        className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-3 bg-white active:bg-neutral-100 text-[#232323] text-sm font-semibold rounded-sm whitespace-nowrap"
      >
        <FileText className="w-4 h-4 text-[#C2410C] shrink-0" />
        <span>Demander un devis</span>
      </button>
    </div>
  );
}
