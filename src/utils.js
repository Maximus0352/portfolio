/** Chemin d'un fichier du dossier /public, valable à la racine comme dans un sous-dossier. */
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;
