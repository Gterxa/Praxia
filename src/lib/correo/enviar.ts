/**
 * Envía un correo por el flujo de n8n que ya usa la plataforma interna
 * («Praxia · Plataforma: correos», n8n de Praxia). La web no tiene servidor de
 * correo propio: arma el correo y se lo pasa a ese flujo, que lo manda desde
 * contacto@trypraxia.tech por el SMTP de Zoho.
 *
 * Variables de Vercel (solo servidor), las mismas que tiene el proyecto
 * praxia-interno: N8N_CORREO_URL y N8N_CORREO_SECRETO.
 */
import { getSecret } from 'astro:env/server';

export interface Correo {
  para: string;
  asunto: string;
  texto: string;
  html: string;
  /** Solo para leer el historial de n8n: contacto, aliado, boletin, libro, aviso. */
  categoria: string;
}

// https siempre; en local también se acepta http://127.0.0.1 para probar contra un receptor falso.
const urlValida = (u: string) => /^https:\/\//.test(u) || (import.meta.env.DEV && /^http:\/\/127\.0\.0\.1:\d+\//.test(u));

export const correoConfigurado = () => urlValida(getSecret('N8N_CORREO_URL') ?? '');

/** true solo si n8n respondió 2xx. Nunca lanza: quien llama decide qué decirle a la persona. */
export async function enviarCorreo(c: Correo): Promise<boolean> {
  const url = getSecret('N8N_CORREO_URL') ?? '';
  const secreto = getSecret('N8N_CORREO_SECRETO') ?? '';
  if (!urlValida(url)) return false;
  try {
    const r = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(secreto ? { 'X-Praxia-Secret': secreto } : {}) },
      body: JSON.stringify(c),
      signal: AbortSignal.timeout(10_000),
    });
    if (!r.ok) console.error('[correo] n8n respondió', r.status, c.categoria);
    return r.ok;
  } catch (e) {
    // Sin datos de la persona en el log.
    console.error('[correo]', c.categoria, e instanceof Error ? e.name : 'error');
    return false;
  }
}
