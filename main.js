// Siempre se empieza en la portada: no se recuerda la posición de la página anterior
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

// Muestra la sección Trabajo, que está oculta hasta pulsar «Explorar mis proyectos»
function mostrarTrabajo() {
  // Desbloquea el scroll y muestra Trabajo, Sobre mí y Contacto
  document.body.classList.remove('bloqueado');
  ['trabajo', 'sobre-mi', 'contacto'].forEach(id => {
    const seccion = document.getElementById(id);
    if (seccion) seccion.classList.remove('oculto');
  });
  return document.getElementById('trabajo');
}

// Una vez desbloqueado, la portada deja de existir en la página:
// ya no se puede subir a ella con el scroll, solo desde el menú
function ocultarPortada() {
  document.getElementById('inicio')?.classList.add('oculto');
}

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(location.search);
  const destino = params.get('ver');
  if (['trabajo', 'sobre-mi', 'contacto'].includes(destino)) {
    // Vuelta desde una ficha de proyecto o desde el menú de otra página
    history.replaceState(null, '', location.pathname);
    mostrarTrabajo();
    ocultarPortada();
    document.getElementById(destino)?.scrollIntoView({ behavior: 'auto' });
  } else {
    window.scrollTo(0, 0);
    if (location.hash) history.replaceState(null, '', location.pathname);
  }

  const enlaceTrabajo = document.getElementById('enlace-trabajo');
  if (enlaceTrabajo) {
    enlaceTrabajo.addEventListener('click', (e) => {
      e.preventDefault();
      const trabajo = mostrarTrabajo();
      ocultarPortada();
      if (trabajo) trabajo.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Resalta en el menú la sección en la que se está
  const enlacesSeccion = document.querySelectorAll('.menu-fijo [data-ir]');
  const marcarSeccionActual = () => {
    if (document.body.classList.contains('bloqueado')) return;
    const marca = window.innerHeight * 0.4;
    let actual = null;
    ['trabajo', 'sobre-mi', 'contacto'].forEach((id) => {
      const seccion = document.getElementById(id);
      if (seccion && !seccion.classList.contains('oculto') && seccion.getBoundingClientRect().top <= marca) {
        actual = id;
      }
    });
    enlacesSeccion.forEach((enlace) => {
      if (enlace.dataset.ir === actual) enlace.setAttribute('aria-current', 'true');
      else enlace.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll', marcarSeccionActual, { passive: true });
  // En la portada no se muestra el logo del menú (ya estás en el inicio)
  const marcarPortada = () => {
    const inicio = document.getElementById('inicio');
    const enPortada = inicio && !inicio.classList.contains('oculto') && window.scrollY < window.innerHeight * 0.5;
    document.body.classList.toggle('en-portada', !!enPortada);
  };
  window.addEventListener('scroll', marcarPortada, { passive: true });
  marcarPortada();
  marcarSeccionActual();

  // Menú fijo: lleva a cada parte de la web sin volver a la portada
  document.querySelectorAll('[data-ir]').forEach((enlace) => {
    enlace.addEventListener('click', (e) => {
      e.preventDefault();
      const id = enlace.dataset.ir;
      if (id === 'inicio') {
        // El logo vuelve a mostrar la portada, que se oculta al desbloquear
        const inicio = document.getElementById('inicio');
        inicio?.classList.remove('oculto', 'saliendo');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      mostrarTrabajo();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    });
  });
});

// Duplica las tarjetas para que el carrusel no tenga pausas
// y anima las letras del nombre al cargar.

document.addEventListener('DOMContentLoaded', () => {
  // 1. Carrusel en bucle: duplica la pista para que el desplazamiento sea continuo
  const pista = document.querySelector('.pista');
  if (pista) {
    pista.innerHTML += pista.innerHTML;
  }

  // 2. Nombre: construcción letra a letra
  const nombre = document.getElementById('nombre');
  if (nombre) {
    const texto = nombre.textContent;
    nombre.textContent = '';
    nombre.setAttribute('aria-label', texto);
    [...texto].forEach((letra, i) => {
      const span = document.createElement('span');
      span.textContent = letra === ' ' ? ' ' : letra;
      span.style.opacity = '0';
      span.style.transition = 'opacity 0.15s';
      span.style.transitionDelay = `${i * 0.05}s`;
      span.setAttribute('aria-hidden', 'true');
      nombre.appendChild(span);
    });
    requestAnimationFrame(() => {
      nombre.querySelectorAll('span').forEach(s => (s.style.opacity = '1'));
    });
  }
});

// Muestra las tarjetas de Trabajo con entrada escalonada al entrar en la sección
document.addEventListener('DOMContentLoaded', () => {
  const trabajo = document.querySelector('.trabajo');
  if (!trabajo || !('IntersectionObserver' in window)) {
    if (trabajo) trabajo.classList.add('visible');
    return;
  }
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(e => {
      if (e.isIntersecting) {
        trabajo.classList.add('visible');
        observador.disconnect();
      }
    });
  }, { threshold: 0.25 });
  observador.observe(trabajo);
});

// Al pulsar "Explorar el trabajo": la portada se disuelve entera, luego aparece Trabajo
document.addEventListener('DOMContentLoaded', () => {
  const cta = document.querySelector('.cta');
  const inicio = document.getElementById('inicio');
  const trabajo = document.getElementById('trabajo');
  if (!cta || !inicio || !trabajo) return;

  cta.addEventListener('click', (e) => {
    e.preventDefault();
    if (inicio.classList.contains('saliendo')) return;
    mostrarTrabajo();
    inicio.classList.add('saliendo');

    let hecho = false;
    const entrar = () => {
      if (hecho) return;
      hecho = true;
      inicio.removeEventListener('transitionend', alTerminar);
      // Salto sin scroll animado: la portada ya está invisible y se retira de la página
      ocultarPortada();
      window.scrollTo({ top: trabajo.getBoundingClientRect().top + window.scrollY, behavior: 'auto' });
      trabajo.classList.remove('entrando');
      void trabajo.offsetWidth;
      trabajo.classList.add('entrando');
      requestAnimationFrame(() => inicio.classList.remove('saliendo'));
    };
    const alTerminar = (ev) => { if (ev.target === inicio && ev.propertyName === 'opacity') entrar(); };
    inicio.addEventListener('transitionend', alTerminar);
    setTimeout(entrar, 1100); // respaldo si no hay transición
  });
});
