import { UnidadCorreo } from "./unidadCorreo";
import { Sucursal } from "./sucursal";

export class Dependencia extends UnidadCorreo {
    private _unidades: UnidadCorreo[] = [];

    constructor(id: number, nombre: string) {
        super(id, nombre);
    }

    public getUnidades(): UnidadCorreo[] {
        return [...this._unidades];
    }

    public agregarDependencia(dependencia: Dependencia): void {
        this._unidades.push(dependencia);
    }

    public incorporarSucursal(nuevaSucursal: Sucursal): void {
        // Esta unidad coordina: las receptoras son sus dependencias descendientes.
        const dependencias = this.obtenerDependenciasDescendientes();
        if (dependencias.length === 0) {
            throw new Error("No hay dependencias descendientes para incorporar la sucursal.");
        }

        const disponible = dependencias.find(dependencia =>
            dependencia.obtenerSucursalesDirectas().length < 3
        );
        if (disponible) {
            disponible._unidades.push(nuevaSucursal);
            return;
        }

        const pendienteDePromocion = dependencias.find(dependencia =>
            dependencia.obtenerSucursalesDirectas().length === 4
        );
        if (pendienteDePromocion) {
            const cuartaSucursal = pendienteDePromocion.obtenerSucursalesDirectas()[3];
            const promovida = new Dependencia(cuartaSucursal.getId(), cuartaSucursal.getNombre());
            const posicion = pendienteDePromocion._unidades.indexOf(cuartaSucursal);

            pendienteDePromocion._unidades[posicion] = promovida;
            promovida._unidades.push(nuevaSucursal);
            return;
        }

        // Todas las candidatas tienen tres sucursales: la primera recibe la cuarta.
        dependencias[0]._unidades.push(nuevaSucursal);
    }

    private obtenerDependenciasDescendientes(): Dependencia[] {
        const dependencias: Dependencia[] = [];
        for (const unidad of this._unidades) {
            if (unidad instanceof Dependencia) {
                dependencias.push(unidad);
                dependencias.push(...unidad.obtenerDependenciasDescendientes());
            }
        }
        return dependencias;
    }

    private obtenerSucursalesDirectas(): Sucursal[] {
        return this._unidades.filter(unidad => unidad instanceof Sucursal);
    }
}
