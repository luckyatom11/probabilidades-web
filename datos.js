const juegos = [
    {
        id: 1,
        titulo: "La Ruleta del Casino",
        descripcion: "¿Realmente puedes ganarle al casino? Apuesta tus fichas en este simulador de ruleta y descubre si la suerte está de tu lado o si la casa siempre gana.",
        ruta: "Puedes_ganarle_al_cacino/index.html",
        imagen: "https://images.unsplash.com/photo-1606167668584-78701c57f13d?q=80&w=400&h=250&auto=format&fit=crop", // Placeholder
        color: "#ffd700"
    },
    {
        id: 2,
        titulo: "La Falacia del Jugador",
        descripcion: "Simulador de cara o cruz. ¿Crees que después de muchas caras es más probable que salga cruz? Pon a prueba tus creencias estadísticas.",
        ruta: "la_falacia_del_jugador/index.html",
        imagen: "https://images.unsplash.com/photo-1596838132731-dd960a52445b?q=80&w=400&h=250&auto=format&fit=crop", // Placeholder
        color: "#2ecc71"
    }
];

function renderizarMenu() {
    const contenedor = document.getElementById('menu-juegos');
    juegos.forEach(juego => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.style.borderColor = juego.color;
        
        card.innerHTML = `
            <img src="${juego.imagen}" alt="${juego.titulo}">
            <div class="card-content">
                <h3>${juego.titulo}</h3>
                <p>${juego.descripcion}</p>
                <button onclick="abrirJuego('${juego.ruta}')">Jugar Ahora</button>
            </div>
        `;
        contenedor.appendChild(card);
    });
}

function abrirJuego(ruta) {
    window.open(ruta, '_blank');
}

document.addEventListener('DOMContentLoaded', renderizarMenu);
