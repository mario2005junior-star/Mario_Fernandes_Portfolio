// Datos de cada proyecto (texto del PDF de portafolio).
// Para añadir un proyecto nuevo, copia una entrada y cambia la clave.

const PROYECTOS = {
  alba: {
    titulo: 'ALBA',
    categoria: 'Objeto sensorial · Arduino',
    resumen: 'Diseño para poder relajarte y desconectar de los momentos estresantes.',
    herramientas: ['Arduino', 'Modelado 3D', 'Electrónica'],
    proceso: 'Todo el proceso de pruebas: cómo se iba creando mi idea mediante distintas formas y programas, hasta encontrar la mejor opción para crear ese objeto que tranquiliza y da paz mental en los momentos de más estrés.',
    resultado: 'El producto final, con distintos colores de fondo, para ver cuál transmitía mejor la sensación de tranquilidad y tenía más sintonía con la idea principal del proyecto.'
  },
  guessnew: {
    titulo: 'Guessnew',
    categoria: 'Juego de verificación · Web',
    resumen: 'Diseño web para concienciar a las personas sobre la desinformación digital.',
    herramientas: ['HTML', 'CSS', 'JSON', 'Excel', 'Visual Studio Code'],
    proceso: 'Empecé con símbolos geométricos, pero vi que se entendía mejor con fotos reales. Organicé las noticias en Excel y programé la web en HTML con Visual Studio Code, ajustando la estructura según probaba.',
    resultado: 'La versión más evolucionada: imágenes y noticias reales, nada genérico y un aspecto más serio. Desde el punto de vista del usuario parece un periódico de verdad, y obliga a fijarse en los detalles.'
  },
  pixelart: {
    titulo: 'PixelArt',
    categoria: 'Ilustración · Código',
    resumen: 'Imágenes con código sobre fotos propias, hechas con p5.js.',
    herramientas: ['p5.js'],
    proceso: 'Usé p5.js para crear distintos efectos con imágenes reales mías: alteré formas, cambié la saturación de color, puse una imagen encima de otra y añadí textos sobre la foto. En el segundo sketch trabajé con un autorretrato: los píxeles con valor positivo se mueven y los negativos se quedan quietos.',
    resultado: 'Pendiente de completar con el resultado final.'
  },
  randomwalk: {
    titulo: 'Random walk',
    categoria: 'Generativo · Código creativo',
    resumen: 'Dibujo generativo: el programa decide solo cada trazo.',
    herramientas: ['Código creativo'],
    proceso: 'Pendiente de completar.',
    resultado: 'Pendiente de completar.'
  },
  bubblestable: {
    titulo: 'Bubblestable',
    categoria: 'Proyecto 2026',
    resumen: 'Descripción pendiente.',
    herramientas: [],
    proceso: 'Pendiente de completar.',
    resultado: 'Pendiente de completar.'
  }
};

const clave = new URLSearchParams(window.location.search).get('p');
const p = PROYECTOS[clave] || PROYECTOS.alba;

document.title = `${p.titulo} · Mario Junior Fernandes de Melo`;
document.getElementById('titulo').textContent = p.titulo;
document.getElementById('categoria').textContent = p.categoria;
document.getElementById('resumen').textContent = p.resumen;
document.getElementById('proceso').textContent = p.proceso;
document.getElementById('resultado').textContent = p.resultado;

const lista = document.getElementById('herramientas');
p.herramientas.forEach(h => {
  const li = document.createElement('li');
  li.textContent = h;
  lista.appendChild(li);
});
