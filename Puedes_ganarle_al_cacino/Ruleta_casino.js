let cuenta = 100;
let juegosRealizados = 0;
const DINERO_INICIAL = 100;
let rotacionAcumulada = 0;

function mostrarMensajeFlotante(texto, tipo = "info") {
    const contenedor = document.getElementById('floating-messages');
    const mensaje = document.createElement('div');
    mensaje.className = `mensaje-toast ${tipo}`;
    mensaje.innerText = texto;
    
    contenedor.appendChild(mensaje);
    
    setTimeout(() => {
        mensaje.classList.add('fade-out');
        setTimeout(() => mensaje.remove(), 500);
    }, 3000);
}

function girarRuleta() {
    if (cuenta <= -1000) {
        mostrarMensajeFlotante("¡Deuda crítica! No puede seguir apostando", "error");
        return;
    }

    const apuestaInput = document.getElementById('apuesta');
    const apuesta = parseInt(apuestaInput.value);
    const colorElegido = document.getElementById('color').value;

    if (isNaN(apuesta) || apuesta < 10 || apuesta > 100 || apuesta % 10 !== 0) {
        mostrarMensajeFlotante("Apuesta de 10 en 10 hasta 100", "error");
        return;
    }

    if (apuesta > (cuenta + 1000)) {
        mostrarMensajeFlotante("Crédito insuficiente", "error");
        return;
    }

    const ruletaImg = document.getElementById('ruleta-visual');
    
    // 15 segmentos, 24 grados cada uno.
    // Secuencia en HTML: 0: Verde, 1: Rojo, 2: Negro...
    const totalSegmentos = 15;
    const gradosPorSegmento = 360 / totalSegmentos;
    const randomSegmento = Math.floor(Math.random() * totalSegmentos);
    
    // Calculamos la rotación para que el indicador (arriba) caiga en el segmento.
    // Al girar en sentido horario, el segmento que queda arriba es el que "retrocede" desde el inicio.
    const vueltasBase = 5 * 360; 
    rotacionAcumulada += vueltasBase + (randomSegmento * gradosPorSegmento);
    
    ruletaImg.style.transform = `rotate(${rotacionAcumulada}deg)`;

    setTimeout(() => {
        // Determinar color: El segmento en el tope (0 grados) es el resultado.
        // Debido a que rotamos el círculo, el índice efectivo es el complemento.
        // Patrón: 0=V, 1=R, 2=N, 3=V, 4=R, 5=N...
        const coloresPatron = ['verde', 'roja', 'negra'];
        // Ajuste matemático para saber qué segmento quedó bajo el indicador (pos 0)
        const indiceVisual = (totalSegmentos - (Math.round(rotacionAcumulada / gradosPorSegmento) % totalSegmentos)) % totalSegmentos;
        const colorResultado = coloresPatron[indiceVisual % 3];
        
        const nombresVisuales = { 'verde': 'Verde', 'roja': 'Rojo', 'negra': 'Negro' };

        mostrarMensajeFlotante(`¡Ha salido el color ${nombresVisuales[colorResultado]}!`, colorResultado);

        if (colorElegido === colorResultado) {
            cuenta += apuesta; 
            mostrarMensajeFlotante(`+${apuesta} ¡Ganaste!`, "ganador");
        } else {
            cuenta -= apuesta;
            mostrarMensajeFlotante(`-${apuesta} Perdiste`, "perdedor");
        }

        juegosRealizados++;
        actualizarUI();

        if (juegosRealizados >= 20) {
            setTimeout(() => mostrarMensajeFinal(false), 2000);
        }
    }, 2000);
}

function actualizarUI() {
    document.getElementById('puntos').innerText = cuenta;
}

function salirDelJuego() {
    mostrarMensajeFinal(true);
}

function mostrarMensajeFinal(antesDe20) {
    const contenedor = document.getElementById('mensaje-final');
    const contenido = document.getElementById('contenido-mensaje');
    
    let mensajeExtra = "";
    if (antesDe20) {
        mensajeExtra = '<p class="felicidades">Haz sabido cuando parar "Felicidades"</p>';
    } else {
        mensajeExtra = `
            <div class="mito-realidad">
                <p><strong>Mito:</strong> "Si juegas suficiente tiempo, terminarás ganando"</p>
                <p><strong>Realidad:</strong> Como te has dado cuenta puede que hayas perdido todo y tu contador ahora esté en números negativos o llevas al menos 20 juegos y así como has ganado, también has estado perdiendo lo mismo, no importa cuánto tiempo juegues el resultado siempre estará a favor del casino y usted se quedará en cero.</p>
            </div>
        `;
    }

    contenido.innerHTML = `
        <h3>Resumen de Juego</h3>
        <p>Dinero Inicial: ${DINERO_INICIAL}</p>
        <p>Dinero Final: ${cuenta}</p>
        ${mensajeExtra}
        <button class="btn-girar" onclick="location.reload()">Jugar de nuevo</button>
    `;
    contenedor.style.display = 'flex';
}
