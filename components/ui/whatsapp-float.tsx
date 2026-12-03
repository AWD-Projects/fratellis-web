import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { whatsappUrl } from "@/lib/whatsapp";

/** Botón fijo de WhatsApp: contacto directo desde cualquier parte del sitio. */
export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl("Hola, quiero cotizar un evento con Fratelli's Helados.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="menu-rise group fixed bottom-5 right-5 z-30 flex items-center gap-0 rounded-full bg-brand-primary p-4 text-graphite-900 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:bg-white focus-visible:bg-white sm:bottom-8 sm:right-8"
      style={{ "--d": "1.2s", marginBottom: "env(safe-area-inset-bottom)" } as React.CSSProperties}
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:ml-3 group-hover:max-w-[12rem] group-hover:opacity-100 group-focus-visible:ml-3 group-focus-visible:max-w-[12rem] group-focus-visible:opacity-100">
        Escríbenos
      </span>
    </a>
  );
}
