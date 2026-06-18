export interface Vehiculo {
  placa: string;
  clase: string;
  marca: string;
  modelo: number;
  cilindraje: number;
  avaluo: number;
}

export interface Vigencia {
  id: number;
  placa: string;
  anio: number;
  valor: number;
  descuento: number;
  estado: "pagado" | "pendiente";
  fecha_pago?: string;
  fecha_vencimiento?: string;
}

export interface VehiculoConVigencias {
  vehiculo: Vehiculo;
  vigencias: Vigencia[];
  resumen: {
    total_vigencias: number;
    vigencias_pendientes: number;
    total_deuda: number;
    estado_general: 'al_dia' | 'con_deuda';
  };
}

 export interface ComprobantePago {
  id: number;
  placa: string;
  anios: number[];
  montoPago: number;
  metodoPago: string;
  fechaPago: string;
}