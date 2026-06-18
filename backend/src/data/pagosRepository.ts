import db from './db.js';


export async function pagarVigencia(placa:string, anios:number[], vigenciasIds: number[], montoTotal:number, metodoPago:string, fechaPago:string): Promise<number> {
    

    const transaccion = db.transaction(() => {
      const resultPago = db
        .prepare(
          `INSERT INTO pagos (placa, vigencias_pagadas, monto_total, metodo_pago, fecha_pago)
           VALUES (?, ?, ?, ?, ?)`
        )
        .run(
          placa,
          JSON.stringify(anios),
          montoTotal,
          metodoPago,
          fechaPago
        );

      const updateVigencia = db.prepare(
        'UPDATE vigencias SET estado = ?, fecha_pago = ? WHERE id = ?'
      );
      for (const id of vigenciasIds) {
        updateVigencia.run('pagado', fechaPago, id);
      }

      return Number(resultPago.lastInsertRowid);
    })
    return transaccion();  
}
