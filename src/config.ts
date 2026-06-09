export const API_ORIGIN = "https://webetu.iutnc.univ-lorraine.fr";
export const API_BASE = API_ORIGIN + "/www/canals5/phox/api";

export function apiUrl(uri: string): string {
  if (uri.startsWith("http")) return uri;
  if (uri.startsWith("/www/")) return API_ORIGIN + uri;
  if (uri.startsWith("/api/")) return API_ORIGIN + "/www/canals5/phox" + uri;
  if (uri.startsWith("/")) return API_BASE + uri;
  return API_BASE + "/" + uri;
}

export function fullUrl(uri: string): string {
  if (uri.startsWith("http")) return uri;
  if (uri.startsWith("/")) return API_ORIGIN + uri;
  return API_ORIGIN + "/www/canals5/phox/" + uri;
}
