import Tevat  from "./Dbschema.js";

export const readAllTlunot = async () => {
  try {
    const tlunot = await Tevat.find();

    function goodFormat(arr) {
  return arr.map((el) => ({
    category: el.category,
    description: el.description,
  }));
}
    return goodFormat(tlunot); // tu peux aussi retourner un format personnalisé ici
  } catch (error) {
    console.error("Erreur lors de la lecture des Tlunot :", error);
    throw error;
  }
};
