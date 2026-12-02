import { Link, useNavigate } from "react-router-dom";

export default function Landing() {
    return (
        <div>
            <h1>Bienvenida de InterCarMotion</h1>
            {/*links a login y registro  */}
            <p>
                <Link to="/login" className="text-blue-600">Login

                </Link>
            </p>

            <p>
                <Link to="/register" className="text-blue-600">Registro</Link>
            </p>


        </div>
    );
}
