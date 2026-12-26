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
  "FAM-URIEL":         { nombre: "Familia Uriel",             civil: true,  iglesia: true,  aporte: false, individual: false },
  "FAM-ABUELA-MABEL":  { nombre: "Abuela Mabel",              civil: true,  iglesia: true,  aporte: false, individual: false },
  "FAM-ABUELA-NORMA":  { nombre: "Abuela Norma",              civil: true,  iglesia: false, aporte: false, individual: false },  

  // ---------- Familia directa de Sofía (sin aporte) ----------
  "FAM-SPITZMAUL":     { nombre: "Familia Spitzmaul",         civil: true,  iglesia: true,  aporte: false, individual: false },
  "FAM-ABUELOS":       { nombre: "Ernesto y Silvia",          civil: true, iglesia: false, aporte: false, individual: false },

  // ---------- Familia Uriel (con aporte) ----------
  "FAM-SPITZMAUL-WALTER": { nombre: "Familia Spitzmaul",      civil: true, iglesia: false, aporte: true, individual: false },
  "FAM-TIA-NEGRA":     { nombre: "Tía Negra",                 civil: true,  iglesia: false, aporte: true, individual: true },
  "FAM-RAYA":          { nombre: "Familia Raya",              civil: true,  iglesia: false, aporte: true, individual: true },
  "FAM-TIO-POCHO":     { nombre: "Pocho Raya",                civil: true,  iglesia: false, aporte: true, individual: true },
  "FAM-TIA-KARINA":    { nombre: "Karina Mariuz",             civil: true,  iglesia: true, aporte: false, individual: false },
  "FAM-TIA-ROSI":      { nombre: "Tía Rosi",                  civil: true,  iglesia: false, aporte: true, individual: false },
  "FAM-LEON":          { nombre: "Familia León",              civil: true,  iglesia: false, aporte: true, individual: false },
  "FAM-TIA-FABI":      { nombre: "Tía Fabi y Tomi",           civil: true,  iglesia: false, aporte: true, individual: false },
  "FAM-RODRIGUEZ":     { nombre: "Familia Rodriguez",         civil: true,  iglesia: false, aporte: true, individual: false },
  "FAM-BARBIERI":      { nombre: "Familia Barbieri",          civil: true,  iglesia: false, aporte: true, individual: false },
  "FAM-BARBIERI-CARLOS": { nombre: "Carlos e Irene",          civil: true,  iglesia: false, aporte: true, individual: false },
  "FAM-BARBIERI-LUCHO":{ nombre: "Lucho y Maitena",           civil: true,  iglesia: false, aporte: true, individual: false },
  "FAM-LOZANO":        { nombre: "Familia Lozano",            civil: true,  iglesia: false, aporte: true, individual: false },
  "FAM-LOZANO-ADONAI": { nombre: "Adonai",                    civil: true,  iglesia: false, aporte: true, individual: false },   
  "FAM-EVA":           { nombre: "Eva",                       civil: true,  iglesia: false, aporte: true, individual: false },
  "FAM-KUHN":          { nombre: "Familia Kuhn",              civil: true,  iglesia: false, aporte: true, individual: false },

  // ---------- Familia política y amigos ----------
  "FAM-BRAVO":         { nombre: "Matías y Cecilia Bravo",    civil: true,  iglesia: false, aporte: true, individual: false },
  "FAM-VERDINI":       { nombre: "Marina, Javier y Aida",     civil: true,  iglesia: true,  aporte: true, individual: false }, // CONFIRMAR Javier (solo civil)
  "FAM-QUIJON-ADOLFO": { nombre: "Adolfo Quijón",             civil: true,  iglesia: true,  aporte: true, individual: false },
  "FAM-QUIJON-BELGICA":{ nombre: "Belgica y Mario Quijón",    civil: true,  iglesia: true,  aporte: false, individual: false }, // CONFIRMAR Mario (solo civil)
  "FAM-GORORDO":       { nombre: "Familia Gorordo",           civil: true,  iglesia: true,  aporte: true, individual: false }, // CONFIRMAR Facundo (solo civil)
  "FAM-HUGO-KUKI":     { nombre: "Hugo y Kuki",               civil: true,  iglesia: true,  aporte: true, individual: false },
  "FAM-GUILLERMINA":   { nombre: "Guillermina y Marcelo",     civil: true,  iglesia: false, aporte: true, individual: false },
  "FAM-GESTOSO":       { nombre: "Silvina, Tiqui, Lola y Pía", civil: true, iglesia: false, aporte: false, individual: false },
  "FAM-DAMIAN":        { nombre: "Damián, Alejandra y Ulises", civil: true, iglesia: false, aporte: true, individual: false },

  // ---------- Amigos ----------
  "FAM-RODRIGO":       { nombre: "Rodrigo y pareja",          civil: true,  iglesia: false, aporte: true, individual: false },
  "FAM-AGUSTIN":       { nombre: "Agustín y pareja",          civil: true,  iglesia: false, aporte: true, individual: false },
  "FAM-PANGUILEF":     { nombre: "Rolando y Azusena",         civil: true, iglesia: true,  aporte: true, individual: false },
  "FAM-GOLOVCHENKO":   { nombre: "Nicolás Golovchenko",       civil: true, iglesia: true,  aporte: true, individual: false },
  "FAM-MOYANO":        { nombre: "Matías, Alejandra y Santiago", civil: true, iglesia: true, aporte: true, individual: false },
  "FAM-CLAUDIA-RAUL":  { nombre: "Claudia y Raúl",            civil: true, iglesia: true,  aporte: true, individual: false },
  "FAM-SERRANO":       { nombre: "Familia Serrano",           civil: true, iglesia: true,  aporte: true, individual: false },
  "FAM-RAMON":         { nombre: "Mario Ramón",               civil: true, iglesia: true,  aporte: true, individual: true },
  "FAM-PIEDAD":        { nombre: "Piedad y Clauchi",          civil: true, iglesia: true,  aporte: true, individual: false },
  "FAM-MUDA":          { nombre: "Alicia y Héctor Muda",      civil: true, iglesia: true,  aporte: true, individual: false },
  "FAM-MALDONADO":     { nombre: "William y Golgam",          civil: true, iglesia: true,  aporte: true, individual: false },
  "FAM-BERRUTTI":      { nombre: "Ana Berrutti",              civil: false, iglesia: true,  aporte: true, individual: true },
  "FAM-BELTRAN":       { nombre: "Patricio y Claudia",        civil: true, iglesia: true,  aporte: true, individual: false },
  "FAM-BERNAT":        { nombre: "Familia Bernat",            civil: true, iglesia: true,  aporte: true, individual: false },
  "FAM-BERNABE":       { nombre: "Bernabé, Carolina y Sofía", civil: true, iglesia: true,  aporte: true, individual: false },
  "FAM-ANA":           { nombre: "Ana Conejeros",             civil: true, iglesia: true,  aporte: true, individual: true },
  "FAM-ALFASAK":       { nombre: "Osvaldo y Joyce Alfasak",   civil: false, iglesia: true,  aporte: false, individual: false },
  "FAM-MAIDANA":       { nombre: "Bruno Maidana",             civil: true, iglesia: true,  aporte: true, individual: true },
  "FAM-YAPURA":        { nombre: "María Yapura",              civil: true, iglesia: true,  aporte: true, individual: true },
  "FAM-BONAFIDE":      { nombre: "Tomás Bonafide",            civil: true, iglesia: true,  aporte: true, individual: true },
  "FAM-VILLAR":        { nombre: "Agustina Villar",           civil: true,  iglesia: false, aporte: true, individual: true },
  "FAM-PASCHETTA":     { nombre: "Agostina Paschetta",        civil: true,  iglesia: false, aporte: true, individual: true },
  "FAM-URRUTIA":       { nombre: "Catalina Urrutia",          civil: true,  iglesia: false, aporte: true, individual: true },
  "FAM-BRANDONI":      { nombre: "Damiana Brandoni",          civil: true,  iglesia: false, aporte: true, individual: true },
  "FAM-CENSI":         { nombre: "Samanta Censi",             civil: true,  iglesia: false, aporte: true, individual: true },
  "FAM-BUSTAMANTE":    { nombre: "Camila Bustamante",         civil: true,  iglesia: false, aporte: true, individual: true },
  "FAM-GARZIA":        { nombre: "Francisco Garzia",          civil: true,  iglesia: false, aporte: true, individual: true },
  "FAM-WAIMAN":        { nombre: "Nico Waiman",               civil: true,  iglesia: false, aporte: true, individual: true },
  "FAM-MARAMBIO":      { nombre: "Vicky y Bruno",             civil: true,  iglesia: false, aporte: true, individual: false },
  "FAM-MARCONI":       { nombre: "Anto y Nacho",              civil: true,  iglesia: false, aporte: true, individual: false },
  // ---------- Pruebas ----------
  "FAM-ANA-FACU":      { nombre: "Ana y Facu",                civil: true,  iglesia: true,  aporte: true, individual: false },
  "FAM-LIDIA-TORTOSA": { nombre: "Lidia Tortosa",             civil: true,  iglesia: true,  aporte: true, individual: true },
  "FAM-SARAVIA":       { nombre: "Familia Saravia",           civil: true,  iglesia: true,  aporte: true, individual: false },
  "FAM-SOPHIA-IZAGUIRRE": { nombre: "Sophia Izaguirre",       civil: true,  iglesia: true,  aporte: true, individual: true },
  "FAM-VALERIA":       { nombre: "Valeria",                   civil: true,  iglesia: true,  aporte: true, individual: true },
};
