import { useState, useEffect } from "react";
import { getCars } from "../Services/CarServices.js";

function Home() {
    //estados
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    //estados para el filtro de busqueda, el primero guarda el texto del buscador
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedSegment, setSelectedSegment] = useState("ALL");
    const [sortOrder, setSortOrder] = useState("DEFAULT");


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


    //extraccion de segmentos sin duplicidad
    const segments = ["ALL", ... new Set(cars.map((car) => car.segment).filter(Boolean))];

    //filtrar y ordenar el array
    const filteredCars = cars
        .filter((car) => {
            const matchesSearch =
                car.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                car.brandName.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesSegment =
                selectedSegment === "ALL" || car.segment === selectedSegment;
            return matchesSearch && matchesSegment;


        })

        .sort((a, b) => {
            const priceA = a.price ?? a.Price ?? 0;
            const priceB = b.price ?? b.Price ?? 0;

            if (sortOrder === "PRICE_ASC") return priceA - priceB;
            if (sortOrder === "PRICE_DESC") return priceB - priceA;
            return 0;
        }
        )








    return (
        <div>
            <h1>Home</h1>
            {loading && <p>Cargando catálogo...</p>}
            {error && <p className="text-red-500">{error}</p>}
            <input
                type="text"
                placeholder="Buscar por marca o modelo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm"


            >
            </input>

            <select
                value={selectedSegment}
                onChange={(e) => setSelectedSegment(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm bg-white"
            >
                <option value="ALL">Todos los segmentos</option>
                {segments
                    .filter((seg) => seg !== "ALL")
                    .map((seg) => (
                        <option key={seg} value={seg}>
                            {seg}
                        </option>
                    ))}
            </select>

            <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 text-sm bg-white"
            >
                <option value="DEFAULT">Orden por defecto</option>
                <option value="PRICE_ASC">Precio: menor a mayor</option>
                <option value="PRICE_DESC">Precio: mayor a menor</option>
            </select>
            <div


                className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6"
            >
                {filteredCars.map((car) => (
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
