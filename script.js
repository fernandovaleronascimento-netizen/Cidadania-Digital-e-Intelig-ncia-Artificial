// Banco de dados para os cartões informativos
const informacoes = {
    etica: {
        titulo: "Ética e Algoritmos",
        texto: "A IA aprende com dados humanos. Se os dados forem preconceituosos, a IA repetirá o preconceito. Ser um cidadão digital significa exigir que empresas auditem seus códigos para evitar discriminação automatizada."
    },
    privacidade: {
        titulo: "Seus Dados Alimentam a Máquina",
        texto: "Cada curtida, busca e clique vira combustível para treinar redes neurais. Proteja sua pegada digital revisando as permissões de cookies e configurações de privacidade em redes sociais."
    },
    fato: {
        titulo: "A Era do Pós-Fato",
        texto: "Com geradores de texto e imagens ultra-realistas, a desinformação ficou barata e em massa. Sempre verifique a fonte de um conteúdo impactante antes de compartilhar em seus círculos digitais."
    }
};

// Função para exibir detalhes ao clicar nos blocos
function mostrarDetalhes(chave) {
    const painel = document.getElementById('painel-info');
    const titulo = document.getElementById('painel-titulo');
    const texto = document.getElementById('painel-texto');

    titulo.textContent = informacoes[chave].titulo;
    texto.textContent = informacoes[chave].texto;
    
    painel.classList.remove('escondido');
    painel.scrollIntoView({ behavior: 'smooth' });
}

function fecharPainel() {
    document.getElementById('painel-info').classList.add('escondido');
}

// Lógica do Quiz
const perguntasQuiz = [
    {
        texto: "Sistemas de IA são 100% neutros e nunca herdam preconceitos humanos.",
        respostaCorreta: false
    },
    {
        texto: "Deepfakes usam Inteligência Artificial para manipular rostos e vozes em vídeos.",
        respostaCorreta: true
    }
];

let indiceAtual = 0;

function carregarPergunta() {
    if (indiceAtual < perguntasQuiz.length) {
        document.getElementById('pergunta').textContent = perguntasQuiz[indiceAtual].texto;
        document.getElementById('resultado-quiz').textContent = "";
    } else {
        document.getElementById('questoes-quiz').innerHTML = "<h3>Obrigado por responder!</h3>";
        document.getElementById('resultado-quiz').textContent = "Você completou o teste de cidadania digital.";
        document.getElementById('resultado-quiz').style.color = "#58a6ff";
    }
}

function verificarResposta(respostaUsuario) {
    const feedback = document.getElementById('resultado-quiz');
    const correto = perguntasQuiz[indiceAtual].respostaCorreta;

    if (respostaUsuario === correto) {
        feedback.textContent = "Correto! Excelente senso crítico.";
        feedback.style.color = "#2ea44f";
    } else {
        feedback.textContent = "Incorreto. É preciso ter atenção com essa tecnologia.";
        feedback.style.color = "#f85149";
    }

    // Avança para a próxima pergunta após 2 segundos
    setTimeout(() => {
        indiceAtual++;
        carregarPergunta();
    }, 2000);
}

// Inicializa o quiz na abertura da página
window.onload = carregarPergunta;
