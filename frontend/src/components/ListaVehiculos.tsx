import { useEffect, useState } from 'react'
import { obtenerVehiculos } from '../api/client'
import { type Vehiculo } from '../types'

interface ListaVehiculosProps {
  onPlaca: (placa: string) => void;
}

export default function ListaVehiculos({onPlaca}: ListaVehiculosProps) {
    
    const [vehiculos, setVehiculos] = useState<Vehiculo[]>([])

    useEffect(() => {
        const fetchVehiculos = async () => {
            const data = await obtenerVehiculos()
            setVehiculos(data)
        }
        fetchVehiculos()
    }, [])

    return (
        <div>
            <h2>Lista de Vehículos</h2>
            <ul>
                {vehiculos.map((v) => (
                    <li key={v.placa}> <button onClick={() => onPlaca(v.placa)}>{v.placa}</button> {v.clase} {v.marca} {v.modelo} {v.cilindraje} {v.avaluo}</li>
                ))}
            </ul>
        </div>
    )
}