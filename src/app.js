// Este archivo es el punto de entrada de la aplicación. Inicializa el juego, maneja la lógica principal y se encarga de la interacción con el DOM.

import { Tiradados } from './components/tiradados.js';

const juego = new Tiradados();

document.addEventListener('DOMContentLoaded', () => {
    const lanzarButton = document.getElementById('lanzar');
    const resultadoDisplay = document.getElementById('resultado');

    lanzarButton.addEventListener('click', () => {
        const resultado = juego.lanzar();
        resultadoDisplay.textContent = `Resultado: ${resultado}`;
    });
});