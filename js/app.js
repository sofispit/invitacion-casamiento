(() => {
  "use strict";

  /* ===== CONFIGURACIÓN ===== */
  // Pegar acá la URL de la Web App de Google Apps Script (ver paso aparte).
  const SHEET_URL = "https://script.google.com/macros/s/AKfycbzT1Rks7YkymlPT4HvutwjoCjLEZQUpaGnXme8Es0iqGcQUQdC9qeoHJXeWQl1F8lSX/exec";
  const FECHA_BODA = new Date("2027-01-22T21:30:00-03:00");
  // Las confirmaciones se cierran el 2 de enero (se acepta hasta el final de ese día)
  const LIMITE_CONFIRMACION = new Date("2027-01-03T00:00:00-03:00");

  /* ===== UTILIDADES ===== */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ===== 1. INVITADO SEGÚN EL LINK ===== */
  const params = new URLSearchParams(window.location.search);
  const codigo = (params.get("grupo") || "").trim().toUpperCase();
  const hayGrupo = params.has("grupo");
  // Sin ?grupo en el link = vista de prueba (muestra todos los bloques).
  // Con un código que no existe = invitación mínima (solo fiesta).
  const invitado = INVITADOS[codigo] || (hayGrupo
    ? { nombre: "Invitado/a", civil: false, iglesia: false, aporte: false }
    : { nombre: "Familia Pérez", civil: true, iglesia: true, aporte: true });
  if (hayGrupo && !INVITADOS[codigo]) {
    console.warn("Grupo no encontrado:", codigo);
  }

  // Invitación personal (la persona escribe solo su nombre): se marca en invitados.js con individual: true
  const esIndividual = invitado.individual === true;

  $("#hero-nombre").textContent = invitado.nombre;
  $("#grupo").value = codigo;

  // Cronograma: solo los eventos a los que está invitado
  $(".bloque[data-evento='civil']").hidden = !invitado.civil;
  $(".bloque[data-evento='iglesia']").hidden = !invitado.iglesia;

  // Formulario: preguntas según invitación
  $("#campo-civil").hidden = !invitado.civil;
  $("#campo-grupo").hidden = esIndividual;
  $("#campo-individual").hidden = !esIndividual;

  // Tarjeta: solo para quienes corresponde el aporte
  $("#tarjeta").hidden = !invitado.aporte;

  /* ===== 2. SOBRE: CLICK EN CUALQUIER LUGAR ===== */
  const hero = $("#hero");
  let abierto = false;
  window.scrollTo(0, 0);
  const abrirSobre = () => {
    if (abierto) return;
    abierto = true;
    hero.classList.add("abierto");
    hero.setAttribute("aria-hidden", "true");
    setTimeout(() => { hero.style.pointerEvents = "none"; }, 1200);
  };
  hero.addEventListener("click", abrirSobre);
  hero.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") abrirSobre(); });
  hero.setAttribute("tabindex", "0");

  /* ===== 3. HOJA QUE SUBE AL DESLIZAR ===== */
  const s1 = $(".s1");
  const hoja = $("#hoja");

  const vista = $(".s1-vista");
  const pistaDesliz = $(".pista-desliz");

  const actualizarHoja = () => {
    const rect = s1.getBoundingClientRect();
    const alto = vista.offsetHeight;

    // Fijar la escena mientras la sección está en pantalla
    if (rect.top > 0) {
      vista.classList.remove("fijo", "despues");
      vista.style.left = ""; vista.style.width = "";
    } else if (rect.bottom <= alto) {
      vista.classList.remove("fijo");
      vista.classList.add("despues");
      vista.style.left = ""; vista.style.width = "";
    } else {
      vista.classList.remove("despues");
      vista.classList.add("fijo");
      vista.style.left = rect.left + "px";
      vista.style.width = rect.width + "px";
    }

    const recorrido = s1.offsetHeight - alto;
    const progreso = Math.min(Math.max(-rect.top / recorrido, 0), 1);
    const sube = Math.min(progreso / 0.45, 1);        // la hoja termina de subir al 45 %; el resto es para apreciarla
    hoja.style.transform = `translateY(${(1 - sube) * 98}%)`;
    // La pista aparece cuando la hoja ya subió y se lee la fecha; se oculta al entrar a la sección 2
    pistaDesliz.classList.toggle("visible", progreso >= 0.5 && rect.bottom >= window.innerHeight);
  };
  window.addEventListener("scroll", actualizarHoja, { passive: true });
  window.addEventListener("resize", actualizarHoja);
  actualizarHoja();

  /* ===== ANIMACIONES DE ENTRADA (cronograma y tarjeta) ===== */
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visible");
        observador.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.2 });
  $$(".anim-entrada").forEach((el) => observador.observe(el));

  /* ===== 4. CUENTA REGRESIVA ===== */
  const pad = (n) => String(n).padStart(2, "0");
  const elDias = $("#c-dias");
  const elHoras = $("#c-horas");
  const elMin = $("#c-min");
  const elSeg = $("#c-seg");

  const actualizarContador = () => {
    const diff = FECHA_BODA - new Date();
    if (diff <= 0) {
      elDias.textContent = elHoras.textContent = elMin.textContent = elSeg.textContent = "00";
      return;
    }
    const seg = Math.floor(diff / 1000);
    elDias.textContent = pad(Math.floor(seg / 86400));
    elHoras.textContent = pad(Math.floor((seg % 86400) / 3600));
    elMin.textContent = pad(Math.floor((seg % 3600) / 60));
    elSeg.textContent = pad(seg % 60);
  };
  actualizarContador();
  setInterval(actualizarContador, 1000);

  /* ===== 5. ASISTENTES (todos, incluido quien recibe la invitación) ===== */
  const contenedor = $("#acompanantes");
  const MAX_PERSONAS = 12;

  const agregarPersona = (enfocar = true) => {
    const n = $$("input", contenedor).length;
    if (n >= MAX_PERSONAS) return;
    const input = document.createElement("input");
    input.type = "text";
    input.name = "asistente";
    input.autocomplete = "off";
    input.placeholder = n === 0 ? "Tu nombre y apellido" : `Nombre y apellido ${n + 1}`;
    contenedor.appendChild(input);
    if (enfocar) input.focus();
  };
  $("#agregar-acomp").addEventListener("click", () => agregarPersona());
  agregarPersona(false);

  /* ===== 6. ENVÍO DEL FORMULARIO ===== */
  const form = $("#form-confirmacion");
  const estado = $("#estado");
  const btn = $("#btn-enviar");

  if (new Date() >= LIMITE_CONFIRMACION) {
    $$("input, button, textarea", form).forEach((el) => { el.disabled = true; });
    estado.textContent = "Las confirmaciones ya cerraron. Escribinos por WhatsApp si necesitás algo.";
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    estado.textContent = "";
    if (new Date() >= LIMITE_CONFIRMACION) return;

    if (!form.asiste.value) {
      estado.textContent = "Contanos si vas a asistir.";
      return;
    }

    const asistentes = esIndividual
      ? [$("#nombre-individual").value.trim()].filter(Boolean)
      : $$("input[name='asistente']", form).map((i) => i.value.trim()).filter(Boolean);

    if (form.asiste.value === "si" && asistentes.length === 0) {
      estado.textContent = "Anotá el nombre de quienes asisten.";
      return;
    }

    const datos = {
      grupo: codigo || "SIN-GRUPO",
      nombreGrupo: invitado.nombre,
      asiste: form.asiste.value,
      civil: invitado.civil ? (form.civil?.value || "") : "no invitado",
      asistentes: asistentes.join(" | "),
      cantidad: asistentes.length,
      alergias: form.alergias.value.trim(),
      fecha: new Date().toLocaleString("es-AR")
    };

    if (!SHEET_URL || SHEET_URL.startsWith("PEGAR_")) {
      estado.textContent = "Todavía no está conectada la planilla. Avisale a Sofi o Uriel.";
      console.log("Datos (sin enviar):", datos);
      return;
    }

    btn.disabled = true;
    btn.textContent = "Enviando…";
    try {
      const respuesta = await fetch(SHEET_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(datos)
      });
      const resultado = await respuesta.json();
      if (!resultado.ok) throw new Error(resultado.error || "El servidor no guardó la respuesta");

      estado.textContent = "¡Gracias! Recibimos tu confirmación.";
      form.reset();
      contenedor.innerHTML = "";
      agregarPersona(false);
    } catch (err) {
      console.error(err);
      estado.textContent = "No se pudo enviar la confirmación. Probá de nuevo o escribinos por WhatsApp.";
    } finally {
      btn.disabled = false;
      btn.textContent = "Confirmar";
    }
  });
})();
