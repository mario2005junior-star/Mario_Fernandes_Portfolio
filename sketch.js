// Retrato en píxeles con p5.js, a partir de una foto propia.
// Cada celda toma el brillo de la foto: las celdas claras se pintan en lima
// y las oscuras en gris. El pulso es suave y se repite en bucle.

const COLS = 13;
const LIMA = [198, 255, 61];

let foto;

function preload() {
  foto = loadImage('assets/foto.jpg');
}

function setup() {
  const contenedor = document.getElementById('retrato');
  const tamano = contenedor.clientWidth || 520;
  const lienzo = createCanvas(tamano, tamano);
  lienzo.parent('retrato');
  noStroke();

  // Reduce la foto a una cuadrícula de COLS x COLS y guarda sus píxeles
  foto.resize(COLS, COLS);
  foto.loadPixels();
}

function draw() {
  background(0);
  const lado = width / COLS;

  for (let y = 0; y < COLS; y++) {
    for (let x = 0; x < COLS; x++) {
      const i = (y * COLS + x) * 4;
      const r = foto.pixels[i];
      const g = foto.pixels[i + 1];
      const b = foto.pixels[i + 2];
      const brillo = (r + g + b) / 3 / 255;

      // Pulso suave que se repite en bucle
      const pulso = 0.85 + 0.15 * sin(frameCount * 0.03 + (x + y) * 0.4);

      if (brillo > 0.5) {
        fill(LIMA[0], LIMA[1], LIMA[2], 255 * pulso);
      } else {
        fill(brillo * 200 * pulso);
      }
      rect(x * lado, y * lado, lado - 2, lado - 2);
    }
  }
}
