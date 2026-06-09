import { apiUrl } from "./config";

export type ApiData = Record<string, unknown>;

type Link = {
  rel?: string;
  href?: string;
  uri?: string;
};

export function chargerRessource(uri: string): Promise<ApiData> {
  return fetch(apiUrl(uri), { credentials: "include" })
    .then((reponse: Response): Promise<ApiData> => {
        if (!reponse.ok) {
        return Promise.reject(new Error(reponse.statusText));
      }
      return reponse.json() as Promise<ApiData>;
    })
    .catch((erreur: unknown): Promise<ApiData> => {
      if (erreur instanceof Error) console.log(erreur.message);
        return Promise.reject(erreur);
    });
}

export function chargerPhoto(idPhoto: number): Promise<ApiData> {
  return chargerRessource("/photos/" + idPhoto);
}

export function getLink(donnees: ApiData, rel: string): string | null {
  const photo = donnees.photo;
  const liens = donnees.links || (photo && typeof photo === "object" ? (photo as ApiData).links : null);

  if (Array.isArray(liens)) {
    const lien = liens.find((item: Link) => item.rel === rel);
    return lien?.href || lien?.uri || null;
  }

  if (liens && typeof liens === "object") {
    const lien = (liens as Record<string, unknown>)[rel];
      if (typeof lien === "string") return lien;
    if (lien && typeof lien === "object") {
      const valeurs = lien as Link;
      return valeurs.href || valeurs.uri || null;
    }
  }

  return null;
}
