/*
  Grupos familiares. Cada código va en el link:  ?grupo=FAM-PAPA
  nombre:  cómo aparece en el sobre y en el saludo
  civil:   ve la ceremonia civil (11:15)
  iglesia: ve la ceremonia religiosa (19:00)
  aporte:  ve la sección de tarjeta (adultos que no son familia directa)
  La fiesta (21:30) la ven todos.
  Fuente: columna A de la hoja Carga. Revisar los grupos marcados con "CONFIRMAR".
*/
const INVITADOS = {
  // ---------- Familia directa de Uriel (sin aporte) ----------
  "FAM-PAPA":          { nombre: "Gabriel Mariuz y familia", civil: true,  iglesia: true,  aporte: false },
  "FAM-MAMA":          { nombre: "Silvana Mendez",            civil: true,  iglesia: false, aporte: false },
  "FAM-IARA":          { nombre: "Iara Mariuz",               civil: true,  iglesia: true,  aporte: false },
  "FAM-JAEL":          { nombre: "Jael Mariuz",               civil: true,  iglesia: false, aporte: false },
  "FAM-ABUELA-MABEL":  { nombre: "Mabel Barbieri",            civil: true,  iglesia: true,  aporte: false },
  "FAM-ABUELA-NORMA":  { nombre: "Norma Almeyda",             civil: true,  iglesia: false, aporte: false },
  "FAM-ABUELOS":       { nombre: "Ernesto Spitzmaul y Silvia Bedetta", civil: true, iglesia: false, aporte: false },

  // ---------- Familia directa de Sofía (sin aporte) ----------
  "FAM-SPITZMAUL":     { nombre: "Familia Spitzmaul",         civil: true,  iglesia: true,  aporte: false },
  "FAM-SPITZMAUL-WALTER": { nombre: "Familia Spitzmaul Walter", civil: true, iglesia: false, aporte: true }, // CONFIRMAR

  // ---------- Familia Uriel (con aporte) ----------
  "FAM-TIA-NEGRA":     { nombre: "Negra Bedetta",             civil: true,  iglesia: false, aporte: true },
  "FAM-RAYA":          { nombre: "Familia Raya",              civil: true,  iglesia: false, aporte: true },
  "FAM-TIO-POCHO":     { nombre: "Pocho Raya",                civil: true,  iglesia: false, aporte: true },
  "FAM-TIA-KARINA":    { nombre: "Karina Mariuz",             civil: true,  iglesia: false, aporte: true },
  "FAM-TIA-ROSI":      { nombre: "Rosi Mendez",               civil: true,  iglesia: false, aporte: true },
  "FAM-LEON":          { nombre: "Familia Leon",              civil: true,  iglesia: false, aporte: true },
  "FAM-TIA-FABI":      { nombre: "Fabi Mendez",               civil: true,  iglesia: false, aporte: true },
  "FAM-RODRIGUEZ":     { nombre: "Familia Rodriguez",         civil: true,  iglesia: false, aporte: true },
  "FAM-BARBIERI":      { nombre: "Familia Barbieri",          civil: true,  iglesia: false, aporte: true },
  "FAM-EVA":           { nombre: "Eva",                       civil: true,  iglesia: false, aporte: true },
  "FAM-KUHN":          { nombre: "Familia Kuhn",              civil: true,  iglesia: false, aporte: true },

  // ---------- Familia política y amigos ----------
  "FAM-BRAVO":         { nombre: "Matías y Cecilia Bravo",    civil: true,  iglesia: false, aporte: true },
  "FAM-VERDINI":       { nombre: "Marina, Javier y Aida",     civil: true,  iglesia: true,  aporte: true }, // CONFIRMAR Javier (solo civil)
  "FAM-QUIJON-ADOLFO": { nombre: "Adolfo Quijón",             civil: true,  iglesia: true,  aporte: true },
  "FAM-QUIJON-BELGICA":{ nombre: "Belgica y Mario Quijón",    civil: true,  iglesia: true,  aporte: true }, // CONFIRMAR Mario (solo civil)
  "FAM-GORORDO":       { nombre: "Familia Gorordo",           civil: true,  iglesia: true,  aporte: true }, // CONFIRMAR Facundo (solo civil)
  "FAM-HUGO-KUKI":     { nombre: "Hugo y Kuki",               civil: true,  iglesia: true,  aporte: true },
  "FAM-GUILLERMINA":   { nombre: "Guillermina y Marcelo",     civil: true,  iglesia: false, aporte: true },
  "FAM-GESTOSO":       { nombre: "Silvina, Tiqui, Lola y Pía", civil: true, iglesia: false, aporte: true },
  "FAM-DAMIAN":        { nombre: "Damián, Alejandra y Ulises", civil: true, iglesia: false, aporte: true },

  // ---------- Amigos ----------
  "FAM-RODRIGO":       { nombre: "Rodrigo y pareja",          civil: true,  iglesia: false, aporte: true },
  "FAM-AGUSTIN":       { nombre: "Agustín y pareja",          civil: true,  iglesia: false, aporte: true },
  "FAM-PANGUILEF":     { nombre: "Rolando y Azusena",         civil: false, iglesia: true,  aporte: true },
  "FAM-GOLOVCHENKO":   { nombre: "Nicolás Golovchenko",       civil: false, iglesia: true,  aporte: true },
  "FAM-MOYANO":        { nombre: "Matías, Alejandra y Santiago", civil: false, iglesia: true, aporte: true },
  "FAM-CLAUDIA-RAUL":  { nombre: "Claudia y Raúl",            civil: false, iglesia: true,  aporte: true },
  "FAM-SERRANO":       { nombre: "Familia Serrano",           civil: false, iglesia: true,  aporte: true },
  "FAM-RAMON":         { nombre: "Mario Ramón",               civil: false, iglesia: true,  aporte: true },
  "FAM-PIEDAD":        { nombre: "Piedad y Clauchi",          civil: false, iglesia: true,  aporte: true },
  "FAM-MUDA":          { nombre: "Alicia y Héctor Muda",      civil: false, iglesia: true,  aporte: true },
  "FAM-MALDONADO":     { nombre: "William y Golgam",          civil: false, iglesia: true,  aporte: true },
  "FAM-BELTRAN":       { nombre: "Patricio y Claudia",        civil: false, iglesia: true,  aporte: true },
  "FAM-BERNAT":        { nombre: "Familia Bernat",            civil: false, iglesia: true,  aporte: true },
  "FAM-BERNABE":       { nombre: "Bernabé, Carolina y Sofía", civil: false, iglesia: true,  aporte: true },
  "FAM-ALFASAK":       { nombre: "Osvaldo y Joyce Alfasak",   civil: false, iglesia: true,  aporte: true },
  "FAM-MAIDANA":       { nombre: "Bruno Maidana",             civil: false, iglesia: true,  aporte: true },
  "FAM-YAPURA":        { nombre: "María Yapura",              civil: false, iglesia: true,  aporte: true },
  "FAM-BONAFIDE":      { nombre: "Tomás Bonafide",            civil: false, iglesia: true,  aporte: true },
  "FAM-VILLAR":        { nombre: "Agustina Villar",           civil: true,  iglesia: false, aporte: true },
  "FAM-PASCHETTA":     { nombre: "Agostina Paschetta",        civil: true,  iglesia: false, aporte: true },
  "FAM-URRUTIA":       { nombre: "Catalina Urrutia",          civil: true,  iglesia: false, aporte: true },
  "FAM-BRANDONI":      { nombre: "Damiana Brandoni",          civil: true,  iglesia: false, aporte: true },
  "FAM-CENSI":         { nombre: "Samanta Censi",             civil: true,  iglesia: false, aporte: true },
  "FAM-BUSTAMANTE":    { nombre: "Camila Bustamante",         civil: true,  iglesia: false, aporte: true },
  "FAM-GARZIA":        { nombre: "Francisco Garzia",          civil: true,  iglesia: false, aporte: true },
  "FAM-WAIMAN":        { nombre: "Nico Waiman",               civil: true,  iglesia: false, aporte: true },
  "FAM-MARAMBIO":      { nombre: "Victoria Marambio",         civil: true,  iglesia: false, aporte: true },
  "FAM-MARCONI":       { nombre: "Antonela y Nacho Marconi",  civil: true,  iglesia: false, aporte: true }
};
