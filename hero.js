// Cara en píxeles que ocupa toda la portada y se construye desde el centro.
// Cada píxel toma un color de la foto, cuantizado a pocos tonos magenta y blanco.

const contenedorHero = document.getElementById('hero-retrato');

if (contenedorHero) {
  const DURACION = 4500; // ms hasta que la imagen está completa
  const COLUMNAS = 64;   // número de píxeles en horizontal
  const NIVELES = 6;     // tonos distintos (efecto pixelart)

  new p5((p) => {
    let foto;
    let celdas = [];
    let inicio = 0;
    let celda = 10;

    p.preload = () => {
      foto = p.loadImage('assets/cara.jpg');
    };

    p.setup = () => {
      const lienzo = p.createCanvas(contenedorHero.clientWidth, contenedorHero.clientHeight);
      lienzo.parent(contenedorHero);
      construir();
    };

    function construir() {
      celda = Math.max(8, Math.round(p.width / COLUMNAS));
      const cols = Math.ceil(p.width / celda);
      const filas = Math.ceil(p.height / celda);

      // Escala la foto para cubrir la cuadrícula; centra la cara (a ~40% de la altura de la foto)
      const g = p.createGraphics(cols, filas);
      g.pixelDensity(1);
      const escala = Math.max(cols / foto.width, filas / foto.height);
      const dw = foto.width * escala;
      const dh = foto.height * escala;
      const dx = (cols - dw) / 2;
      const dy = Math.min(0, Math.max(filas - dh, filas / 2 - dh * 0.4));
      g.image(foto, dx, dy, dw, dh);
      g.loadPixels();

      celdas = [];
      for (let y = 0; y < filas; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const brillo = (0.299 * g.pixels[i] + 0.587 * g.pixels[i + 1] + 0.114 * g.pixels[i + 2]) / 255;
          if (brillo < 0.12) continue; // los oscuros se quedan en negro

          const nivel = Math.floor(brillo * NIVELES) / NIVELES;
          const distancia = Math.hypot((x - cols / 2) / cols, (y - filas / 2) / filas);
          celdas.push({
            x: x * celda,
            y: y * celda,
            brillo: nivel,
            fase: p.random(p.TWO_PI),
            orden: (p.random(0.6) + distancia * 0.4) / 0.7 // 0..1
          });
        }
      }
      g.remove();

      inicio = p.millis();
      p.loop();
    }

    // Paleta: negro -> magenta -> blanco rosado
    function colorDe(b) {
      const oscuro = [10, 0, 10];
      const magenta = [200, 20, 140];
      const claro = [245, 225, 240];
      if (b < 0.5) return mezclar(oscuro, magenta, b / 0.5);
      return mezclar(magenta, claro, (b - 0.5) / 0.5);
    }
    // Segunda paleta: negro -> azul -> lima
    function colorAlt(b) {
      const oscuro = [5, 5, 30];
      const azul = [40, 110, 255];
      const lima = [198, 255, 61];
      if (b < 0.5) return mezclar(oscuro, azul, b / 0.5);
      return mezclar(azul, lima, (b - 0.5) / 0.5);
    }

    function mezclar(a, b, t) {
      return a.map((v, i) => v + (b[i] - v) * p.constrain(t, 0, 1));
    }

    p.draw = () => {
      p.background(10, 0, 10);
      const t = (p.millis() - inicio) / DURACION;
      p.noStroke();

      for (const c of celdas) {
        const comienzo = c.orden * 0.75;
        let k = p.constrain((t - comienzo) / 0.25, 0, 1);
        k = k * k * (3 - 2 * k); // suavizado
        if (k <= 0) continue;

        // Cambio de color continuo: cada celda oscila entre las dos paletas
        const vaiven = 0.5 + 0.5 * Math.sin(p.millis() * 0.0012 + c.fase);
        const a = colorDe(c.brillo);
        const b2 = colorAlt(c.brillo);
        const col = mezclar(a, b2, vaiven);
        p.fill(col[0], col[1], col[2]);
        const lado = celda * k;
        const margen = (celda - lado) / 2;
        p.rect(c.x + margen, c.y + margen, lado, lado);
      }

    };

    p.windowResized = () => {
      p.resizeCanvas(contenedorHero.clientWidth, contenedorHero.clientHeight);
      construir();
    };
  });
}
