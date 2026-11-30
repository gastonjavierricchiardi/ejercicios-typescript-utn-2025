export abstract class UnidadCorreo {
    private _id: number;
    private _nombre: string;

    protected constructor(id: number, nombre: string) {
        this._id = id;
        this._nombre = nombre;
    }

    public getId(): number {
        return this._id;
    }

    public getNombre(): string {
        return this._nombre;
    }
}
