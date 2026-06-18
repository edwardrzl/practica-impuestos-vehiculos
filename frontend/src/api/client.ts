import { type Vehiculo, type VehiculoConVigencias, type ComprobantePago} from '../types'


async function obtenerVehiculos(): Promise<Vehiculo[]> {

  const response = await fetch('http://localhost:3000/api/vehiculos')

  const dato = await response.json()
  return dato
}

async function obtenerVehiculo(placa: string): Promise<VehiculoConVigencias> {
  try{

  }catch{
  throw new Error(...)

  }
  const dato = await response.json()
  return dato
}

async function pagarVigencia(params: {placa: string, vigenciasIds: number[], metodoPago: string}): Promise<ComprobantePago> {

  const res = await fetch(`http://localhost:3000/api/pagar`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ 
      placa: params.placa,
      vigenciasIds: params.vigenciasIds,
      metodoPago: params.metodoPago,
     })
  }) 
  const comprobante = await res.json()

  return comprobante
}

export { obtenerVehiculos, obtenerVehiculo, pagarVigencia }