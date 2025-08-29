export interface Resultado {
    tirada: number;
    exito: boolean;
}

export interface Tirada {
    jugador: string;
    resultado: Resultado;
}