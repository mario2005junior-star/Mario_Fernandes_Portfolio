// Contacto: campo de puntos que reacciona al cursor en la mitad derecha,
// y botón «Enviar» que se acerca ligeramente al ratón.
(function () {
  const ESPACIO = 34;
  const RADIO = 160;

  function sketchCampo(p, contenedor) {
    let columnas = 0;
    let filas = 0;

    function calcularRejilla() {
      columnas = Math.ceil(p.width / ESPACIO);
      filas = Math.ceil(p.height / ESPACIO);
    }

    p.setup = () => {
      // Tamaño provisional: la sección puede estar oculta al cargar la página
      p.createCanvas(720, 800).parent(contenedor);
      p.noStroke();
      calcularRejilla();
    };

    p.draw = () => {
      // Se ajusta cuando la sección aparece y cambia de tamaño
      const w = contenedor.offsetWidth;
      const h = contenedor.offsetHeight;
      if (w > 0 && h > 0 && (w !== p.width || h !== p.height)) {
        p.resizeCanvas(w, h);
        calcularRejilla();
      }

      p.clear();
      const cx = p.mouseX;
      const cy = p.mouseY;
      for (let i = 0; i < columnas; i++) {
        for (let j = 0; j < filas; j++) {
          const x = i * ESPACIO + ESPACIO / 2;
          const y = j * ESPACIO + ESPACIO / 2;
          const d = p.dist(x, y, cx, cy);
          const cerca = Math.max(0, 1 - d / RADIO);
          const r = 1.5 + cerca * 5;
          // Los puntos cercanos al cursor se apartan un poco y se encienden
          const empuje = cerca * 12;
          const dx = d > 0 ? ((x - cx) / d) * empuje : 0;
          const dy = d > 0 ? ((y - cy) / d) * empuje : 0;
          p.fill(p.lerpColor(p.color(138, 138, 138, 90), p.color(198, 255, 61), cerca));
          p.circle(x + dx, y + dy, r * 2);
        }
      }
    };
  }

  const campo = document.getElementById('contacto-campo');
  if (campo && typeof p5 !== 'undefined') {
    new p5((p) => sketchCampo(p, campo));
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
