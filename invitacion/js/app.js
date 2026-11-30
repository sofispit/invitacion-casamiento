(() => {
  "use strict";

  /* ===== CONFIGURACIÓN ===== */
  // Pegar acá la URL de la Web App de Google Apps Script (ver paso aparte).
  const SHEET_URL = "PEGAR_URL_DE_APPS_SCRIPT";
  const FECHA_BODA = new Date("2027-01-22T21:30:00-03:00");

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

  $("#hero-nombre").textContent = invitado.nombre;
  $("#grupo").value = codigo;

  // Cronograma: solo los eventos a los que está invitado
  $(".bloque[data-evento='civil']").hidden = !invitado.civil;
  $(".bloque[data-evento='iglesia']").hidden = !invitado.iglesia;

  // Formulario: preguntas según invitación
  $("#campo-civil").hidden = !invitado.civil;
  $("#campo-iglesia").hidden = !invitado.iglesia;

  // Tarjeta: solo para quienes corresponde el aporte
  $("#tarjeta").hidden = !invitado.aporte;

  /* ===== 2. SOBRE: CLICK EN CUALQUIER LUGAR ===== */
  const hero = $("#hero");
  let abierto = false;
  window.scrollTo(0, 0);
  document.body.style.overflow = "hidden";
  const abrirSobre = () => {
    if (abierto) return;
    abierto = true;
    document.body.style.overflow = "";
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

  const actualizarHoja = () => {
    const recorrido = s1.offsetHeight - window.innerHeight;
    const progreso = Math.min(Math.max(-s1.getBoundingClientRect().top / recorrido, 0), 1);
    const sube = Math.min(progreso / 0.85, 1);        // termina de subir al 85 % del recorrido
    hoja.style.transform = `translateY(${(1 - sube) * 98}%)`;
  };
  window.addEventListener("scroll", actualizarHoja, { passive: true });
  window.addEventListener("resize", actualizarHoja);
  actualizarHoja();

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

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    estado.textContent = "";

    if (!form.asiste.value) {
      estado.textContent = "Contanos si vas a asistir.";
      return;
    }

    const asistentes = $$("input[name='asistente']", form)
      .map((i) => i.value.trim())
      .filter(Boolean);

    if (form.asiste.value === "si" && asistentes.length === 0) {
      estado.textContent = "Anotá el nombre de quienes asisten.";
      return;
    }

    const datos = {
      grupo: codigo || "SIN-GRUPO",
      nombreGrupo: invitado.nombre,
      asiste: form.asiste.value,
      civil: invitado.civil ? (form.civil?.value || "") : "no invitado",
      iglesia: invitado.iglesia ? (form.iglesia?.value || "") : "no invitado",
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
      await fetch(SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(datos)
      });
      estado.textContent = "¡Gracias! Recibimos tu confirmación.";
      form.reset();
      contenedor.innerHTML = "";
      agregarPersona(false);
    } catch (err) {
      console.error(err);
      estado.textContent = "No se pudo enviar. Probá de nuevo o escribinos por WhatsApp.";
    } finally {
      btn.disabled = false;
      btn.textContent = "Confirmar";
    }
  });
})();
