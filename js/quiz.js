const perguntas = [
  {
    tipo: "numero",
    pergunta: "Quantos anos você tem?",
    subtitulo: "Sua idade (somente números)",
    ajuda: "Digite apenas números inteiros positivos. Letras e valores negativos não são permitidos."
  },
  {
    tipo: "unica",
    pergunta: "Como você prefere estudar?",
    subtitulo: "Queremos encontrar oportunidades que se encaixem na sua rotina",
    opcoes: [
      { titulo: "Presencial", descricao: "Prefiro aulas presenciais ou semipresenciais", valor: "presencial" },
      { titulo: "Tanto faz", descricao: "Estou aberto(a) a cursos presenciais e online", valor: "hibrido" },
      { titulo: "Online", descricao: "Prefiro estudar pela internet, de onde estiver", valor: "online" }
    ]
  },
  {
    tipo: "multipla",
    pergunta: "Em qual área você gostaria de aprender?",
    subtitulo: "Selecione uma ou mais áreas de tecnologia que despertam seu interesse. Vamos encontrar cursos gratuitos que combinem com você!",
    opcoes: [
      { titulo: "Programação e Desenvolvimento", descricao: "Criação de sites, aplicativos e sistemas", valor: "programacao" },
      { titulo: "Dados e Inteligência Artificial", descricao: "Análise de dados, automação e IA", valor: "dados" },
      { titulo: "Design e Experiência do Usuário", descricao: "Criação de interfaces, protótipos e experiências digitais", valor: "design" },
      { titulo: "Redes, Segurança e Proteção", descricao: "Infraestrutura e segurança digital", valor: "redes" }
    ]
  },
  {
    tipo: "unica",
    pergunta: "Quanto tempo você gostaria de dedicar ao curso?",
    subtitulo: "Escolha a duração que mais combina com sua disponibilidade e seus objetivos.",
    opcoes: [
      { titulo: "Cursos Rápidos", descricao: "Poucos dias ou semanas", valor: "rapido" },
      { titulo: "Cursos mais longos", descricao: "4 meses ou mais", valor: "longo" },
      { titulo: "Cursos de média duração", descricao: "1 a 3 meses", valor: "medio" },
      { titulo: "Não tenho preferência", descricao: "Sem preferência de duração", valor: "indiferente" }
    ]
  },
  {
    tipo: "unica",
    pergunta: "Você precisa de materiais de estudo para acompanhar o curso?",
    subtitulo: "Queremos encontrar cursos que ofereçam recursos para facilitar seu aprendizado.",
    opcoes: [
      { titulo: "Sim, preciso de materiais.", descricao: "Gostaria que o curso disponibilizasse materiais de estudo gratuitos", valor: "sim" },
      { titulo: "Não tenho preferência.", descricao: "Estou aberto(a) a cursos com ou sem materiais", valor: "indiferente" },
      { titulo: "Não preciso de materiais extras.", descricao: "Consigo acompanhar o curso sem materiais adicionais", valor: "nao" }
    ]
  }
];

// pergunta e respostas salvas
let indiceAtual = 0;
let respostasUsuario = [null, null, [], null, null];

// elementos da tela
const telaIntro = document.getElementById("tela-intro-quiz");
const telaPerguntas = document.getElementById("tela-perguntas");
const btnComecar = document.getElementById("btn-comecar-quiz");

const contadorPergunta = document.getElementById("contador-pergunta");
const porcentagemProgresso = document.getElementById("porcentagem-progresso");
const barraProgresso = document.getElementById("barra-progresso");
const textoPergunta = document.getElementById("texto-pergunta");
const subtituloPergunta = document.getElementById("subtitulo-pergunta");
const opcoesContainer = document.getElementById("opcoes-container");

const btnAnterior = document.getElementById("btn-anterior");
const btnProxima = document.getElementById("btn-proxima");
const btnReiniciar = document.getElementById("btn-reiniciar");

// troca tela de introdução pelas perguntas
btnComecar.addEventListener("click", () => {
  telaIntro.classList.add("oculto");
  telaPerguntas.classList.remove("oculto");
  mostrarPergunta();
});

