/**
 * Pase de la agenda: /api/contacto lo entrega en una cookie cuando guarda la
 * ficha y /api/agenda lo exige. Así solo reserva quien acaba de enviarla, sobre
 * su propio contacto, y no cualquiera que escriba un correo ajeno.
 * Se firma con una clave derivada de GHL_TOKEN: no hace falta otra variable.
 */
import { createHmac, timingSafeEqual } from 'node:crypto';

export const COOKIE_PASE = 'praxia_agenda';
export const DURACION_PASE = 30 * 60;

const firmar = (secreto: string, datos: string) =>
  createHmac('sha256', `pase-agenda:${secreto}`).update(datos).digest('base64url');

export function crearPase(secreto: string, contactId: string): string {
  const datos = `${contactId}.${Math.floor(Date.now() / 1000) + DURACION_PASE}`;
  return `${datos}.${firmar(secreto, datos)}`;
}

/** Id del contacto, o null si el pase falta, venció o fue alterado. */
export function leerPase(secreto: string, pase: string | undefined): string | null {
  const [contactId, vence, firma, ...resto] = (pase ?? '').split('.');
  if (!contactId || !vence || !firma || resto.length) return null;
  const a = Buffer.from(firma);
  const b = Buffer.from(firmar(secreto, `${contactId}.${vence}`));
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  return Number(vence) > Date.now() / 1000 ? contactId : null;
}
