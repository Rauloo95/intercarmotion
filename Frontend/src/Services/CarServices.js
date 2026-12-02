import { java_api } from "./Api.js";

export async function getCars() {
    const token = localStorage.getItem("token");

    const response = await fetch(`${java_api}/cars`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`
        }



    });

    //comprobacion de la respuesta
    if (!response.ok) {
        throw new Error("Error al obtener vehiculos");
    }

    //se parsea la respuesta
    const data = await response.json();

    return data;
}


