import * as repo from "../data/pagosRepository.js";
import {obtenerVigenciasPorId} from "../data/vehiculoRepository.js"
import { ComprobantePago } from "../types/types.js";


export async function pagarVigencia(placa:string, vigenciasIds:number[],  metodoPago:string): Promise<ComprobantePago> {

    const arrayVigencias = obtenerVigenciasPorId(vigenciasIds)
    const montoPago = (await arrayVigencias).reduce((sum, v) => sum + v.valor, 0)
    const anios = (await arrayVigencias).map((v)    =>  v.anio)
    const fechaPago = new Date().toISOString();

    const idPago = await repo.pagarVigencia(placa, anios, vigenciasIds, montoPago, metodoPago, fechaPago);

    const comprobante: ComprobantePago = {
      id: idPago,
      placa,
      anios,
      montoPago,
      metodoPago,
      fechaPago
    };

    //res.status(201).json(comprobante);
    
    return comprobante;
}