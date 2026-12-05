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
  "FAM-URIEL":         { nombre: "Familia Uriel",             civil: true,  iglesia: true,  aporte: false },
  "FAM-ABUELA-MABEL":  { nombre: "Abuela Mabel",              civil: true,  iglesia: true,  aporte: false },
  "FAM-ABUELA-NORMA":  { nombre: "Abuela Norma",              civil: true,  iglesia: false, aporte: false },  

  // ---------- Familia directa de Sofía (sin aporte) ----------
  "FAM-SPITZMAUL":     { nombre: "Familia Spitzmaul",         civil: true,  iglesia: true,  aporte: false },
  "FAM-ABUELOS":       { nombre: "Ernesto y Silvia",          civil: true, iglesia: false, aporte: false  },

  // ---------- Familia Uriel (con aporte) ----------
  "FAM-SPITZMAUL-WALTER": { nombre: "Familia Spitzmaul",      civil: true, iglesia: false, aporte: true   },
  "FAM-SPITZMAUL-ROCHI": { nombre: "Rochi Echevarria",        civil: true, iglesia: false, aporte: true   },
  "FAM-TIA-NEGRA":     { nombre: "Tía Negra",                 civil: true,  iglesia: false, aporte: true },
  "FAM-RAYA":          { nombre: "Familia Raya",              civil: true,  iglesia: false, aporte: true },
  "FAM-TIO-POCHO":     { nombre: "Pocho Raya",                civil: true,  iglesia: false, aporte: true },
  "FAM-TIA-KARINA":    { nombre: "Karina Mariuz",             civil: true,  iglesia: true, aporte: false },
  "FAM-TIA-ROSI":      { nombre: "Tía Rosi",                  civil: true,  iglesia: false, aporte: true },
  "FAM-LEON":          { nombre: "Familia León",              civil: true,  iglesia: false, aporte: true },
  "FAM-TIA-FABI":      { nombre: "Tía Fabi y Tomi",           civil: true,  iglesia: false, aporte: true },
  "FAM-RODRIGUEZ":     { nombre: "Familia Rodriguez",         civil: true,  iglesia: false, aporte: true },
  "FAM-BARBIERI":      { nombre: "Familia Barbieri",          civil: true,  iglesia: false, aporte: true },
  "FAM-BARBIERI-CARLOS": { nombre: "Carlos e Irene",          civil: true,  iglesia: false, aporte: true },
  "FAM-BARBIERI-LUCHO":{ nombre: "Lucho y Maitena",           civil: true,  iglesia: false, aporte: true },
  "FAM-BARBIERI-GLADYS":{ nombre: "Gladys Barbieri",          civil: true,  iglesia: false, aporte: true },
  "FAM-LOZANO":        { nombre: "Familia Lozano",            civil: true,  iglesia: false, aporte: true },
  "FAM-LOZANO-ADONAI": { nombre: "Adonai",                    civil: true,  iglesia: false, aporte: true },   
  "FAM-EVA":           { nombre: "Eva",                       civil: true,  iglesia: false, aporte: true },
  "FAM-KUHN":          { nombre: "Familia Kuhn",              civil: true,  iglesia: false, aporte: true },

  // ---------- Familia política y amigos ----------
  "FAM-BRAVO":         { nombre: "Matías y Cecilia Bravo",    civil: true,  iglesia: false, aporte: true },
  "FAM-VERDINI":       { nombre: "Marina, Javier y Aida",     civil: true,  iglesia: true,  aporte: true }, // CONFIRMAR Javier (solo civil)
  "FAM-QUIJON-ADOLFO": { nombre: "Adolfo Quijón",             civil: true,  iglesia: true,  aporte: true },
  "FAM-QUIJON-BELGICA":{ nombre: "Belgica y Mario Quijón",    civil: true,  iglesia: true,  aporte: false}, // CONFIRMAR Mario (solo civil)
  "FAM-GORORDO":       { nombre: "Familia Gorordo",           civil: true,  iglesia: true,  aporte: true }, // CONFIRMAR Facundo (solo civil)
  "FAM-HUGO-KUKI":     { nombre: "Hugo y Kuki",               civil: true,  iglesia: true,  aporte: true },
  "FAM-GUILLERMINA":   { nombre: "Guillermina y Marcelo",     civil: true,  iglesia: false, aporte: true },
  "FAM-GESTOSO":       { nombre: "Silvina, Tiqui, Lola y Pía", civil: true, iglesia: false, aporte: false},
  "FAM-DAMIAN":        { nombre: "Damián, Alejandra y Ulises", civil: true, iglesia: false, aporte: true },

  // ---------- Amigos ----------
  "FAM-RODRIGO":       { nombre: "Rodrigo y pareja",          civil: true,  iglesia: false, aporte: true },
  "FAM-AGUSTIN":       { nombre: "Agustín y pareja",          civil: true,  iglesia: false, aporte: true },
  "FAM-PANGUILEF":     { nombre: "Rolando y Azusena",         civil: true, iglesia: true,  aporte: true },
  "FAM-GOLOVCHENKO":   { nombre: "Nicolás Golovchenko",       civil: true, iglesia: true,  aporte: true },
  "FAM-MOYANO":        { nombre: "Matías, Alejandra y Santiago", civil: true, iglesia: true, aporte: true },
  "FAM-CLAUDIA-RAUL":  { nombre: "Claudia y Raúl",            civil: true, iglesia: true,  aporte: true },
  "FAM-SERRANO":       { nombre: "Familia Serrano",           civil: true, iglesia: true,  aporte: true },
  "FAM-RAMON":         { nombre: "Mario Ramón",               civil: true, iglesia: true,  aporte: true },
  "FAM-PIEDAD":        { nombre: "Piedad y Clauchi",          civil: true, iglesia: true,  aporte: true },
  "FAM-MUDA":          { nombre: "Alicia y Héctor Muda",      civil: true, iglesia: true,  aporte: true },
  "FAM-MALDONADO":     { nombre: "William y Golgam",          civil: true, iglesia: true,  aporte: true },
  "FAM-BERRUTTI":      { nombre: "Ana Berrutti",              civil: false, iglesia: true,  aporte: true },
  "FAM-BELTRAN":       { nombre: "Patricio y Claudia",        civil: true, iglesia: true,  aporte: true },
  "FAM-BERNAT":        { nombre: "Familia Bernat",            civil: true, iglesia: true,  aporte: true },
  "FAM-BERNABE":       { nombre: "Bernabé, Carolina y Sofía", civil: true, iglesia: true,  aporte: true },
  "FAM-ANA":           { nombre: "Ana Conejeros",             civil: true, iglesia: true,  aporte: true },
  "FAM-ALFASAK":       { nombre: "Osvaldo y Joyce Alfasak",   civil: false, iglesia: true,  aporte: false },
  "FAM-MAIDANA":       { nombre: "Bruno Maidana",             civil: true, iglesia: true,  aporte: true },
  "FAM-YAPURA":        { nombre: "María Yapura",              civil: true, iglesia: true,  aporte: true },
  "FAM-BONAFIDE":      { nombre: "Tomás Bonafide",            civil: true, iglesia: true,  aporte: true },
  "FAM-VILLAR":        { nombre: "Agustina Villar",           civil: true,  iglesia: false, aporte: true },
  "FAM-PASCHETTA":     { nombre: "Agostina Paschetta",        civil: true,  iglesia: false, aporte: true },
  "FAM-URRUTIA":       { nombre: "Catalina Urrutia",          civil: true,  iglesia: false, aporte: true },
  "FAM-BRANDONI":      { nombre: "Damiana Brandoni",          civil: true,  iglesia: false, aporte: true },
  "FAM-CENSI":         { nombre: "Samanta Censi",             civil: true,  iglesia: false, aporte: true },
  "FAM-BUSTAMANTE":    { nombre: "Camila Bustamante",         civil: true,  iglesia: false, aporte: true },
  "FAM-GARZIA":        { nombre: "Francisco Garzia",          civil: true,  iglesia: false, aporte: true },
  "FAM-WAIMAN":        { nombre: "Nico Waiman",               civil: true,  iglesia: false, aporte: true },
  "FAM-MARAMBIO":      { nombre: "Victoria Marambio",         civil: true,  iglesia: false, aporte: true },
  "FAM-MARCONI":       { nombre: "Anto y Nacho",              civil: true,  iglesia: false, aporte: true }
};
