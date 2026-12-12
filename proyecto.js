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
    demo: 'randomwalk',
    tema: 'walk'
  },
  guessnew: {
    titulo: 'Guessnew',
    anio: '2026',
    categoria: 'Juego de verificación',
    resumen: 'Una web de autocrítica: ¿sabes distinguir una noticia real de una falsa? Juega, mide tu criterio y descubre lo que se te escapa.',
    herramientas: ['Página web interactiva'],
    imagenes: ['guessnew-1.png', 'guessnew-2.png'],
    demo: 'guessnew',
    tema: 'diario'
  },
  pixelart: {
    titulo: 'PixelArt',
    anio: '2026',
    categoria: 'Ilustración · Código',
    resumen: 'Imágenes reales transformadas con repeticiones, superposiciones y saturación de color. Un juego de código para descubrir formas nuevas.',
    herramientas: ['p5.js'],
    imagenes: ['pixelart-1.png'],
    demo: 'pixelart'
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

if (p.tema) document.body.classList.add('tema-' + p.tema);
document.title = `${p.titulo} · Mario Junior Fernandes de Melo`;
document.getElementById('titulo').textContent = p.titulo;
document.getElementById('categoria').textContent = `${p.anio} · ${p.categoria}`;
document.getElementById('resumen').textContent = p.resumen;

const galeria = document.getElementById('galeria');
if (p.demo === 'randomwalk') {
  montarRandomWalk(galeria);
} else if (p.demo === 'pixelart') {
  montarPixelArt(galeria);
} else if (p.demo === 'guessnew') {
  montarJuego(galeria, 'guessnew/index.html', 'Guessnew · ¿Fake news o noticia real?');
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


// Random walk en vivo: fondo a pantalla completa por debajo del texto; el código se escribe en su caja
function montarRandomWalk(contenedor) {
  const fondo = document.createElement('canvas');
  fondo.className = 'walk-fondo';
  document.body.prepend(fondo);

  const bloque = document.createElement('div');
  bloque.className = 'demo-walk';
  const pre = document.createElement('pre');
  pre.className = 'demo-codigo';
  bloque.appendChild(pre);
  contenedor.appendChild(bloque);

  const ctx = fondo.getContext('2d');
  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const CODIGO = `int x, y, i, j, f, r;

void setup() {
  size(600, 600);
  background(255); // fondo blanco
  x = width / 2;
  y = height / 2;
  i = width / 2;
  j = height / 2;
  f = width / 2;
  r = width / 2;
}

void draw() {
  // Línea 1: blanco al azar (círculo interno)
  stroke(random(255), random(255), random(255));
  randomWalk();

  // Línea 2: colores aleatorios (capa media)
  stroke(random(255), random(255), random(255));
  randomWalk1();  

  // Línea 3: colores rainbow (capa externa)
  stroke(colorFromPosition(f, r));
  randomWalk2();
}

// --- Random Walk básico ---
void randomWalk() {
  int choice = int(random(4));  
  if (choice == 0) x += 3;
  else if (choice == 1) x -= 3;
  else if (choice == 2) y += 3;
  else y -= 3;

  line(x, y, x + 2, y + 2);
  x = constrain(x, 1, width - 1);
  y = constrain(y, 1, height - 1);
}

void randomWalk1() {
  int choice = int(random(4));  
  if (choice == 0) i += 4;
  else if (choice == 1) i -= 4;
  else if (choice == 2) j += 4;
  else j -= 4;

  line(i, j, i + 2, j + 2);
  i = constrain(i, 1, width - 1);
  j = constrain(j, 1, height - 1);
}

void randomWalk2() {
  int choice = int(random(4));  
  if (choice == 0) f += 5;
  else if (choice == 1) f -= 5;
  else if (choice == 2) r += 5;
  else r -= 5;

  line(f, r, f + 2, r + 2);
  f = constrain(f, 1, width - 1);
  r = constrain(r, 1, height - 1);
}

// --- Generar colores rainbow según posición ---
color colorFromPosition(int px, int py) {
  float angle = atan2(py - height/2, px - width/2);
  float t = map(angle, -PI, PI, 0, 1);
  return color(
    127 + 127 * sin(TWO_PI * t + 0),
    127 + 127 * sin(TWO_PI * t + 2),
    127 + 127 * sin(TWO_PI * t + 4)
  );
}
`;
  const lineas = CODIGO.split('\n');

  const FPS_MS = 33;   // ~30 fotogramas por segundo
  let W = 0, H = 0;
  const A = { x: 0, y: 0, paso: 3 };   // randomWalk
  const B = { x: 0, y: 0, paso: 4 };   // randomWalk1
  const C = { x: 0, y: 0, paso: 5 };   // randomWalk2

  function preparar() {
    const dpr = window.devicePixelRatio || 1;
    W = window.innerWidth;
    H = window.innerHeight;
    fondo.width = W * dpr;
    fondo.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#0a0a0a';
    ctx.fillRect(0, 0, W, H);
    A.x = B.x = C.x = W / 2;
    A.y = B.y = C.y = H / 2;
    ctx.lineWidth = 1;
    ctx.lineCap = 'butt';
  }

  function colorAleatorio() {
    return 'rgb(' + Math.floor(Math.random() * 255) + ',' + Math.floor(Math.random() * 255) + ',' + Math.floor(Math.random() * 255) + ')';
  }

  function colorDesdePosicion(px, py) {
    const angulo = Math.atan2(py - H / 2, px - W / 2);
    const t = (angulo + Math.PI) / (2 * Math.PI);
    const c = (k) => Math.round(127 + 127 * Math.sin(2 * Math.PI * t + k));
    return 'rgb(' + c(0) + ',' + c(2) + ',' + c(4) + ')';
  }

  function caminar(w, dibujar) {
    const choice = Math.floor(Math.random() * 4);
    if (choice === 0) w.x += w.paso;
    else if (choice === 1) w.x -= w.paso;
    else if (choice === 2) w.y += w.paso;
    else w.y -= w.paso;
    dibujar(w.x, w.y);
    w.x = Math.min(Math.max(w.x, 1), W - 1);
    w.y = Math.min(Math.max(w.y, 1), H - 1);
  }

  function trazo(x, y, color) {
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 2, y + 2);
    ctx.stroke();
  }

  // Equivale a draw(): una vuelta por fotograma, con el mismo orden de capas
  function fotograma() {
    ctx.strokeStyle = colorAleatorio();
    caminar(A, (x, y) => trazo(x, y, ctx.strokeStyle));
    ctx.strokeStyle = colorAleatorio();
    caminar(B, (x, y) => trazo(x, y, ctx.strokeStyle));
    caminar(C, (x, y) => trazo(x, y, colorDesdePosicion(x, y)));
  }

  function escribirLineas(n, alTerminar) {
    pre.textContent = lineas.slice(0, n).join('\n') + (n < lineas.length ? '\n▍' : '');
    pre.scrollTop = pre.scrollHeight;
    if (n < lineas.length) {
      setTimeout(() => escribirLineas(n + 1, alTerminar), reducido ? 0 : 120);
    } else {
      alTerminar();
    }
  }

  window.addEventListener('resize', preparar);

  preparar();
  if (reducido) {
    for (let i = 0; i < 1500; i++) fotograma();
    pre.textContent = CODIGO;
    return;
  }
  // Paseo infinito: no se reinicia; solo vuelve a empezar al recargar la página
  escribirLineas(0, () => {
    const paso = () => {
      fotograma();
      setTimeout(paso, FPS_MS);
    };
    paso();
  });
}

// Pixel art en vivo: el sketch corre en un iframe y su código se escribe línea a línea al lado
function montarPixelArt(contenedor) {
  const bloque = document.createElement('div');
  bloque.className = 'demo-walk';

  const iframe = document.createElement('iframe');
  iframe.className = 'demo-iframe';
  iframe.src = 'pixelart-demo.html';
  iframe.title = 'Pixel art en vivo';

  const pre = document.createElement('pre');
  pre.className = 'demo-codigo demo-codigo--alto';

  bloque.append(iframe, pre);
  contenedor.appendChild(bloque);

  const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  fetch('pixelart-sketch.js?v=3')
    .then(r => r.text())
    .then(texto => {
      const lineas = texto.split('\n');
      const escribir = (n) => {
        pre.textContent = lineas.slice(0, n).join('\n') + (n < lineas.length ? '\n▍' : '');
        pre.scrollTop = pre.scrollHeight;
        if (n < lineas.length) setTimeout(() => escribir(n + 1), reducido ? 0 : 120);
      };
      escribir(0);
    })
    .catch(() => pre.remove());
}

// Juego jugable dentro de la página del proyecto (web estática en su propia carpeta)
function montarJuego(contenedor, ruta, titulo) {
  const iframe = document.createElement('iframe');
  iframe.className = 'demo-juego';
  iframe.src = ruta;
  iframe.title = titulo;
  iframe.loading = 'lazy';
  contenedor.appendChild(iframe);
}
