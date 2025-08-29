class Tiradados {
    constructor() {
        this.resultados = [];
    }

    lanzar() {
        const resultado = Math.floor(Math.random() * 6) + 1; // Simula un dado de 6 caras
        this.resultados.push(resultado);
        return resultado;
    }

    obtenerResultados() {
        return this.resultados;
    }

    reiniciar() {
        this.resultados = [];
    }
}

export default Tiradados;