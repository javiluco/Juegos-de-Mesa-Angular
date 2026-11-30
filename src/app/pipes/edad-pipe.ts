import { Pipe, PipeTransform } from '@angular/core';

/**
 * @description
 * Pipe que calcula la edad actual a partir de una fecha de nacimiento.
 * Uso en plantilla: `{{ cliente.fechaNacimiento | edad }}`.
 */
@Pipe({
  name: 'edad',
})
export class EdadPipe implements PipeTransform {
  /**
   * @description Calcula los años cumplidos a la fecha de hoy.
   * @param fechaNacimiento Fecha de nacimiento en formato `YYYY-MM-DD`.
   * @returns La edad en años.
   */
  transform(fechaNacimiento: string): number {
    const [anio, mes, dia] = fechaNacimiento.split('-').map(Number);
    const hoy = new Date();
    let edad = hoy.getFullYear() - anio;
    const yaCumplio =
      (hoy.getMonth() + 1 > mes) ||
      (hoy.getMonth() + 1 === mes && hoy.getDate() >= dia);
    if (!yaCumplio) edad--;
    return edad;
  }
}