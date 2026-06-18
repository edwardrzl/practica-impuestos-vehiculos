import db from './db.js';
import { Vehiculo, Vigencia, VehiculoConVigencias } from '../types/types.js';

export async function obtenerTodos(): Promise<Vehiculo[]> {
    const vehiculos = db.prepare('SELECT * FROM vehiculos').all() as Vehiculo[];
    return vehiculos;
}

export async function obtenerPorPlaca(placa: string): Promise<Vehiculo | null> {
    const vehiculo = db.prepare('SELECT * FROM vehiculos WHERE placa = ?').get(placa) as Vehiculo;
    return vehiculo || null;
}

export async function obtenerVigenciasPorPlaca(placa: string): Promise<Vigencia[]> {
    const vigencias = db.prepare('SELECT * FROM vigencias WHERE placa = ?').all(placa) as Vigencia[];
    return vigencias;
}

interface datosVigencias{
    valor: number,
    anio: number
}

export async function obtenerVigenciasPorId(vigenciasIds: number[]){
    const placeholders = vigenciasIds.map(()=>"?").join(",")
    //const total = db.prepare(`SELECT SUM(valor) as total FROM vigencias WHERE id IN (${placeholders})`).get(...vigenciasIds)
    return db.prepare(`SELECT valor, anio FROM vigencias WHERE id IN (${placeholders})`).all(...vigenciasIds) as datosVigencias[]

}

