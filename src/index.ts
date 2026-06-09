import { chargerGalerie, first, last, next, prev } from "./gallery";
import { display_galerie } from "./gallery_ui";
import { ApiData, chargerPhoto, chargerRessource, getLink } from "./photoloader";
import { afficherCategorie, displayCommentaires, afficherPhoto } from "./ui";

function idPhotoDepuisHash(): number {
  const hash = window.location.hash.replace("#", "");
  const id = Number(hash);
    return id || 105;
}

function chargerCategorie(photo: ApiData): Promise<void> {
  const uri = getLink(photo, "categorie") || getLink(photo, "category");
  if (!uri) return Promise.resolve();

  return chargerRessource(uri).then(afficherCategorie);
}

function chargerCommentaires(photo: ApiData): Promise<void> {
  const uri = getLink(photo, "comments") || getLink(photo, "commentaires");
  if (!uri) return Promise.resolve();

    return chargerRessource(uri).then(displayCommentaires);
}

export function getPicture(id: number): Promise<void> {
  return chargerPhoto(id)
    .then((photo: ApiData): Promise<void[]> => {
      afficherPhoto(photo);
      return Promise.all([chargerCategorie(photo), chargerCommentaires(photo)]);
    })
    .then((): void => {});
}

function showGallery(promesse: Promise<ApiData>): void {
  promesse.then(display_galerie).catch(console.log);
}

document.addEventListener("DOMContentLoaded", () => {
  getPicture(idPhotoDepuisHash()).catch(console.log);

  document.querySelector("#load_gallery")?.addEventListener("click", () => showGallery(chargerGalerie()));
  document.querySelector("#next")?.addEventListener("click", () => showGallery(next()));
    document.querySelector("#prev")?.addEventListener("click", () => showGallery(prev()));
  document.querySelector("#first")?.addEventListener("click", () => showGallery(first()));
  document.querySelector("#last")?.addEventListener("click", () => showGallery(last()));

  document.querySelector("#la_galerie")?.addEventListener("click", (evenement: Event) => {
    const cible = evenement.target as HTMLElement;
    const bouton = cible.closest("[data-photo-id]") as HTMLElement | null;
      const id = Number(bouton?.dataset.photoId);

    if (id) getPicture(id).catch(console.log);
  });
});

window.addEventListener("hashchange", () => {
  getPicture(idPhotoDepuisHash()).catch(console.log);
});
