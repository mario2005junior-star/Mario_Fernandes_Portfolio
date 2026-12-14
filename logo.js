// Logo MJF interactivo: las letras se reflejan en 6 secciones y siguen el ratón.
// Basado en el boceto de simetría: al mover el cursor sobre el logo se dibuja
// la línea y su reflejo en cada sección. Las líneas se quedan en pantalla.
(function () {
  const TAMANO = 72;
  const SECCIONES = 6;
  const ANGULO = 360 / SECCIONES;

  function sketchLogo(p, contenedor) {
    p.setup = () => {
      const lienzo = p.createCanvas(TAMANO, TAMANO);
      lienzo.parent(contenedor);
      p.angleMode(p.DEGREES);

      // Letras base, dibujadas una sola vez
      const base = p.createGraphics(TAMANO, TAMANO);
      base.background(10, 10, 11);
      base.fill(242, 242, 242);
      base.noStroke();
      base.textAlign(p.CENTER, p.CENTER);
      base.textStyle(p.BOLD);
      base.textSize(22);
      base.text('MJF', TAMANO / 2, TAMANO / 2);
      p.image(base, 0, 0);
    };

    p.draw = () => {
      const dentro = p.mouseX > 0 && p.mouseX < TAMANO && p.mouseY > 0 && p.mouseY < TAMANO;
      if (!dentro) return;

      // Sin borrar el fondo en cada frame: el trazo se queda, como en el boceto
      p.translate(TAMANO / 2, TAMANO / 2);
      const x1 = p.mouseX - TAMANO / 2;
      const y1 = p.mouseY - TAMANO / 2;
      const x2 = p.pmouseX - TAMANO / 2;
      const y2 = p.pmouseY - TAMANO / 2;

      p.stroke(198, 255, 61);
      p.strokeWeight(1.5);
      for (let i = 0; i < SECCIONES; i++) {
        p.rotate(ANGULO);
        p.line(x1, y1, x2, y2);
        p.push();
        p.scale(1, -1);
        p.line(x1, y1, x2, y2);
        p.pop();
      }
    };
  }

  document.querySelectorAll('.logo-mjf').forEach((el) => {
    new p5((p) => sketchLogo(p, el));
  });
})();
