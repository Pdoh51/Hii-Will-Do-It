const SAVE_ATIVO = false;                 // ativa/desativa completamente as funções de save
const CLEAR_SAVES_ON_LOAD = false;       // reapaga todos os saves quando a página é carregada

/**
 * remove todas as chaves que começam com "save_" no armazenamento local.
 */
function limparTodosSaves() {
    for (let i = localStorage.length - 1; i >= 0; i--) {
        const key = localStorage.key(i);
        if (key && key.startsWith('save_')) {
            localStorage.removeItem(key);
        }
    }
}

// executa limpeza se solicitada
if (SAVE_ATIVO && CLEAR_SAVES_ON_LOAD) {
    limparTodosSaves();
}

/**
 * salva somente o estado inicial na primeira vez que é chamado.
 */
function salvarInicio() {
    if (!SAVE_ATIVO) return;
    const chave = nomePlayer ? `save_${nomePlayer}` : 'save_guest';
    if (localStorage.getItem(chave)) return; // já existe

    const estado = {
        faseAtual,
        HiitsumoEstado,
        HiitsumoEstado1,
        HiitsumoEstado2,
        HiitsumoEstado3,
        HiitsumoEstado4,
        HiitsumoEstado5,
        nomePlayer,
        jogoIniciado,
        indiceEngrenagem,
        escolhaCarreira: (typeof escolhaCarreira !== "undefined") ? escolhaCarreira : ""
    };
    localStorage.setItem(chave, JSON.stringify(estado));
}

/**
 * grava manualmente o estado atual (pode ser chamado nos pontos desejados).
 */
function salvarEstadoSite() {
    if (!SAVE_ATIVO) return;
    const chave = nomePlayer ? `save_${nomePlayer}` : 'save_guest';
    const estado = {
        faseAtual,
        HiitsumoEstado,
        HiitsumoEstado1,
        HiitsumoEstado2,
        HiitsumoEstado3,
        HiitsumoEstado4,
        HiitsumoEstado5,
        nomePlayer,
        jogoIniciado,
        indiceEngrenagem,
        escolhaCarreira: (typeof escolhaCarreira !== "undefined") ? escolhaCarreira : ""
    };
    localStorage.setItem(chave, JSON.stringify(estado));
    mostrarIndicadorSalvando();
}

/**
 * carrega o save existente, se houver.
 */
function carregarEstadoSite() {
    if (!SAVE_ATIVO) return false;

    let chave = nomePlayer ? `save_${nomePlayer}` : null;
    let save = null;
    if (chave) {
        save = localStorage.getItem(chave);
    }
    if (!save) {
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith('save_')) {
                save = localStorage.getItem(key);
                break;
            }
        }
    }
    if (!save) return false;

    const estado = JSON.parse(save);
    faseAtual = estado.faseAtual ?? 0;
    HiitsumoEstado = estado.HiitsumoEstado ?? 0;
    HiitsumoEstado1 = estado.HiitsumoEstado1 ?? 0;
    HiitsumoEstado2 = estado.HiitsumoEstado2 ?? 0;
    HiitsumoEstado3 = estado.HiitsumoEstado3 ?? 0;
    HiitsumoEstado4 = estado.HiitsumoEstado4 ?? 0;
    HiitsumoEstado5 = estado.HiitsumoEstado5 ?? 0;
    nomePlayer = estado.nomePlayer ?? "";
    jogoIniciado = estado.jogoIniciado ?? false;
    indiceEngrenagem = estado.indiceEngrenagem ?? 0;
    if (typeof escolhaCarreira !== "undefined") escolhaCarreira = estado.escolhaCarreira ?? "";

    return true;
}

function limparSave() {
    if (!SAVE_ATIVO) return;
    try {
        localStorage.removeItem(nomePlayer ? `save_${nomePlayer}` : 'save_guest');
    } catch (err) { console.warn('Não foi possível limpar o save:', err); }
}

let introFinalizada = false;
let veioDoSave01 = false;

