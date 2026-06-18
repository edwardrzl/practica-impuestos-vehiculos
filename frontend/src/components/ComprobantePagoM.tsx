
import { type ComprobantePago } from '../types';

interface ComprobantePagoMProps {
  comprobante:ComprobantePago
  //placa: string;
  //totalSeleccionadas: number;
  //seleccionadas: Set<number>;
  //setCount: React.Dispatch<React.SetStateAction<number>>;
  setComprobante: React.Dispatch<React.SetStateAction<ComprobantePago | null>> ;
  setTotalSeleccionadas: React.Dispatch<React.SetStateAction<number>>;
}

export default function ComprobantePagoM({ comprobante, setComprobante, setTotalSeleccionadas }: ComprobantePagoMProps) {
    
    
    return (
  <>
    <div style={{
      position: 'fixed',
      top: 0, left: 0,
      width: '100%', height: '100%',
      backgroundColor: 'rgba(0,0,0,0.5)'
    }} />
    <div style={{
      position: 'fixed',
      top: '50%', left: '50%',
      transform: 'translate(-50%, -50%)',
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '8px',
      minWidth: '300px'
    }}>
      <h3>Pago exitoso. ID: {comprobante.id}</h3>
      <p>Años pagados: {comprobante.anios}</p>
      <p>Monto total: {comprobante.montoPago}</p>
      <p>Fecha: {comprobante.fechaPago}</p>
      <p>Método: {comprobante.metodoPago}</p>
      <button onClick={() => {
        setComprobante(null)
        setTotalSeleccionadas(0)
      }}>Cerrar</button>
    </div>
  </>
)
}