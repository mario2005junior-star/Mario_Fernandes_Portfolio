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
    imagenes: ['randomwalk-1.jpg'],
    demo: 'randomwalk'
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
if (p.demo === 'randomwalk') {
  montarRandomWalk(galeria);
} else {
  p.imagenes.forEach(archivo => {
    const img = document.createElement('img');
    img.src = `assets/proyectos/${archivo}`;
    img.alt = p.titulo;
    galeria.appendChild(img);
  });
}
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


// Random walk en vivo: el código se escribe y el paseo se dibuja celda a celda
function montarRandomWalk(contenedor) {
  const bloque = document.createElement('div');
  bloque.className = 'demo-walk';
  bloque.innerHTML = '<canvas class="demo-lienzo" role="img" aria-label="Random walk dibujándose"></canvas><pre class="demo-codigo"></pre>';
  contenedor.appendChild(bloque);

  const lienzo = bloque.querySelector('.demo-lienzo');
  const pre = bloque.querySelector('.demo-codigo');
  const ctx = lienzo.getContext('2d');
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const CODIGO = `const N = 120;               // celdas por lado
let x = N / 2, y = N / 2;    // empieza en el centro

function paso() {
  const dir = Math.floor(Math.random() * 4);
  if (dir === 0) x++;
  if (dir === 1) x--;
  if (dir === 2) y++;
  if (dir === 3) y--;
  x = (x + N) % N;           // si sale por un lado, entra por el otro
  y = (y + N) % N;
  const color = 'hsl(' + ((x / N * 240 + y / N * 120) % 360) + ', 80%, 55%)';
  dibujar(x, y, color);
}`;

  const N = 120;
  let tamano = 0, celda = 0, x = N / 2, y = N / 2;

  function preparar() {
    const dpr = window.devicePixelRatio || 1;
    tamano = lienzo.clientWidth;
    lienzo.width = tamano * dpr;
    lienzo.height = tamano * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, tamano, tamano);
    celda = tamano / N;
    x = N / 2;
    y = N / 2;
  }

  function dibujar(cx, cy, color) {
    const mx = cx * celda + celda / 2;
    const my = cy * celda + celda / 2;
    const r = celda * 0.45;
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(1, celda * 0.25);
    ctx.beginPath();
    ctx.moveTo(mx - r, my + r);
    ctx.lineTo(mx + r, my - r);
    ctx.stroke();
  }

  function paso() {
    const dir = Math.floor(Math.random() * 4);
    if (dir === 0) x++;
    if (dir === 1) x--;
    if (dir === 2) y++;
    if (dir === 3) y--;
    x = (x + N) % N;
    y = (y + N) % N;
    const color = 'hsl(' + ((x / N * 240 + y / N * 120) % 360) + ', 80%, 55%)';
    dibujar(x, y, color);
  }

  function escribirCodigo(i, alTerminar) {
    pre.textContent = CODIGO.slice(0, i) + (i < CODIGO.length ? '▍' : '');
    if (i < CODIGO.length) {
      setTimeout(() => escribirCodigo(i + 1, alTerminar), reducido ? 0 : 14);
    } else {
      alTerminar();
    }
  }

  const PASOS_TOTALES = 14000;
  const PASOS_POR_FRAME = 40;

  function ciclo() {
    preparar();
    if (reducido) {
      for (let i = 0; i < PASOS_TOTALES; i++) paso();
      pre.textContent = CODIGO;
      setTimeout(ciclo, 6000);
      return;
    }
    escribirCodigo(0, () => {
      let hechos = 0;
      const frame = () => {
        for (let i = 0; i < PASOS_POR_FRAME && hechos < PASOS_TOTALES; i++, hechos++) paso();
        if (hechos < PASOS_TOTALES) {
          requestAnimationFrame(frame);
        } else {
          setTimeout(ciclo, 4000);
        }
      };
      requestAnimationFrame(frame);
    });
  }

  ciclo();
}
