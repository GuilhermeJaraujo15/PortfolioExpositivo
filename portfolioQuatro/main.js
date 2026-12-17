const projectAreas = [
  { name: ".format", detail: "Formata\u00e7\u00e3o de textos com vari\u00e1veis, \u00edndices e apresenta\u00e7\u00e3o de valores.", resources: [{ label: "Colab \u00b7 .format", url: "https://colab.research.google.com/drive/1mGVOP-KnlgpIwyIy_Pv6HVnsj5X0FOBS?usp=sharing" }] },
  { name: "Condicionais", detail: "Decis\u00f5es com if, elif e else para tratar diferentes situa\u00e7\u00f5es.", resources: [{ label: "Colab \u00b7 Condicionais", url: "https://colab.research.google.com/drive/1si_vHDcZ7FAX5d-uOQHXdbKWHVfKP82j?usp=sharing#scrollTo=qg5CDqnky8SD" }] },
  { name: "Listas", detail: "Cria\u00e7\u00e3o, acesso, atualiza\u00e7\u00e3o e percurso de cole\u00e7\u00f5es mut\u00e1veis.", resources: [{ label: "Colab \u00b7 Listas", url: "https://colab.research.google.com/drive/1n76ctdu5dzjdrNX4YcqYIXkaGLDwvfLw?usp=sharing" }] },
  { name: "La\u00e7os", detail: "Repeti\u00e7\u00f5es com for e while, contadores e condi\u00e7\u00f5es de parada.", resources: [{ label: "Colab \u00b7 For", url: "https://colab.research.google.com/drive/1iOP8a5a2o4g5bIFeNWCpRxOs6gf_0KyD?usp=sharing" }, { label: "Colab \u00b7 While", url: "https://colab.research.google.com/drive/1jUBg2ne-B7YAu6tv5twAGEMjUt6Yp8oW?usp=sharing" }] },
  { name: "Tuplas", detail: "Cole\u00e7\u00f5es ordenadas e imut\u00e1veis, desempacotamento e acesso a elementos.", resources: [{ label: "Colab \u00b7 Tuplas", url: "https://colab.research.google.com/drive/1-sd3p04tHwjvHVqW0MFVNma9PNZ8vxr1?usp=sharing" }] },
  { name: "Dicion\u00e1rios", detail: "Dados organizados em pares de chave e valor, consultas e atualiza\u00e7\u00f5es.", resources: [{ label: "Colab \u00b7 Dicion\u00e1rios", url: "https://colab.research.google.com/drive/1LUg_3v5i4ccRmtnluecqFQ9AK62-YUmX?usp=sharing" }] },
  { name: "Bibliotecas", detail: "Importa\u00e7\u00e3o de m\u00f3dulos e uso de fun\u00e7\u00f5es prontas para ampliar os programas.", resources: [{ label: "Colab \u00b7 Bibliotecas", url: "https://colab.research.google.com/drive/1cCd0IWusFMBYF39iinBalChDkuIpnxfN?usp=sharing" }] },
];

const semesterProjects = [
  {
    name: "Análise de vendas - Agência de Viagens",
    description: "A aplicação permite gerar métricas, filtrar dados por destino, consultar informações de vendas e visualizar gráficos gerados dinamicamente.",
    technologies: ["Python • Flask • Pandas • NumPy • Matplotlib • Seaborn • MySQL"],
    url: "https://github.com/GuilhermeJaraujo15/Data_Analysis_With_Python",
    linkLabel: "Acessar Projeto",
  },
  {
    name: "Dashboards utilizando Business Intelligence",
    description: "Neste projeto, desenvolvi diversos dashboards com propósito de gerar insights para tomada de decisão no âmbito empresarial, utilizando do Power BI para análise de dados e visualização de informações advindas de diversas fontes, de maneira limpa e com foco profissional.",
    technologies: ["Power BI • Excel • Google Analytics • CSV"],
    links: [
      {
        url: "https://drive.google.com/file/d/1SAR4fGWIIRNRaIT6ARZWzK8KrZbSkSWl/view?usp=sharing",
        label: "Vídeo Demonstrativo",
      },
    ],
  },
  {
    name: "Instituto Socrático - Plataforma de Gestão Acadêmica",
    description: "Projeto final do curso, desenvolvido em grupo. Reúne alunos, professores, coordenação e secretaria em um só portal, com notas, frequência, mensagens e relatórios, além de chamada por reconhecimento facial e previsão de risco de evasão com machine learning.",
    technologies: ["Python • Django • PostgreSQL • scikit-learn • OpenCV • Celery • Tailwind CSS"],
    links: [
      {
        url: "https://github.com/takathecode/colegio-socratico",
        label: "Acessar Repositório",
      },
      {
        url: "https://drive.google.com/file/d/1TnxmN9t6b1vLL5BbuKjCOqV9ub71zKoz/view?usp=sharing",
        label: "Vídeo Lúdico do Sistema",
      },
    ],
  },
];

