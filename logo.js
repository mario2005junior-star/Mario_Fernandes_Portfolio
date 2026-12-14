// Logo MJF interactivo: las letras se reflejan en 6 secciones y siguen el ratón.
// Las líneas se desvanecen con el tiempo y las letras se dibujan siempre encima,
// así el logo nunca queda tapado. Además, el conjunto "respira" suavemente.
(function () {
  const TAMANO = 72;
  const SECCIONES = 6;
  const ANGULO = 360 / SECCIONES;
  const FONDO = [10, 10, 11];
  const LIMA = [198, 255, 61];
  const BLANCO = [242, 242, 242];
  const VELOCIDAD_RESPIRO = 0.025; // más bajo = respiración más lenta
  const AMPLITUD_RESPIRO = 0.04;   // escala de 0.96 a 1.04
  const DESVANECIMIENTO = 14;      // 0-255: cuánto se borra el trazo por frame

  function sketchLogo(p, contenedor) {
    let trazo;
    let letras;

    p.setup = () => {
      const lienzo = p.createCanvas(TAMANO, TAMANO);
      lienzo.parent(contenedor);
      p.angleMode(p.DEGREES);

      // Capa de trazos (con transparencia, se va borrando poco a poco)
      trazo = p.createGraphics(TAMANO, TAMANO);
      trazo.angleMode(p.DEGREES);
      trazo.clear();

      // Capa de letras, dibujada una sola vez y siempre visible
      letras = p.createGraphics(TAMANO, TAMANO);
      letras.clear();
      letras.fill(BLANCO[0], BLANCO[1], BLANCO[2]);
      letras.noStroke();
      letras.textAlign(p.CENTER, p.CENTER);
      letras.textStyle(p.BOLD);
      letras.textSize(22);
      letras.text('MJF', TAMANO / 2, TAMANO / 2);
    };

    p.draw = () => {
      // 1) Desvanecer el trazo anterior para que no tape el logo
      trazo.erase(DESVANECIMIENTO);
      trazo.noStroke();
      trazo.rect(0, 0, TAMANO, TAMANO);
      trazo.noErase();

      // 2) Dibujar la línea y su reflejo en las 6 secciones, si el cursor está encima
      const dentro = p.mouseX > 0 && p.mouseX < TAMANO && p.mouseY > 0 && p.mouseY < TAMANO;
      if (dentro) {
        const x1 = p.mouseX - TAMANO / 2;
        const y1 = p.mouseY - TAMANO / 2;
        const x2 = p.pmouseX - TAMANO / 2;
        const y2 = p.pmouseY - TAMANO / 2;

        trazo.push();
        trazo.translate(TAMANO / 2, TAMANO / 2);
        trazo.stroke(LIMA[0], LIMA[1], LIMA[2]);
        trazo.strokeWeight(1.5);
        for (let i = 0; i < SECCIONES; i++) {
          trazo.rotate(ANGULO);
          trazo.line(x1, y1, x2, y2);
          trazo.push();
          trazo.scale(1, -1);
          trazo.line(x1, y1, x2, y2);
          trazo.pop();
        }
        trazo.pop();
      }

      // 3) Componer: fondo, trazos y letras encima, con un leve "respiro"
      const respiro = 1 + Math.sin(p.frameCount * VELOCIDAD_RESPIRO) * AMPLITUD_RESPIRO;
      p.background(FONDO[0], FONDO[1], FONDO[2]);
      p.push();
      p.translate(TAMANO / 2, TAMANO / 2);
      p.scale(respiro);
      p.image(trazo, -TAMANO / 2, -TAMANO / 2);
      p.image(letras, -TAMANO / 2, -TAMANO / 2);
      p.pop();
    };
  }

  document.querySelectorAll('.logo-mjf').forEach((el) => {
    new p5((p) => sketchLogo(p, el));
  });
})();
