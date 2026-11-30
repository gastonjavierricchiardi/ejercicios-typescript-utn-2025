import { UnidadCorreo } from "./unidadCorreo";
import { Sucursal } from "./sucursal";
import { Dependencia } from "./dependencia";

function mostrarEstructura(unidad: UnidadCorreo, nivel: number = 0): void {
    const tipo = unidad instanceof Dependencia ? "Dependencia" : "Sucursal";
    console.log(`${"  ".repeat(nivel)}${tipo} [${unidad.getId()}] ${unidad.getNombre()}`);

    if (unidad instanceof Dependencia) {
        for (const subordinada of unidad.getUnidades()) {
            mostrarEstructura(subordinada, nivel + 1);
        }
    }
}

function main(): void {
    const central = new Dependencia(0, "Sede central");
    const dependenciaA = new Dependencia(100, "Dependencia A");
    central.agregarDependencia(dependenciaA);

    for (let numero = 1; numero <= 5; numero++) {
        const sucursal = new Sucursal(numero, `S${numero}`);
        central.incorporarSucursal(sucursal);
        console.log(`=== Después de incorporar S${numero} ===`);
        mostrarEstructura(central);
        console.log();
    }
}

main();
