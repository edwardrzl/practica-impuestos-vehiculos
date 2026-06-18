import VehiculoDetalles from '../components/VehiculoDetalles';
import ListaVigencias from '../components/ListaVigencias';
import ComprobantePagoM from '../components/ComprobantePagoM';
import { useNavigate } from 'react-router-dom';
import { useParams } from "react-router-dom";
import BarraPago from '../components/BarraPago';
import { useEffect, useState } from 'react';
import type { VehiculoConVigencias } from '../types';
import { obtenerVehiculo } from '../api/client';
import { type ComprobantePago } from '../types';

export default function VehiculoDetalle() {

    const navigate = useNavigate();
    const { placa } = useParams() as { placa: string };
    const [seleccionadas, setSeleccionadas] = useState<Set<number>>(new Set())
    const [count, setCount] = useState(0)
    const [totalSeleccionadas, setTotalSeleccionadas] = useState(0)
    const [comprobante, setComprobante] = useState<ComprobantePago | null>(null);

    const [datosVehiculoSeleccionado, setDatosVehiculoSeleccionado] = useState<VehiculoConVigencias | null>(null)

    function manejarBusqueda() {
        navigate(`/`);
    }

        useEffect(() => {      
            const fetchVehiculo = async () => {
                    const data = await obtenerVehiculo(placa)
                    setDatosVehiculoSeleccionado(data)
                }
            fetchVehiculo()
        }, [placa, count, comprobante])  

    return (
        <div>
            <h2>Detalle del Vehículo</h2>
            
            <VehiculoDetalles vehiculo={datosVehiculoSeleccionado?.vehiculo || null} resumen={datosVehiculoSeleccionado?.resumen || null} placa={placa} seleccionadas={seleccionadas} setSeleccionadas={setSeleccionadas} count={count} setTotalSeleccionadas = {setTotalSeleccionadas}/>

            <ListaVigencias vigencias={datosVehiculoSeleccionado?.vigencias || []} seleccionadas={seleccionadas} setSeleccionadas={setSeleccionadas} placa={placa} count={count} setTotalSeleccionadas = {setTotalSeleccionadas}/>

            {totalSeleccionadas > 0 &&  (
                <BarraPago
                placa={placa} totalSeleccionadas={totalSeleccionadas} seleccionadas={seleccionadas} setCount={setCount} setComprobante = {setComprobante} setSeleccionadas={setSeleccionadas}
                />
            )}

            {comprobante &&  (
                <ComprobantePagoM comprobante={comprobante} setComprobante={setComprobante} setTotalSeleccionadas={setTotalSeleccionadas}/>
            )}

            <button onClick={manejarBusqueda}>Volver al Inicio</button>
        </div>
    )
}