/**
 * Mode « médecin » : version en lecture seule de DiabExplorer.
 * Activé par NEXT_PUBLIC_APP_MODE=medecin sur un projet Vercel dédié.
 * - L'URL et le jeton Nightscout sont lus côté serveur (NS_URL, NS_TOKEN), jamais exposés au navigateur.
 * - Accès protégé par mot de passe (DOCTOR_PASSWORD) via le middleware.
 * - Fonctions de partage, IA, envoi myDiabby, retours et déconnexion masqués.
 */
export const IS_DOCTOR_MODE = process.env.NEXT_PUBLIC_APP_MODE === "medecin";

/** Valeur factice stockée côté navigateur en mode médecin (le serveur l'ignore). */
export const DOCTOR_URL_PLACEHOLDER = "medecin";

/** Côté serveur : en mode médecin, remplace l'URL/jeton envoyés par le client par ceux de l'environnement. */
export function resolveNightscout(url: string, token: string): { url: string; token: string } {
  if (!IS_DOCTOR_MODE) return { url, token };
  return { url: process.env.NS_URL ?? "", token: process.env.NS_TOKEN ?? "" };
}
