// Cara en píxeles que se construye en la portada (estilo referencia Vadim Carazan).
// Cada celda toma el color de la foto y aparece según su posición; el centro se forma antes.

const contenedorHero = document.getElementById('hero-retrato');

if (contenedorHero) {
  const DURACION = 4500; // ms hasta que la imagen está completa
  const CELDA = 9;       // tamaño de cada píxel en px

  new p5((p) => {
    let foto;
    let celdas = [];
    let inicio = 0;

    p.preload = () => {
      foto = p.loadImage('assets/foto.jpg');
    };

    p.setup = () => {
      const lienzo = p.createCanvas(contenedorHero.clientWidth, contenedorHero.clientHeight);
      lienzo.parent(contenedorHero);
      construir();
    };

    function construir() {
      const cols = Math.floor(p.width / CELDA);
      const filas = Math.floor(p.height / CELDA);

      // Recorta la foto tipo "cover" a la cuadrícula y lee sus colores
      const g = p.createGraphics(cols, filas);
      g.pixelDensity(1);
      const escala = Math.max(cols / foto.width, filas / foto.height);
      const dw = foto.width * escala;
      const dh = foto.height * escala;
      g.image(foto, (cols - dw) / 2, (filas - dh) / 2, dw, dh);
      g.loadPixels();

      celdas = [];
      for (let y = 0; y < filas; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const r = g.pixels[i];
          const v = g.pixels[i + 1];
          const b = g.pixels[i + 2];
          const brillo = (0.299 * r + 0.587 * v + 0.114 * b) / 255;
          if (brillo < 0.12) continue; // los oscuros se quedan en negro

          const distancia = Math.hypot((x - cols / 2) / cols, (y - filas / 2) / filas);
          celdas.push({
            x: x * CELDA,
            y: y * CELDA,
            color: [r, v, b],
            orden: (p.random(0.6) + distancia * 0.4) / 0.7, // 0..1
            lima: p.random() < 0.03
          });
        }
      }
      g.remove();

      inicio = p.millis();
      p.loop();
    }

    p.draw = () => {
      p.background(10, 10, 11);
      p.noStroke();
      const t = (p.millis() - inicio) / DURACION;

      for (const c of celdas) {
        const comienzo = c.orden * 0.75;
        let k = p.constrain((t - comienzo) / 0.25, 0, 1);
        k = k * k * (3 - 2 * k); // suavizado
        if (k <= 0) continue;

        const lado = CELDA * 0.85 * k;
        const desplazamiento = (CELDA - lado) / 2;
        if (c.lima && k >= 1) {
          p.fill(198, 255, 61);
        } else {
          p.fill(c.color[0], c.color[1], c.color[2]);
        }
        p.rect(c.x + desplazamiento, c.y + desplazamiento, lado, lado);
      }

      if (t > 1.1) p.noLoop();
    };

    p.windowResized = () => {
      p.resizeCanvas(contenedorHero.clientWidth, contenedorHero.clientHeight);
      construir();
    };
  });
}
