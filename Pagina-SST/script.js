
const peligros = [
  {area:"Desarrollo",tipo:"Biomecánico",nivel:"Alto",situacion:"Postura prolongada frente al computador",consecuencia:"Dolor muscular y lesiones",control:"Pausas activas, silla ajustable y postura adecuada."},
  {area:"Desarrollo",tipo:"Psicosocial",nivel:"Alto",situacion:"Entregas con plazos excesivos",consecuencia:"Estrés y fatiga mental",control:"Planificar tareas y distribuir cargas."},
  {area:"QA",tipo:"Biomecánico",nivel:"Medio",situacion:"Movimientos repetitivos al probar software",consecuencia:"Molestias en manos y muñecas",control:"Alternar tareas y realizar estiramientos."},
  {area:"QA",tipo:"Físico",nivel:"Medio",situacion:"Exposición prolongada a pantallas",consecuencia:"Fatiga visual",control:"Descansos visuales e iluminación adecuada."},
  {area:"Soporte técnico",tipo:"Eléctrico",nivel:"Alto",situacion:"Manipulación de equipos y conexiones",consecuencia:"Descargas eléctricas",control:"Revisar conexiones y aplicar procedimientos seguros."},
  {area:"Soporte técnico",tipo:"Químico",nivel:"Medio",situacion:"Uso de limpiadores sin ventilación",consecuencia:"Irritación ocular o respiratoria",control:"Ventilar y seguir instrucciones del fabricante."},
  {area:"Sala de servidores",tipo:"Físico",nivel:"Medio",situacion:"Ruido y temperatura de equipos",consecuencia:"Molestias y fatiga",control:"Controlar condiciones ambientales."},
  {area:"Sala de servidores",tipo:"Eléctrico",nivel:"Alto",situacion:"Conexiones eléctricas defectuosas",consecuencia:"Descargas o incendio",control:"Inspecciones y mantenimiento preventivo."},
  {area:"Administración",tipo:"Locativo",nivel:"Medio",situacion:"Cables u objetos en zonas de paso",consecuencia:"Caídas y golpes",control:"Organizar cables y mantener rutas despejadas."},
  {area:"Teletrabajo",tipo:"Biomecánico",nivel:"Medio",situacion:"Puesto de trabajo improvisado",consecuencia:"Dolores de espalda y cuello",control:"Adecuar silla, mesa y pantalla."},
  {area:"Todas las áreas",tipo:"Fenómenos naturales",nivel:"Alto",situacion:"Movimiento sísmico durante la jornada",consecuencia:"Golpes, caídas y lesiones",control:"Señalización, simulacros y rutas de evacuación."}
];

const areas = [...new Set(peligros.map(p=>p.area))];
const tipos = [...new Set(peligros.map(p=>p.tipo))];
areas.forEach(a=>fArea.add(new Option(a,a)));
tipos.forEach(t=>fTipo.add(new Option(t,t)));

function mostrarMatriz() {
  const datos = peligros.filter(p=>
    (!fArea.value || p.area===fArea.value) &&
    (!fTipo.value || p.tipo===fTipo.value) &&
    (!fNivel.value || p.nivel===fNivel.value)
  );
  tablaMatriz.innerHTML = `<div class="tabla-scroll"><table><tr><th>Área</th><th>Clasificación GTC 45</th><th>Nivel</th><th>Situación</th><th>Consecuencia</th><th>Control propuesto</th></tr>
  ${datos.map(p=>`<tr><td>${p.area}</td><td>${p.tipo}</td><td>${p.nivel}</td><td>${p.situacion}</td><td>${p.consecuencia}</td><td>${p.control}</td></tr>`).join("")}</table></div>
  <p>Registros encontrados: ${datos.length}</p>`;
}
[fArea,fTipo,fNivel].forEach(e=>e.addEventListener("change",mostrarMatriz));
mostrarMatriz();

