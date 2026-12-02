import { createHash } from "node:crypto";

/**
 * Conversions API da Meta: envia o "Lead" pelo servidor quando um lead QUALIFICADO chega.
 * Usa o mesmo event_id do Pixel no navegador (fbq "Lead" com eventID), então a Meta conta uma vez só.
 * Só roda com META_CAPI_TOKEN configurado no servidor (Vercel). Nunca exponha o token no navegador.
 */
const GRAPH_VERSION = process.env.META_GRAPH_VERSION?.trim() || "v23.0";

const sha256 = (v: string) => createHash("sha256").update(v.trim().toLowerCase()).digest("hex");

export const metaCapiConfigured = () => Boolean(process.env.META_CAPI_TOKEN?.trim());

export async function sendMetaLead(o: {
  pixelId: string;
  eventId: string;
  eventSourceUrl?: string;
  phoneE164Digits?: string | null; // ex.: 5547999999999
  firstName?: string;
  ip?: string | null;
  userAgent?: string | null;
  fbp?: string | null;
  fbc?: string | null;
}) {
  const token = process.env.META_CAPI_TOKEN?.trim();
  if (!token) return;
  const user_data: Record<string, unknown> = {};
  if (o.phoneE164Digits) user_data.ph = [sha256(o.phoneE164Digits)];
  if (o.firstName) user_data.fn = [sha256(o.firstName.split(/\s+/)[0] ?? "")];
  user_data.country = [sha256("br")];
  if (o.ip) user_data.client_ip_address = o.ip;
  if (o.userAgent) user_data.client_user_agent = o.userAgent;
  if (o.fbp) user_data.fbp = o.fbp;
  if (o.fbc) user_data.fbc = o.fbc;

  const body = {
    data: [
      {
        event_name: "Lead",
        event_time: Math.floor(Date.now() / 1000),
        event_id: o.eventId,
        action_source: "website",
        event_source_url: o.eventSourceUrl,
        user_data,
      },
    ],
  };
  try {
    const res = await fetch(`https://graph.facebook.com/${GRAPH_VERSION}/${encodeURIComponent(o.pixelId)}/events?access_token=${encodeURIComponent(token)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) console.error("[meta-capi] resposta", res.status, (await res.text()).slice(0, 300));
  } catch (err) {
    console.error("[meta-capi] falha:", err instanceof Error ? err.message : err);
  }
}
