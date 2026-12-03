const briefs = [
  {
    id: "perdidos",
    kind: "Lugar inventado",
    title: "El departamento de objetos perdidos del futuro",
    opening: "Un sitio donde terminan las cosas que todavía no se han inventado.",
    cuts: [
      "Haz el anuncio de búsqueda de un objeto imposible.",
      "Cuenta quién lo encontró y por qué no quiere devolverlo.",
      "Escribe una nota para quien lo pierda mañana."
    ],
    tools: "Papel y algo para escribir",
    filter: "lugar"
  },
  {
    id: "cuchara",
    kind: "Objeto encontrado",
    title: "La cuchara que no quería revolver nada",
    opening: "Tiene una tarea nueva y ningún manual para cumplirla.",
    cuts: [
      "Diseña un aviso de empleo para la cuchara.",
      "Entrevista a alguien que ya la vio trabajar.",
      "Redacta su carta de renuncia."
    ],
    tools: "Una cuchara y papel",
    filter: "objeto"
  },
  {
    id: "escalera",
    kind: "Regla rara",
    title: "En esta escalera, los pisos cambian de nombre",
    opening: "Nadie llega a donde esperaba, pero todos suben igual.",
    cuts: [
      "Publica el directorio de los pisos.",
      "Describe a la persona que vive entre dos números.",
      "Deja una instrucción para encontrar la salida."
    ],
    tools: "Papel y algo para escribir",
    filter: "regla"
  },
  {
    id: "piedra",
    kind: "Objeto encontrado",
    title: "Una piedra escribe su autobiografía",
    opening: "Empieza por la vez que casi la confunden con una idea.",
    cuts: [
      "Anuncia el libro en una librería inventada.",
      "Cuenta una escena que solo la piedra recuerda.",
      "Escribe la reseña que ella misma publicaría."
    ],
    tools: "Cualquier papel que tengas cerca",
    filter: "objeto"
  },
  {
    id: "hotel",
    kind: "Lugar inventado",
    title: "El hotel para gente que no iba a viajar",
    opening: "Todas las habitaciones dan a un día distinto.",
    cuts: [
      "Escribe la postal de bienvenida del hotel.",
      "Haz la lista de cosas que dejó el huésped anterior.",
      "Inventa una reseña de alguien que nunca salió."
    ],
    tools: "Papel y lápiz",
    filter: "lugar"
  },
  {
    id: "ventanas",
    kind: "Regla rara",
    title: "Nadie puede mirar por la ventana dos veces",
    opening: "La ciudad cambia un detalle cada vez que alguien parpadea.",
    cuts: [
      "Publica la norma del edificio.",
      "Describe el detalle que alguien vio cambiar.",
      "Deja una nota para la persona del otro lado."
    ],
    tools: "Papel y algo para escribir",
    filter: "regla"
  }
];

const filters = [...document.querySelectorAll("[data-filter]")];
const newBriefButtons = [...document.querySelectorAll("[data-new-brief]")];
const announcement = document.querySelector("#announcement");
let activeFilter = "cualquiera";
let currentBrief = "perdidos";

function renderBrief(brief) {
  currentBrief = brief.id;
  document.querySelector("#hero-kind").textContent = brief.kind;
  document.querySelector("#prompt-kind").textContent = brief.kind;
  document.querySelector("#prompt-title").textContent = brief.title;
  document.querySelector("#prompt-opening").textContent = brief.opening;
  document.querySelector("#prompt-tools").textContent = brief.tools;
  [...document.querySelectorAll("#prompt-cuts li p")].forEach((line, index) => {
    line.textContent = brief.cuts[index];
  });
  announcement.textContent = `Nuevo encargo: ${brief.title}. ${brief.cuts.join(" ")}`;
}

function drawBrief() {
  const options = briefs.filter((brief) => activeFilter === "cualquiera" || brief.filter === activeFilter);
  const fresh = options.filter((brief) => brief.id !== currentBrief);
  const pool = fresh.length ? fresh : options;
  renderBrief(pool[Math.floor(Math.random() * pool.length)]);
}

filters.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filters.forEach((filter) => {
      const selected = filter === button;
      filter.setAttribute("aria-pressed", String(selected));
      filter.classList.toggle("filter--active", selected);
    });
    drawBrief();
  });
});

newBriefButtons.forEach((button) => button.addEventListener("click", drawBrief));