// Temporizador de descanso visual 20-20-20
let segundos=1200, intervalo=null;
function pintarReloj() {
  reloj.textContent=`${String(Math.floor(segundos/60)).padStart(2,"0")}:${String(segundos%60).padStart(2,"0")}`;
}
iniciar.onclick=()=>{
  if(intervalo) return;
  mensajeReloj.textContent="Temporizador en funcionamiento.";
  intervalo=setInterval(()=>{
    segundos--;
    pintarReloj();
    if(segundos<=0){
      clearInterval(intervalo); intervalo=null;
      mensajeReloj.textContent="¡Descanso visual! Mira un objeto lejano durante 20 segundos.";
      alert("¡Es hora de descansar la vista durante 20 segundos!");
    }
  },1000);
};
pausar.onclick=()=>{clearInterval(intervalo);intervalo=null;mensajeReloj.textContent="Temporizador pausado.";};
reiniciar.onclick=()=>{clearInterval(intervalo);intervalo=null;segundos=1200;pintarReloj();mensajeReloj.textContent="Temporizador listo.";};
pintarReloj();

// Temporizador de pausa activa de dos minutos
let descansoIntervalo=null, descansoSeg=120;
descanso.onclick=()=>{
  if(descansoIntervalo) return;
  descansoSeg=120;
  relojDescanso.textContent="02:00";
  descansoIntervalo=setInterval(()=>{
    descansoSeg--;
    relojDescanso.textContent=`${String(Math.floor(descansoSeg/60)).padStart(2,"0")}:${String(descansoSeg%60).padStart(2,"0")}`;
    if(descansoSeg<=0){
      clearInterval(descansoIntervalo);descansoIntervalo=null;
      relojDescanso.textContent="¡Pausa terminada!";
      alert("Terminó tu pausa activa. ¡Continúa cuidando tu postura!");
    }
  },1000);
};

// Galería: 10 fotografías que reúnen el antes y el después de cada situación.
const evidencias = [
  ["Almacenamiento desordenado", "foto-01.jpeg"],
  ["Cables desorganizados", "foto-02.jpeg"],
  ["Equipos mal ubicados", "foto-03.jpeg"],
  ["Falta de señalización", "foto-04.jpeg"],
  ["Iluminación deficiente", "foto-05.jpeg"],
  ["Instalaciones eléctricas inseguras", "foto-06.jpeg"],
  ["Mala postura frente al computador", "foto-07.jpeg"],
  ["Pasillos obstruidos", "foto-08.jpeg"],
  ["Puesto de trabajo desorganizado", "foto-09.jpeg"],
  ["Residuos acumulados", "foto-10.jpeg"]
];

evidencias.forEach(([titulo, archivo], indice) => {
  const tarjeta = document.createElement("article");
  tarjeta.className = "foto";
  tarjeta.innerHTML = `
    <h3>${indice + 1}. ${titulo}</h3>
    <a href="${archivo}" target="_blank" rel="noopener" aria-label="Ver imagen de ${titulo}">
      <img src="${archivo}" alt="Evidencia: ${titulo}" loading="lazy">
    </a>
    <small>Registro fotográfico de antes y después.</small>`;
  fotos.appendChild(tarjeta);
});

// Glosario de 30 términos SST
const glosario=[
["Peligro","Fuente o situación con capacidad de causar daño. Ejemplo: cable eléctrico expuesto."],
["Riesgo","Posibilidad de que ocurra un daño y su gravedad. Ejemplo: caída por cables sueltos."],
["SST","Seguridad y Salud en el Trabajo; busca prevenir lesiones y enfermedades laborales."],
["ATEL","Accidente de Trabajo y Enfermedad Laboral."],
["Accidente de trabajo","Suceso repentino relacionado con el trabajo que produce una lesión."],
["Enfermedad laboral","Alteración de la salud causada por la exposición a factores de riesgo laborales."],
["Acto subestándar","Comportamiento que se aparta de un procedimiento seguro."],
["Condición insegura","Situación del ambiente que puede causar un accidente."],
["Ergonomía","Adaptación del trabajo a las capacidades de las personas."],
["Ergonomía cognitiva","Estudia procesos mentales como atención, memoria y carga de trabajo."],
["Riesgo biomecánico","Riesgo por posturas, movimientos repetitivos o manipulación de cargas."],
["Riesgo psicosocial","Condiciones laborales que pueden afectar el bienestar mental y social."],
["Riesgo físico","Exposición a ruido, iluminación inadecuada, temperaturas u otros agentes físicos."],
["Riesgo eléctrico","Posibilidad de lesión por contacto con electricidad."],
["Riesgo químico","Exposición a sustancias que pueden afectar la salud."],
["Riesgo locativo","Condiciones de instalaciones, pisos, escaleras y zonas de circulación."],
["Fatiga visual","Molestia ocular asociada al esfuerzo visual prolongado."],
["Síndrome del túnel carpiano","Afectación del nervio mediano en la muñeca."],
["Pausa activa","Descanso breve con movimientos y estiramientos suaves."],
["COPASST","Comité Paritario de Seguridad y Salud en el Trabajo."],
["Comité de Convivencia Laboral","Instancia que promueve relaciones laborales respetuosas."],
["EPP","Elementos de Protección Personal utilizados según el peligro."],
["GTC 45","Guía técnica colombiana para identificar peligros y valorar riesgos."],
["Control de ingeniería","Medida que modifica equipos o instalaciones para reducir un riesgo."],
["Control administrativo","Regla, procedimiento o capacitación para reducir la exposición."],
["Eliminación","Retirar el peligro del lugar de trabajo."],
["Sustitución","Cambiar un elemento peligroso por otro de menor riesgo."],
["Inspección de seguridad","Revisión para identificar condiciones peligrosas."],
["Incidente","Suceso relacionado con el trabajo que pudo causar daño o lo causó."],
["Plan de emergencias","Organización de recursos y acciones para responder ante emergencias."]
];