const projectList = document.querySelector("#project-list");
for (const [index, project] of projectAreas.entries()) {
  const article = document.createElement("article");
  article.className = "project-card";
  const title = document.createElement("h3");
  title.textContent = project.name;
  const description = document.createElement("p");
  description.textContent = project.detail;
  article.append(title, description);

  const actions = document.createElement("div");
  actions.className = "project-actions";

  for (const resource of project.resources) {
    if (resource.url) {
      const link = document.createElement("a");
      link.className = "project-link";
      link.href = resource.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = resource.label;
      actions.append(link);
    } else {
      const pending = document.createElement("span");
      pending.className = "project-link project-link-pending";
      pending.textContent = `${resource.label} \u00b7 link pendente`;
      actions.append(pending);
    }
  }

  article.append(actions);

  projectList.append(article);
}

const semesterProjectList = document.querySelector("#semester-project-list");
for (const project of semesterProjects) {
  const article = document.createElement("article");
  article.className = "semester-project-card";

  const title = document.createElement("h3");
  title.textContent = project.name;

  const description = document.createElement("p");
  description.textContent = project.description;

  const technologies = document.createElement("ul");
  technologies.className = "semester-project-technologies";
  technologies.setAttribute("aria-label", `Tecnologias de ${project.name}`);
  for (const technology of project.technologies) {
    const item = document.createElement("li");
    item.textContent = technology;
    technologies.append(item);
  }

  article.append(title, description, technologies);

  if (project.showLink !== false) {
    const links = project.links || [
      { url: project.url, label: project.linkLabel || "Acessar projeto" },
    ];

    for (const projectLink of links) {
      const linkLabel = projectLink.label;
      const link = document.createElement("a");
      link.className = "semester-project-link";
      link.textContent = linkLabel;

      if (projectLink.url) {
        link.href = projectLink.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", `${linkLabel}: ${project.name} (abre em nova aba)`);
      } else {
        link.href = "#";
        link.setAttribute("aria-label", `${linkLabel}: ${project.name}`);
        link.addEventListener("click", (e) => {
          e.preventDefault();
        });
      }

      article.append(link);
    }
  }

  semesterProjectList.append(article);
}

document.querySelector("#year").textContent = new Date().getFullYear();

// Intersection Observer para animações de entrada estilo Apple
// Apenas em telas maiores e com pointer fine para melhor performance
const shouldAnimate = window.matchMedia("(min-width: 701px) and (pointer: fine)").matches &&
                      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (shouldAnimate) {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const panelObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        entry.target.classList.remove('is-leaving');
      } else {
        entry.target.classList.add('is-leaving');
      }
    });
  }, observerOptions);

  // Observar todos os painéis
  document.querySelectorAll('.panel').forEach(panel => {
    panelObserver.observe(panel);
  });

  // Adicionar índice aos cards para animação escalonada
  document.querySelectorAll('.project-card, .semester-project-card, .cert-card').forEach((card, index) => {
    card.style.setProperty('--index', index);
  });
} else {
  // Em dispositivos móveis ou com reduced motion, mostrar tudo imediatamente
  document.querySelectorAll('.panel').forEach(panel => {
    panel.classList.add('is-visible');
  });
  // Também animar o hero
  document.querySelectorAll('.eyebrow, .hero h1, .hero-intro, .scroll-cue').forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  });
}

