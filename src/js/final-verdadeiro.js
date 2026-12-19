// ================================================================================================================
// FINAL VERDADEIRO  —  Após o ramo do acerto do minijogo (conexao4.js, estado 240)
// Controlado por HiitsumoEstado4
// faseAtual === 5
// ================================================================================================================

function tickFinalVerdadeiro() {

    if (HiitsumoEstado4 === 1) {
        // Monta a tela no modelo das conexões: caixa de texto no meio da tela
        mensagem1.style.display = "none";
        mensagem2.style.display = "none";
        opcoes1.style.display = "none";
        document.getElementById("opcoes").style.display = "none";
        carregar.style.display = "none";

        fundo.style.display = "flex";
        introducao.style.display = "flex";
        mensagem.style.display = "flex";
        fundo.style.pointerEvents = "none";
        introducao.style.pointerEvents = "auto";
        mensagem.style.pointerEvents = "auto";
        mensagem.style.maxWidth = "600px";

        hiitsumoInicial.style.display = "none";
        cabecaIntro.style.display = "none";

        digitarMensagemIntro("(Vocês fecham a porta e o ruído de início da máquina do tempo toca novamente.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 2) {
        digitarMensagemIntro("(Você sente a máquina se levantando do chão e girando em torno de si, em seguida, sente seu próprio corpo acelerando na mesma direção que a máquina.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 3) {
        digitarMensagemIntro("(Leva alguns segundos pra você se acostumar e se equilibrar com este modo turbo ativado.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 4) {
        digitarMensagemIntro("(Hiitsumo está sentada mexendo num painel de controle.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 5) {
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";

        digitarMensagemIntro(`Gostou desse modo mais rápido, ${nomePlayer}? Com 4 engrenagens ele já funciona.`, "falaHiitsumoIntro", "feliz");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 6) {
        digitarMensagemIntro("Talvez fosse bom eu implementar cintos de segurança…", "falaHiitsumoIntro", "normal");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 7) {
        digitarMensagemIntro("Enfim, nossa próxima parada já tá quase lá!", "falaHiitsumoIntro", "V");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 8) {
        digitarMensagemIntro("1962, Inglaterra! Época de ouro do Rock!", "falaHiitsumoIntro", "feliz");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 9) {
        digitarMensagemIntro("Ei, a gente pode ver alguns shows também, né?", "falaHiitsumoIntro", "normal");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 10) {
        digitarMensagemIntro("A gente pode pegar umas bandas famosas e ver os shows deles quando eles ainda estavam começando, assim pagamos menos e podemos dizer que conhecemos eles antes da fama! Hahaha", "falaHiitsumoIntro", "rindo");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 11) {
        digitarMensagemIntro("Pode não parecer, mas eu gosto de Rock n’ roll, não muito o heavy metal mas o Rock n’ roll das antigas é completamen-", "falaHiitsumoIntro", "feliz");

        // A fala é cortada de repente: assim que termina de digitar, a tela apaga
        HiitsumoEstado4 = 999;
        const esperaCorte = setInterval(() => {
            if (!digitando) {
                clearInterval(esperaCorte);
                setTimeout(() => { HiitsumoEstado4 = 12; tickFinalVerdadeiro(); }, 300);
            }
        }, 50);

    } else if (HiitsumoEstado4 === 12) {
        // Corte: tela preta + vários "blang" interrompidos + 3 segundos de silêncio
        resolucaoBoa.pause();
        resolucaoBoa.loop = false;

        const corte = document.createElement("div");
        corte.id = "overlayCorte";
        corte.style.cssText = "position:fixed;inset:0;background:#000;z-index:9999;";
        document.body.appendChild(corte);

        // Por baixo do corte, o fundo já fica escuro (continua assim na cena do vazio)
        fundoImg.style.display = "none";
        fundo.style.background = "#000";
        hiitsumoInicial.style.display = "none";

        [0, 450, 900, 1250].forEach(t => setTimeout(() => { blang.currentTime = 0; blang.play().catch(() => { }); }, t));

        HiitsumoEstado4 = 999; // estado de espera
        setTimeout(() => { HiitsumoEstado4 = 13; tickFinalVerdadeiro(); }, 1250 + 3000);

    } else if (HiitsumoEstado4 === 13) {
        salvarEstadoSite();
        enviarDiscord(`**@everyone O ${nomePlayer} e Hiitsumo chegaram no últimodestino!**`);
        const corte = document.getElementById("overlayCorte");
        if (corte) corte.remove();

        mensagem.style.display = "flex";
        cabecaIntro.style.display = "none";
        digitarMensagemIntro(`${nomePlayer}! ${nomePlayer}! Meu Deus, você tá bem?!`, "falaHiitsumoIntro", "sujaNormal");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 14) {
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";

        digitarMensagemIntro(`${nomePlayer}...`, "falaHiitsumoIntro", "sujaChoque");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 15) {
        digitarMensagemIntro("A… A máquina deu um… p-proble-... é….", "falaHiitsumoIntro", "sujaChoque");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 16) {
        digitarMensagemIntro("Uma turbulência e… ela… e-ela…", "falaHiitsumoIntro", "sujaChoque");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 17) {
        digitarMensagemIntro("Estamos no… destino…", "falaHiitsumoIntro", "sujaSuspiro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 18) {
        cabecaIntro.style.display = "none";
        hiitsumoInicial.style.display = "none";
        digitarMensagemIntro("(Hiitsumo te dá a mão e ajuda a levantar.)", "falaHiitsumoIntro", "sujaBracosSoltos");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 19) {
        digitarMensagemIntro("(Todos os objetos estão espalhados pela máquina. As luzes estão piscando.)", "falaHiitsumoIntro", "sujaBracosSoltos");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 20) {
        digitarMensagemIntro("(Seu corpo dói por inteiro. Hiitsumo manca até a porta.)", "falaHiitsumoIntro", "sujaBracosSoltos");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 21) {
        digitarMensagemIntro("(Ela põe a mão na porta. Hesita. E abre.)", "falaHiitsumoIntro", "sujaBracosSoltos");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 22) {
        digitarMensagemIntro("(Vocês chegaram no destino.)", "falaHiitsumoIntro", "sujaBracosSoltos");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 23) {
        digitarMensagemIntro("(Um lugar vazio e escuro, onde nada parece existir e mudar.)", "falaHiitsumoIntro", "sujaBracosSoltos");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 24) {
        digitarMensagemIntro("(Nada além de um vento distante, e a companhia de uma Hiitsumo completamente calada.)", "falaHiitsumoIntro", "sujaBracosSoltos");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 25) {
        aparicaoFinal.loop = true;
        aparicaoFinal.play();

        hiitsumoInicial.style.display = "flex";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro("...", "falaHiitsumoIntro", "sujaBracosSoltos");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 26) {
        cabecaIntro.style.display = "none";
        hiitsumoInicial.style.display = "none";
        digitarMensagemIntro("(Ela volta para o painel de controle da máquina e toca em todos os botões que pode.)", "falaHiitsumoIntro", "sujaBracosSoltos");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 27) {
        digitarMensagemIntro("(Hiitsumo programa uma viagem. As luzes dentro da máquina quase perdem toda a energia e apagam por um instante.)", "falaHiitsumoIntro", "sujaBracosSoltos");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 28) {
        digitarMensagemIntro("(Ela programa outra viagem e bate no painel de controle, que não dá nenhuma resposta.)", "falaHiitsumoIntro", "sujaBracosSoltos");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 29) {
        mensagem.style.display = "none";
        cabecaIntro.style.display = "none";
        document.getElementById("opcoes").style.display = "block";
        opcA.style.display = "block"; digitarOpcao('"Hiitsumo, já chega."', "opcaoA");
        opcB.style.display = "block"; digitarOpcao('"*ficar em silêncio*"', "opcaoB");
        opcA.onclick = () => { HiitsumoEstado4 = 30; tickFinalVerdadeiro(); };
        opcB.onclick = () => { HiitsumoEstado4 = 30; tickFinalVerdadeiro(); };

    } else if (HiitsumoEstado4 === 30) {
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("(Hiitsumo permanece em silêncio.)", "falaHiitsumoIntro", "sujaBracosSoltos");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 31) {
        digitarMensagemIntro("(Ela sai de dentro da máquina com passos curtos e pesados. Você conseguiu ver apenas que ela estava com sobrancelhas franzidas.)", "falaHiitsumoIntro", "sujaFranzida");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 32) {
        digitarMensagemIntro("(Você segue ela. Ela está movendo as engrenagens, mas não há nenhum problema com elas.)", "falaHiitsumoIntro", "sujaFranzida");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 33) {
        digitarMensagemIntro("(Ela se abaixa e verifica circuitos internos escondidos. Ela toca num cabo e recua após tomar um choque.)", "falaHiitsumoIntro", "sujaFranzida");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 34) {
        digitarMensagemIntro("(Ela chuta a parede da máquina.)", "falaHiitsumoIntro", "sujaRaiva");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 35) {
        cabecaIntro.style.display = "flex";
        hiitsumoInicial.style.display = "flex";
        digitarMensagemIntro("Que tal funcionar agora, bonitona?", "falaHiitsumoIntro", "sujaRaiva");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 36) {
        digitarMensagemIntro("Onde foi que eu errei agora!? Onde foi?!", "falaHiitsumoIntro", "sujaRaiva");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 37) {
        digitarMensagemIntro("Ou é só mais um teste? Deve ter alguma coisa, algum detalhezinho de nada que eu tô perdendo, a solução sempre tá nos pequenos detalhes…", "falaHiitsumoIntro", "sujaAngustiada");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 38) {
        digitarMensagemIntro("Eu só preciso de um estímulo, de alguma coisa para pensar. É isso, sim, é isso. Meu pai sempre dizia isso.", "falaHiitsumoIntro", "sujaFranzida");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 39) {
        digitarMensagemIntro(`Eu posso consertar qualquer coisa, você não acha, ${nomePlayer}?... Ou dessa vez…`, "falaHiitsumoIntro", "sujaAngustiada");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 40) {
        digitarMensagemIntro("Não. Eu não posso. Não adianta mais. Eu tô cansada. Eu não quero mais consertar nada. Eu já passei do meu limite, já chega.", "falaHiitsumoIntro", "sujaAngustiada");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 41) {
        digitarMensagemIntro(`Muito, muito cansada, ${nomePlayer}.`, "falaHiitsumoIntro", "sujaAngustiada");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 42) {
        digitarMensagemIntro("E olha… Hahaha…", "falaHiitsumoIntro", "sujaRindo");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 43) {
        digitarMensagemIntro("HAHAHAHAHAHA ficou tudo muito claro pra mim agora.", "falaHiitsumoIntro", "sujaRindo");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 44) {
        digitarMensagemIntro("O meu pai! Ele sabia que nem eu podia consertar ela! Foi por isso que ele deixou eu e a minha mãe de uma vez!", "falaHiitsumoIntro", "sujaRindo");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 45) {
        digitarMensagemIntro("O casamento é terrível e a filha uma inútil! Quem não cairia fora dessa?!", "falaHiitsumoIntro", "sujaRindo");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 46) {
        cabecaIntro.style.display = "none";
        hiitsumoInicial.style.display = "none";
        digitarMensagemIntro("(Hiitsumo dá um chute na máquina. E outro. E continuou chutando a máquina até cair no chão.)", "falaHiitsumoIntro", "sujaRaiva");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 47) {
        cabecaIntro.style.display = "flex";
        hiitsumoInicial.style.display = "flex";
        digitarMensagemIntro("Ele sabia que ninguém podia consertar ela.", "falaHiitsumoIntro", "sujaChorando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 48) {
        digitarMensagemIntro("Não adianta tentar. Acabou. Desde o começo isso tudo não passou de um sonho perdido.", "falaHiitsumoIntro", "sujaChorando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 49) {
        digitarMensagemIntro("Meu pai viu que isso ia acabar assim muito antes de mim. Mas eu pensei que eu podia consertar ela…", "falaHiitsumoIntro", "sujaChorando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 50) {
        digitarMensagemIntro("Se eu consertasse ela, eu teria uma chance. Se eu consertasse ela, eles não teriam se separado. Eu poderia tentar quantas vezes eu precisasse. Eu teria todo o tempo do mundo pra isso.", "falaHiitsumoIntro", "sujaChorando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 51) {
        digitarMensagemIntro("Meus últimos cinco anos não serviram de nada. Acabou mesmo.", "falaHiitsumoIntro", "sujaChorando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 52) {
        hiitsumoInicial.style.display = "flex";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro("Eu só perdi meu tempo… e tudo vai acabar assim…", "falaHiitsumoIntro", "sujaChorando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 53) {
        hiitsumoInicial.style.display = "none";
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("... (Hiitsumo se levanta e limpa as lágrimas)", "falaHiitsumoIntro", "sujaChorando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 54) {
        hiitsumoInicial.style.display = "flex";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro(`Me deixa aqui, ${nomePlayer}, vá descansar e eu… dou conta das coisas…`, "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;
    } else if (HiitsumoEstado4 === 55) {
        digitarMensagemIntro("Só… me deixa aqui, por favor…", "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 56) {
        digitarMensagemIntro("E… me desculpa, por tudo. Me desculpa mesmo.", "falaHiitsumoIntro", "sujaChoque");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 57) {
        digitarMensagemIntro("Mas sério, não vem atrás de mim agora.", "falaHiitsumoIntro", "sujaChoque");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 58) {
        digitarMensagemIntro("Me desculpa.", "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 59) {
        digitarMensagemIntro("...", "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 60) {
        mensagem.style.display = "none";
        cabecaIntro.style.display = "none";
        document.getElementById("opcoes").style.display = "block";

        opcA.style.display = "block"; digitarOpcao('"*Esperar*"', "opcaoA");
        opcB.style.display = "block"; digitarOpcao('"*Ir atrás dela*"', "opcaoB");

        opcA.onclick = () => { HiitsumoEstado4 = 64; tickFinalVerdadeiro(); };
        opcB.onclick = () => { HiitsumoEstado4 = 61; tickFinalVerdadeiro(); };

    } else if (HiitsumoEstado4 === 61) {
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        hiitsumoInicial.style.display = "none";
        digitarMensagemIntro("(Hiitsumo balança a cabeça negativamente.)", "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 62) {
        digitarMensagemIntro("(Ela estende a palma da mão como um bloqueio.)", "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 63) {
        digitarMensagemIntro("(Você sente que é o certo respeitá-la e deixá-la sozinha.)", "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 64) {
        hiitsumoInicial.style.display = "none";
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("(Você vai até a porta da máquina do tempo, deslizando suas costas pela parede até se sentar no chão.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 65) {
        digitarMensagemIntro("(Seu pescoço inclina e você fita o grande limbo acima de você. E em todas as direções.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 66) {
        digitarMensagemIntro("(Você se sente muito pequeno.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 67) {
        digitarMensagemIntro("(Tem um vento muito distante. E um choro contido, angustiado e doloroso. A pessoa estava quase sem ar, mas se esforçava para conter o choro ainda mais.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 68) {
        digitarMensagemIntro("(Estava sufocando, se afogando em suas próprias lamentações.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 69) {
        digitarMensagemIntro("(Você se pergunta se compartilha da mesma melancolia.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 70) {
        mensagem.style.display = "none";
        document.getElementById("opcoes").style.display = "block";

        opcA.style.display = "block"; digitarOpcao('"Sim."', "opcaoA");
        opcB.style.display = "block"; digitarOpcao('"Não."', "opcaoB");

        opcA.onclick = () => { HiitsumoEstado4 = 71; tickFinalVerdadeiro(); };
        opcB.onclick = () => { HiitsumoEstado4 = 79; tickFinalVerdadeiro(); };

    } else if (HiitsumoEstado4 === 71) {
        enviarDiscord(`**@everyone O ${nomePlayer} e Hiitsumo compartilharam da mesma melancolia.**`);
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("(É claro que sim. Afinal, vocês têm muito em comum.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 72) {
        digitarMensagemIntro("(Pelo menos as dores, elas podiam estar vestidas de tragédias diferentes, mas eram muito parecidas com as que doem no seu coração.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 73) {
        digitarMensagemIntro("(Tomado por estes sentimentos, você poderia derramar lágrimas por Hiitsumo. Ou pelo menos por si mesmo.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 74) {
        mensagem.style.display = "none";
        document.getElementById("opcoes").style.display = "block";

        opcA.style.display = "block"; digitarOpcao('"Lamentar."', "opcaoA");
        opcB.style.display = "block"; digitarOpcao('"Resistir."', "opcaoB");

        opcA.onclick = () => { HiitsumoEstado4 = 75; tickFinalVerdadeiro(); };
        opcB.onclick = () => { HiitsumoEstado4 = 77; tickFinalVerdadeiro(); };

    } else if (HiitsumoEstado4 === 75) {
        enviarDiscord(`**@everyone O ${nomePlayer} lamentou junto com Hiitsumo.**`);
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("(Vocês não estavam muito longe um do outro, talvez Hiitsumo quisesse ficar sozinha. Mas esta lamentação quieta, se fosse escutada, não seria esquecida por ela.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 76) {
        digitarMensagemIntro("(Há muito mais do que você poderia comunicar com uma simples lamentação.)", "falaHiitsumoIntro");
        HiitsumoEstado4 = 80; // pula as respostas das outras opções

    } else if (HiitsumoEstado4 === 77) {
        enviarDiscord(`**@everyone O ${nomePlayer} resistiu junto com Hiitsumo.**`);
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("(Exige muita força em ser sincero consigo mesmo, em não querer derramar lágrimas e assim fazer.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 78) {
        digitarMensagemIntro("(Mas seu coração não lamenta, ou apenas resiste?)", "falaHiitsumoIntro");
        HiitsumoEstado4 = 80;

    } else if (HiitsumoEstado4 === 79) {
        enviarDiscord(`**@everyone O ${nomePlayer} não compartilhou da mesma melancolia que Hiitsumo.**`);
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("(É claro. Afinal, você não tem muito em comum com ela.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 80) {
        // A música de aparição começa a sumir
        const volInicial = aparicaoFinal.volume;
        const fade = setInterval(() => {
            if (aparicaoFinal.volume > 0.05) {
                aparicaoFinal.volume = Math.max(0, aparicaoFinal.volume - 0.05);
            } else {
                clearInterval(fade);
                aparicaoFinal.pause();
                aparicaoFinal.volume = volInicial;
            }
        }, 200);

        digitarMensagemIntro("(Eventualmente, você voltou a escutar apenas o vento distante.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 81) {
        salvarEstadoSite();
        hiitsumoInicial.style.display = "none";
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(Mas ainda não era hora de falar com Hiitsumo.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 82) {
        digitarMensagemIntro("(Longe, no vasto vazio, algo chama a sua atenção.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 83) {
        // Sprite da máquina do tempo, bem pequeno, ao longe
        const maquinaLonge = document.createElement("img");
        maquinaLonge.id = "maquinaLonge";
        maquinaLonge.src = "./src/img/maquina-longe.png";
        maquinaLonge.style.cssText = "position:fixed;left:50%;top:45%;width:80px;transform:translate(-50%,-50%);image-rendering:pixelated;";
        fundo.appendChild(maquinaLonge);

        digitarMensagemIntro("(Você se levanta, coça os próprios olhos e observa com atenção.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 84) {
        digitarMensagemIntro("(Você mal consegue ouvir os próprios passos, é como se o chão embaixo de você não existisse.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 85) {
        digitarMensagemIntro("(E você anda, porque em algum lugar dentro do seu peito você sabia que tinha que ir.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 86) {
        const maquinaLonge = document.getElementById("maquinaLonge");
        if (maquinaLonge) maquinaLonge.remove();

        // IMAGEM EM TELA CHEIA (fundo): fundo-maquina.webp
        fundo.style.display = "flex";
        fundoImg.src = "./src/img/maquina-do-tempo-copia.gif";
        fundoImg.style.display = "flex";

        digitarMensagemIntro("(É uma máquina do tempo idêntica a de Hiitsumo.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 87) {
        digitarMensagemIntro("(Tem uma engrenagem novíssima e brilhante acoplada a ela.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 88) {
        mensagem.style.display = "none";
        document.getElementById("opcoes").style.display = "block";

        opcA.style.display = "block"; digitarOpcao('"Remover a engrenagem"', "opcaoA");
        opcB.style.display = "block"; digitarOpcao('"Entrar na máquina."', "opcaoB");

        opcA.onclick = () => { HiitsumoEstado4 = 89; tickFinalVerdadeiro(); };
        opcB.onclick = () => { HiitsumoEstado4 = 94; tickFinalVerdadeiro(); };

    } else if (HiitsumoEstado4 === 89) {
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("(Você puxa a engrenagem com força. Não teve efeito nenhum.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 90) {
        digitarMensagemIntro("(Parece que tem uma trava de segurança.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 91) {
        digitarMensagemIntro("(Você puxa ela mais uma vez, por precaução.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 92) {
        digitarMensagemIntro("(A porta abre repentinamente.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 93) {
        digitarMensagemIntro("(Só lhe resta entrar na máquina e explorar.)", "falaHiitsumoIntro");
        HiitsumoEstado4 = 95; // pula a outra opção

    } else if (HiitsumoEstado4 === 94) {
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("(Você põe a mão na porta. Ela abre com o comando.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 95) {
        duranteFinal.loop = true;   // Glowing Snow
        duranteFinal.play();

        fundo.style.display = "flex";
        fundoImg.src = "./src/img/fundo-maquina.png";
        fundoImg.style.display = "flex";

        digitarMensagemIntro("(É realmente a mesma máquina do tempo que você conhece.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;
    } else if (HiitsumoEstado4 === 96) {
        digitarMensagemIntro("(Você vê cinco medalhas, indo da 123º até a 127º edição, sendo a da 123º edição do primeiro lugar e todo o resto são medalhas de prata.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;
    } else if (HiitsumoEstado4 === 97) {
        // IMAGEM EM TELA CHEIA (fundo): diario.webp
        fundo.style.display = "flex";
        fundoImg.src = "./src/img/diario.webp";
        fundoImg.style.display = "flex";

        digitarMensagemIntro("(Tem um caderno aberto em cima da mesa.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 98) {
        digitarMensagemIntro("(Sem pensar muito, você se encontra lendo ele.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 99) {
        // TEXTO DO DIÁRIO — caixa grande (70% da tela), fundo escurecido e desfocado
        mensagem.style.display = "none";
        abrirDiario();
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 100) {
        // Fecha o diário e pergunta se continua lendo
        fecharDiario();
        mensagem.style.display = "flex";
        digitarMensagemIntro("(Continuar lendo?)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 101) {
        mensagem.style.display = "none";
        document.getElementById("opcoes").style.display = "block";
        opcA.style.display = "block"; digitarOpcao('"Sim."', "opcaoA");
        opcB.style.display = "block"; digitarOpcao('"Não."', "opcaoB");
        opcA.onclick = () => { HiitsumoEstado4 = 102; tickFinalVerdadeiro(); };
        opcB.onclick = () => { HiitsumoEstado4 = 106; tickFinalVerdadeiro(); };

    } else if (HiitsumoEstado4 === 102) {
        enviarDiscord(`**@everyone O ${nomePlayer} decidiu ler o diário de Hiitsumo.**`);
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("(Nas últimas duas páginas estava escrito:)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 103) {
        // 1ª página extra: 23 e 24 de Agosto de 2306
        mensagem.style.display = "none";
        abrirDiario(DIARIO_TEXTO_2);
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 104) {
        // "Muda a página": 25 de Agosto e 4 de setembro de 2306
        mudarPaginaDiario(DIARIO_TEXTO_3);
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 105) {
        fecharDiario();
        mensagem.style.display = "flex";
        digitarMensagemIntro("(Parece que isso é tudo. Não há motivo para bisbilhotar mais.)", "falaHiitsumoIntro");
        HiitsumoEstado4 = 107; // pula a resposta da outra opção

    } else if (HiitsumoEstado4 === 106) {
        enviarDiscord(`**@everyone O ${nomePlayer} decidiu não ler o diário de Hiitsumo.**`);
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("(Você decide manter a privacidade dela e não ler o diário.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 107) {
        // O diário sai de cena: volta o fundo da máquina
        fundoImg.src = "./src/img/fundo-maquina.png";
        fundoImg.style.display = "flex";

        digitarMensagemIntro("(Você continua explorando e procurando algo útil. Até que encontra uma trava eletrônica com um painel de senha.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 108) {
        digitarMensagemIntro("(É a trava eletrônica das engrenagens.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 109) {
        digitarMensagemIntro("(Ao lado do painel, tem três frases:)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 110) {
        digitarMensagemIntro("(“A minha favorita, a que mais me faz rir.”)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 111) {
        digitarMensagemIntro("(“O meu Hobby, uma coisa que quero trabalhar com.”)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 112) {
        digitarMensagemIntro("(“O inventor que mais admiro”)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;
    
    } else if (HiitsumoEstado4 === 113) {
        // Aparece a caixa de texto da primeira senha
        digitarMensagemIntro("Insira a primeira senha.", "falaHiitsumoIntro");
        mostrarCampoSenha(["Graciane", "graciane"], () => { HiitsumoEstado4 = 114; tickFinalVerdadeiro(); });
        HiitsumoEstado4 = 999; // espera a senha ser digitada

    } else if (HiitsumoEstado4 === 114) {
        digitarMensagemIntro("Insira segunda senha.", "falaHiitsumoIntro");
        mostrarCampoSenha(["Brinquedo", "Brinquedos", "brinquedo", "brinquedos"], () => { HiitsumoEstado4 = 115; tickFinalVerdadeiro(); });
        HiitsumoEstado4 = 999;

    } else if (HiitsumoEstado4 === 115) {
        digitarMensagemIntro("Insira terceira senha.", "falaHiitsumoIntro");
        mostrarCampoSenha(["Pai", "pai", "Papai", "papai"], () => { HiitsumoEstado4 = 116; tickFinalVerdadeiro(); });
        HiitsumoEstado4 = 999;

    } else if (HiitsumoEstado4 === 116) {
        salvarEstadoSite();
        enviarDiscord(`**@everyone O ${nomePlayer} conseguiu abrir a trava eletrônica das engrenagens das perguntas da Hiitsumo.**`);
        digitarMensagemIntro("(A engrenagem se moveu.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 117) {
        digitarMensagemIntro("(Você vai até a porta e olha para o interior da máquina do tempo uma vez.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 118) {
        // IMAGEM EM TELA CHEIA: panfleto.png ("Hiitsumo Will do it")
        fundoImg.src = "./src/img/panfleto.png";
        fundoImg.style.display = "flex";
        digitarMensagemIntro("(Seus olhos grudam no panfleto colado na parede de Hiitsumo. Você sente algo.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 119) {
        digitarMensagemIntro("(Você sente algo no seu estômago e sente algo apertar seu coração)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 120) {
        // última mensagem com o panfleto na tela; na próxima ele some
        digitarMensagemIntro("(Você precisa ir.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 121) {
        // O panfleto some: volta o fundo da máquina
        fundoImg.style.display = "none";
        fundo.style.background = "#000";
        digitarMensagemIntro("(Você estende as mãos e com um giro suave, a engrenagem dourada é removida da máquina do tempo.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 122) {
        document.querySelector(".engrenagens").style.opacity = "1";
        atualizarEngrenagem();
        digitarMensagemIntro("(Você adquire a quinta engrenagem.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 123) {
        document.querySelector(".engrenagens").style.opacity = "0";
        digitarMensagemIntro("(Mas não tem nada que você possa fazer com a engrenagem. Você não pode consertar a máquina do tempo.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 124) {
        digitarMensagemIntro("(Tem algo que você pode fazer nesta situação agoniante?)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 125) {
        digitarMensagemIntro("(Tem algo que você poderia fazer por Hiitsumo?)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 126) {
        mensagem.style.display = "none";
        cabecaIntro.style.display = "none";
        document.getElementById("opcoes").style.display = "block";
        opcA.style.display = "block"; digitarOpcao('"Sim."', "opcaoA");
        opcB.style.display = "block"; digitarOpcao('"Não."', "opcaoB");
        opcA.onclick = () => { HiitsumoEstado4 = 127; tickFinalVerdadeiro(); };
        opcB.onclick = () => { HiitsumoEstado4 = 127; tickFinalVerdadeiro(); };

    } else if (HiitsumoEstado4 === 127) {
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("(Mesmo impotente, você sabe claramente que essa história, a história dessa engrenagem que pesa tanto em suas mãos. A história da máquina do tempo que ninguém pode consertar.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 128) {
        digitarMensagemIntro("(A história toda é sobre ela.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 129) {
        digitarMensagemIntro("(Você precisa ir.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 130) {
        mensagem.style.display = "none";
        cabecaIntro.style.display = "none";
        document.getElementById("opcoes").style.display = "block";
        opcA.style.display = "block"; digitarOpcao('"*Falar com Hiitsumo*"', "opcaoA");
        opcB.style.display = "block"; digitarOpcao('"..."', "opcaoB");
        opcA.onclick = () => { HiitsumoEstado4 = 131; tickFinalVerdadeiro(); };
        opcB.onclick = () => { HiitsumoEstado4 = 130; tickFinalVerdadeiro(); };

    } else if (HiitsumoEstado4 === 131) {
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        // Volta ao vazio: fundo preto
        fundoImg.style.display = "none";
        fundo.style.background = "#000";
        digitarMensagemIntro("(Apesar de tão pequeno e impotente no grande limbo. Por um momento, você sente que fez uma grande escolha.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 132) {
        digitarMensagemIntro("(Após passar pelo caminho, você chega ao encontro de Hiitsumo.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 133) {
        digitarMensagemIntro("(Ela está sentada no chão, abraçando a própria perna e com a cara afundada no joelho)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 134) {
        mensagem.style.display = "none";
        cabecaIntro.style.display = "none";
        document.getElementById("opcoes").style.display = "block";
        opcA.style.display = "block"; digitarOpcao('"Hiitsumo!"', "opcaoA");
        opcB.style.display = "block"; digitarOpcao('"..."', "opcaoB");
        opcA.onclick = () => { HiitsumoEstado4 = 135; tickFinalVerdadeiro(); };
        opcB.onclick = () => { HiitsumoEstado4 = 136; tickFinalVerdadeiro(); };

    } else if (HiitsumoEstado4 === 135) {
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("(Ela levanta a cabeça devagar e olha para você.)", "falaHiitsumoIntro");
        HiitsumoEstado4 = 138;

    } else if (HiitsumoEstado4 === 136) {
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("(Você espera uma reação dela, mas parece que ela está tentando te ignorar.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 137) {
        digitarMensagemIntro("(Mas, não leva muito tempo para ela levantar a cabeça e olhar para você.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 138) {
        digitarMensagemIntro("(A expressão dela se abre em surpresa, porém, ela torna a falar em sussurros e com um semblante cansado.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 139) {
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro(`${nomePlayer}... onde você…`, "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 140) {
        digitarMensagemIntro("...", "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 141) {
        hiitsumoInicial.style.display = "none";
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(Ela se levanta e você entrega a engrenagem para ela. Ela quase cai da mão dela quando você entrega, mas ela não reage.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 142) {
        digitarMensagemIntro("(Hiitsumo anda sem olhar para frente, encarando a engrenagem e observando o próprio reflexo na superfície polida.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 143) {
        digitarMensagemIntro("(Ela vai até a porta da máquina do tempo e se abaixa para acoplar a engrenagem. As mãos de Hiitsumo tremem um pouco.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 144) {
        digitarMensagemIntro("(Ela olha de volta as outras quatro engrenagens, o molde da quinta e respira fundo. As mãos dela param de tremer.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 145) {
        digitarMensagemIntro("(Click. Hiitsumo encaixa a última engrenagem.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 146) {
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro(`... sabe, ${nomePlayer}... eu acho que ela tem um problema no sistema de aceleração… tem um ruído que não tinha antes…`, "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 147) {
        digitarMensagemIntro("... não, na verdade, eu já escutei esse sim. É na bateria, ela vai desligar em um minuto…", "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 148) {
        digitarMensagemIntro("...", "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 149) {
        digitarMensagemIntro("... Ela está completa… com as 5… ", "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 150) {
        digitarMensagemIntro("Parece uma casinha.", "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 151) {
        digitarMensagemIntro("... preciso te perguntar…", "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 152) {
        digitarMensagemIntro("... Onde você… achou aquela engrenagem?...", "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 153) {
        hiitsumoInicial.style.display = "none";
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(Você explica tudo que aconteceu para Hiitsumo em detalhes.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 154) {
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro("... Entendi.", "falaHiitsumoIntro", "sujaPensando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 155) {
        digitarMensagemIntro("Em algum momento, a máquina deve ter começado uma viagem sozinha, e veio pra cá e depois voltou pra minha oficina.", "falaHiitsumoIntro", "sujaPensando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 156) {
        digitarMensagemIntro("Ela ficou aqui, e em algum momento vai voltar pra minha casa…", "falaHiitsumoIntro", "sujaPensando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 157) {
        digitarMensagemIntro("Não me lembro de alguma vez ela ter voltado sem uma engrenagem, que estranho.", "falaHiitsumoIntro", "sujaPensando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 158) {
        digitarMensagemIntro("...", "falaHiitsumoIntro", "sujaSuspiro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 159) {
        digitarMensagemIntro("Desculpa, tô aqui falando de tudo isso enquanto você deve estar querendo só voltar pra casa.", "falaHiitsumoIntro", "sujaNormal");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 160) {
        digitarMensagemIntro("Mas eu…", "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 161) {
        mensagem.style.display = "none";
        cabecaIntro.style.display = "none";
        document.getElementById("opcoes").style.display = "block";
        opcA.style.display = "block"; digitarOpcao('"Você pode falar comigo, Hiitsumo."', "opcaoA");
        opcB.style.display = "none";
        opcA.onclick = () => { HiitsumoEstado4 = 162; tickFinalVerdadeiro(); };

    } else if (HiitsumoEstado4 === 162) {
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        hiitsumoInicial.style.display = "none";
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(Hiitsumo balança a cabeça como um agradecimento, mas ainda não olha pra você diretamente.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 163) {
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro("Eu já estou a uns dias presa aqui. Fazendo várias viagens no tempo em busca dessas engrenagens.", "falaHiitsumoIntro", "sujaEmpatica");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 164) {
        digitarMensagemIntro("Mas eu não senti saudade nenhuma de casa. Eu não planejava voltar pro presente.", "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 165) {
        digitarMensagemIntro("Eu disse tudo aquilo sobre o meu pai e sobre poder tentar de novo e de novo até que a família estivesse reunida, mas eu tava com medo de voltar.", "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 166) {
        digitarMensagemIntro("E eu ainda tô com medo. Eu não sei se eu poderia fazer tudo voltar a ser como era. Mesmo se eu tentasse.", "falaHiitsumoIntro", "sujaAngustiada");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 167) {
        digitarMensagemIntro("Eu não posso voltar. Eu não quero voltar de verdade.", "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 168) {
        digitarMensagemIntro("Eu não quero tentar de novo. Eu queria mesmo é que… se eu voltasse, tudo estivesse como eu sempre quis.", "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 169) {
        digitarMensagemIntro("Eu queria todo aquele tratamento especial depois que eu ganhei aquela medalha de ouro. Quando eu entrei na faculdade aos 14 anos. Quando eu era o “orgulho do pai”.", "falaHiitsumoIntro", "sujaFranzida");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 170) {
        digitarMensagemIntro("É patético.", "falaHiitsumoIntro", "sujaFranzida");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 171) {
        digitarMensagemIntro("Eu tenho maturidade o suficiente pra saber que isso é patético, e eu também sei que não vai ser assim quando eu voltar.", "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 172) {
        digitarMensagemIntro("Na verdade, não sei o que eu faria nem SE FOSSE do jeito que eu quero.", "falaHiitsumoIntro", "sujaBeicinhoNormal");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 173) {
        digitarMensagemIntro("Eu fiquei na expectativa que no dia que a máquina do tempo fosse consertada, eu saberia o que fazer, mas olha só pra mim, ainda sou aquela garotinha cheia de medo.", "falaHiitsumoIntro", "sujaTriste");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 174) {
        digitarMensagemIntro(`... Eu preciso voltar, ${nomePlayer}, e você também, ${nomePlayer}.`, "falaHiitsumoIntro", "sujaEmpatica");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 175) {
        digitarMensagemIntro("Não sei como… mas precisamos…", "falaHiitsumoIntro", "sujaEmpatica");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 176) {
        digitarMensagemIntro("Você sabe alguma coisa de elétrica ou de mecatrônica? Você não quer ver onde estão os principais problemas da máquina?…", "falaHiitsumoIntro", "sujaBeicinhoNormal");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 177) {
        digitarMensagemIntro("É, eu acho que não.", "falaHiitsumoIntro", "sujaFeliz");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 178) {
        digitarMensagemIntro("Achei que você iria querer pelo menos olhar e tentar resolver, sabe, vai que você tem um dom escondido.", "falaHiitsumoIntro", "sujaRindo");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 179) {
        digitarMensagemIntro("... Eu sinto que não tô deixando você falar, né?", "falaHiitsumoIntro", "sujaEmpatica");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 180) {
        digitarMensagemIntro("Quando você chegou com a engrenagem parecia que tinha algo pra me falar. Mas eu te cortei antes disso, ou não dei a abertura pra você falar.", "falaHiitsumoIntro", "sujaNormal");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 181) {
        salvarEstadoSite();
        duranteFinal.loop = false;   // Glowing Snow
        duranteFinal.pause();

        digitarMensagemIntro("O que era?", "falaHiitsumoIntro", "sujaNormal");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 182) {
        mensagem.style.display = "none";
        cabecaIntro.style.display = "none";
        document.getElementById("opcoes").style.display = "block";
        opcA.style.display = "block"; digitarOpcao('"Hiitsumo will do it! Eu confio!"', "opcaoA");
        opcB.style.display = "block"; digitarOpcao('"Não era nada demais."', "opcaoB");
        opcA.onclick = () => { HiitsumoEstado4 = 186; tickFinalVerdadeiro(); };
        opcB.onclick = () => { HiitsumoEstado4 = 183; tickFinalVerdadeiro(); };

    } else if (HiitsumoEstado4 === 183) {
        enviarDiscord(`**@everyone O ${nomePlayer} disse que não era nada demais.**`);
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro("... Tá legal então.", "falaHiitsumoIntro", "sujaFeliz");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 184) {
        digitarMensagemIntro("Acho que está nas minhas mãos agora…", "falaHiitsumoIntro", "sujaNormal");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 185) {
        digitarMensagemIntro("Pra falar a verdade, eu tenho uma ideia de como levar a gente de volta. Mas vou precisar que você confie em mim.", "falaHiitsumoIntro", "sujaNormal");
        HiitsumoEstado4 = 192;

    } else if (HiitsumoEstado4 === 186) {
        enviarDiscord(`**@everyone O ${nomePlayer} disse que confiava em Hiitsumo.**`);
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro("pfft.... hahahahaha!", "falaHiitsumoIntro", "sujaRindo");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 187) {
        digitarMensagemIntro("É daquele panfleto? Nunca pensei que alguém ia falar isso pra tentar me motivar.", "falaHiitsumoIntro", "sujaRindo");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 188) {
        digitarMensagemIntro("Posso considerar que você é um dos meus clientes? Se esse for o caso, não posso te decepcionar.", "falaHiitsumoIntro", "sujaEmpatica");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 189) {
        digitarMensagemIntro("Eu, a maior inventora, engenheira e cientista do século XXIV! I, HIITSUMO, WILL DO IT!", "falaHiitsumoIntro", "sujaV");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 190) {
        digitarMensagemIntro("Gostou? HAHAHAHA meu Deus, que brega!", "falaHiitsumoIntro", "sujaRindo");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 191) {
        digitarMensagemIntro("Vamos lá!", "falaHiitsumoIntro", "sujaFeliz");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 192) {
        hiitsumoInicial.style.display = "none";
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(Mais uma vez, você vê aquele sorriso raro de Hiitsumo.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 193) {
        digitarMensagemIntro("(Ela sabe que você confia nela, falando muito ou pouco, ela sabe disso. E você se pergunta o porque isso parecia importar tanto pra ela.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 194) {
        digitarMensagemIntro("(Ela pega a caixa de ferramentas e faz ajustes na fiação da máquina, trabalhando com mais afinco do que antes. Como quem já sabe exatamente a solução de um problema e só precisa executá-la.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 195) {
        digitarMensagemIntro("(Ela instala um pequeno painel do lado de fora da máquina.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 196) {
        digitarMensagemIntro("(E logo depois ela volta pro painel. Você acompanha ela.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 197) {
        digitarMensagemIntro("(Ela reajusta as configurações e programa as próximas viagens no tempo. Mas não inicia a viagem ainda.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 198) {
        digitarMensagemIntro("(Hiitsumo olha para você.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 199) {
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro("Eu gostaria que você clicasse no “começar” quando for a hora.", "falaHiitsumoIntro", "sujaFeliz");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 200) {
        digitarMensagemIntro("... É um pouco estranho, eu sinto que já te conheço há muito tempo. Bem, pelo menos, você é a pessoa que eu mais conversei nesses últimos… meses?", "falaHiitsumoIntro", "sujaPensando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 201) {
        digitarMensagemIntro("Eu também extravasei tudo que eu tava pensando quando você apareceu. Tipo, eu já tava falando sozinha, então foi ótimo!", "falaHiitsumoIntro", "sujaMao");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 202) {
        digitarMensagemIntro("Pensando bem… eu tenho que pedir desculpa pra algumas pessoas que eu… evitei ao máximo a um tempo atrás, e que eu fui bem rude com elas…", "falaHiitsumoIntro", "sujaBeicinho");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 203) {
        digitarMensagemIntro("Você não chegou a ver tudo de mim, ainda tem bastante coisa que eu poderia te contar… na verdade, tem coisa que eu PREFIRO que você não saiba!", "falaHiitsumoIntro", "sujaPensando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 204) {
        digitarMensagemIntro("E tem bastante coisa que eu ainda não sei de você…", "falaHiitsumoIntro", "sujaNormal");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 205) {
        digitarMensagemIntro("Bem, se você fosse uma pessoa ruim, acho que isso já teria transparecido, então pode se considerar Hiitsumo aprovado!", "falaHiitsumoIntro", "sujaV");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 206) {
        digitarMensagemIntro(`Sem piadas agora, eu quero te agradecer, ${nomePlayer}. É um pouco difícil de explicar em detalhes, mas…`, "falaHiitsumoIntro", "sujaCorada");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 207) {
        digitarMensagemIntro("Se você não estivesse aqui, eu acho que não ia tentar de novo tão cedo.", "falaHiitsumoIntro", "sujaCorada");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 208) {
        digitarMensagemIntro(`Obrigada, ${nomePlayer}`, "falaHiitsumoIntro", "sujaFeliz");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 209) {
        mensagem.style.display = "none";
        cabecaIntro.style.display = "none";
        document.getElementById("opcoes").style.display = "block";
        opcA.style.display = "block"; digitarOpcao('"Não foi nada."', "opcaoA");
        opcB.style.display = "block"; digitarOpcao('"*Abraçar Hiitsumo.*"', "opcaoB");
        opcA.onclick = () => { HiitsumoEstado4 = 214; tickFinalVerdadeiro(); };
        opcB.onclick = () => { HiitsumoEstado4 = 210; tickFinalVerdadeiro(); };

    } else if (HiitsumoEstado4 === 210) {
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        hiitsumoInicial.style.display = "none";
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(Hiitsumo te abraça de volta mais forte ainda.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 211) {
        digitarMensagemIntro("(Você sente ela relaxar um pouco.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 212) {
        digitarMensagemIntro("(Quando vocês se afastam, ela apenas sussura.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 213) {
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro("Obrigada mesmo…", "falaHiitsumoIntro", "sujaEmpatica");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 214) {
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro("Bem… agora sobre nossa situação:", "falaHiitsumoIntro", "sujaNormal");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 215) {
        digitarMensagemIntro("Eu não posso controlar o tempo. É verdade, essa máquina é muito limitada.", "falaHiitsumoIntro", "sujaFeliz");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 216) {
        digitarMensagemIntro("Por isso, ao invés de nós trabalharmos nela até que ela possa ir pra qualquer lugar...", "falaHiitsumoIntro", "sujaPensando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 217) {
        digitarMensagemIntro("Nós vamos fazer ELA trabalhar até que nós possamos ir pra qualquer lugar.", "falaHiitsumoIntro", "sujaNerd");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 218) {
        digitarMensagemIntro(`Faça as honras, ${nomePlayer}!`, "falaHiitsumoIntro", "sujaBracoEsticado");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 219) {
        mensagem.style.display = "none";
        cabecaIntro.style.display = "none";
        document.getElementById("opcoes").style.display = "block";
        opcA.style.display = "block"; digitarOpcao('"*Apertar o botão.*"', "opcaoA");
        opcB.style.display = "none";
        opcA.onclick = () => { HiitsumoEstado4 = 220; tickFinalVerdadeiro(); };

    } else if (HiitsumoEstado4 === 220) {
        salvarEstadoSite();
        depoisFinal.loop = true;   // doopes - some day, that place in time
        depoisFinal.play();
        depoisFinal.volume = 0.1;
        somFundo.pause();
        // COMEÇA MÚSICA RESOLUÇÃO (doopes - some day, that place in time) - VER QUAL MUSICA DEVE TOCAR DEPOIS
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        hiitsumoInicial.style.display = "none";
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(O ruído de ativação da máquina toca mais uma vez.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 221) {
        digitarMensagemIntro("(Dessa vez, a luz azul do monitor brilha sobre você como um holofote. Você não se sente tão pequeno, pelo contrário.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 222) {
        digitarMensagemIntro("(Era exatamente ali que você precisava estar.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 223) {
        digitarMensagemIntro("(Hiitsumo toca no seu ombro e puxa você para a porta.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 224) {
        digitarMensagemIntro("(Tem pequenas luzes azuis no céu, aparecendo e desaparecendo. Elas estão onde você não pode chegar.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 225) {
        digitarMensagemIntro("(Então, elas vieram até você. Hiitsumo fez elas virem.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 226) {
        digitarMensagemIntro("(Máquinas do tempo. São incontáveis máquinas do tempo.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 227) {
        digitarMensagemIntro("(Elas estão por todos os lados, preenchendo o grande limbo.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 228) {
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro(`${nomePlayer}, você entende o que está acontecendo?`, "falaHiitsumoIntro", "sujaFeliz");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 229) {
        mensagem.style.display = "none";
        cabecaIntro.style.display = "none";
        document.getElementById("opcoes").style.display = "block";
        opcA.style.display = "block"; digitarOpcao('"Sim"', "opcaoA");
        opcB.style.display = "block"; digitarOpcao('"Não"', "opcaoB");
        opcA.onclick = () => { HiitsumoEstado4 = 237; tickFinalVerdadeiro(); };
        opcB.onclick = () => { HiitsumoEstado4 = 230; tickFinalVerdadeiro(); };

    } else if (HiitsumoEstado4 === 230) {
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro("Esse limbo é a estrada para as viagens no tempo, a máquina sempre precisa passar por aqui quando quer pular de um tempo e um lugar para um outro. Ele é o atalho para qualquer lugar do nosso universo.", "falaHiitsumoIntro", "sujaFeliz");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 231) {
        digitarMensagemIntro("Eu consigo trazer a máquina pra cá, mas eu não consigo achar o caminho de volta, e nem ir pra onde eu quero.", "falaHiitsumoIntro", "sujaPensando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 232) {
        digitarMensagemIntro("Então, eu programei uma viagem pra agora, e quando a máquina perceber que está aqui, automaticamente programa uma viagem pro segundo anterior.", "falaHiitsumoIntro", "sujaPensando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 233) {
        digitarMensagemIntro("É a mesma máquina viajando pro mesmo lugar e pro mesmo horário… eu não sei porque isso funciona aqui, todos os meus testes até então tinham provado que a máquina não criava cópias.", "falaHiitsumoIntro", "sujaPensando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 234) {
        digitarMensagemIntro("Mas quando você me contou sobre a outra máquina do tempo que estava aqui… eu pensei nessa possibilidade.", "falaHiitsumoIntro", "sujaFeliz");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 235) {
        digitarMensagemIntro("Uma máquina do tempo não vai necessariamente achar o caminho para um tempo e um lugar específico, mas alguma dessas PRECISA encontrar o caminho certo.", "falaHiitsumoIntro", "sujaFeliz");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 236) {
        digitarMensagemIntro("Estamos rolando dados até alcançarmos o resultado que queremos!", "falaHiitsumoIntro", "sujaBracoEsticado");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 237) {
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro("Todas elas vão achar um caminho diferente e depois disso, vão começar uma viagem pra fora desse limbo. O painel que eu instalei fala o ano que elas estão indo.", "falaHiitsumoIntro", "sujaFeliz");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 238) {
        digitarMensagemIntro(`Vamos achar o seu ano, ${nomePlayer}.`, "falaHiitsumoIntro", "sujaEmpatica");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 239) {
        hiitsumoInicial.style.display = "none";
        cabecaIntro.style.display = "none";
        // IMAGEM EM TELA CHEIA: hiitsumo-costas.webp (ela de costas)
        fundo.style.display = "flex";
        fundoImg.src = "./src/img/hiitsumo-costas.png";
        fundoImg.style.display = "flex";
        digitarMensagemIntro("(Hiitsumo avança na sua frente, correndo.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 240) {
        digitarMensagemIntro("(Nada disso parece real.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 241) {
        digitarMensagemIntro("(Seu corpo se move sozinho, seguindo Hiitsumo.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 242) {
        digitarMensagemIntro("(Você olha para os números nos paineis ao seu redor.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 243) {
        digitarMensagemIntro("(2034. 1258. -0019. 2508. 0245. 2340. 3672. 0921. -1534.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 244) {
        digitarMensagemIntro("(Mas você não poderia estar procurando menos por seu caminho de volta pra casa.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 245) {
        digitarMensagemIntro("(As possibilidades que haviam ao seu redor que haviam se tornado possíveis pela grande invenção de Hiitsumo.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 246) {
        digitarMensagemIntro("(Sua cabeça entrou em um espiral de pensamentos.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 247) {
        digitarMensagemIntro("(E ela interrompe todos eles com a própria voz.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 248) {
        // a imagem dela de costas continua na tela: só aparece a caixa de texto (sem o sprite)
        hiitsumoInicial.style.display = "none";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro(`É bem bonito, não é, ${nomePlayer}?`, "falaHiitsumoIntro", "sujaFeliz");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 249) {
        digitarMensagemIntro("Eu só tenho isso pra dizer, você parecia muito quieto então queria falar algo pra quebrar o gelo.", "falaHiitsumoIntro", "sujaFeliz");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 250) {
        digitarMensagemIntro(`Você pode se expressar mais, ${nomePlayer}. É bom ouvir o que você está pensando.`, "falaHiitsumoIntro", "sujaFeliz");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 251) {
        hiitsumoInicial.style.display = "none";
        cabecaIntro.style.display = "none";
        
        fundoImg.src = "./src/img/2-maquinas-tempo.gif";
        fundoImg.style.display = "flex";
        digitarMensagemIntro("(Hiitsumo desacelera a corrida até que vocês ficam a frente de duas máquinas do tempo.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 252) {
        digitarMensagemIntro("(Uma de 2309. Uma de 2026.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 253) {
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";
        // A imagem desaparece: volta o fundo preto
        fundoImg.style.display = "none";
        fundo.style.background = "#000";
        digitarMensagemIntro(`Que conveniente, ${nomePlayer}. Você trouxe sorte pra gente.`, "falaHiitsumoIntro", "sujaRindo");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 254) {
        digitarMensagemIntro("Tem algo que eu quero te entregar. Toma.", "falaHiitsumoIntro", "sujaFeliz");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 255) {
        hiitsumoInicial.style.display = "none";
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(Hiitsumo te entrega um pedaço de sucata)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 256) {
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro("É um fragmento bem pequeno da máquina do tempo. Eu tenho um também", "falaHiitsumoIntro", "sujaCoradaDedo");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 257) {
        digitarMensagemIntro("Se caso algo aconteça, eu posso te encontrar, em teoria.", "falaHiitsumoIntro", "sujaMao");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 258) {
        digitarMensagemIntro("Guarda isso bem, viu?", "falaHiitsumoIntro", "sujaV");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 259) {
        hiitsumoInicial.style.display = "none";
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(Só resta você voltar para casa.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 260) {
        digitarMensagemIntro("(Hiitsumo toca na porta da máquina de 2026 e te guia até ela.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 261) {
        digitarMensagemIntro("(Você anda lentamente até ela e para na porta, um pouco desnorteado.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 262) {
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro(`Se cuida, ${nomePlayer}...`, "falaHiitsumoIntro", "sujaEmpatica");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 263) {
        hiitsumoInicial.style.display = "none";
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(Hiitsumo te abraça. Sua respiração para por um momento.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 264) {
        digitarMensagemIntro("(Os braços dela apertam ao redor de você. Próximos o suficiente para que você pudesse sentir os batimentos cardíacos dela.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 265) {
        digitarMensagemIntro("(Mas você não pode, talvez porque os seus próprios estivessem tão altos.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 266) {
        digitarMensagemIntro("(Quando ela te solta, ela olha para você e diz.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 267) {
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro(`${nomePlayer}... é… também…`, "falaHiitsumoIntro", "sujaEmpatica");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 268) {
        digitarMensagemIntro(`Obrigada, ${nomePlayer}! Obrigada por estar aqui hoje.`, "falaHiitsumoIntro", "sujaChorando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 269) {
        digitarMensagemIntro("Eu nunca vou me esquecer.", "falaHiitsumoIntro", "sujaChorando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 270) {
        hiitsumoInicial.style.display = "none";
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(E depois de Hiitsumo acenar para você com um sorriso no rosto…)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 271) {
        // A tela fica preta
        fundoImg.style.display = "none";
        fundo.style.background = "#000";
        digitarMensagemIntro("(A porta da máquina do tempo fecha.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 272) {
        digitarMensagemIntro("(Suas pernas perdem a força e você cambaleia até se sentar no fundo da máquina.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 273) {
        digitarMensagemIntro("(Você ainda consegue escutar a voz dela, ecoando no fundo da sua mente.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 274) {
        digitarMensagemIntro("(Não. Ela está ecoando em todos os cantos da sua mente.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 275) {
        // Ecos na cabeça do jogador: cada um acaba e o outro já começa sozinho (sem clique)
        // Ao fim, o estado vai para 276, onde a última fala só passa depois do clique
        tocarEcosDespedida(0);
        HiitsumoEstado4 = 999;

    } else if (HiitsumoEstado4 === 276) {
        digitarMensagemIntro("Eu nunca vou me esquecer.", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 277) {
        sumirMusica(depoisFinal, 4000);
        digitarMensagemIntro("(E é mais uma. A última viagem no tempo.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 278) {
        // Tela fica preta por 5 segundos
        const preto = document.createElement("div");
        preto.id = "overlayEpilogo";
        preto.style.cssText = "position:fixed;inset:0;background:#000;z-index:9999;";
        document.body.appendChild(preto);

        HiitsumoEstado4 = 999; // estado de espera
        setTimeout(() => { HiitsumoEstado4 = 279; tickFinalVerdadeiro(); }, 5000);

    } else if (HiitsumoEstado4 === 279) {
        enviarDiscord(`@everyone O ${nomePlayer} chegou em casa.`);
        const preto = document.getElementById("overlayEpilogo");
        if (preto) preto.remove();

        digitarMensagemIntro("(Você está de volta no seu bairro.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 280) {
        digitarMensagemIntro("(Não é tão tarde. O sol ainda está se pondo.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 281) {
        digitarMensagemIntro("(Você conhece essas ruas como a palma da mão. E você faz o caminho de volta pra casa você sempre faz.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 282) {
        digitarMensagemIntro("(Aquele bar na esquina está tocando as músicas de sempre, que você memorizou e enjoou. Tem algumas crianças brincando na rua, o que você já não via a tempo.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 283) {
        digitarMensagemIntro("(Você consegue sentir algo no seu peito.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 284) {
        digitarMensagemIntro("(Você chega no seu quarto e se senta na ponta da cama. Você estava aí a algumas horas atrás)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 285) {
        digitarMensagemIntro("(Tem mensagens no seu celular, do seu trabalho, respondendo sobre quando você vai poder tirar a folga nessa semana. E um da faculdade, um aviso para que você não esqueça de entregar um trabalho.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 286) {
        digitarMensagemIntro("(Você não conseguia falar nada. E não tinha ninguém pra quebrar o gelo dessa vez.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 287) {
        digitarMensagemIntro("(Você ficou parado ali. O céu estava lindo, uma cor laranja tomava conta dele. Você ficou parado.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 288) {
        // Silêncio de 3 segundos com a tela preta (só o fundo preto, sem a caixa de fala)
        mensagem.style.display = "none";
        HiitsumoEstado4 = 999; // estado de espera
        setTimeout(() => { HiitsumoEstado4 = 289; tickFinalVerdadeiro(); }, 3000);

    } else if (HiitsumoEstado4 === 289) {
        // "Click. Click. Click." — um som de click (clickLuz) para cada "Click" escrito, um depois do outro, sem clique.
        // Ao fim, começa a música final e a próxima fala só passa depois do clique do jogador.
        mensagem.style.display = "flex";
        cabecaIntro.style.display = "none";
        hiitsumoInicial.style.display = "none";
        HiitsumoEstado4 = 999; // estado de espera
        tocarClicksEpilogo(0);

    } else if (HiitsumoEstado4 === 290) {
        digitarMensagemIntro("(Alguma coisa entrou pela sua janela, e parou em cima da sua mesa.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 291) {
        digitarMensagemIntro("(Era um passarinho de metal. Ele era bem pequeno, mas carregava uma embalagem nas suas garrinhas.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 292) {
        digitarMensagemIntro("(Ele se movia de um lado pro outro, e pulava e voava.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 293) {
        digitarMensagemIntro("(Era muito parecido com ela, de alguma forma.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 294) {
        digitarMensagemIntro("(Tinha um bilhete.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 295) {
        digitarMensagemIntro("(O passarinho entrega ele na sua mão e deixa a embalagem em cima da mesa.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 296) {
        digitarMensagemIntro("(Você segura o bilhete e o lê.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 297) {
        // BILHETE — caixa grande (mesmo modelo do diário), fundo escurecido e desfocado
        mensagem.style.display = "none";
        abrirDiario(textoBilheteHiitsumo());
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 298) {
        // Fecha o bilhete e a música PARA
        fecharDiario();
        const musicaFinal = document.getElementById("musicaFinal");
        if (musicaFinal) { musicaFinal.pause(); musicaFinal.currentTime = 0; }

        mensagem.style.display = "flex";
        mensagem.style.maxWidth = "600px";
        digitarMensagemIntro("(Você quer escrever para Hiitsumo?)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 299) {
        digitarMensagemIntro("(O passarinho será perdido.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 300) {
        mensagem.style.display = "none";
        document.getElementById("opcoes").style.display = "block";
        opcA.style.display = "block"; digitarOpcao('"Sim."', "opcaoA");
        opcB.style.display = "block"; digitarOpcao('"Não."', "opcaoB");
        opcA.onclick = () => { HiitsumoEstado4 = 305; tickFinalVerdadeiro(); };
        opcB.onclick = () => { HiitsumoEstado4 = 301; tickFinalVerdadeiro(); };

    // ---------------------------------------------- Se "Não."
    } else if (HiitsumoEstado4 === 301) {
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("(Hiitsumo entenderia.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 302) {
        mensagem.style.maxWidth = "430px";
        digitarMensagemIntro("(Ele voa em círculos pelo seu quarto. Planando levemente e graciosamente.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 303) {
        digitarMensagemIntro("(Hiitsumo estava certa, as invenções dela realmente são incríveis.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 304) {
        digitarMensagemIntro("(Você nunca se esqueceria disso.)", "falaHiitsumoIntro");
        HiitsumoEstado4 = 309; // converge

    // ---------------------------------------------- Se "Sim."
    } else if (HiitsumoEstado4 === 305) {
        // O jogador escreve a carta (o texto fica guardado em cartaJogador)
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        HiitsumoEstado4 = 999; // espera a carta ser enviada
        mostrarCampoCarta((texto) => {
            cartaJogador = texto;                              // fica guardada aqui
            enviarCartaDiscord(texto);                         // e vai para o Discord (em partes, se for longa)
            HiitsumoEstado4 = 306;
            tickFinalVerdadeiro();
        });

    } else if (HiitsumoEstado4 === 306) {
        digitarMensagemIntro("(Você entrega a carta para o passarinho.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 307) {
        digitarMensagemIntro("(Ele sai voando pela sua janela com a carta. Mesmo sem ter certeza, você tem esperança de que essa carta vai chegar em Hiitsumo.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 308) {
        digitarMensagemIntro("(Até lá, você não se esqueceria desse dia.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1; // converge

    // ---------------------------------------------- Convergem
    } else if (HiitsumoEstado4 === 309) {
        salvarEstadoSite();
        enviarDiscord(`@everyone O ${nomePlayer} terminou o jogo!.`);
        digitarMensagemIntro("(Você nunca se esqueceria de Hiitsumo.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 310) {
        // VÍDEO FINAL: some tudo, para todas as músicas e toca final-verdadeiro.mp4 até o fim (fica no último frame)
        HiitsumoEstado4 = 999; // nada mais avança a história a partir daqui
        iniciarVideoFinal();
    }
}


// ################################################ PARTE 2 — FUNÇÕES NOVAS (colar no fim do final-verdadeiro.js) ###############################################

// ================================================================================================================
// SENHAS DA TRAVA — campo de texto próprio (usa a classe "linha-nome", que o listener geral de cliques ignora)
// ================================================================================================================

function removerCampoSenha() {
    const antigo = document.getElementById("linhaSenhaFinal");
    if (antigo) antigo.remove();
    const apertar = document.querySelector(".apertar");
    if (apertar) apertar.classList.remove("modo-senha"); // volta ao tamanho normal da caixa de fala
}

function mostrarCampoSenha(respostasValidas, aoAcertar) {
    removerCampoSenha();

    const linha = document.createElement("div");
    linha.id = "linhaSenhaFinal";
    linha.className = "linha-nome";
    linha.style.display = "flex"; // a classe "linha-nome" vem com display:none no CSS; sem isso o campo fica invisível

    const campo = document.createElement("div");
    campo.className = "campo-digitacao";
    const input = document.createElement("input");
    input.type = "text";
    input.id = "senhaFinal";
    input.placeholder = "Digite a senha";
    input.autocomplete = "off";
    campo.appendChild(input);

    const botaoOk = document.createElement("button");
    botaoOk.type = "button";
    botaoOk.className = "confirmar";
    botaoOk.textContent = "Confirmar";

    linha.appendChild(campo);
    linha.appendChild(botaoOk);
    const apertar = document.querySelector(".apertar");
    apertar.appendChild(linha);
    apertar.classList.add("modo-senha"); // caixa de fala e campo de senha com a mesma largura e 10px de espaço
    input.focus();

    const enviar = () => {
        const digitado = input.value.trim();
        if (digitado === "") return;

        somBotao.currentTime = 0;
        somBotao.play().catch(() => { }); // BEEP: trocar pelo som certo

        if (respostasValidas.includes(digitado)) {
            removerCampoSenha();
            aoAcertar();
        } else {
            input.value = "";
            digitarMensagemIntro("Senha incorreta. Tente novamente.", "falaHiitsumoIntro");
            input.focus();
        }
    };

    botaoOk.onclick = enviar;
    input.onkeydown = (e) => { if (e.key === "Enter") enviar(); };
}

// ================================================================================================================
// ECOS DA DESPEDIDA — frases na cabeça do jogador, uma depois da outra sem precisar de clique
// ================================================================================================================

function listaEcosDespedida() {
    const fraseCarreira = (escolhaCarreira === "mago")
        ? "Podemos dar uma volta no passado e ingressar numa escola de magia, que tal?"
        : "Podemos ir pro futuro depois que consertamos a máquina, e aí você pode aprender de tudo";

    return [
        "AAAHH! Isso é ruim! Ruim!",
        `É um prazer te conhecer, ${nomePlayer}`,
        fraseCarreira,
        "Nós?! Participando do seu programa? Uma edição comigo?!",
        "Podemos voltar para cá logo depois que consertarmos a máquina, o que acha?",
        "Vai para nossa lista de objetivos",
        "Quer um pouco de refri?",
        `Obrigada pela preocupação, ${nomePlayer}. Estou bem.`,
        "Texas. Estamos no meio do Texas.",
        "Eu nunca, nunca vou entender como alguém pode abandonar outra pessoa assim!",
        `${nomePlayer}, vamos pra próxima, ok?`,
        "Ela tá bem melhor agora? Né?",
        "Eu queria criar… confeccionar! Essa é a palavra certa! Eu queria confeccionar brinquedos",
        "É o que eu acho, pelo menos…",
        "Vamos para a última.",
        "Não. Não adianta mais. Eu tô cansada. Eu não quero mais consertar nada.",
        "Eu só perdi meu tempo… e tudo vai acabar assim…",
        `Obrigada, ${nomePlayer}! Obrigada por estar aqui hoje.`
    ];
}

function tocarEcosDespedida(indice) {
    const ecos = listaEcosDespedida();

    if (indice >= ecos.length) {
        // Terminou: a última fala ("Eu nunca vou me esquecer.") só passa depois do clique do jogador
        HiitsumoEstado4 = 276;
        return;
    }

    digitarMensagemIntro(ecos[indice], "falaHiitsumoIntro");

    // Quando termina de digitar (ou o jogador clica para completar), espera um instante e vai para o próximo
    const espera = setInterval(() => {
        if (!digitando) {
            clearInterval(espera);
            setTimeout(() => tocarEcosDespedida(indice + 1), 900);
        }
    }, 50);
}


// ================================================================================================================
// DIÁRIO — texto em tela grande (70% da tela) com filtro escuro + desfoque no fundo
// ================================================================================================================

const DIARIO_TEXTO = [
    "18 de Julho de 2035",
    "Nunca estivemos tão próximos! Sinceramente, eu devo muito muito muito mesmo pro meu pai, ele é um ótimo professor e um inventor ainda melhor, eu não conseguiria estar fazendo tanto sem ele. Eu ainda fico um pouco tensa quando vou mostrar minhas ideias pra ele, eu não quero que ele ache que eu não consiga pegar o ritmo. Mas eu sei que eu consigo!",
    "Preciso criar um sensor de reconhecimento de terrenos pra máquina, tô pensando em pedir ajuda pro pessoal da minha sala, acho que posso fazer alguns amigos assim…",
    "Mas meu foco ainda é a máquina do tempo! Eu posso fazer amigos depois, posso viajar depois e posso fazer o que eu quiser depois que terminar isso. Tenho o apoio total do meu pai pra isso agora, então vou aproveitar!",
    "E já que eu não consigo dormir agora, acho que vou voltar pro sensor, parece uma boa pra mim."
].join("\n\n");

const DIARIO_TEXTO_2 = [
    "23 de Agosto de 2306",
    "Eu tô enjoada. Não vou pra faculdade amanhã. Tenho que falar pros meus amigos pra eles acharem outra pessoa pro grupo, só por precaução. A mãe se esqueceu de comprar os remédios pra dor de cabeça de novo, não consigo sair agora de noite. Meu peito tá doendo e minha mãe tá com raiva de mim de novo e eu não sei o que eu falei de tão errado.",
    "Eu não quero sair de casa, não quero sair do meu quarto. Eu não quero ver aquela maldita máquina de novo.",
    "Não é minha culpa, eu não fiz nada de errado. Mas se eu tivesse tentando mais um pouco, se eu tivesse estudado um pouco mais, se eu tivesse me dedicado mais. As coisas poderiam ter terminado diferente?",
    "24 de Agosto de 2306",
    "Eu pensava que não podia piorar, mas é claro que piorou. Agora até meus amigos estão com raiva de mim. Eu sabia que eles estavam tomando vantagem em cima de mim, mas eu não me importava, eu realmente gostava deles."
].join("\n\n");

const DIARIO_TEXTO_3 = [
    "25 de Agosto de 2306",
    "Hoje fui pra faculdade. Vou faltar amanhã. Não sei para que estou escrevendo nesse diário. Não sei o que fazer. Me esqueci de comprar o remédio pra enjôo.",
    "4 de setembro de 2306",
    "Eu vou consertar a máquina do tempo. Eu preciso."
].join("\n\n");

// Troca a página do diário (a caixa some, o texto é trocado e a nova página começa a ser digitada)
function mudarPaginaDiario(texto) {
    const caixa = document.getElementById("diarioCaixa");
    const alvo = document.getElementById("textoDiario");
    if (!caixa || !alvo) return;

    window.diarioAguardando = true; // durante a troca, cliques não avançam a história
    caixa.style.transition = "opacity 0.4s ease";
    caixa.style.opacity = "0";

    setTimeout(() => {
        alvo.textContent = "";
        caixa.scrollTop = 0;
        caixa.style.opacity = "1";
        window.diarioAguardando = false;
        digitarMensagemIntro(texto, "textoDiario", "normal", 25);
    }, 450);
}

const DIARIO_ESPERA_MS = 2000; // pausa antes da fala começar

function abrirDiario(textoPagina = DIARIO_TEXTO) {
    if (document.getElementById("diarioOverlay")) return;

    if (!document.getElementById("diarioEstilo")) {
        const estilo = document.createElement("style");
        estilo.id = "diarioEstilo";
        estilo.textContent = `
            #diarioOverlay {
                position: fixed; inset: 0; z-index: 1000;
                display: flex; align-items: center; justify-content: center;
                background: rgba(0, 0, 0, 0.55);
                backdrop-filter: blur(5px);
                -webkit-backdrop-filter: blur(5px);
                opacity: 0; transition: opacity 1s ease;
            }
            #diarioOverlay.visivel { opacity: 1; }
            #diarioCaixa {
                width: 70vw; height: 70vh; box-sizing: border-box;
                padding: 4vh 4vw; overflow-y: auto;
                background: rgba(0, 0, 0, 0.75);
                border: 3px solid #fff; border-radius: 12px;
                color: #fff; font-family: inherit;
                font-size: clamp(16px, 2.2vh, 30px); line-height: 1.6;
            }
            #textoDiario { white-space: pre-wrap; }
        `;
        document.head.appendChild(estilo);
    }

    const overlay = document.createElement("div");
    overlay.id = "diarioOverlay";
    const caixa = document.createElement("div");
    caixa.id = "diarioCaixa";
    const texto = document.createElement("div");
    texto.id = "textoDiario";
    caixa.appendChild(texto);
    overlay.appendChild(caixa);
    document.body.appendChild(overlay);

    // Durante a espera, cliques não avançam a história
    window.diarioAguardando = true;
    overlay.addEventListener("click", (e) => {
        if (window.diarioAguardando) e.stopPropagation();
    });

    requestAnimationFrame(() => overlay.classList.add("visivel"));

    setTimeout(() => {
        window.diarioAguardando = false;
        digitarMensagemIntro(textoPagina, "textoDiario", "normal", 25);
    }, DIARIO_ESPERA_MS);
}

function fecharDiario() {
    const overlay = document.getElementById("diarioOverlay");
    if (!overlay) return;
    window.diarioAguardando = false;
    overlay.classList.remove("visivel");
    setTimeout(() => overlay.remove(), 1000);
}

// Faz a música ir baixando o volume até sumir (e pausa). Ao terminar, o volume original é restaurado para poder tocar de novo.
function sumirMusica(audio, duracaoMs = 5000) {
    if (!audio || audio.paused) return;
    const volInicial = audio.volume;
    const passoMs = 100;
    const reducao = volInicial / (duracaoMs / passoMs);
    const fade = setInterval(() => {
        if (audio.volume > reducao) {
            audio.volume = Math.max(0, audio.volume - reducao);
        } else {
            clearInterval(fade);
            audio.pause();
            audio.currentTime = 0;
            audio.volume = volInicial;
        }
    }, passoMs);
}


// ================================================================================================================
// EPÍLOGO — clicks, música final, bilhete e carta para a Hiitsumo
// ================================================================================================================

let cartaJogador = ""; // o que o jogador escreveu para a Hiitsumo (fica guardado aqui)

// Limite de caracteres da carta
const CARTA_LIMITE = 10000;

// O Discord aceita até 2000 caracteres por mensagem, então cartas longas são divididas em várias mensagens.
const DISCORD_TAMANHO_PARTE = 1680; // texto da carta em cada mensagem (sobra folga para o título)

// Divide a carta em partes (já com as linhas "citadas" no Discord), e coloca o título em cada parte.
// O "@" ganha um caractere invisível depois dele para que o jogador não consiga marcar @everyone / @here / pessoas.
function mensagensCartaDiscord(texto) {
    const seguro = (t) => String(t).replace(/@/g, "@\u200b");
    const tamLinha = DISCORD_TAMANHO_PARTE - 2; // 2 = "> "

    // 1) cada linha escrita vira uma linha citada (linhas gigantes são cortadas em pedaços)
    const linhas = [];
    seguro(texto).split("\n").forEach((l) => {
        if (l.length === 0) { linhas.push(">"); return; } // linha em branco continua dentro da citação
        const letras = Array.from(l); // evita cortar emojis ao meio
        for (let i = 0; i < letras.length; i += tamLinha) {
            linhas.push("> " + letras.slice(i, i + tamLinha).join(""));
        }
    });

    // 2) junta as linhas em partes de até DISCORD_TAMANHO_PARTE caracteres
    const partes = [];
    let atual = "";
    linhas.forEach((l) => {
        if (atual && atual.length + 1 + l.length > DISCORD_TAMANHO_PARTE) { partes.push(atual); atual = l; }
        else atual = atual ? atual + "\n" + l : l;
    });
    if (atual) partes.push(atual);

    // 3) título de cada parte
    const nome = seguro(nomePlayer).slice(0, 40);
    return partes.map((parte, i) => {
        const contagem = partes.length > 1 ? ` (${i + 1}/${partes.length})` : "";
        return `✉️ **${nome}** escreveu uma carta para a Hiitsumo${contagem}:\n${parte}`;
    });
}

// Envia cada parte com 800 ms de intervalo, para chegarem na ordem certa e sem estourar o limite do Discord
function enviarCartaDiscord(texto) {
    mensagensCartaDiscord(texto).forEach((msg, i) => setTimeout(() => enviarDiscord(msg), i * 800));
}

// "Click. Click. Click." — 3 falas seguidas, cada uma com um som de click (clickLuz). Depois começa a música final.
function tocarClicksEpilogo(indice) {
    if (indice >= 3) {
        const musicaFinal = document.getElementById("musicaFinal"); // final.mp3
        if (musicaFinal) { musicaFinal.loop = true; musicaFinal.currentTime = 0; musicaFinal.volume = 0.5; musicaFinal.play().catch(() => { }); }
        HiitsumoEstado4 = 290; // a próxima fala só passa depois do clique do jogador
        return;
    }

    clickLuz.currentTime = 0;
    clickLuz.play().catch(() => { });
    digitarMensagemIntro("(Click.)", "falaHiitsumoIntro");

    // Quando termina de digitar (ou o jogador clica para completar), espera um instante e vai para o próximo
    const espera = setInterval(() => {
        if (!digitando) {
            clearInterval(espera);
            setTimeout(() => tocarClicksEpilogo(indice + 1), 900);
        }
    }, 50);
}

// Texto do bilhete da Hiitsumo (mostrado na caixa grande, igual ao diário)
function textoBilheteHiitsumo() {
    return [
        `${nomePlayer}, não sei quantas vezes escrevi isso, e não sei se isso vai chegar a você. Eu espero que sim.`,
        "Eu criei aquele passarinho, não sabia se você ia gostar, mas foi a ideia que eu tive haha. Eu deixei um presente, estava guardado na máquina e não servia mais pra mim, então espero que você faça bom uso!!!",
        "Eu passei muito tempo encarando a máquina que iria me levar de volta. Depois de escrever isso, eu enviei essa mensagem com o pássaro e entrei na máquina sem olhar para trás. Não sei o que vai ser de mim, mas eu sei que fiz a escolha certa.",
        "Ah, o pássaro pode (ou não) viajar no tempo, fiz uma gambiarra muito grande com o mesmo sistema da máquina, então talvez ele funcione? Se ele chegou até você, é porque ele seguiu o pedaço de sucata que eu te dei. Se você achar que ele funciona, escreve pra mim de volta, por favor! :D",
        `Em qualquer lugar que você estiver, ${nomePlayer}, eu espero que você esteja bem.`,
        "Da sua favorita inventora, engenheira e cientista Hiitsumo. Com amor."
    ].join("\n\n");
}

// Campo para o jogador escrever a carta (caixa de texto maior + botão Enviar), no mesmo modelo do campo de senha
function removerCampoCarta() {
    const antigo = document.getElementById("linhaCartaFinal");
    if (antigo) antigo.remove();
    const apertar = document.querySelector(".apertar");
    if (apertar) apertar.classList.remove("modo-senha");
}

function mostrarCampoCarta(aoEnviar) {
    removerCampoCarta();

    const linha = document.createElement("div");
    linha.id = "linhaCartaFinal";
    linha.className = "linha-nome"; // o listener geral de cliques ignora esta classe
    linha.style.display = "flex";
    linha.style.flexDirection = "column";
    linha.style.alignItems = "stretch";
    linha.style.gap = "8px";

    // Barra lateral (rolagem) no estilo do jogo, para quando a carta passar do tamanho do quadro
    if (!document.getElementById("cartaEstilo")) {
        const estilo = document.createElement("style");
        estilo.id = "cartaEstilo";
        estilo.textContent = `
            #cartaFinal { scrollbar-width: thin; scrollbar-color: #c9780e rgba(0, 0, 0, 0.4); }
            #cartaFinal::-webkit-scrollbar { width: 10px; }
            #cartaFinal::-webkit-scrollbar-track { background: rgba(0, 0, 0, 0.4); }
            #cartaFinal::-webkit-scrollbar-thumb { background: #c9780e; border-radius: 6px; }
        `;
        document.head.appendChild(estilo);
    }

    const area = document.createElement("textarea");
    area.id = "cartaFinal";
    area.placeholder = "Escreva sua carta para a Hiitsumo...";
    area.maxLength = CARTA_LIMITE; // 10000 caracteres
    area.rows = 6;
    area.style.cssText = "width:100%;box-sizing:border-box;padding:13px;border:none;outline:none;resize:none;overflow-y:auto;background:transparent;color:white;font-family:inherit;font-size:18px;line-height:1.4;";

    const botaoEnviar = document.createElement("button");
    botaoEnviar.type = "button";
    botaoEnviar.className = "confirmar";
    botaoEnviar.textContent = "Enviar";
    botaoEnviar.style.alignSelf = "flex-end";

    linha.appendChild(area);
    linha.appendChild(botaoEnviar);

    const apertar = document.querySelector(".apertar");
    apertar.appendChild(linha);
    apertar.classList.add("modo-senha"); // caixa de fala e campo com a mesma largura e 10px de espaço
    area.focus();

    botaoEnviar.onclick = () => {
        const texto = area.value.trim();
        if (texto === "") return;
        removerCampoCarta();
        aoEnviar(texto);
    };
}


// ================================================================================================================
// VÍDEO FINAL — final-verdadeiro.mp4 (sem controles, sem pausar, 90% da tela, trava no último frame)
// ================================================================================================================

const VIDEO_FINAL_SRC = "./src/video/final-verdadeiro.mp4"; // caminho do vídeo

function iniciarVideoFinal() {
    // 1) Some com todas as mensagens e telas do jogo
    if (intervaloDigitacaoAtual) { clearInterval(intervaloDigitacaoAtual); intervaloDigitacaoAtual = null; }
    pulando = false;
    digitando = false;
    fecharDiario();
    removerCampoSenha();
    removerCampoCarta();
    [mensagem, introducao, fundo, hiitsumoInicial, cabecaIntro, opcoes, mensagem1, mensagem2].forEach((el) => {
        if (el) el.style.display = "none";
    });

    // 2) Para todas as músicas e sons
    document.querySelectorAll("audio").forEach((audio) => {
        audio.pause();
        audio.currentTime = 0;
    });

    // 3) Tela preta por cima de tudo, com o vídeo ocupando 90% da tela (sem cortar, mantendo a proporção)
    const tela = document.createElement("div");
    tela.id = "telaVideoFinal";
    tela.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:#000;display:flex;align-items:center;justify-content:center;cursor:none;";
    tela.addEventListener("click", (e) => e.stopPropagation());       // nenhum clique chega ao jogo
    tela.addEventListener("contextmenu", (e) => e.preventDefault());  // sem menu do botão direito

    const video = document.createElement("video");
    video.id = "videoFinal";
    video.src = VIDEO_FINAL_SRC;
    video.controls = false;          // sem barra de controles
    video.loop = false;
    video.playsInline = true;
    video.preload = "auto";
    video.disablePictureInPicture = true;
    video.disableRemotePlayback = true;
    video.style.cssText = "width:90%;height:90%;object-fit:contain;pointer-events:none;outline:none;";

    // Não dá para pausar: se algo pausar o vídeo antes do fim (tecla de mídia, por exemplo), ele volta a tocar
    video.addEventListener("pause", () => {
        const terminou = video.ended || (video.duration && video.currentTime >= video.duration - 0.05);
        if (!terminou) video.play().catch(() => { });
    });

    // No fim do vídeo ele fica parado no último frame e o progresso é apagado (limparTodosSaves vem do save.js).
    // O aviso "veioDoSave" também sai, para a próxima partida começar do zero.
    const apagarProgresso = () => {
        limparTodosSaves();
        localStorage.removeItem("veioDoSave");
    };
    video.addEventListener("ended", apagarProgresso);

    // Se o arquivo não carregar, o progresso também é apagado para o jogador não ficar preso
    video.addEventListener("error", () => {
        console.error("[Final] não foi possível carregar o vídeo:", VIDEO_FINAL_SRC);
        apagarProgresso();
    });

    tela.appendChild(video);
    document.body.appendChild(tela);

    // 4) Começa na hora (o clique do jogador libera o som). Se o navegador bloquear o som, toca mudo.
    video.play().catch(() => {
        video.muted = true;
        video.play().catch(() => { });
    });
}