import { useEffect } from 'react'
import { type Vigencia} from '../types'

interface ListaVigenciasProps {
    vigencias: Vigencia[];
    placa: string;
  seleccionadas: Set<number>;
  setSeleccionadas: React.Dispatch<React.SetStateAction<Set<number>>>;
  count: number;
  setTotalSeleccionadas: (total: number) => void;
}

export default function ListaVigencias({ vigencias, placa, seleccionadas, setSeleccionadas, count, setTotalSeleccionadas }: ListaVigenciasProps) {
    
    useEffect(() => {
        
    }, [placa, count])

    const handleToggleSelect = (vigenciaId: number) => {
        setSeleccionadas(prev => {
            const newSet = new Set(prev)
            if (newSet.has(vigenciaId)) {
                newSet.delete(vigenciaId)
            } else {
                newSet.add(vigenciaId)
            }
            
            setTotalSeleccionadas(vigencias.filter(v => newSet.has(v.id)).reduce((sum, v) => sum + v.valor, 0) || 0)
            return newSet
        })
    }

    return (
        <div>
            <h2>Vigencias del vehículo</h2>

            <ul>
                {vigencias.map((v) => (
                    <li key={v.id}>{v.anio} {v.valor}  {" "} 
                    <span style={{ color: v.estado === 'pendiente' ? 'red' : 'inherit' }}>
                        {v.estado}
                    </span>
                     {v.estado === 'pendiente' && (
                    <input
                    type="checkbox" onChange={() => handleToggleSelect(v.id)} checked={seleccionadas.has(v.id)}/>
                    )}</li>
                ))}
            </ul>
        </div>
    )
}

