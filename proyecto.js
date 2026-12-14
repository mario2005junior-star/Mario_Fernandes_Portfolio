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
    herramientas: ['HTML', 'Visual Studio Code'],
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
    categoria: 'Instalación',
    resumen: 'Una instalación para sentarte dentro y tocar el plástico. Un espacio relajante para compartir el momento con tus amigos.',
    herramientas: [],
    imagenes: ['bubblestable-1.png'],
    video: 'bubblestable.mp4',
    tema: 'globos'
  },
  spotify: {
    titulo: 'Mis datos de Spotify',
    anio: '2026',
    categoria: 'Web y datos',
    resumen: 'Una comparativa con datos reales de salud auditiva, contada con un lenguaje sencillo y cercano para que la entienda cualquiera. Es interactiva: puedes calcular tu propio riesgo de exposición al ruido con tus horas y tu volumen.',
    herramientas: ['HTML', 'CSS', 'JavaScript'],
    imagenes: [],
    demo: 'spotify',
    codigo: 'https://github.com/mario2005junior-star/Proyecto_Web_Elisava_Mario'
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
} else if (p.demo === 'spotify') {
  montarJuego(galeria, 'https://mario2005junior-star.github.io/Proyecto_Web_Elisava_Mario/', 'Mis datos de Spotify · web');
} else if (p.imagenes.length > 1) {
  montarCarrusel(galeria, p.imagenes.map(archivo => `assets/proyectos/${archivo}`), p.titulo);
} else {
  p.imagenes.forEach(archivo => {
    const img = document.createElement('img');
    img.src = `assets/proyectos/${archivo}`;
    img.alt = p.titulo;
    galeria.appendChild(img);
  });
}
if (p.imagenes.length === 0 && !p.demo) galeria.remove();

if (p.tema === 'globos') montarGlobos();

const bloqueVideo = document.getElementById('video-proyecto');
if (p.video) {
  bloqueVideo.outerHTML = `<video class="video-real" controls playsinline preload="metadata" src="assets/videos/${p.video}"></video>`;
} else {
  bloqueVideo.remove();
}

const lista = document.getElementById('herramientas');
if (p.codigo) {
  const enlace = document.createElement('a');
  enlace.href = p.codigo;
  enlace.target = '_blank';
  enlace.rel = 'noopener';
  enlace.textContent = 'Ver el código en GitHub →';
  document.getElementById('resumen').insertAdjacentElement('afterend', enlace);
}

if (p.herramientas.length === 0) {
  lista.parentElement.remove();
} else {
  p.herramientas.forEach(h => {
    const li = document.createElement('li');
    li.textContent = h;
    lista.appendChild(li);
  });
}


