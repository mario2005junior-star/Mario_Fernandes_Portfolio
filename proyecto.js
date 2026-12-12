// Datos de cada proyecto (textos, años y herramientas de Figma).
// Para añadir un proyecto nuevo, copia una entrada y cambia la clave.

const PROYECTOS = {
  alba: {
    titulo: 'ALBA',
    anio: '2025',
    categoria: 'Objeto sensorial',
    resumen: 'Un espacio para desestresarte en momentos incómodos. Dos objetos que puedes tocar, con música de fondo, para relajarte y bajar el ritmo.',
    herramientas: ['Arduino']
  },
  randomwalk: {
    titulo: 'Random walk',
    anio: '2025',
    categoria: 'Generativo',
    resumen: 'Píxeles que se mueven al azar y forman patrones de color asignados. Con el tiempo, esas combinaciones crean formas y colores distintos.',
    herramientas: ['Processing']
  },
  guessnew: {
    titulo: 'Guessnew',
    anio: '2026',
    categoria: 'Juego de verificación',
    resumen: 'Una web de autocrítica: ¿sabes distinguir una noticia real de una falsa? Juega, mide tu criterio y descubre lo que se te escapa.',
    herramientas: ['Página web interactiva']
  },
  pixelart: {
    titulo: 'PixelArt',
    anio: '2026',
    categoria: 'Ilustración · Código',
    resumen: 'Imágenes reales transformadas con repeticiones, superposiciones y saturación de color. Un juego de código para descubrir formas nuevas.',
    herramientas: ['p5.js']
  },
  bubblestable: {
    titulo: 'Bubblestable',
    anio: '2026',
    categoria: 'App',
    resumen: 'Descripción pendiente.',
    herramientas: []
  }
};

const clave = new URLSearchParams(window.location.search).get('p');
const p = PROYECTOS[clave] || PROYECTOS.alba;

document.title = `${p.titulo} · Mario Junior Fernandes de Melo`;
document.getElementById('titulo').textContent = p.titulo;
document.getElementById('categoria').textContent = `${p.anio} · ${p.categoria}`;
document.getElementById('resumen').textContent = p.resumen;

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
