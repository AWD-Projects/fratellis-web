import { SITE_CONFIG } from "@/lib/content";

/** Enlace de WhatsApp al número del negocio, con mensaje opcional ya escrito. */
export function whatsappUrl(text?: string) {
  const base = `https://wa.me/${SITE_CONFIG.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

type QuoteRequest = {
  nombre: string;
  tipoEvento: string;
  fechaEvento?: string;
  invitados?: string;
  ubicacion?: string;
  servicios: string[];
  sabores: string[];
  notas?: string;
};

/** Mensaje de cotización que se envía por WhatsApp (solo con los datos que se llenaron). */
export function buildQuoteMessage(q: QuoteRequest) {
  const line = (label: string, value?: string) => (value?.trim() ? `*${label}:* ${value.trim()}` : "");
  return [
    "Hola, quiero cotizar un evento con Fratelli's Helados.",
    "",
    line("Nombre", q.nombre),
    line("Evento", q.tipoEvento),
    line("Fecha", q.fechaEvento),
    line("Invitados", q.invitados),
    line("Lugar", q.ubicacion),
    line("Servicios", q.servicios.join(", ")),
    line("Sabores", q.sabores.join(", ")),
    line("Notas", q.notas),
  ]
    .filter((l, i) => i < 2 || l)
    .join("\n");
}
