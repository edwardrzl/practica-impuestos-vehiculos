import db from './db.js';

console.log('Limpiando datos previos...');

// Orden inverso por las foreign keys: primero borramos los hijos.

db.exec('DELETE FROM vigencias');
db.exec('DELETE FROM pagos');
db.exec('DELETE FROM vehiculos');


 
const vehiculos = [
  { placa: 'ABC123', clase: 'AUTOMOVIL', marca: 'Mazda', modelo: 2020, cilindraje: 2000, avaluo: 35000000 },
  { placa: 'XYZ789', clase: 'AUTOMOVIL', marca: 'Renault', modelo: 2018, cilindraje: 1600, avaluo: 22000000 },
  { placa: 'QGJ95G', clase: 'MOTO', marca: 'Yamaha', modelo: 2022, cilindraje: 150, avaluo: 5000000 },
  { placa: 'LMN321', clase: 'CAMIONETA', marca: 'Toyota', modelo: 2019, cilindraje: 2700, avaluo: 60000000 },
];
 
const vigencias = [
  { placa: 'ABC123', anio: 2020, valor: 505000, descuento: 0, estado: 'pendiente', fecha_pago: 'null', fecha_vencimiento: '2020-06-30' },
  { placa: 'ABC123', anio: 2021, valor: 510000, descuento: 0, estado: 'pendiente', fecha_pago: 'null', fecha_vencimiento: '2021-06-30' },
  { placa: 'ABC123', anio: 2022, valor: 515000, descuento: 0, estado: 'pendiente', fecha_pago: 'null', fecha_vencimiento: '2022-06-30' },
  { placa: 'ABC123', anio: 2023, valor: 520000, descuento: 0, estado: 'pendiente', fecha_pago: 'null', fecha_vencimiento: '2023-06-30' },
  { placa: 'ABC123', anio: 2024, valor: 525000, descuento: 0, estado: 'pendiente', fecha_pago: 'null', fecha_vencimiento: '2024-06-30' },
  { placa: 'ABC123', anio: 2025, valor: 498750, descuento: 0, estado: 'pendiente', fecha_pago: 'null', fecha_vencimiento: '2025-06-30' },
  { placa: 'ABC123', anio: 2026, valor: 473800, descuento: 0, estado: 'pendiente', fecha_pago: null, fecha_vencimiento: '2026-06-30' },
  { placa: 'XYZ789', anio: 2025, valor: 396000, descuento: 0, estado: 'pagado', fecha_pago: '2025-05-01', fecha_vencimiento: '2025-06-30' },
  { placa: 'XYZ789', anio: 2026, valor: 376200, descuento: 0, estado: 'pendiente', fecha_pago: null, fecha_vencimiento: '2026-06-30' },
  { placa: 'QGJ95G', anio: 2026, valor: 75000, descuento: 0, estado: 'pendiente', fecha_pago: null, fecha_vencimiento: '2026-06-30' },
  { placa: 'LMN321', anio: 2024, valor: 900000, descuento: 0, estado: 'pagado', fecha_pago: '2024-02-20', fecha_vencimiento: '2024-06-30' },
  { placa: 'LMN321', anio: 2026, valor: 855000, descuento: 0, estado: 'pendiente', fecha_pago: null, fecha_vencimiento: '2026-06-30' },
];
 
const insertarVehiculo = db.prepare(`
  INSERT INTO vehiculos (placa, clase, marca, modelo, cilindraje, avaluo)
  VALUES (@placa, @clase, @marca, @modelo, @cilindraje, @avaluo)
`);
 
const insertarVigencia = db.prepare(`
  INSERT INTO vigencias (placa, anio, valor, descuento, estado, fecha_pago, fecha_vencimiento)
  VALUES (@placa, @anio, @valor, @descuento, @estado, @fecha_pago, @fecha_vencimiento)
`);
 
const sembrar = db.transaction(() => {
  for (const v of vehiculos) insertarVehiculo.run(v);
  for (const vig of vigencias) insertarVigencia.run(vig);
});
 
sembrar();
console.log('Datos sembrados correctamente');