function mostrarGlosario(filtro=""){
  const encontrados=glosario.filter(([t,d])=>(t+" "+d).toLowerCase().includes(filtro.toLowerCase()));
  listaGlosario.innerHTML=encontrados.map(([t,d])=>`<article><h3>${t}</h3><p>${d}</p></article>`).join("") || "<p>No se encontraron términos.</p>";
}
buscar.addEventListener("input",()=>mostrarGlosario(buscar.value));
mostrarGlosario();

// Lista de chequeo QA: 22 criterios
const criterios=[
"El trabajador dispone de una silla ajustable y con apoyo lumbar.",
"Los pies descansan completamente en el piso o en un reposapiés.",
"La pantalla está frente al usuario y evita giros frecuentes del cuello.",
"La parte superior de la pantalla está a la altura de los ojos o ligeramente por debajo.",
"La distancia de visualización permite leer sin inclinar cabeza o tronco.",
"Teclado y mouse están próximos y permiten mantener muñecas en posición neutra.",
"Los hombros permanecen relajados y los codos cerca del cuerpo.",
"La mesa permite apoyar antebrazos sin generar presión en los bordes.",
"No hay reflejos molestos ni deslumbramiento sobre la pantalla.",
"La iluminación permite leer documentos y pantalla sin forzar la vista.",
"Los cables están canalizados y no obstruyen zonas de circulación.",
"Las multitomas y conexiones están íntegras y sin sobrecarga visible.",
"El área permanece ordenada, limpia y libre de obstáculos.",
"Los equipos y periféricos presentan condiciones adecuadas de uso.",
"El trabajador dispone de recordatorios y oportunidades para descansos visuales.",
"Se realizan cambios de enfoque visual y pausas breves durante la jornada.",
"Las tareas tienen prioridades y objetivos comprensibles.",
"Las interrupciones y reuniones se gestionan para permitir periodos de concentración.",
"La carga de trabajo y los plazos son razonables y se revisan con el equipo.",
"El trabajador conoce los canales para comunicar sobrecarga, estrés o dificultades.",
"Se realizan pausas activas o cambios de actividad según las necesidades del trabajo.",
"El trabajador conoce cómo reportar una condición insegura o un incidente."
];

criterios.forEach((c,i)=>{
  const fila=document.createElement("div");
  fila.className="qa-item";
  fila.innerHTML=`<label>${i+1}. ${c}</label>
    <select class="respuestaQA" aria-label="Respuesta criterio ${i+1}">
      <option value="">Sin revisar</option><option value="Si">Sí</option>
      <option value="No">No</option><option value="NA">No aplica</option>
    </select>`;
  listaQA.appendChild(fila);
});

function actualizarQA(){
  const respuestas=[...document.querySelectorAll(".respuestaQA")].map(e=>e.value);
  const revisados=respuestas.filter(v=>v!=="").length;
  const negativos=respuestas.filter(v=>v==="No").length;
  progreso.textContent=`${revisados} de ${criterios.length} criterios revisados.`;
  hallazgos.textContent=`Hallazgos que requieren acción: ${negativos}.`;
}
listaQA.addEventListener("change",actualizarQA);
imprimir.onclick=()=>window.print();
actualizarQA();