const journey = document.querySelector(".journey");
const journeySticky = document.querySelector(".journey-sticky");
const journeyTop = document.querySelector(".journey-top");
const track = document.querySelector("#track");
const panels = [...track.querySelectorAll(".panel")];
const progress = document.querySelector(".journey-progress span");
// Telas médias e grandes com mouse/trackpad. Celulares ficam na vertical e
// tablets usam o deslize horizontal nativo (ver styles.css).
const horizontalLayout = window.matchMedia("(min-width: 701px) and (pointer: fine)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let frame = 0;
let travel = 0;
let panelWidth = 0;
// Para cada painel: onde ele começa na rolagem e quanto excede a altura da tela.
let stops = [];
// Última posição exibida, para mantê-la quando os tamanhos mudarem.
let view = null;

const isHorizontal = () =>
  document.documentElement.classList.contains("js-horizontal");

// A rolagem vertical nativa da página move os painéis na horizontal. Se um painel
// for mais alto que a tela (ex.: zoom), ele é percorrido antes de passar ao próximo.
function updateTravel() {
  frame = 0;
  if (!isHorizontal()) return;

  const passed = Math.min(Math.max(-journey.getBoundingClientRect().top, 0), travel);
  let current = 0;
  while (current < stops.length - 1 && passed >= stops[current + 1].start) current += 1;

  const { start, overflow } = stops[current];
  const pan = Math.min(passed - start, overflow);
  let slide = Math.max(0, passed - start - overflow) / panelWidth;
  view = passed > 0 && passed < travel ? { current, pan, slide } : null;
  // Com movimento reduzido, troca de painel sem deslizar.
  if (reducedMotion.matches) slide = Math.round(slide);

  track.style.transform = `translate3d(${-(current + slide) * panelWidth}px, 0, 0)`;
  panels.forEach((panel, index) => {
    const offset = index < current ? stops[index].overflow : index === current ? pan : 0;
    panel.style.transform = offset ? `translateY(${-offset}px)` : "";
  });
  journeyTop.style.transform = pan ? `translateY(${-pan * (1 - slide)}px)` : "";
  progress.style.transform = `scaleX(${travel ? passed / travel : 0})`;
}

function scheduleTravel() {
  if (!frame) frame = requestAnimationFrame(updateTravel);
}

function configureTravel() {
  const enabled = horizontalLayout.matches;
  document.documentElement.classList.toggle("js-horizontal", enabled);

  if (!enabled) {
    travel = 0;
    journey.style.removeProperty("height");
    for (const element of [track, journeyTop, progress, ...panels]) {
      element.style.removeProperty("transform");
    }
    return;
  }

  track.scrollLeft = 0;
  const previousLayout = JSON.stringify([panelWidth, stops]);
  panelWidth = journeySticky.clientWidth;
  const viewportHeight = journeySticky.clientHeight;
  let start = 0;
  stops = panels.map((panel) => {
    const stop = { start, overflow: Math.max(0, panel.offsetHeight - viewportHeight) };
    start += stop.overflow + panelWidth;
    return stop;
  });
  travel = start - panelWidth;
  journey.style.height = `${viewportHeight + travel}px`;

  // Trocar o idioma ou redimensionar a janela não tira o visitante do painel atual.
  if (view && JSON.stringify([panelWidth, stops]) !== previousLayout) {
    const stop = stops[view.current];
    const pan = view.slide ? stop.overflow : Math.min(view.pan, stop.overflow);
    window.scrollTo({
      top: journey.getBoundingClientRect().top + window.scrollY
        + stop.start + pan + view.slide * panelWidth,
      behavior: "instant",
    });
  }
  scheduleTravel();
}

// Gesto lateral do trackpad (ou Shift + roda) também avança os painéis.
journeySticky.addEventListener("wheel", (event) => {
  if (!isHorizontal() || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
  event.preventDefault();
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? panelWidth : 1;
  window.scrollBy({ top: event.deltaX * unit, behavior: "instant" });
}, { passive: false });

// Navegação por teclado: traz para a tela o painel do elemento focado.
track.addEventListener("focusin", (event) => {
  if (!isHorizontal() || !event.target.matches(":focus-visible")) return;
  const index = panels.indexOf(event.target.closest(".panel"));
  if (index < 0) return;

  const { start, overflow } = stops[index];
  const panelTop = panels[index].getBoundingClientRect().top;
  const target = event.target.getBoundingClientRect();
  const centered = target.top - panelTop + target.height / 2 - journeySticky.clientHeight / 2;
  const pan = Math.min(Math.max(centered, 0), overflow);
  window.scrollTo({
    top: journey.getBoundingClientRect().top + window.scrollY + start + pan,
    behavior: "instant",
  });
});

window.addEventListener("scroll", scheduleTravel, { passive: true });
window.addEventListener("pageshow", configureTravel);
horizontalLayout.addEventListener("change", configureTravel);
reducedMotion.addEventListener("change", scheduleTravel);

// Recalcula quando a janela, a fonte ou o idioma alteram o tamanho dos painéis.
const sizeObserver = new ResizeObserver(configureTravel);
[journeySticky, ...panels].forEach((element) => sizeObserver.observe(element));

// Destaca o botão de idioma enquanto ele está separado do link de retorno.
const languageToggle = document.querySelector("#language-toggle");
new IntersectionObserver(
  ([entry]) => languageToggle.classList.toggle("is-floating", entry.intersectionRatio < 0.99),
  { threshold: 0.99 },
).observe(document.querySelector(".hero-actions"));

document.querySelector(".footer-top")?.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: reducedMotion.matches ? "auto" : "smooth",
  });
});

document.querySelectorAll(".cert-editorial-grid .cert-card").forEach((card) => {
  card.addEventListener("click", (event) => {
    if (!window.matchMedia("(pointer: coarse)").matches || event.detail === 0) return;

    const grid = card.closest(".cert-editorial-grid");
    if (card.classList.contains("is-selected")) {
      if (!card.getAttribute("href")) event.preventDefault();
      return;
    }

    event.preventDefault();
    clearCertificateSelection();
    card.classList.add("is-selected");
    grid.classList.add("has-selection");

    const linkText = card.querySelector(".cert-link-text");
    if (linkText) {
      linkText.dataset.defaultText ??= linkText.textContent.trim();
      linkText.textContent = "Toque novamente para ver";
    }
  });
});

function clearCertificateSelection() {
  document.querySelectorAll(".cert-editorial-grid.has-selection").forEach((grid) => {
    grid.classList.remove("has-selection");
    grid.querySelectorAll(".cert-card.is-selected").forEach((card) => {
      card.classList.remove("is-selected");
    });
    grid.querySelectorAll(".cert-link-text[data-default-text]").forEach((linkText) => {
      linkText.textContent = linkText.dataset.defaultText;
    });
  });
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") clearCertificateSelection();
});
window.addEventListener("pageshow", clearCertificateSelection);
window.addEventListener("focus", clearCertificateSelection);
window.addEventListener("blur", clearCertificateSelection);

configureTravel();
