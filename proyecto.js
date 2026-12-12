// Datos de cada proyecto (textos, años y herramientas de Figma).
// Para añadir un proyecto nuevo, copia una entrada y cambia la clave.

const PROYECTOS = {
  alba: {
    titulo: 'ALBA',
    anio: '2025',
    categoria: 'Objeto sensorial',
    resumen: 'Un espacio para desestresarte en momentos incómodos. Dos objetos que puedes tocar, con música de fondo, para relajarte y bajar el ritmo.',
    herramientas: ['Arduino'],
    imagenes: ['alba-1.jpg', 'alba-2.jpg', 'alba-3.jpg', 'alba-4.jpg', 'alba-5.jpg'],
    video: 'alba.mp4'
  },
  randomwalk: {
    titulo: 'Random walk',
    anio: '2025',
    categoria: 'Generativo',
    resumen: 'Píxeles que se mueven al azar y forman patrones de color asignados. Con el tiempo, esas combinaciones crean formas y colores distintos.',
    herramientas: ['Processing'],
    imagenes: ['randomwalk-1.jpg']
  },
  guessnew: {
    titulo: 'Guessnew',
    anio: '2026',
    categoria: 'Juego de verificación',
    resumen: 'Una web de autocrítica: ¿sabes distinguir una noticia real de una falsa? Juega, mide tu criterio y descubre lo que se te escapa.',
    herramientas: ['Página web interactiva'],
    imagenes: ['guessnew-1.png', 'guessnew-2.png']
  },
  pixelart: {
    titulo: 'PixelArt',
    anio: '2026',
    categoria: 'Ilustración · Código',
    resumen: 'Imágenes reales transformadas con repeticiones, superposiciones y saturación de color. Un juego de código para descubrir formas nuevas.',
    herramientas: ['p5.js'],
    imagenes: ['pixelart-1.png']
  },
  bubblestable: {
    titulo: 'Bubblestable',
    anio: '2026',
    categoria: 'App',
    resumen: 'Descripción pendiente.',
    herramientas: [],
    imagenes: ['bubblestable-1.png'],
    video: 'bubblestable.mp4'
  }
};

const clave = new URLSearchParams(window.location.search).get('p');
const p = PROYECTOS[clave] || PROYECTOS.alba;

document.title = `${p.titulo} · Mario Junior Fernandes de Melo`;
document.getElementById('titulo').textContent = p.titulo;
document.getElementById('categoria').textContent = `${p.anio} · ${p.categoria}`;
document.getElementById('resumen').textContent = p.resumen;

const galeria = document.getElementById('galeria');
p.imagenes.forEach(archivo => {
  const img = document.createElement('img');
  img.src = `assets/proyectos/${archivo}`;
  img.alt = p.titulo;
  galeria.appendChild(img);
});
if (p.imagenes.length === 0) galeria.remove();

const bloqueVideo = document.getElementById('video-proyecto');
if (p.video) {
  bloqueVideo.outerHTML = `<video class="video-real" controls playsinline preload="metadata" src="assets/videos/${p.video}"></video>`;
} else {
  bloqueVideo.remove();
}

const lista = document.getElementById('herramientas');
if (p.herramientas.length === 0) {
  lista.parentElement.remove();
} else {
  p.herramientas.forEach(h => {
    const li = document.createElement('li');
    li.textContent = h;
    lista.appendChild(li);
  });
}
