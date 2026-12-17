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
        // A partir daqui, todos os sprites da Hiitsumo são os "sujos" (chaves "suja...")
        const corte = document.getElementById("overlayCorte");
        if (corte) corte.remove();

        mensagem.style.display = "flex";
        cabecaIntro.style.display = "flex";
        digitarMensagemIntro(`${nomePlayer}! ${nomePlayer}! Meu Deus, você tá bem?!`, "falaHiitsumoIntro", "sujaNormal");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 14) {
        hiitsumoInicial.style.display = "flex";
        hiitsumoInicial.style.opacity = "1";
        hiitsumoInicial.style.visibility = "visible";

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

        cabecaIntro.style.display = "flex";
        digitarMensagemIntro("...", "falaHiitsumoIntro", "sujaBracosSoltos");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 26) {
        cabecaIntro.style.display = "none";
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
        digitarMensagemIntro("Que tal funcionar agora, bonitona?", "falaHiitsumoIntro", "sujaRaiva");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 36) {
        digitarMensagemIntro("Onde foi que eu errei agora!? Onde foi?!", "falaHiitsumoIntro", "sujaRaiva");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 37) {
        digitarMensagemIntro("Ou é só mais um teste? Deve ter alguma coisa, algum detalhezinho de nada que eu tô perdendo, por que você sempre deixa esses detalhes pra eu ajeitar, não é…?", "falaHiitsumoIntro", "sujaAngustiada");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 38) {
        digitarMensagemIntro("Porque o meu pai sempre gostou de deixar alguns enigmas espalhados, uma peça, um cálculo errado, alguma coisa pra que eu percebesse, pra que eu fosse desafiada e pudesse crescer.", "falaHiitsumoIntro", "sujaFranzida");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 39) {
        digitarMensagemIntro(`Era bem legal, eu gostava de um desafio, de um enigma. Você também gosta deles, ${nomePlayer}?`, "falaHiitsumoIntro", "sujaNormal");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 40) {
        digitarMensagemIntro("Não. Não adianta mais. Eu tô cansada. Eu não quero mais consertar nada. Eu já passei do meu limite, já chega.", "falaHiitsumoIntro", "sujaAngustiada");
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
        digitarMensagemIntro("Foi por isso que ele deixou eu e a minha mãe de uma vez! Porque ele também sabia que ela nunca ia funcionar!", "falaHiitsumoIntro", "sujaRindo");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 45) {
        digitarMensagemIntro("E ele sabia que eu não podia consertar ela, ele sabia que eu não era o gênio que ele precisava", "falaHiitsumoIntro", "sujaRindo");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 46) {
        cabecaIntro.style.display = "none";
        digitarMensagemIntro("(Hiitsumo dá um chute na máquina. E outro. E continuou chutando a máquina até que Hiitsumo caiu no chão.)", "falaHiitsumoIntro", "sujaRaiva");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 47) {
        cabecaIntro.style.display = "flex";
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
        digitarMensagemIntro("Eu só perdi meu tempo… e tudo vai acabar assim…", "falaHiitsumoIntro", "sujaChorando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 53) {
        digitarMensagemIntro("... (Hiitsumo se levanta e limpa as lágrimas)", "falaHiitsumoIntro", "sujaChorando");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 54) {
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
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("(Vocês não estavam muito longe um do outro, talvez Hiitsumo quisesse ficar sozinha. Mas esta lamentação quieta, se fosse escutada, não seria esquecida por ela.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 76) {
        digitarMensagemIntro("(Há muito mais do que você poderia comunicar com uma simples lamentação.)", "falaHiitsumoIntro");
        HiitsumoEstado4 = 80; // pula as respostas das outras opções

    } else if (HiitsumoEstado4 === 77) {
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("(Exige muita força em ser sincero consigo mesmo, em não querer derramar lágrimas e assim fazer.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 78) {
        digitarMensagemIntro("(Mas seu coração não lamenta, ou apenas resiste?)", "falaHiitsumoIntro");
        HiitsumoEstado4 = 80;

    } else if (HiitsumoEstado4 === 79) {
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
        fundoImg.src = "./src/img/fundo-maquina.png";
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
        mensagem.style.display = "flex";
        document.getElementById("opcoes").style.display = "none";
        digitarMensagemIntro("(Você decide manter a privacidade dela e não ler o diário.)", "falaHiitsumoIntro");
        HiitsumoEstado4 += 1;

    } else if (HiitsumoEstado4 === 107) {
        // O diário sai de cena: volta o fundo da máquina
        fundoImg.src = "./src/img/fundo-maquina.webp";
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
        // continua aqui (estado 113): aparece a caixa de texto da primeira senha
    }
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