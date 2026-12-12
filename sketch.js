// Retrato en píxeles con p5.js.
// Sustituye el patrón por tu foto cuando la tengas: carga la imagen con loadImage()
// y usa su brillo en cada celda en lugar del valor aleatorio.

const COLS = 13;
const LIMA = [198, 255, 61];

let celdas = [];
let tamano;

function setup() {
  const contenedor = document.getElementById('retrato');
  tamano = contenedor.clientWidth || 520;
  const lienzo = createCanvas(tamano, tamano);
  lienzo.parent('retrato');
  noStroke();
  generarCeldas();
}

function generarCeldas() {
  // Semilla fija para que el patrón sea siempre el mismo
  randomSeed(7);
  celdas = [];
  for (let y = 0; y < COLS; y++) {
    for (let x = 0; x < COLS; x++) {
      celdas.push({ x, y, valor: random(), fase: random(TWO_PI) });
    }
  }
}

function draw() {
  background(0);
  const lado = width / COLS;

  for (const c of celdas) {
    // Pulso suave que se repite en bucle
    const brillo = c.valor * (0.55 + 0.45 * sin(frameCount * 0.02 + c.fase));
    if (brillo > 0.55) {
      fill(LIMA[0], LIMA[1], LIMA[2], 255 * brillo);
    } else {
      fill(40 + brillo * 80);
    }
    rect(c.x * lado, c.y * lado, lado - 2, lado - 2);
  }
}