function entradaPosSave01() {
    const botao01 = document.getElementById("botaoIniciar");
    const tela01 = document.getElementById("iniciar");
    const fundo01 = document.getElementById("fundo");
    const titulo01 = document.getElementById("titulo");

    botao01.style.display = "none";
    tela01.style.display = "none";
    fundo01.style.display = "none";
    titulo01.style.display = "none";

    // limpa o flag pra não repetir
    localStorage.removeItem("veioDoSave");
}

window.addEventListener("load", () => {
    if (!SAVE_ATIVO) return;

    const temSave = carregarEstadoSite();

    // Sem save: não mexe na tela, deixa o fluxo normal do index.js rodar
    if (!temSave) return;

    // Com save: a tela inicial continua igual, e o botão iniciar é quem
    // revela o #introducao quando for começar a fala
    tela.style.display = "flex";
    fundo.style.display = "flex";
});

// ── Indicador visual de salvamento ─────────────────────────────────────────
const SALVANDO_DURACAO = 4000;
let salvandoTimeout = null;

function mostrarIndicadorSalvando() {
    let el = document.getElementById("indicadorSalvando");

    if (!el) {
        const estilo = document.createElement("style");
        estilo.textContent = `
            #indicadorSalvando {
                position: fixed;
                right: 16px;
                bottom: 16px;
                z-index: 9999;
                display: flex;
                align-items: center;
                gap: 12px;
                padding: 10px 16px;
                background: #000000;
                color: #fff;
                border: 4px solid #c9780e;
                font-family: "Pixelify Sans", sans-serif;
                font-size: 20px;
                pointer-events: none;      /* não atrapalha cliques do jogo */
                opacity: 0;
                transition: opacity 0.3s ease;
            }
            #indicadorSalvando.visivel { opacity: 1; }
            #indicadorSalvando img {
                height: 32px;
                width: auto;
                animation: girarSalvando 2s linear infinite;
            }
            @keyframes girarSalvando {
                from { transform: rotate(0deg); }
                to   { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(estilo);

        el = document.createElement("div");
        el.id = "indicadorSalvando";
        el.innerHTML = `<span>Salvando...</span><img src="./src/img/engrenagem.png" alt="">`;
        document.body.appendChild(el);
    }

    el.classList.add("visivel");
    clearTimeout(salvandoTimeout);   // se salvar de novo, reinicia os 6 segundos
    salvandoTimeout = setTimeout(() => el.classList.remove("visivel"), SALVANDO_DURACAO);
}



function retomarCastelo() {
    // cena do castelo, igual ao que o setTimeout do estado 32 e o Estado1 === 1 montam
    carregar.style.display = "none";
    titulo.style.display = "none";
    fundo.style.display = "flex";
    fundoImg.style.display = "flex";
    introducao.style.display = "flex";

    hiitsumoInicial.classList.remove("desaparecer");
    hiitsumoInicial.style.display = "flex";
    hiitsumoInicial.style.opacity = "1";
    hiitsumoInicial.style.visibility = "visible";

    mensagem.style.display = "flex";
    mensagem.style.maxWidth = "500px";
    cabecaIntro.style.display = "none";

    somFundo.pause();
    hiitsumoMusica.pause();
    antesMago.loop = true;
    antesMago.volume = 0.05;
    antesMago.play();

    jogoIniciado = true;
    iniciarBoss1Pre();   // instala o onclick da cadeia do HiitsumoEstado1

    // executa o estado salvo sozinho, pra não ficar uma caixa vazia na tela
    setTimeout(() => document.querySelector(".apertar").click(), 600);
}

function retomarBoss1() {
    // ── limpa o que sobrou da intro e do castelo ──
    tela.style.display = "none";
    carregar.style.display = "none";
    titulo.style.display = "none";
    fundo.style.display = "none";
    hiitsumoInicial.style.display = "none";
    cabecaIntro.style.display = "none";
    mensagem.style.display = "none";
    opcoes.style.display = "none";
    opcoes1.style.display = "none";
    introducao.style.display = "none";
    introducao.style.pointerEvents = "none";
    mensagem2.style.pointerEvents = "auto";
    emConexao1 = false;

    // ── cena do boss (o que os estados 1 a 36 deixam montado) ──
    magia.style.display = "flex";                                   // barreira, estado 3
    document.querySelector(".linha-senha").style.opacity = "0";     // só aparecem no estado 42
    document.querySelector(".engrenagens").style.opacity = "0";
    dicasFase.style.display = "none";
    [dica1, dica2, dica3, dica4, dica5].forEach(d => d.style.display = "none");

    mensagem1.style.display = "flex";          // balão da Hiitsumo
    mensagem1.style.maxWidth = "326px";
    mensagem2.style.display = "none";          // balão do mago
    mensagem2.style.maxWidth = "580px";
    cabeca1.style.display = HiitsumoEstado2 >= 39 ? "flex" : "none";   // cabeça do mago

    // ── músicas ──
    somFundo.pause();
    hiitsumoMusica.pause();
    antesMago.pause();
    if (HiitsumoEstado2 < 71) {                // o estado 71 troca sozinho para a depoisMago
        duranteMago.loop = true;
        duranteMago.volume = 0.05;
        duranteMago.play();
    }

    // ── roda o estado salvo (sem repetir o aviso no Discord) ──
    window.retomadoDoSave = true;
    setTimeout(() => {
        tickBoss1();
        window.retomadoDoSave = false;
    }, 600);
}

function retomarBoss2() {
    // ── limpa o que sobrou da intro, do castelo e do pré-boss 2 ──
    tela.style.display = "none";
    carregar.style.display = "none";
    titulo.style.display = "none";
    fundo.style.display = "none";
    hiitsumoInicial.style.display = "none";
    cabecaIntro.style.display = "none";
    mensagem.style.display = "none";
    opcoes.style.display = "none";
    esconderOpcoes1();
    introducao.style.display = "none";
    introducao.style.pointerEvents = "none";   // igual à transição do estado 21 do pré-boss
    mensagem2.style.pointerEvents = "auto";
    emConexao1 = false;
    magia.style.display = "none";

    // ── cena do show (o que os estados 1 a 5 deixam montado) ──
    document.querySelector(".linha-senha").style.opacity = "0";
    document.querySelector(".engrenagens").style.opacity = "0";
    dicasFase.style.display = "none";
    [dica1, dica2, dica3, dica4, dica5].forEach(d => d.style.display = "none");

    // engrenagens já conquistadas (boss 1) ficam verdes; a do boss 2 é acesa pelo próprio estado 209
    for (let i = 0; i < indiceEngrenagem; i++) {
        const eng = document.getElementById(`engrenagem${i}`);
        if (eng) {
            eng.src = "./src/img/engrenagem-verde.png";
            eng.classList.add("verde");
        }
    }

    bossImg.style.display = "flex";            // a geladeira aparece no estado 4
    bossImg.src = "./src/img/boss1-nada.png";  // as falas da Graciane trocam a imagem sozinhas
    mensagem1.style.display = "flex";          // balão da Hiitsumo (estado 6 é fala dela)
    mensagem2.style.display = "none";          // balão da Graciane
    mensagem2.style.maxWidth = "470px";        // definido no estado 1
    cabeca1.style.display = HiitsumoEstado2 > 6 ? "flex" : "none";   // cabeça da Graciane aparece a partir do 7

    // sprite da Hiitsumo conforme o ponto do show (bancada é ligada pelo próprio tickBoss2)
    if (HiitsumoEstado2 <= 6) Hiitsumo.src = "./src/img/hiitsumo-surpresa.gif";
    else if (HiitsumoEstado2 < 94) Hiitsumo.src = "./src/img/hiitsumo.gif";
    else Hiitsumo.src = "./src/img/hiitsumo-frente-feliz.gif";

    // ── músicas ──
    somFundo.pause();
    hiitsumoMusica.pause();
    antesMago.pause();
    duranteMago.pause();
    depoisMago.pause();
    // as faixas dos estados 6, 58, 84, 112, 151 e 176 são ligadas pelo próprio tickBoss2;
    // no 209 o show já está na música de resolução
    if (HiitsumoEstado2 >= 209) trocarMusicaShow(resolucaoShow);

    // ── roda o estado salvo (sem repetir o aviso no Discord) ──
    window.retomadoDoSave = true;
    setTimeout(() => {
        tickBoss2();
        window.retomadoDoSave = false;
    }, 600);
}

function retomarConexao2() {
    // ── limpa o que sobrou da intro, do castelo e dos bosses ──
    tela.style.display = "none";
    titulo.style.display = "none";
    carregar.style.display = "none";           // a máquina some no estado 39
    magia.style.display = "none";
    opcoes.style.display = "none";
    esconderOpcoes1();
    mensagem1.style.display = "none";
    mensagem2.style.display = "none";
    cabeca1.style.display = "none";
    cabecaIntro.style.display = "none";
    emConexao1 = false;
    document.querySelector(".linha-senha").style.opacity = "0";
    document.querySelector(".engrenagens").style.opacity = "0";
    dicasFase.style.display = "none";
    [dica1, dica2, dica3, dica4, dica5].forEach(d => d.style.display = "none");

    // engrenagens já conquistadas (boss 1 e boss 2) ficam verdes
    for (let i = 0; i < indiceEngrenagem; i++) {
        const eng = document.getElementById(`engrenagem${i}`);
        if (eng) {
            eng.src = "./src/img/engrenagem-verde.png";
            eng.classList.add("verde");
        }
    }

    // ── cena da conexão 2 (igual ao que o estado 223 do boss 2 monta) ──
    fundo.style.display = "flex";
    fundoImg.style.display = "none";
    introducao.style.display = "flex";
    mensagem.style.display = "flex";
    mensagem.style.maxWidth = "500px";
    mensagem.classList.remove("tremer");       // o tremor só existe entre os estados 31 e 40
    carregar.classList.remove("tremer");
    fundo.style.pointerEvents = "none";
    introducao.style.pointerEvents = "auto";
    mensagem.style.pointerEvents = "auto";

    // Hiitsumo: escondida do 37 ao 46 (entra na máquina e depois volta), visível a partir do 47
    hiitsumoInicial.classList.remove("desaparecer");
    hiitsumoInicial.style.opacity = "1";
    hiitsumoInicial.style.visibility = "visible";
    hiitsumoInicial.style.display = HiitsumoEstado3 >= 47 ? "flex" : "none";

    // O estado 40 faz somMaquina.pause(), mas essa variável só é criada no estado 31.
    // Sem isso, retomar pelo save dá "somMaquina is null" e trava.
    somMaquina = document.getElementById("somMaquina");

    // ── músicas ──
    somFundo.pause();
    hiitsumoMusica.pause();
    antesMago.pause();
    duranteMago.pause();
    depoisMago.pause();
    if (typeof pararMusicasShow === "function") pararMusicasShow();   // a música do show para no estado 31
    if (HiitsumoEstado3 >= 69) trocarMusicaDino(antesAparicaoDinossauro); // o estado 69 liga a música da aparição

    // ── roda o estado salvo ──
    jogoIniciado = true;
    setTimeout(() => tickConexao2(), 600);
}

function retomarBoss3() {
    // ── limpa o que sobrou da intro, dos bosses anteriores e da conexão 2 ──
    tela.style.display = "none";
    carregar.style.display = "none";
    titulo.style.display = "none";
    fundo.style.display = "none";
    hiitsumoInicial.style.display = "none";
    cabecaIntro.style.display = "none";
    mensagem.style.display = "none";
    opcoes.style.display = "none";
    esconderOpcoes1();
    introducao.style.display = "none";
    introducao.style.pointerEvents = "none";
    mensagem2.style.pointerEvents = "auto";
    emConexao1 = false;
    magia.style.display = "none";

    document.querySelector(".linha-senha").style.opacity = "0";
    document.querySelector(".engrenagens").style.opacity = "0";
    dicasFase.style.display = "none";
    [dica1, dica2, dica3, dica4, dica5].forEach(d => d.style.display = "none");

    // engrenagens já conquistadas (boss 1 e boss 2) ficam verdes
    for (let i = 0; i < indiceEngrenagem; i++) {
        const eng = document.getElementById(`engrenagem${i}`);
        if (eng) {
            eng.src = "./src/img/engrenagem-verde.png";
            eng.classList.add("verde");
        }
    }

    // ── cena do dinossauro (mesma do estado 85 da conexão 2) ──
    bossImg.style.display = "flex";
    bossImg.src = "./src/img/boss2.gif";
    mensagem1.style.display = "flex";
    mensagem2.style.display = "none";
    mensagem2.style.maxWidth = "600px";
    cabeca1.style.display = "flex";
    Hiitsumo.src = "./src/img/hiitsumo.gif";

    somMaquina = document.getElementById("somMaquina");

    // ── músicas ──
    somFundo.pause();
    hiitsumoMusica.pause();
    antesMago.pause();
    duranteMago.pause();
    depoisMago.pause();
    if (typeof pararMusicasShow === "function") pararMusicasShow();
    // nos estados 61 e 130 o próprio tickBoss3 liga a música; no 1 ela precisa ser ligada aqui
    if (HiitsumoEstado2 === 1) trocarMusicaDino(antesAparicaoDinossauro);

    // ── roda o estado salvo ──
    jogoIniciado = true;
    window.retomadoDoSave = true;
    setTimeout(() => {
        tickBoss3();
        window.retomadoDoSave = false;
    }, 600);
}

function retomarConexao3() {
    // ── limpa o que sobrou do boss 3 (dinossauro) ──
    tela.style.display = "none";
    titulo.style.display = "none";
    carregar.style.display = "none";           // a máquina some no estado 1
    maquina.style.display = "none";
    magia.style.display = "none";
    opcoes.style.display = "none";
    esconderOpcoes1();
    mensagem1.style.display = "none";
    mensagem2.style.display = "none";
    cabeca1.style.display = "none";
    cabecaIntro.style.display = "none";
    bossImg.style.display = "none";
    emConexao1 = false;
    document.querySelector(".linha-senha").style.opacity = "0";
    document.querySelector(".engrenagens").style.opacity = "0";
    dicasFase.style.display = "none";
    [dica1, dica2, dica3, dica4, dica5].forEach(d => d.style.display = "none");

    // engrenagens já conquistadas (boss 1, 2 e 3) ficam verdes
    for (let i = 0; i < indiceEngrenagem; i++) {
        const eng = document.getElementById(`engrenagem${i}`);
        if (eng) {
            eng.src = "./src/img/engrenagem-verde.png";
            eng.classList.add("verde");
        }
    }

    // ── cena da conexão 3 (igual ao que os estados 0 a 2 deixam montado) ──
    fundo.style.display = "flex";
    fundoImg.style.display = "none";
    introducao.style.display = "flex";
    mensagem.style.display = "flex";
    mensagem.style.maxWidth = "500px";
    fundo.style.pointerEvents = "none";
    introducao.style.pointerEvents = "auto";
    mensagem.style.pointerEvents = "auto";

    // Hiitsumo: o estado 3 é que a revela (opacity 1 / visible)
    hiitsumoInicial.classList.remove("desaparecer");
    hiitsumoInicial.style.display = "flex";
    hiitsumoInicial.style.opacity = "0";
    hiitsumoInicial.style.visibility = "hidden";

    // ── músicas e sons ──
    somFundo.pause();
    hiitsumoMusica.pause();
    antesMago.pause();
    duranteMago.pause();
    depoisMago.pause();
    if (typeof pararMusicasShow === "function") pararMusicasShow();
    if (typeof pararMusicasDino === "function") pararMusicasDino();
    // o som da máquina toca em loop do estado 0 até o estado 6, que o pausa
    somMaquina = document.getElementById("somMaquina");
    somMaquina.loop = true;
    somMaquina.currentTime = 0;
    somMaquina.play();

    // ── roda o estado salvo ──
    jogoIniciado = true;
    setTimeout(() => tickConexao3(), 600);
}

function retomarConexao4() {
    // ── limpa o que sobrou do boss 4 (UNO) ──
    tela.style.display = "none";
    titulo.style.display = "none";
    carregar.style.display = "none";
    maquina.style.display = "none";
    magia.style.display = "none";
    opcoes.style.display = "none";
    esconderOpcoes1();
    mensagem1.style.display = "none";
    mensagem2.style.display = "none";
    cabeca1.style.display = "none";
    cabecaIntro.style.display = "none";
    bossImg.style.display = "none";
    Hiitsumo.style.display = "none";           // o sprite do canto fica escondido desde a conexão 3
    emConexao1 = false;
    document.querySelector(".linha-senha").style.opacity = "0";
    document.querySelector(".engrenagens").style.opacity = "0";
    dicasFase.style.display = "none";
    [dica1, dica2, dica3, dica4, dica5].forEach(d => d.style.display = "none");

    // engrenagens já conquistadas ficam verdes (3 até o minijogo; 4 depois da vitória)
    for (let i = 0; i < indiceEngrenagem; i++) {
        const eng = document.getElementById(`engrenagem${i}`);
        if (eng) {
            eng.src = "./src/img/engrenagem-verde.png";
            eng.classList.add("verde");
        }
    }

    // ── cena da conexão 4 (tela de intro com a Hiitsumo no centro) ──
    fundo.style.display = "flex";
    fundoImg.style.display = "none";
    introducao.style.display = "flex";
    mensagem.style.display = "flex";
    mensagem.style.maxWidth = "500px";
    fundo.style.pointerEvents = "none";
    introducao.style.pointerEvents = "auto";
    mensagem.style.pointerEvents = "auto";

    hiitsumoInicial.classList.remove("desaparecer");
    // do 235 ao 239 só há narração, sem a Hiitsumo na tela
    hiitsumoInicial.style.display = HiitsumoEstado3 >= 235 ? "none" : "flex";
    hiitsumoInicial.style.opacity = "1";
    hiitsumoInicial.style.visibility = "visible";

    // ── músicas ──
    somFundo.pause();
    hiitsumoMusica.pause();
    antesMago.pause();
    duranteMago.pause();
    depoisMago.pause();
    if (typeof pararMusicasShow === "function") pararMusicasShow();
    if (typeof pararMusicasDino === "function") pararMusicasDino();
    resolucaoBoa.pause();
    resolucaoBoa.currentTime = 0;
    if (HiitsumoEstado3 < 102) {
        trocarMusicaEspaco(antesEspaco);       // estados 1 a 100: "antes do espaço"
    } else if (HiitsumoEstado3 < 203) {
        trocarMusicaEspaco(duranteEspaco);     // estados 120 e 200: "durante o espaço" (para no 203)
    } else {
        pararMusicasEspaco();
    }
    if (HiitsumoEstado3 >= 209) {              // estado 239: resolução boa (começa no 209)
        resolucaoBoa.loop = true;
        resolucaoBoa.play();
    }

    // ── roda o estado salvo ──
    jogoIniciado = true;
    setTimeout(() => tickConexao4(), 600);
}

// Como a cena do final verdadeiro está em cada ponto de save (salvarEstadoSite) do final-verdadeiro.js.
// Se criar um novo salvarEstadoSite() no final, é só adicionar uma linha aqui com o número do estado.
//   fundoImg: imagem de fundo em tela cheia nesse ponto (null = tela preta)
//   hiitsumo: a Hiitsumo (sprite + cabeça) está na tela quando o estado começa
//   musica:   música que já deveria estar tocando quando o estado começa (null = nenhuma)
const CENAS_FINAL_VERDADEIRO = {
    13:  { fundoImg: null,                          hiitsumo: false, musica: null },           // depois do corte para o vazio
    81:  { fundoImg: null,                          hiitsumo: false, musica: null },           // "Mas ainda não era hora de falar com Hiitsumo"
    116: { fundoImg: "./src/img/fundo-maquina.png", hiitsumo: false, musica: duranteFinal },   // trava da máquina aberta (Glowing Snow toca desde o 95)
    181: { fundoImg: null,                          hiitsumo: true,  musica: null },           // "O que era?" (a música para neste estado)
    220: { fundoImg: null,                          hiitsumo: false, musica: null },           // "Apertar o botão" (a música da resolução começa neste estado)
    309: { fundoImg: null,                          hiitsumo: false, musica: null }            // "Você nunca se esqueceria de Hiitsumo."
};

function retomarFinalVerdadeiro() {
    const cena = CENAS_FINAL_VERDADEIRO[HiitsumoEstado4] || { fundoImg: null, hiitsumo: false, musica: null };

    // ── limpa o que sobrou da conexão 4 e do minijogo ──
    tela.style.display = "none";
    titulo.style.display = "none";
    carregar.style.display = "none";
    maquina.style.display = "none";
    magia.style.display = "none";
    opcoes.style.display = "none";
    esconderOpcoes1();
    mensagem1.style.display = "none";
    mensagem2.style.display = "none";
    cabeca1.style.display = "none";
    bossImg.style.display = "none";
    Hiitsumo.style.display = "none";           // o sprite do canto fica escondido desde a conexão 3
    emConexao1 = false;
    document.querySelector(".linha-senha").style.opacity = "0";
    document.querySelector(".engrenagens").style.opacity = "0";
    dicasFase.style.display = "none";
    [dica1, dica2, dica3, dica4, dica5].forEach(d => d.style.display = "none");

    // engrenagens já conquistadas ficam verdes
    for (let i = 0; i < indiceEngrenagem; i++) {
        const eng = document.getElementById(`engrenagem${i}`);
        if (eng) {
            eng.src = "./src/img/engrenagem-verde.png";
            eng.classList.add("verde");
        }
    }

    // ── cena do final (igual ao estado 1 do final verdadeiro: caixa de texto no meio da tela) ──
    fundo.style.display = "flex";
    fundo.style.background = "#000";           // a cena do vazio é preta (estado 12)
    if (cena.fundoImg) {
        fundoImg.src = cena.fundoImg;
        fundoImg.style.display = "flex";
    } else {
        fundoImg.style.display = "none";
    }
    introducao.style.display = "flex";
    mensagem.style.display = "flex";
    mensagem.style.maxWidth = "600px";
    fundo.style.pointerEvents = "none";
    introducao.style.pointerEvents = "auto";
    mensagem.style.pointerEvents = "auto";

    hiitsumoInicial.classList.remove("desaparecer");
    hiitsumoInicial.style.opacity = "1";
    hiitsumoInicial.style.visibility = "visible";
    hiitsumoInicial.style.display = cena.hiitsumo ? "flex" : "none";
    cabecaIntro.style.display = cena.hiitsumo ? "flex" : "none";

    // ── músicas ──
    somFundo.pause();
    hiitsumoMusica.pause();
    antesMago.pause();
    duranteMago.pause();
    depoisMago.pause();
    if (typeof pararMusicasShow === "function") pararMusicasShow();
    if (typeof pararMusicasDino === "function") pararMusicasDino();
    if (typeof pararMusicasEspaco === "function") pararMusicasEspaco();
    resolucaoBoa.pause();
    aparicaoFinal.pause();
    duranteFinal.pause();
    depoisFinal.pause();
    if (cena.musica) {
        cena.musica.loop = true;
        cena.musica.currentTime = 0;
        cena.musica.play().catch(() => { });
    }

    // ── roda o estado salvo ──
    jogoIniciado = true;
    setTimeout(() => tickFinalVerdadeiro(), 600);
}