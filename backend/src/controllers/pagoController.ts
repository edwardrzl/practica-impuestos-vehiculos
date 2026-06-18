import type{ Request, Response } from "express";
import * as service from "../services/pagosService.js";

interface PagoBody {
  placa: string;
  vigenciasIds: number[];
  metodoPago: string;
}

export async function pagarVigencia(req: Request, res: Response): Promise<void> {

    const { placa, vigenciasIds, metodoPago } = req.body as PagoBody;

  const comprobante = await service.pagarVigencia(placa, vigenciasIds, metodoPago);
  res.json(comprobante);
}

