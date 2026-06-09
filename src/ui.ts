import Handlebars from "handlebars";
import { fullUrl } from "./config";
import { ApiData } from "./photoloader";

type Photo = Record<string, unknown>;

function donneesPhoto(donnees: ApiData): Photo {
  if (donnees.photo && typeof donnees.photo === "object") {
      return donnees.photo as Photo;
  }
  return donnees;
}

function text(value: unknown): string {
  if (typeof value === "string") return value;
  if (typeof value === "number") return String(value);
  return "";
}

function urlImage(photo: Photo): string {
  const url = photo.url;
  const miniature = photo.thumbnail;

  if (typeof url === "string") return fullUrl(url);
  if (url && typeof url === "object") {
    const valeurs = url as Record<string, unknown>;
      return fullUrl(text(valeurs.href || valeurs.original || valeurs.large));
  }

  if (miniature && typeof miniature === "object") {
    const valeurs = miniature as Record<string, unknown>;
    return fullUrl(text(valeurs.href));
  }

  return "";
}

export function afficherPhoto(donnees: ApiData): void {
  const photo = donneesPhoto(donnees);
  const texteTemplate = document.querySelector("#photo-template")?.innerHTML || "";
    const template = Handlebars.compile(texteTemplate);
  const cible = document.querySelector("#la_photo");

  if (!cible) return;

  cible.innerHTML = template({
    title: text(photo.titre || photo.title || "photo"),
    description: text(photo.descr || photo.description),
    type: text(photo.type),
    image: urlImage(photo)
  });
}

export function afficherCategorie(donnees: ApiData): void {
  const cible = document.querySelector("#la_categorie");
  if (!cible) return;

  const categorie = donnees.categorie && typeof donnees.categorie === "object" ? donnees.categorie as Photo : donnees;
  cible.textContent = text(categorie.nom || categorie.name || categorie.libelle);
}

export function displayCommentaires(donnees: ApiData): void {
  const cible = document.querySelector("#les_commentaires");
    if (!cible) return;

  const commentaires = donnees.comments || donnees.commentaires || donnees.collection || donnees.items;
  const liste = Array.isArray(commentaires) ? commentaires : [];

  cible.innerHTML = "";
  liste.forEach((item: Record<string, unknown>) => {
    const commentaire = item.comment && typeof item.comment === "object" ? item.comment as Photo : item;
    const li = document.createElement("li");
      const auteur = text(commentaire.pseudo || commentaire.auteur || commentaire.author);
    const contenu = text(commentaire.content || commentaire.texte || commentaire.text || commentaire.message);
    li.textContent = auteur ? auteur + " : " + contenu : contenu;
    cible.append(li);
  });
}