// Random walk en vivo: el código del proyecto se escribe línea a línea y el dibujo replica su lógica
function montarRandomWalk(contenedor) {
  const bloque = document.createElement('div');
  bloque.className = 'demo-walk';
  bloque.innerHTML = '<canvas class="demo-lienzo" role="img" aria-label="Random walk dibujándose"></canvas><pre class="demo-codigo"></pre>';
  contenedor.appendChild(bloque);

  const lienzo = bloque.querySelector('.demo-lienzo');
  const pre = bloque.querySelector('.demo-codigo');
  const ctx = lienzo.getContext('2d');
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

  const LADO = 600;           // size(600, 600) del código original
  const FPS_MS = 33;          // ~30 fotogramas por segundo
  let escala = 1;
  const A = { x: LADO / 2, y: LADO / 2, paso: 3 };   // randomWalk
  const B = { x: LADO / 2, y: LADO / 2, paso: 4 };   // randomWalk1
  const C = { x: LADO / 2, y: LADO / 2, paso: 5 };   // randomWalk2

  function preparar() {
    const dpr = window.devicePixelRatio || 1;
    const tamano = lienzo.clientWidth;
    lienzo.width = tamano * dpr;
    lienzo.height = tamano * dpr;
    escala = tamano / LADO;
    ctx.setTransform(dpr * escala, 0, 0, dpr * escala, 0, 0);
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, LADO, LADO);
    A.x = B.x = C.x = LADO / 2;
    A.y = B.y = C.y = LADO / 2;
    ctx.lineWidth = 1;
    ctx.lineCap = 'butt';
  }

  function colorAleatorio() {
    return 'rgb(' + Math.floor(Math.random() * 255) + ',' + Math.floor(Math.random() * 255) + ',' + Math.floor(Math.random() * 255) + ')';
  }

  function colorDesdePosicion(px, py) {
    const angulo = Math.atan2(py - LADO / 2, px - LADO / 2);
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
    w.x = Math.min(Math.max(w.x, 1), LADO - 1);
    w.y = Math.min(Math.max(w.y, 1), LADO - 1);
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
    caminar(A, trazo.bind(null));
    ctx.strokeStyle = colorAleatorio();
    caminar(B, trazo.bind(null));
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

  function ciclo() {
    preparar();
    if (reducido) {
      // Sin movimiento: se dibuja un trozo fijo y se queda así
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

  ciclo();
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

// Varias imágenes del proyecto agrupadas en un carrusel con flechas y contador
function montarCarrusel(contenedor, rutas, titulo) {
  const caja = document.createElement('div');
  caja.className = 'carrusel-proyecto';
  caja.innerHTML = `
    <div class="carrusel-pista"></div>
    <div class="carrusel-controles">
      <button type="button" class="carrusel-anterior" aria-label="Imagen anterior">←</button>
      <span class="carrusel-contador" aria-live="polite"></span>
      <button type="button" class="carrusel-siguiente" aria-label="Imagen siguiente">→</button>
    </div>`;

  const pista = caja.querySelector('.carrusel-pista');
  rutas.forEach((ruta) => {
    const img = document.createElement('img');
    img.src = ruta;
    img.alt = titulo;
    img.loading = 'lazy';
    pista.appendChild(img);
  });

  const contador = caja.querySelector('.carrusel-contador');
  const actualizar = () => {
    const ancho = pista.clientWidth;
    const indice = ancho ? Math.round(pista.scrollLeft / ancho) : 0;
    contador.textContent = `${indice + 1} / ${rutas.length}`;
  };
  window.addEventListener('resize', actualizar);
  // Carrusel y vídeo van a la misma altura, uno al lado del otro
  document.getElementById('medios')?.classList.add('con-carrusel');
  const mover = (direccion) => pista.scrollBy({ left: direccion * pista.clientWidth, behavior: 'smooth' });

  caja.querySelector('.carrusel-anterior').addEventListener('click', () => mover(-1));
  caja.querySelector('.carrusel-siguiente').addEventListener('click', () => mover(1));
  pista.addEventListener('scroll', actualizar, { passive: true });
  actualizar();

  contenedor.appendChild(caja);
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

// Globos de plástico flotando de fondo; se empujan con el ratón
function montarGlobos() {
  const fondo = document.createElement('canvas');
  fondo.className = 'globos-fondo';
  document.body.prepend(fondo);
  const ctx = fondo.getContext('2d');

  const PALETA = ['200,255,61', '255,95,162', '79,209,255', '255,210,63', '255,255,255'];
  let W = 0, H = 0, globos = [];
  let mx = -1000, my = -1000;

  function crear(enAlgunLugar) {
    const r = 28 + Math.random() * 40;
    return {
      x: Math.random() * W,
      y: enAlgunLugar ? Math.random() * H : H + r,
      r,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -(0.15 + Math.random() * 0.3),
      c: PALETA[Math.floor(Math.random() * PALETA.length)],
      fase: Math.random() * Math.PI * 2
    };
  }

  function preparar() {
    const dpr = window.devicePixelRatio || 1;
    W = window.innerWidth;
    H = window.innerHeight;
    fondo.width = W * dpr;
    fondo.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(40, Math.max(14, Math.round((W * H) / 50000)));
    globos = Array.from({ length: n }, () => crear(true));
  }

  function mover(g) {
    g.fase += 0.01;
    g.vx += Math.sin(g.fase) * 0.003;
    // El ratón empuja los globos que tiene cerca
    const dx = g.x - mx, dy = g.y - my;
    const d = Math.hypot(dx, dy);
    const radio = g.r + 70;
    if (d < radio && d > 0) {
      const f = (radio - d) / radio;
      g.vx += (dx / d) * f * 1.2;
      g.vy += (dy / d) * f * 1.2;
    }
    g.vx *= 0.985;
    g.vy *= 0.985;
    g.vy -= 0.004; // flotación
    const v = Math.hypot(g.vx, g.vy);
    if (v > 4) { g.vx = (g.vx / v) * 4; g.vy = (g.vy / v) * 4; }
    g.x += g.vx;
    g.y += g.vy;
    if (g.x < -g.r) g.x = W + g.r;
    if (g.x > W + g.r) g.x = -g.r;
    if (g.y < -g.r) {
      g.y = H + g.r;
      g.x = Math.random() * W;
    }
  }

  function dibujar(g) {
    const grad = ctx.createRadialGradient(g.x - g.r * 0.35, g.y - g.r * 0.4, g.r * 0.1, g.x, g.y, g.r);
    grad.addColorStop(0, 'rgba(255,255,255,0.95)');
    grad.addColorStop(0.25, 'rgba(' + g.c + ',0.85)');
    grad.addColorStop(1, 'rgba(' + g.c + ',0.25)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.beginPath();
    ctx.ellipse(g.x - g.r * 0.4, g.y - g.r * 0.45, g.r * 0.18, g.r * 0.1, -0.6, 0, Math.PI * 2);
    ctx.fill();
  }

  function fotograma() {
    ctx.clearRect(0, 0, W, H);
    globos.forEach(g => { mover(g); dibujar(g); });
    requestAnimationFrame(fotograma);
  }

  window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  window.addEventListener('mouseleave', () => { mx = -1000; my = -1000; });
  window.addEventListener('touchmove', e => { mx = e.touches[0].clientX; my = e.touches[0].clientY; }, { passive: true });
  window.addEventListener('resize', preparar);

  preparar();
  requestAnimationFrame(fotograma);
}
