import Handlebars from "handlebars";
import { fullUrl } from "./config";
import { ApiData } from "./photoloader";

type Item = Record<string, unknown>;

function text(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  return "";
}

function itemsFrom(donnees: ApiData): Item[] {
  const items = donnees.photos || donnees.collection || donnees.items || donnees.data;
  return Array.isArray(items) ? items : [];
}

function photoDepuisItem(item: Item): Item {
  if (item.photo && typeof item.photo === "object") return item.photo as Item;
    return item;
}

function urlMiniature(photo: Item): string {
  const thumbnail = photo.thumbnail;
  const url = photo.url;

  if (thumbnail && typeof thumbnail === "object") {
    return fullUrl(text((thumbnail as Item).href));
  }
  if (typeof thumbnail === "string") return fullUrl(thumbnail);
  if (url && typeof url === "object") return fullUrl(text((url as Item).href));
  if (typeof url === "string") return fullUrl(url);

  return "";
}

function idDepuis(item: Item, photo: Item): string {
  const id = text(photo.id || item.id);
  if (id) return id;

  const liens = item.links || photo.links;
  const enTexte = JSON.stringify(liens || "");
    const resultat = enTexte.match(/photos\/(\d+)/);
  return resultat ? resultat[1] : "";
}

export function display_galerie(donnees: ApiData): void {
  const texteTemplate = document.querySelector("#gallery-template")?.innerHTML || "";
  const template = Handlebars.compile(texteTemplate);
  const cible = document.querySelector("#la_galerie");

  if (!cible) return;

  const photos = itemsFrom(donnees).map((item: Item) => {
    const photo = photoDepuisItem(item);
    return {
      id: idDepuis(item, photo),
      title: text(photo.titre || photo.title || "photo"),
      thumbnail: urlMiniature(photo)
    };
  });

  cible.innerHTML = template({ photos });
}
