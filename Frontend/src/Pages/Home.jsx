import { useState, useEffect } from "react";
import { getCars } from "../Services/CarServices.js";

function Home() {
    //estados
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    useEffect(() => {
        async function loadCars() {
            try {

                const data = await getCars();
                setCars(data);



            } catch (error) {
                setError(error.message);

            }
            finally {
                setLoading(false);
            }

        }
        loadCars();
    }, []);





    return (
        <div>
            <h1>Home</h1>
            {loading && <p>Cargando catálogo...</p>}
            {error && <p className="text-red-500">{error}</p>}
            <div
                className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6"
            >
                {cars.map((car) => (
                    <div key={car.id} className="border rounded-lg p-4 shadow bg-white text-black">
                        <h2>{car.brandName},{car.name}</h2>
                        <p>{car.segment}</p>
                        <p>{car.yearFrom} - {car.yearTo}</p>
                        {car.primaryImageUrl && <img src={car.primaryImageUrl} alt={car.name} className="object-contain bg-gray-100" />}
                        {car.price != null && (
                            <p className="text-lg font-bold text-blue-600 mt-2">
                                {Number(car.price).toLocaleString("es-ES")} €
                            </p>
                        )}



                    </div>
                ))}

            </div>




        </div>
    )
}


export default Home
