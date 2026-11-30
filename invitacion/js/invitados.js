/*
  Lista de grupos familiares.
  Cada grupo tiene un código que va en el link:  ?grupo=FAM-PEREZ

  nombre:  cómo aparece en el sobre y en el saludo
  civil:   true si está invitado a la ceremonia civil (11:15)
  iglesia: true si está invitado a la ceremonia religiosa (19:00)
  aporte:  true si debe ver el bloque de tarjeta (adultos que no son familia directa)

  La fiesta (21:30) la ven todos.
  Completar desde la hoja "Carga" de Google Sheets (columna A = código, columna O = tarjeta).
*/
const INVITADOS = {
  "FAM-EJEMPLO": {
    nombre: "Familia Pérez",
    civil: true,
    iglesia: true,
    aporte: true
  },
  "FAM-SPITZMAUL": {
    nombre: "Familia Spitzmaul",
    civil: true,
    iglesia: true,
    aporte: false
  }
};
