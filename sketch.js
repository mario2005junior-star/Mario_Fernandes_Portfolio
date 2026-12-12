// Retrato en píxeles con p5.js, a partir de la foto de trabajo.
// La foto se recorta a cuadrado y cada celda toma su color real.
// Las celdas más claras se destacan en lima y el pulso es suave, en bucle.

const COLS = 56;
const LIMA = [198, 255, 61];

let foto;
let cuadricula;

function preload() {
  foto = loadImage('assets/trabajo.jpg');
}

function setup() {
  const contenedor = document.getElementById('retrato');
  const tamano = contenedor.clientWidth || 520;
  const lienzo = createCanvas(tamano, tamano);
  lienzo.parent('retrato');
  noStroke();

  // Recorta la foto a cuadrado (tipo "cover") y la reduce a COLS x COLS
  cuadricula = createGraphics(COLS, COLS);
  cuadricula.pixelDensity(1);
  const escala = Math.max(COLS / foto.width, COLS / foto.height);
  const dw = foto.width * escala;
  const dh = foto.height * escala;
  // Desplaza el recorte hacia la derecha para encuadrar a la persona
  const dx = (COLS - dw) * 0.8;
  cuadricula.image(foto, dx, (COLS - dh) / 2, dw, dh);
  cuadricula.loadPixels();
}

function draw() {
  background(10, 10, 11);
  const lado = width / COLS;

  for (let y = 0; y < COLS; y++) {
    for (let x = 0; x < COLS; x++) {
      const i = (y * COLS + x) * 4;
      const r = cuadricula.pixels[i];
      const g = cuadricula.pixels[i + 1];
      const b = cuadricula.pixels[i + 2];
      const brillo = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

      // Pulso suave que se repite en bucle
      const pulso = 0.9 + 0.1 * sin(frameCount * 0.03 + (x + y) * 0.3);

      if (brillo > 0.75) {
        fill(LIMA[0], LIMA[1], LIMA[2], 255 * pulso);
      } else {
        fill(r * pulso, g * pulso, b * pulso);
      }
      rect(x * lado, y * lado, lado - 1.5, lado - 1.5);
    }
  }
}
