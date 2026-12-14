// Fondo de puntos interactivo para todo el scroll de Trabajo a Contacto.
// Los puntos se apartan y se encienden junto al cursor, cambiando de color
// según su posición y el tiempo. Solo aparece cuando el trabajo está desbloqueado.
(function () {
  const ESPACIO = 40;
  const RADIO = 170;
  const LIMA = [198, 255, 61];
  const BLANCO = [242, 242, 242];
  const GRIS = [138, 138, 138];

  function sketchFondo(p) {
    let columnas = 0;
    let filas = 0;

    function calcularRejilla() {
      columnas = Math.ceil(p.width / ESPACIO);
      filas = Math.ceil(p.height / ESPACIO);
    }

    p.setup = () => {
      const lienzo = p.createCanvas(p.windowWidth, p.windowHeight);
      lienzo.parent('fondo-puntos');
      p.noStroke();
      calcularRejilla();
    };

    p.windowResized = () => {
      p.resizeCanvas(p.windowWidth, p.windowHeight);
      calcularRejilla();
    };

    p.draw = () => {
      p.clear();

      // Antes de llegar a Trabajo (portada) no se dibuja nada
      const trabajo = document.getElementById('trabajo');
      if (!trabajo || document.body.classList.contains('bloqueado')) return;
      if (window.scrollY < trabajo.offsetTop - p.height * 0.5) return;

      const cx = p.mouseX;
      const cy = p.mouseY;
      for (let i = 0; i < columnas; i++) {
        for (let j = 0; j < filas; j++) {
          const x = i * ESPACIO + ESPACIO / 2;
          const y = j * ESPACIO + ESPACIO / 2;
          const d = p.dist(x, y, cx, cy);
          const cerca = Math.max(0, 1 - d / RADIO);
          const r = 1.5 + cerca * 5;

          // Color que cambia con el tiempo y con la posición: lima, blanco o gris
          const onda = (Math.sin(p.frameCount * 0.02 + i * 0.15 + j * 0.1) + 1) / 2;
          const color = onda < 0.5
            ? p.lerpColor(p.color(...LIMA), p.color(...BLANCO), onda * 2)
            : p.lerpColor(p.color(...BLANCO), p.color(...GRIS), (onda - 0.5) * 2);
          const base = p.color(GRIS[0], GRIS[1], GRIS[2], 60);
          p.fill(p.lerpColor(base, color, cerca));

          // Los puntos cercanos al cursor se apartan un poco
          const empuje = cerca * 12;
          const dx = d > 0 ? ((x - cx) / d) * empuje : 0;
          const dy = d > 0 ? ((y - cy) / d) * empuje : 0;
          p.circle(x + dx, y + dy, r * 2);
        }
      }
    };
  }

  if (document.getElementById('fondo-puntos') && typeof p5 !== 'undefined') {
    new p5(sketchFondo);
  }

  // Botón «Enviar»: se acerca al cursor al pasar por encima
  const boton = document.querySelector('.formulario button');
  if (boton) {
    boton.addEventListener('mousemove', (e) => {
      const r = boton.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * 0.25;
      const dy = (e.clientY - r.top - r.height / 2) * 0.25;
      boton.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    boton.addEventListener('mouseleave', () => {
      boton.style.transform = '';
    });
  }
})();
