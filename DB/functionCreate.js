    import Tevat from "./Dbschema.js";

    export const createTluna = async (data) => {
    try {
        return await Tevat.create(data);
    } catch (err) {
        console.log("Erreur lors du post de la tluna : ", err);
    }
    };




