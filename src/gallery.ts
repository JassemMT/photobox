import { ApiData, chargerRessource, getLink } from "./photoloader";

let galerieCourante: ApiData | null = null;

function garderGalerie(donnees: ApiData): ApiData {
  galerieCourante = donnees;
    return donnees;
}

function chargerLien(rel: string): Promise<ApiData> {
  if (!galerieCourante) return chargerGalerie();

  const uri = getLink(galerieCourante, rel);
    if (!uri) return Promise.resolve(galerieCourante);

  return chargerRessource(uri).then(garderGalerie);
}

export function chargerGalerie(): Promise<ApiData> {
  return chargerRessource("/photos").then(garderGalerie);
}

export function next(): Promise<ApiData> {
  return chargerLien("next");
}

export function prev(): Promise<ApiData> {
    return chargerLien("prev");
}

export function first(): Promise<ApiData> {
  return chargerLien("first");
}

export function last(): Promise<ApiData> {
  return chargerLien("last");
}
