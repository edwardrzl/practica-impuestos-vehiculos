import { useEffect, useState } from 'react'
import { obtenerVehiculo } from '../api/client'
import { type VehiculoConVigencias, type Vehiculo} from '../types'

type Resumen = {
    total_vigencias: number;
    vigencias_pendientes: number;
    total_deuda: number;
    estado_general: 'al_dia' | 'con_deuda';
}

interface VehiculoDetallesProps {
    vehiculo: Vehiculo | null;
    resumen: Resumen | null;
    placa: string;
  seleccionadas: Set<number>;
  setSeleccionadas: React.Dispatch<React.SetStateAction<Set<number>>>;
  count: number;
  setTotalSeleccionadas: (total: number) => void;
}

export default function VehiculoDetalles({ vehiculo, resumen, placa, seleccionadas, setSeleccionadas, count, setTotalSeleccionadas }: VehiculoDetallesProps) {

    useEffect(() => {      

    }, [placa, count])   

    if (!vehiculo || !resumen) {
        return <p>Cargando...</p>
    }

    return (
        <div>
            <h2>Datos vehiculo seleccionado</h2>
            <div>
                <p> <strong>Placa:</strong>             {vehiculo.placa} {vehiculo.marca} {vehiculo.modelo} | {vehiculo.clase} </p>
                <p> <strong>Total vigencias:</strong>  {resumen.total_vigencias} </p>
                <p> <strong>Vigencias pendientes:</strong> {resumen.vigencias_pendientes} </p>
                <p> <strong>Total deuda:</strong> {resumen.total_deuda} </p>
                <p> <strong>Estado general:</strong> {resumen.estado_general} </p>
                
            </div>
        </div>
    )
}

