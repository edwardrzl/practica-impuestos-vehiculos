import { pagarVigencia } from '../api/client'
import { type ComprobantePago } from '../types';

interface BarraPagoProps {
  placa: string;
  totalSeleccionadas: number;
  seleccionadas: Set<number>;
  setCount: React.Dispatch<React.SetStateAction<number>>;
  setComprobante: React.Dispatch<React.SetStateAction<ComprobantePago | null>> ;
  setSeleccionadas: React.Dispatch<React.SetStateAction<Set<number>>>;
}

export default function BarraPago({ placa, totalSeleccionadas, seleccionadas, setCount, setComprobante, setSeleccionadas }: BarraPagoProps) {
    
    
    return (
        <div style={{backgroundColor: 'yellow'}}>
          <h3>Total a pagar: {totalSeleccionadas}</h3>
          <button onClick={async () => {
          const comprobante =  await pagarVigencia({placa, vigenciasIds: [...seleccionadas], metodoPago: 'TARJETA_CREDITO'}); 
          setComprobante(comprobante)
            setCount(prev => prev + 1);
            setSeleccionadas(new Set())
          }}>Realizar pago</button>
        </div>
        
    )
}