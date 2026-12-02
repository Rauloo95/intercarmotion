import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";
import { registerRequest } from "../Services/AuthServices";






function Register() {
    //estados
    const [name, setName] = useState("");
    const [surname, setSurname] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate()


    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const data = await registerRequest(name, surname, email, password)


            //navegamos a login para que inicie sesion
            navigate("/login");



        } catch (error) {
            setError(error.message);
        }

        finally {
            setLoading(false);
        }

    }






    return (
        <div>
            <h1>Register</h1>


            <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-sm mx-auto mt-6">
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nombre"
                    required
                    className="border border-gray-400 rounded px-3 py-2 bg-white text-black"

                />

                <input
                    type="text"
                    value={surname}
                    onChange={(e) => setSurname(e.target.value)}
                    placeholder="Apellido"
                    required
                    className="border border-gray-400 rounded px-3 py-2 bg-white text-black"

                />

                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    required
                    className="border border-gray-400 rounded px-3 py-2 bg-white text-black"

                />

                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="password"
                    required
                    className="border border-gray-400 rounded px-3 py-2 bg-white text-black"
                />

                {error && <p className="text-red-500 text-sm">{error}</p>}

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                >
                    {loading ? "Registrando..." : "Registrar"}
                </button>

                <p>
                    Ya tienes cuenta? <Link to="/login" className="text-blue-600">Iniciar Sesion</Link>
                </p>





            </form>





        </div>



    )
}
export default Register
