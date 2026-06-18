import * as repo from "../data/vehiculoRepository.js";
import { type Vehiculo, VehiculoConVigencias } from "../types/types.js";

export async function listarVehiculos(): Promise<Vehiculo[]> {
  return repo.obtenerTodos();
}


export async function obtenerVehiculoYVigencia(placa: string): Promise<VehiculoConVigencias> {
const vehiculo = await repo.obtenerPorPlaca(placa);
if (!vehiculo) {
    throw new Error("Vehículo no encontrado");
  } 

const vigencias = await repo.obtenerVigenciasPorPlaca(placa);

    let total_vigencias = vigencias.length;
    let vigencias_pendientes = vigencias.filter(v => v.estado === 'pendiente').length;
    let total_deuda = vigencias.filter(v => v.estado === 'pendiente').reduce((sum, v) => sum + v.valor, 0);
    let estado_general: 'con_deuda' | 'al_dia' = total_deuda > 0 ? 'con_deuda' : 'al_dia';

    const respuesta: VehiculoConVigencias = {
      vehiculo,
      vigencias,
      resumen: {
        total_vigencias,
        vigencias_pendientes,
        total_deuda,
        estado_general
      }
    };

  return respuesta;
}