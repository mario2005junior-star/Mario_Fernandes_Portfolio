// Fondo de píxeles interactivo para todo el scroll de Trabajo a Contacto.
// Los píxeles se encienden y crecen junto al cursor, cambiando de color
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
      const paleta = [LIMA, BLANCO, GRIS];
      for (let i = 0; i < columnas; i++) {
        for (let j = 0; j < filas; j++) {
          const x = i * ESPACIO;
          const y = j * ESPACIO;
          const d = p.dist(x + ESPACIO / 2, y + ESPACIO / 2, cx, cy);
          const cerca = Math.max(0, 1 - d / RADIO);

          // Onda que recorre la rejilla: el tamaño respira y el color cambia por pasos
          const onda = (Math.sin(p.frameCount * 0.02 + i * 0.15 + j * 0.1) + 1) / 2;
          const fase = (onda + p.frameCount * 0.004 + i * 0.01) % 1;
          const c = paleta[Math.floor(fase * 3)];

          // Tamaño: respira con la onda y crece a saltos de 2 px junto al cursor
          const base = 3 + Math.floor(onda * 2) * 2;
          const lado = Math.min(ESPACIO - 4, base + Math.floor(cerca * 4) * 2);

          // Se empuja en pasos enteros de píxel, para no salirse de la rejilla
          const paso = cerca > 0.5 ? 4 : 0;
          const dx = d > 0 && paso ? Math.sign(x + ESPACIO / 2 - cx) * paso : 0;
          const dy = d > 0 && paso ? Math.sign(y + ESPACIO / 2 - cy) * paso : 0;

          const margen = (ESPACIO - lado) / 2;
          p.fill(c[0], c[1], c[2], cerca > 0.05 ? 255 : 70);
          p.rect(x + margen + dx, y + margen + dy, lado, lado);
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
