let totalAciertosGlobal = 0;
let totalTirosGlobal = 0;
let historialIntentos = [];

function realizarTiro() {
    const eleccionUsuario = document.getElementById('eleccion').value;
    const resultado = Math.floor(Math.random() * 2) + 1; // 1: Cruz, 2: Cara
    const nombreResultado = resultado === 1 ? 'Cruz' : 'Cara';
    const acerto = eleccionUsuario === nombreResultado;

    if (acerto) {
        totalAciertosGlobal++;
    }
    
    totalTirosGlobal++;

    const intento = {
        eleccion: eleccionUsuario,
        resultado: nombreResultado,
        acerto: acerto
    };
    historialIntentos.push(intento);

    return { nombreResultado, acerto };
}

function tirarUnaVez() {
    document.getElementById('status-texto').innerText = "Lanzando moneda...";
    const { nombreResultado, acerto } = realizarTiro();
    animarMoneda(nombreResultado);

    setTimeout(() => {
        const mensaje = acerto ? "Felicidades haz ganaste" : "Suerte para la próxima";
        mostrarModal(
            acerto ? "¡Ganaste!" : "¡Salió " + nombreResultado + "!",
            mensaje,
            acerto ? "🎉" : "😅"
        );
        actualizarInterfaz();
    }, 2000);
}

function tirarVeinteVeces() {
    document.getElementById('status-texto').innerText = "Simulando 20 tiros...";
    let aciertosEnEstaRonda = 0;
    let ultimoResultado = '';

    for (let i = 0; i < 20; i++) {
        const { nombreResultado, acerto } = realizarTiro();
        if (acerto) aciertosEnEstaRonda++;
        ultimoResultado = nombreResultado;
    }

    animarMoneda(ultimoResultado);

    setTimeout(() => {
        mostrarModal(
            "Ronda Finalizada",
            `Felicidades haz acertado ${aciertosEnEstaRonda} veces de 20`,
            "🎯"
        );
        actualizarInterfaz();
    }, 2000);
}

function actualizarInterfaz() {
    document.getElementById('contador-global').innerText = totalAciertosGlobal;
    document.getElementById('status-texto').innerText = "¡Haz tu apuesta!";
    
    const listaHistorial = document.getElementById('historial-lista');
    listaHistorial.innerHTML = '';

    historialIntentos.forEach((intento, index) => {
        const li = document.createElement('li');
        li.innerText = `Tiro ${index + 1}: ${intento.resultado} (Elegiste: ${intento.eleccion})`;
        if (intento.acerto) {
            li.style.color = 'red';
            li.style.fontWeight = 'bold';
        }
        listaHistorial.appendChild(li);
    });

    // Parte 4: Verificar si se han hecho 30 tiros o más
    if (totalTirosGlobal >= 30) {
        document.getElementById('mensaje-educativo').classList.remove('hidden');
    }
}

function mostrarModal(titulo, cuerpo, icono) {
    document.getElementById('modal-titulo').innerText = titulo;
    document.getElementById('modal-cuerpo').innerText = cuerpo;
    document.getElementById('modal-icono').innerText = icono;
    document.getElementById('modal-resultado').classList.remove('hidden');
}

function cerrarModal() {
    document.getElementById('modal-resultado').classList.add('hidden');
}

function animarMoneda(resultado) {
    const moneda = document.getElementById('moneda');
    moneda.classList.remove('girar-cara', 'girar-cruz');
    void moneda.offsetWidth; // Reflujo

    if (resultado === 'Cara') {
        moneda.classList.add('girar-cara');
    } else {
        moneda.classList.add('girar-cruz');
    }
}