// monta pergunta na tela
function mostrarPergunta() {
  const atual = perguntas[indiceAtual];
  const numero = indiceAtual + 1;
  const total = perguntas.length;
  const percentual = Math.round((numero / total) * 100);

  contadorPergunta.textContent = `Pergunta ${numero} de ${total}`;
  porcentagemProgresso.textContent = `${percentual}%`;
  barraProgresso.style.width = `${percentual}%`;

  textoPergunta.textContent = atual.pergunta;
  subtituloPergunta.textContent = atual.subtitulo;
  opcoesContainer.innerHTML = "";

  // campo de número idade
  if (atual.tipo === "numero") {
    const div = document.createElement("div");
    div.className = "campo-idade-box";
    div.innerHTML = `
      <input type="number" id="input-idade" class="input-idade" min="15" max="99" step="1" placeholder="18" value="${respostasUsuario[indiceAtual] || ""}">
      <span>anos</span>
      <p class="texto-ajuda">${atual.ajuda}</p>
      <p id="erro-idade" class="texto-erro oculto"></p>
    `;
    opcoesContainer.appendChild(div);

    const inputIdade = document.getElementById("input-idade");
    const erroIdade = document.getElementById("erro-idade");

    // impede digitar sinais negativos, pontos ou letras no campo numérico
    inputIdade.addEventListener("keydown", (e) => {
      if (["-", "+", ".", ",", "e", "E"].includes(e.key)) {
        e.preventDefault();
      }
    });

    inputIdade.addEventListener("input", (e) => {
      const apenasDigitos = e.target.value.replace(/\D/g, "").slice(0, 2);
      e.target.value = apenasDigitos;
      respostasUsuario[indiceAtual] = apenasDigitos;
      erroIdade.classList.add("oculto");
    });
    
  } else {
    // botões das opções
    const grid = document.createElement("div");
    grid.className = "opcoes-grid";

    atual.opcoes.forEach((opcao) => {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "opcao-card";
      if (opcao.full) botao.classList.add("full");

      const selecionada = atual.tipo === "multipla"
        ? respostasUsuario[indiceAtual].includes(opcao.valor)
        : respostasUsuario[indiceAtual] === opcao.valor;
      if (selecionada) botao.classList.add("selecionada");
      if (atual.tipo === "multipla") botao.setAttribute("aria-pressed", String(selecionada));

      botao.innerHTML = `
        <div>
          <strong>${opcao.titulo}</strong>
          <span>${opcao.descricao}</span>
        </div>
        <div class="check-bolinha${atual.tipo === "multipla" ? " quadrado" : ""}">${selecionada ? "✓" : ""}</div>
      `;

      botao.addEventListener("click", () => {
        if (atual.tipo === "multipla") {
          const selecionadas = respostasUsuario[indiceAtual];
          respostasUsuario[indiceAtual] = selecionadas.includes(opcao.valor)
            ? selecionadas.filter((valor) => valor !== opcao.valor)
            : [...selecionadas, opcao.valor];
        } else {
          respostasUsuario[indiceAtual] = opcao.valor;
        }
        mostrarPergunta();
      });

      grid.appendChild(botao);
    });

    opcoesContainer.appendChild(grid);
  }

  btnProxima.textContent = indiceAtual === total - 1 ? "Ver resultado →" : "Continuar →";
}

// botão voltar
btnAnterior.addEventListener("click", () => {
  if (indiceAtual > 0) {
    indiceAtual--;
    mostrarPergunta();
  } else {
    telaPerguntas.classList.add("oculto");
    telaIntro.classList.remove("oculto");
  }
});

if (btnReiniciar) {
  btnReiniciar.addEventListener("click", () => {
    indiceAtual = 0;
    respostasUsuario = [null, null, [], null, null];
    mostrarPergunta();
  });
}

// continuar e salvar respostas
btnProxima.addEventListener("click", () => {
  const atual = perguntas[indiceAtual];
  const resp = respostasUsuario[indiceAtual];

  if (atual.tipo === "numero") {
    const idade = Number(resp);
    const erroIdade = document.getElementById("erro-idade");

    if (!resp || !Number.isInteger(idade) || idade < 15 || idade > 99) {
      if (erroIdade) {
        erroIdade.textContent = "A plataforma é voltada para jovens a partir de 15 anos. Digite uma idade inteira entre 15 e 99.";
        erroIdade.classList.remove("oculto");
      }
      return;
    }
  }

  if (atual.tipo === "unica" && !resp) {
    alert("Por favor, selecione uma opção antes de continuar.");
    return;
  }

  if (atual.tipo === "multipla" && (!Array.isArray(resp) || resp.length === 0)) {
    alert("Selecione pelo menos uma área antes de continuar.");
    return;
  }

  if (indiceAtual < perguntas.length - 1) {
    indiceAtual++;
    mostrarPergunta();
  } else {
    sessionStorage.setItem("respostasConecta", JSON.stringify(respostasUsuario));
    window.location.href = "resultados.html";
  }
});