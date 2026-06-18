import BuscadorPlaca from '../components/BuscadorPlaca'
import { useNavigate } from 'react-router-dom';

export default function Home() {

    const navigate = useNavigate();

    function manejarBusqueda(placa: string) {
        navigate(`/vehiculo/${placa}`);
    }

    return (
        <div>
            <h1>Bienvenido a la gestión de vehículos</h1>
            <p>Utilice el buscador para encontrar su vehículo por placa y gestionar sus vigencias.</p>
            <BuscadorPlaca onPlaca={manejarBusqueda} />
        </div>
    )
}