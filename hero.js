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
            brillo,
            orden: (p.random(0.6) + distancia * 0.4) / 0.7 // 0..1
          });
        }
      }
      g.remove();

      inicio = p.millis();
      p.loop();
    }

    // Paleta del vídeo de referencia: negro -> magenta -> blanco rosado
    function colorDe(b) {
      const oscuro = [10, 0, 10];
      const magenta = [200, 20, 140];
      const claro = [245, 225, 240];
      if (b < 0.5) return mezclar(oscuro, magenta, b / 0.5);
      return mezclar(magenta, claro, (b - 0.5) / 0.5);
    }
    function mezclar(a, b, t) {
      return a.map((v, i) => v + (b[i] - v) * p.constrain(t, 0, 1));
    }

    p.draw = () => {
      p.background(10, 0, 10);
      const t = (p.millis() - inicio) / DURACION;

      for (const c of celdas) {
        const comienzo = c.orden * 0.75;
        let k = p.constrain((t - comienzo) / 0.25, 0, 1);
        k = k * k * (3 - 2 * k); // suavizado
        if (k <= 0) continue;

        // Cada celda es una raya diagonal, como en el vídeo
        const col = colorDe(c.brillo);
        p.stroke(col[0], col[1], col[2]);
        p.strokeWeight(CELDA * 0.28);
        const x1 = c.x, y1 = c.y + CELDA;
        const x2 = c.x + CELDA * k, y2 = c.y + CELDA * (1 - k);
        p.line(x1, y1, x2, y2);
      }

      if (t > 1.1) p.noLoop();
    };

    p.windowResized = () => {
      p.resizeCanvas(contenedorHero.clientWidth, contenedorHero.clientHeight);
      construir();
    };
  });
}
