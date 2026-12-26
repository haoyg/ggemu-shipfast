import type { GameLocaleSection } from '../game-locale-sections'

// The steps, the questions and the tips of the Portuguese pages. Every
// Portuguese page carries its own copy of these three blocks, so the
// panels below the overview never print the same guide on every title.
export const pt: Record<string, GameLocaleSection> = {
  '1942-cn-nes-1985': {
    howToPlay: ['Mova o P-38 com o direcional nas oito direções.', 'Atire com o botão principal contra as formações de caças.', 'Use o botão secundário para a curva defensiva.', 'Destrua a formação vermelha inteira para ganhar o item POW.'],
    faq: [
      { question: 'Quantas vidas o piloto tem?', answer: 'Cada erro custa um avião; quando as vidas acabam, a partida recomeça na primeira fase.' },
      { question: 'Em qual plataforma esse jogo roda aqui?', answer: 'Esta página traz a edição de Famicom, o console de 8 bits da Nintendo, rodando direto no navegador.' },
      { question: 'O que a versão para o Famicom mudou?', answer: 'Os textos foram traduzidos para o chinês; o jogo continua sendo o mesmo voo vertical da Capcom de 1985.' },
    ],
    tips: ['Fique perto da parte de baixo da tela para ganhar tempo de reação.', 'Pegar o POW do esquadrão vermelho troca a arma ou limpa a tela.', 'As curvas defensivas são limitadas por fase, então use com calma.'],
  },
  '1943-the-battle-of-midway-cn-nes-1988': {
    howToPlay: ['Mova o P-38 com o direcional para desviar do fogo cruzado.', 'Atire com o botão principal e segure para manter os tiros.', 'Gaste energia no botão especial para disparar o raio.', 'Pegue os ícones vermelhos para recarregar a energia.'],
    faq: [
      { question: 'O que a barra de energia faz?', answer: 'Ela vale como vida e como tempo: cai sozinha e o raio especial consome uma parte dela.' },
      { question: 'Esta página é um lançamento chinês à parte?', answer: 'Não, É a ROM original de 1988 com os textos traduzidos para o chinês, nada além disso.' },
    ],
    tips: ['A energia cai sozinha: recarregue antes de enfrentar o couraçado.', 'Use o raio quando a tela virar um tapete de projéteis.', 'Reserve o especial para os moments em que o chefe se aproxima.'],
  },
  '1944-cn-nes-1988': {
    howToPlay: ['Mova o caça na tela e desvie dos padrões de tiro.', 'Atire rápido com o botão de fogo para limpar as ondas.', 'O botão especial troca energia por um ataque que limpa a tela.', 'Pegue as melhorias que os esquadrões vermelhos deixam cair.'],
    faq: [
      { question: 'A Capcom lançou esse título oficialmente?', answer: 'Não, O jogo é uma modificação caseira do original da Capcom, feita para o Famicom e traduzida para o chinês.' },
      { question: 'O que muda em relação ao jogo original?', answer: 'Os inimigos, o ritmo das ondas e a recarga de energia mudam; o resto segue de perto o original.' },
    ],
    tips: ['A energia volta depressa depois de um acerto: dá para arriscar.', 'Some com os caças antes que os bombardeiros cheguem ao fim.', 'Segure o botão de tiro para manter a metralhatera em ação.'],
  },
  'animal-crossing-wild-world-nds-2005': {
    howToPlay: ['Abra os menus de toque e escolha a atividade do dia.', 'Leve a vara e a rede ao explorar trilhas, rios e árvores.', 'Fale com os vizinhos para receber tarefas e trocar presentes.', 'Use os sinos para quitar a casa e comprar móveis novos.'],
    faq: [
      { question: 'O jogo tem alguma tela de final?', answer: 'Não, A vida na aldeia continua aberta, e o que você constrói com sinos é a sua medida de progresso.' },
      { question: 'A pesca e a caça dependem do horário?', answer: 'Sim, peixes e insetos aparecem conforme a estação e a hora do dia, então a espera faz parte do jogo.' },
    ],
    tips: ['Guarde sinos antes de gastar: o móvel sai mais caro que o esperado.', 'Anote o que cada vizinho pede para fechar as tarefas sem voltar.', 'Visitas curtas diárias rendem mais do que sessões longas de uma vez.'],
  },
  'battle-city-nes-1985': {
    howToPlay: ['Mova o tanque com o direcional e vire a torreta para o lado.', 'Atire com o botão principal para estourar tijolos e tanques.', 'Proteja a entrada da base: se um inimigo entrar, ela cai.', 'Pegue os itens que os tanques inimigos largam ao morrer.'],
    faq: [
      { question: 'Dá para jogar com duas pessoas?', answer: 'Sim, no NES o segundo controle assume outro tanque, e os dois dividem o mesmo campo de batalha.' },
      { question: 'O que cada item faz?', answer: 'A granada apaga todos os inimigos na tela, a pá ergue uma parede de água e o escudo protege o tanque.' },
      { question: 'Perde-se a fase se um inimigo entrar na base?', answer: 'Sim, A águia cai, a partida acaba e a fase recomeça do começo.' },
    ],
    tips: ['Quebre os tijolos certos para abrir passagem, não a sua própria base.', 'A pá cria uma barreira de água que barraria os tiros.', 'O escudo dura pouco, então use nos momentos mais apertados.'],
  },
  'bomberman-nes-1985': {
    howToPlay: ['Mova o Bombinha pelo labirinto e desvie dos inimigos.', 'Coloque a bomba e saia da célula antes que ela estoure.', 'Estoure os blocos frágeis para achar a porta de saída.', 'Use os itens dos tijolos para aumentar o número de bombas.'],
    faq: [
      { question: 'Quantas bombas cabem no começo?', answer: 'Poucas. Cada item recolhido nos blocos soltos amplia a capacidade e o alcance das explosões.' },
      { question: 'Onde fica a porta de saída?', answer: 'Ela fica escondida sob um dos blocos destrutíveis, e só abre depois que todos os inimigos são derrotados.' },
    ],
    tips: ['Exploda em linha reta para no máximo de blocos de uma vez.', 'Prenda o inimigo entre duas bombas antes de encurralá-lo.', 'Quando estiver cercado, abra uma rota de fuga antes de brigar.'],
  },
  'cadillacs-and-dinosaurs-arcade-1993': {
    howToPlay: ['Atire, chuteie e use o golpe especial do personagem escolhido.', 'Derrote todos os inimigos da tela para abrir a próxima área.', 'Pegue as armas e os itens de vida deixados no chão.', 'Montado num dinossauro, o personagem ganha força extra por um tempo.'],
    faq: [
      { question: 'Quantos jogadores entram na briga?', answer: 'Até três no fliperama, cada um com um personagem de golpes e técnicas próprias.' },
      { question: 'Dá para montar nos dinossauros?', answer: 'Sim, alguns dinossauros aceitam o personagem no dorso e o carregam por um momento.' },
    ],
    tips: ['Atire primeiro nos inimigos fracos e guarde o especial para os chefes.', 'Jogue os inimigos contra os outros para abrir espaço nas arenas.', 'O golpe especial gasta um pouco da vida: use na hora certa.'],
  },
  'championship-lode-runner-nes-1985': {
    howToPlay: ['Corra pelas plataformas e pule os vãos com o botão de cima.', 'Cave buracos ao lado dos guardas para prendê-los no lugar.', 'Pegue todas as barras de ouro antes de ir até a escada.', 'Desça a escada de saída quando a mina estiver limpa.'],
    faq: [
      { question: 'Os buracos ficam abertos para sempre?', answer: 'Não, cada buraco se fecha depois de alguns instantes, então a armadilha funciona uma vez só.' },
      { question: 'Perde-se a fase se um guarda encostar em você?', answer: 'Sim, O guarda te alcança e a fase recomeça, então vale manter distância e usar os buracos.' },
    ],
    tips: ['Lure o guarda até um buraco novo e aproveite a janela.', 'Cavar um buraco sob seus pés prende você: cave ao lado.', 'O buraco se fecha sozinho: planeje a fuga antes de cercar.'],
  },
  'chinese-mahjong-html5': {
    howToPlay: ['Compre uma peça por turno e descarte a que não serve.', 'Monte quatro conjuntos (chow, pung ou kong) e um par.', 'Só declare vitória com 8 fan ou mais no painel de pontos.', 'Quem joga a peça que completa a mão paga mais pontos.'],
    faq: [
      { question: 'Quantas peças tem o tabuleiro do mahjong chinês?', answer: 'São 144 peças: 136 comuns das três cores mais 8 de honra, os quatro ventos e os três dragões.' },
      { question: 'De duas maneiras uma mão pode ser vencida?', answer: 'Puxando a própria peça do muro ou usando o descarte de outro jogador, desde que a mão tenha 8 fan.' },
      { question: 'Cobra-se alguma coisa para jogar?', answer: 'Nada. O site não cobra nem aceita apostas; a distribuição das peças é aleatória, como no tabuleiro.' },
    ],
    tips: ['Guarde as peças do meio, de 2 a 8, porque encaixam em mais combinações.', 'Só declare kong se a mão já estiver segura, porque a troca pode custar a manga fechada.', 'Evite as pontas 1 e 9 se quiser uma mão só de uma cor, sem honra nenhuma.'],
  },
  'chinese-paladin-dos-1995': {
    howToPlay: ['Ande pelas vilas e entre nas masmorras para avançar na história.', 'Fale com todos os moradores: ali você recebe itens e missões.', 'No combate, escolha no menu entre atacar, usar magia ou item.', 'Recupere o Qi dos feridos antes de entrar na próxima masmorra.'],
    faq: [
      { question: 'Quantas pessoas jogam ao mesmo tempo?', answer: 'É um RPG de uma pessoa só; no menu de combate você controla todos os personagens do grupo.' },
      { question: 'O progresso da partida fica guardado?', answer: 'As versões de PC gravam a partida em disco, e o mais seguro é salvar antes de cada caverna.' },
      { question: 'Em qual plataforma esta versão roda?', answer: 'É a edição de PC em DOS, lançada em 1995, que abre direto no navegador do site.' },
    ],
    tips: ['Explore cada área até o fim antes de seguir: item esquecido atrapalha a fase final.', 'Suba de nível com combates fáceis antes de encarar os chefes das masmorras.', 'Combine as magias do grupo em vez de atacar sempre com o mesmo personagem.'],
  },
  'chobits-atashi-dake-no-hito-game-boy-advance-2002': {
    howToPlay: ['Escolha palavras-chave nas conversas para ensinar Chi sobre o mundo.', 'Escolha as respostas de diálogo e observe a reação dela.', 'Cumpra as tarefas do dia para não deixar o relacionamento esfriar.', 'Guarde o progresso antes de trocar de cenário.'],
    faq: [
      { question: 'O jogo tem finais diferentes?', answer: 'Sim, O carinho que você constrói com Chi ao longo das conversas decide qual de vários finais aparece.' },
      { question: 'É preciso pagar para manter Chi por perto?', answer: 'Não há compra nenhuma no site; você só administra o tempo e os recursos do dia a dia do personagem.' },
      { question: 'Em que idioma está esta versão?', answer: 'O lançamento de Game Boy Advance saiu apenas no Japão, com textos em japonês e comandos próprios do aparelho.' },
    ],
    tips: ['Prefira palavras que Chi já conhece: ela aprende o significado mais rápido assim.', 'Não use todas as atividades do dia num único bloco de tempo.', 'Repare nas reações dela antes de insistir no mesmo assunto.'],
  },
  'circus-charlie-nes-1984': {
    howToPlay: ['Use o botão de pulo para saltar entre as plataformas.', 'Pule sobre as bolas que quicam para subir de um degrau ao outro.', 'Pegue os balões para ganhar tempo antes que o cronômetro zere.', 'No final, balance-se nos trapézios até tocar a linha de chegada.'],
    faq: [
      { question: 'Quantos atos de circo o jogo tem?', answer: 'São cinco atos, cada um com um obstáculo principal e um final diferente para o personagem.' },
      { question: 'Para que servem os balões?', answer: 'Cada balão pego acrescenta tempo ao cronômetro da fase e evita o fim antecipado da partida.' },
      { question: 'O jogo exige velocidade ou precisão?', answer: 'Precisão. O ritmo de cada ato precisa ser aprendido antes de você correr para a próxima cena.' },
    ],
    tips: ['Aprenda o ritmo de um número de cada vez; pular no susto custa vida.', 'Use o corrimão dos cavalos para ganhar altura e cair do outro lado.', 'Não ataque no início dos atos: um pulo errado já elimina uma vida.'],
  },
  'commandos-dos-1998': {
    howToPlay: ['Selecione um especialista com o clique para ver as ações dele.', 'Espere a ronda passar antes de cruzar o campo de visão do guarda.', 'Use a especialidade de cada um: quem abre portas, quem corta fios.', 'Leve o resgatado ao ponto de extração e conclua a missão.'],
    faq: [
      { question: 'Dá para pausar a partida e planejar?', answer: 'Sim, a pausa existe a qualquer momento, o que ajuda a mapear as rondas antes de se mover.' },
      { question: 'Tem modo para mais de um jogador?', answer: 'Não, O jogo foi feito para uma pessoa só, que comanda todos os especialistas da missão.' },
      { question: 'Preciso conhecer o mapa das fases?', answer: 'Ajuda bastante: cada missão tem um objetivo de infiltração e resgate, e a ordem das ações define o final.' },
    ],
    tips: ['Nunca dispare sem necessidade: o barulho chama guarda e estraga a infiltração.', 'Separe o grupo: um distrai o vigia enquanto o outro leva o resgatado até a saída.', 'Explore a fase antes de agir; rotas alternativas evitam os trechos mais vigiados.'],
  },
  'contra-1987-arcade-1987': {
    howToPlay: ['Corra para a frente e pule os buracos com o botão de pulo.', 'Mire nas oito direções para acertar inimigos acima e abaixo.', 'Pegue as cápsulas antes de alcançarem o chão da fase.', 'No cooperativo, cada um cuida de um lado da tela.'],
    faq: [
      { question: 'É possível jogar a dois?', answer: 'Sim, A versão de arcade tem dois lugares simultâneos, com cada jogador no seu próprio controle.' },
      { question: 'Por que o jogo é tão difícil?', answer: 'Um único toque tira o personagem do jogo, então plataforma e reflexo valem mais que tiro certeiro.' },
      { question: 'Qual arma vale a pena buscar?', answer: 'A Spread cobre oito direções e abre caminho nas formações; os outros ícones podem ficar para depois.' },
    ],
    tips: ['Aprenda o padrão de cada inimigo antes de atacar: errar custa a vida.', 'Guarde o Spread para as formações fechadas, onde o tiro largo acerta mais.', 'Nos chefes, fique sempre em movimento e use os buracos como cobertura.'],
  },
  'contra-gender-swap-nes-1988': {
    howToPlay: ['Ande e salte entre as plataformas, abaixando-se sob os tiros.', 'Mire em oito direções, incluindo a diagonal, contra os inimigos.', 'Pegue as cápsulas flutuantes e troque a arma por Laser ou Fire Gun.', 'Passe a porta de cada forte para alcançar a fase seguinte.'],
    faq: [
      { question: 'Esse jogo é um lançamento oficial?', answer: 'Não, É um projeto de fã feito sobre o original, e por isso os sprites e a tela de título mudam.' },
      { question: 'Quantos jogadores a versão aceita?', answer: 'Dois, alternando o controle ou jogando juntos como na máquina de dois lugares.' },
      { question: 'É tão difícil quanto o clássico?', answer: 'Sim, um toque já derruba o personagem, então as fases exigem decorar os padrões inimigos.' },
    ],
    tips: ['Não fique parado sob as torres: elas varrem a tela e derrubam quem espera.', 'Alterne entre as duas armas, porque cada uma resolve um padrão diferente.', 'Reserve o Spread para os grupos de alienígenas, não para um alvo solto.'],
  },
  'contra-hard-corps-genesis-1994': {
    howToPlay: ['Escolha um dos quatro soldados e veja a arma que ele já traz.', 'Troque os módulos de arma colhidos pelo caminho para mudar o tiro.', 'Aperte o botão no momento certo para soltar o ataque especial.', 'Escolha o rumo nas bifurcações: cada uma leva a outra fase.'],
    faq: [
      { question: 'Quantos personagens têm recursos diferentes?', answer: 'Quatro: cada um chega com uma arma própria e um recurso exclusivo, como a arma de barreira.' },
      { question: 'As fases mudam conforme o caminho escolhido?', answer: 'Sim, as rotas se dividem no mapa, e cada escolha leva a fases e chefes diferentes.' },
      { question: 'É possível pausar a partida?', answer: 'Sim, o Genesis permite pausar; aproveite para conferir a rota e o módulo de arma antes de seguir.' },
    ],
    tips: ['Aprenda a rolagem para atravessar as janelas de tiro sem perder vida.', 'Guarde o ataque especial para os chefes, não para soldados soltos.', 'Escolha o personagem antes de a rota fechar: cada um serve a um tipo de fase.'],
  },
  'contra-iii-the-alien-wars-snes-1992': {
    howToPlay: ['Corra para a direita e pule as barreiras com o pulo.', 'Mire com o direcional para atirar nas oito direções.', 'Troque de arma com o botão de seleção para usar a escopeta.', 'Aperte o botão de ombro para soltar bombas e limpar a tela.'],
    faq: [
      { question: 'Quantas armas o soldado carrega ao mesmo tempo?', answer: 'Duas: uma arma principal e outra reserva, alternadas a qualquer momento.' },
      { question: 'Para que serve a bomba?', answer: 'Ela apaga inimigos e projéteis num instante, útil quando você está cercado.' },
      { question: 'Quantas fases o jogo tem?', answer: 'Seis, alternadas entre rolagem lateral e cenários vistos de cima.' },
    ],
    tips: ['Guarde a escopeta de leque logo no começo: ele abre caminho nas fases apertadas.', 'Nas fases de cima, ande em círculos para escapar dos disparos.', 'Decore a ordem dos ataques de cada chefe antes de tentar derrotá-lo.'],
  },
  'contra-nes-1988': {
    howToPlay: ['Atire sem parar enquanto corre para a direita pela selva.', 'Mire para cima e para os lados usando o direcional.', 'Pegue a metralhadora voadora para um tiro rápido e contínuo.', 'Entre na base que rola na vertical e pule os buracos.'],
    faq: [
      { question: 'É possível jogar com duas pessoas ao mesmo tempo?', answer: 'Sim, o cooperativo aceita dois jogadores na mesma tela, cada um com seu personagem.' },
      { question: 'O que muda quando você pega uma arma especial?', answer: 'Ela troca o tiro normal por um disparo mais forte e vale pegar sempre que aparecer.' },
    ],
    tips: ['Espere o inimigo passar antes de pular, para não tomar dano no ar.', 'Fique sempre em movimento: parar perto de um rival custa vida.', 'No modo de dois jogadores, ocupem lados opostos da tela.'],
  },
  'crash-bandicoot-2-cortex-strikes-back-ps1-1997': {
    howToPlay: ['Corra entre as caixas e use o botão de giro para quebrá-las.', 'Agache e pule para passar por vãos baixos e tubulações.', 'Colete os cristais restantes antes da saída da fase.', 'Volte ao ponto de controle se um trecho ficar difícil.'],
    faq: [
      { question: 'Preciso terminar as fases na ordem do jogo?', answer: 'Não, você pode revisitar fases antigas quando um cristal novo for liberado.' },
      { question: 'O que a mochila a jato acrescenta ao jogo?', answer: 'Ela lança o bandicoot para frente com turbo nas seções mais longas.' },
      { question: 'Quanto tempo leva para terminar?', answer: 'Depende de quanto tempo você leva para achar os cristais; a campanha leva algumas horas.' },
    ],
    tips: ['Gire nas caixas amarelas: elas guardam itens e às vezes atalhos.', 'Salte duas vezes para dar o pulo duplo, útil nos vãos de terra.', 'Faça a rota dos cristais de bonificação depois de terminar a fase.'],
  },
  'crash-bandicoot-ps1-1996': {
    howToPlay: ['Use o pulo curto nas bordas e o pulo longo nos vãos largos.', 'Gire o bandicoot para estilhaçar caixas e derrubar inimigos.', 'Recolha as frutas Wumpa flutuantes para ganhar vidas extras.', 'Entre nos lugares escuros para achar itens escondidos.'],
    faq: [
      { question: 'Quantas vidas extras as frutas dão?', answer: 'Cada dez frutas rendem uma vida, e o total aparece no fim de cada fase.' },
      { question: 'Dá para concluir o jogo sem as partes opcionais?', answer: 'Dá, as áreas secretas e as frutas extras são opcionais, não obrigatórias.' },
      { question: 'As fases têm um mapa central para escolher?', answer: 'Não, cada fase segue um caminho fixo do começo ao fim, sem escolha de rota.' },
    ],
    tips: ['Não salte do mesmo jeito em todo lugar: a queda muda a distância.', 'Use o giro como defesa quando um inimigo aparecer de surpresa.', 'Repita as fases para pegar as frutas que você deixou para trás.'],
  },
  'dad-n-me-flash-2005': {
    howToPlay: ['Ande pelo bairro usando as setas do teclado.', 'Aperte A para o soco leve e S para o golpe pesado.', 'Encoste no rival e repita o botão para formar um combo.', 'Use o ataque pesado cercado para abrir espaço.'],
    faq: [
      { question: 'Quantos jogadores podem jogar ao mesmo tempo?', answer: 'Um só, com o personagem controlado pelo teclado.' },
      { question: 'Como os combos são formados?', answer: 'Golpes acertados em sequência, sem errar o tempo, sobem o medidor de combo.' },
      { question: 'Serve o objeto do cenário para atacar?', answer: 'Serve, lixeiras e caixas quebradas causam dano em vários rivais de uma vez.' },
    ],
    tips: ['Dê três golpes e recue, em vez de ficar no meio do grupo.', 'Arraste os objetos do cenário para acertar vários rivais.', 'Explore os cantos do mapa antes de seguir, há itens escondidos.'],
  },
  'donkey-kong-nes-1983': {
    howToPlay: ['Encoste na escada e use o botão de pulo para subir.', 'Pule por cima dos barris que descem em diagonal pela tela.', 'Salte as plataformas quebradas sem tocar nos pregos.'],
    faq: [
      { question: 'O que o jogador precisa fazer para vencer?', answer: 'Subir por todas as escadas até alcançar o alto da estrutura e libertar a moça' },
      { question: 'Quantos jogadores aceita o jogo?', answer: 'Dois, alternando os turnos no mesmo console.' },
      { question: 'Os barris descem sempre pelo mesmo trilho?', answer: 'Cada barril tem um trilho próprio, então a subida muda a cada etapa.' },
    ],
    tips: ['Suba sem pressa: cada andar leva alguns segundos para ser alcançado.', 'Saia da escada quando um barril estiver chegando perto do topo.', 'Nas plataformas de óleo, cuidado, elas escorregam com o movimento.'],
  },
  'double-dragon-advance-gba-2003': {
    howToPlay: ['Ande com o direcional e acerte socos e chutes.', 'Encaixe golpes seguidos para encher o medidor de combo.', 'Pegue o chicote ou a faca no chão para causar mais dano.', 'Use o golpe super cheio no momento certo contra o chefe.'],
    faq: [
      { question: 'O jogo aceita dois jogadores?', answer: 'Sim, com Jimmy Lee no segundo controle, e as lutas podem ser feitas em dupla.' },
      { question: 'Como o combo vira um ataque forte?', answer: 'Encadeie acertos sem errar o tempo até o medidor encher e solte o super.' },
      { question: 'Que armas aparecem no meio das lutas?', answer: 'Chicotes, facas e barris, deixados no chão e quebráveis por golpes.' },
    ],
    tips: ['Segure a direção para dar um passo maior e cobrir mais espaço.', 'Recuar depois de acertar evita tomar o contra-ataque do grupo.', 'Salte por cima dos rivais em vez de gastar combos neles.'],
  },
  'double-dragon-ii-revenge-nes-1989': {
    howToPlay: ['Use o direcional para andar e o botão de ataque para socar.', 'Aperte o botão de pulo para acertar um chute no ar.', 'Vire as costas para acertar o golpe pelas costas.', 'No modo de dupla, cubram a frente e a retaguarda juntos.'],
    faq: [
      { question: 'Por que o catálogo usa a versão em chinês?', answer: 'Este catálogo não tem um lançamento oficial em português para essa versão.' },
      { question: 'Quantos lutadores podem jogar juntos?', answer: 'Dois, de forma cooperativa: cada um controla um personagem na mesma briga.' },
      { question: 'O que acontece com a arma largada no chão?', answer: 'Ela some quando a área avança, então vale pegar antes de sair dali.' },
    ],
    tips: ['Revés um golpe dado de costas, o que confunde quem está atrás.', 'Pegue armas do chão e use contra grupos de inimigos.', 'Reserve o golpe forte para quando a barra do chefe estiver baixa.'],
  },
  'double-dragon-iii-the-sacred-stones-nes-1991': {
    howToPlay: ['Ande com o direcional e ataque com soco e chute.', 'Segure o botão e o direcional juntos para soltar combos.', 'Pegue armas do chão, como tacos, e use só na hora certa.', 'No chefe, ataque quando ele recuar e recue quando avançar.'],
    faq: [
      { question: 'Quantos lutadores podem ser escolhidos?', answer: 'São três personagens, cada um com golpes próprios; no Famicom o segundo jogador pega o segundo lutador na mesma tela.' },
      { question: 'O que são as pedras sagradas?', answer: 'São os três itens que o grupo recolhe ao longo das seis fases antes de enfrentar o chefe final.' },
      { question: 'Dá para jogar em dupla simultânea?', answer: 'Sim, dois jogadores na mesma tela, cada um comandando um dos lutadores disponíveis.' },
    ],
    tips: ['Economize a vida no início, os inimigos das primeiras fases são fracos.', 'Use as armas que os inimigos deixam cair contra chefes grandes.', 'Segure o botão para carregar um golpe forte, mas cuidado com a recarga.'],
  },
  'double-dragon-v-the-shadow-falls-jaguar-1994': {
    howToPlay: ['Aproxime-se do rival pela direita antes de soltar o golpe.', 'Use direcional mais botão para aplicar os golpes especiais.', 'Segure a defesa e contra-ataque quando o golpe for barrado.', 'Derrube o oponente no arremesso e ataque enquanto ele cai.'],
    faq: [
      { question: 'Quantos personagens podem ser escolhidos?', answer: 'O elenco reúne vários lutadores da série, cada um com soco, chute e um conjunto próprio de golpes especiais.' },
      { question: 'Como o torneio é vencido?', answer: 'É preciso vencer cada adversário em sequência até chegar ao confronto final contra o Mestre das Sombras.' },
      { question: 'Existe modo de vários jogadores?', answer: 'Não, A luta é sempre de um contra um, então você comanda apenas um lutador por vez.' },
    ],
    tips: ['Teste o botão de defesa logo no início, bloqueios cronometrados abrem o golpe.', 'Vá para o canto do oponente quando ele recuar, isso corta as esquivas dele.', 'Não segure o botão de ataque sem parar, ele deixa o personagem exposto.'],
  },
  'doudizhu-gcoin-html5-2013': {
    howToPlay: ['Escolha a carta para a mão do landlord na fase de lances.', 'Jogue combinações do mesmo tipo para subir o lance.', 'Solte as cartas mais altas quando a dupla pressiona.', 'Passe quando não tiver uma combinação maior para responder.'],
    faq: [
      { question: 'Quantas pessoas jogam numa rodada?', answer: 'Três: o landlord de um lado e dois adversários que formam uma dupla do outro.' },
      { question: 'Como as cartas coringa entram no jogo?', answer: 'Elas substituem qualquer carta ao montar uma combinação e valem mais que as comuns.' },
      { question: 'Como se encerra a rodada?', answer: 'Esvaziando a mão antes dos outros; quem escapa primeiro com a última carta encerra o lance.' },
    ],
    tips: ['Guarde as cartas de coringa para o fim, elas quebram qualquer impasse.', 'Não gaste o dois cedo, ele sustenta sua maior combinação.', 'Se a dupla jogar valendo, saia da mão com lances curtos e médios.'],
  },
  'doudizhu-html5-2013': {
    howToPlay: ['Selecione as cartas do lance e confirme o envio.', 'Defenda com a mesma combinação, em tipo e valor maior.', 'Cuidado com os coringas, eles trocam qualquer carta na hora.', 'Fique com as três cartas reservadas ao ser escolhido.'],
    faq: [
      { question: 'Como funcionam as fases de uma rodada?', answer: 'Primeiro os jogadores lancesiam para definir o landlord; depois todos jogam até alguém esvaziar a mão.' },
      { question: 'Posso responder com um tipo diferente de combinação?', answer: 'Não, a resposta precisa manter o tipo: um trio de cartas só é aceito contra outro trio.' },
      { question: 'Preciso de mais de uma pessoa para jogar?', answer: 'Você pode ocupar as três posições sozinho, alternando os turnos entre elas.' },
    ],
    tips: ['Abra a mão do landlord com uma sequência média e guarde a maior para o fim.', 'Se os dois jogarem juntos, passe e espere um deles expor a mão.', 'Acerte o momento de passar, passar cedo demais entrega a rodada.'],
  },
  'fifa-2000-major-league-soccer-ps1-1999': {
    howToPlay: ['Use o direcional para correr e virar o corpo do jogador.', 'Aperte o botão de passe e o companheiro mais próximo recebe.', 'Segure o botão de chute e solte no ângulo para bater forte.', 'Troque de jogador com o botão de seleção e marque o rival.'],
    faq: [
      { question: 'Posso montar meu time?', answer: 'Sim, antes das partidas você escolhe os atletas, a formação e quem fica no banco.' },
      { question: 'Quanto tempo dura uma partida?', answer: 'O tempo é o do futebol real, com a opção de ajustá-lo antes de a bola rolar.' },
      { question: 'Um jogador comanda o time inteiro?', answer: 'Sim, mas a câmera segue o atleta com a bola; nas defesas é preciso trocar de personagem.' },
    ],
    tips: ['Passe curto e seguro, lançamentos longos viram posse do rival.', 'Corra sem manter o sprint o tempo todo, o cansaço reduz a velocidade.', 'Afaste-se da área antes do chute para não travar o goleiro.'],
  },
  'final-fight-3-snes-1992': {
    howToPlay: ['Ande para os lados e ataque com soco e chute.', 'Segure o botão e o direcional juntos para o combo.', 'Use o super com a barra cheia, ele limpa uma turba.', 'Pegue armas do chão e use antes que o tempo acabe.'],
    faq: [
      { question: 'Quantos personagens jogáveis há?', answer: 'Três, cada um com golpes e um super diferentes, e o time pode andar em dupla.' },
      { question: 'As fases têm caminhos alternativos?', answer: 'Têm, cada rua se divide e o desvio leva a outros inimigos e ao mesmo chefe.' },
      { question: 'As armas podem ser usadas a qualquer momento?', answer: 'Só enquanto estiverem na tela; depois somem, e o personagem volta aos punhos.' },
    ],
    tips: ['Reserva o super para o momento em que a turba te cerca.', 'Ataque de lado e pelas costas, o dano dos inimigos é menor assim.', 'Mova o parceiro para longe, os chefes acertam quem está perto.'],
  },
  'fire-emblem-the-blazing-blade-gba-2003': {
    howToPlay: ['Selecione a unidade e veja as casas destacadas.', 'Combine armas pelo tipo para explorar a fraqueza do inimigo.', 'Use item para curar, com curandeiros atrás dos cavaleiros.', 'Antes de fechar o turno, confira o alcance dos ataques.'],
    faq: [
      { question: 'Quantos jogadores podem jogar?', answer: 'É um jogo de um jogador só, com um esquadrão inteiro sob seu comando em cada mapa.' },
      { question: 'Posso recuperar um personagem caído?', answer: 'Não, quem morre em batalha some da campanha de forma definitiva.' },
      { question: 'As conversas de apoio mudam o jogo?', answer: 'Sim, elas liberam bônus de atributos entre aliados compatíveis conforme a afinidade sobe.' },
    ],
    tips: ['Verifique o alcance dos arqueiros inimigos antes de avançar.', 'Em floresta e fortificação a unidade ganha defesa extra.', 'Suba o nível dos lordes sem sacrificar os magos.'],
  },
  'flame-dragon-knight-2-dos-1995': {
    howToPlay: ['Mova a unidade e confira os passos que restam no turno.', 'Atacar de lado ou pelas costas aumenta o dano do golpe.', 'Use a magia para eliminar magos inimigos antes que agirem.', 'Gaste poções quando a vida do guerreiro da linha cair.'],
    faq: [
      { question: 'O tabuleiro é o mesmo em todas as fases?', answer: 'Não, cada mapa tem um objetivo e um desenho próprios, com os inimigos em posições diferentes.' },
      { question: 'A partida pode ser salva?', answer: 'Sim, o jogo salva o progresso em alguns momentos e você pode continuar depois.' },
      { question: 'Itens escondidos mudam a partida?', answer: 'Mudam, poções e equipamentos achados pelo mapa ajudam a sobreviver às fases mais duras.' },
    ],
    tips: ['Deixe os magos atrás dos guerreiros que protegem a linha.', 'Contorne os grupos de inimigos em vez de atacar de frente.', 'Use a arma mais forte só quando o golpe acertar as costas.'],
  },
  'flame-dragon-knights-seal-of-the-evil-god-dos-1994': {
    howToPlay: ['Mova o cursor pelo mapa e escolha a peça que vai atacar.', 'Indique a direção do movimento e confirme a parada.', 'Escolha atacar, defender ou usar item no menu do turno.', 'Confira vida e magia de cada unidade antes de terminar a fase.'],
    faq: [
      { question: 'Como o combate funciona?', answer: 'Cada unidade se move por turnos em uma grade; atacar, defender e usar item gastam o turno inteiro dela.' },
      { question: 'O grupo tem mais de um personagem?', answer: 'Sim, o grupo reúne heróis de classes diferentes, e cada um tem habilidades e alcance de ataque próprios.' },
      { question: 'Vale treinar antes das batalhas maiores?', answer: 'Sim, os primeiros mapas servem para ganhar experiência e subir de nível antes dos chefes.' },
    ],
    tips: ['Posicione os arqueiros em terreno alto para cobrar alcance com segurança.', 'Mantenha os magos atrás de guerreiros de armadura pesada.', 'Gaste a magia de área quando o grupo de inimigos estiver juntado.'],
  },
  'from-tv-animation-slam-dunk-2-snes-1995': {
    howToPlay: ['Escolha a escola e o time que vão entrar em campo.', 'Conduza o atleta pelo direcional e peça o passe.', 'Arremesse de perto da cesta para ter mais chance de acerto.', 'Fique na linha do adversário para roubar a bola.'],
    faq: [
      { question: 'Como funciona a defesa?', answer: 'Você alinha o seu atleta com o adversário e tenta roubar a bola antes que ele finalize o lance.' },
      { question: 'Para que serve a barra de força?', answer: 'Quando ela enche, o atleta pode soltar um lance especial mais forte ou mais difícil de defender.' },
      { question: 'Quantos atletas ficam na quadra?', answer: 'Cada equipe leva dois jogadores para a tela, então a partida acontece em duelos de par contra par.' },
    ],
    tips: ['Use o turbo só em arrancadas curtas para não cansar o atleta.', 'Passe para quem estiver livre antes de arriscar um arremesso de longe.', 'Guarde os lances especiais para os minutos finais do confronto.'],
  },
  'gals-panic-arcade': {
    howToPlay: ['Escolha uma borda livre da tela para começar o traçado.', 'Estenda a linha pelas áreas vazias, sem tocar em inimigos.', 'Feche o contorno no ponto de partida para cercar a área.', 'Recomece em outra borda quando a linha estiver exposta.'],
    faq: [
      { question: 'O que o jogo pede ao jogador?', answer: 'Que você ligue linhas de borda em borda para dividir a tela e fechar áreas com inimigos dentro.' },
      { question: 'As imagens são explícitas?', answer: 'A versão original de arcade traz conteúdo adulto, e a própria tela inicial avisa isso antes da partida.' },
      { question: 'Como as vidas são perdidas?', answer: 'Um traço que toca um inimigo ou cruza outro traço tira uma vida e devolve o jogo ao começo.' },
    ],
    tips: ['Cerque áreas pequenas primeiro, porque o erro no traço sai mais barato.', 'Corte os inimigos pelo canto da área em vez de tentar pelo meio.', 'Guarde os créditos extras para quando a tela estiver limpa de ameaças.'],
  },
  'geometry-dash-advance-gba-2025': {
    howToPlay: ['Mapeie o botão de ação do teclado para o salto do cubo.', 'Toque no compasso para o cubo pular no tempo certo.', 'Ative o modo de prática para treinar o mesmo trecho.', 'Alinhe o personagem ao chão antes de cada obstáculo.'],
    faq: [
      { question: 'Como funciona o salto?', answer: 'Um toque no botão de ação faz o cubo pular, e o acerto depende do compasso da trilha sonora.' },
      { question: 'Existe um modo de treino?', answer: 'Sim, o modo de prática reinicia o trecho assim que você erra, para memorizar a sequência inteira.' },
      { question: 'Foi feito para console ou para navegador?', answer: 'A versão original mira o Game Boy Advance, e a emulação no site usa os comandos mapeados.' },
    ],
    tips: ['Pratique devagar: acertar o tempo vale mais do que reagir no último instante.', 'Memorize a sequência de espinhos antes de aumentar a velocidade da trilha.', 'Conte o compasso em voz alta para acertar os saltos seguidos.'],
  },
  'ghost-chaser-densei-snes-1994': {
    howToPlay: ['Escolha um dos três lutadores antes de começar a fase.', 'Chegue perto do alvo e use o botão de ataque para socar.', 'Salte com o botão de pulo para passar por cima dos golpes.', 'Toque duas vezes na direção para atacar em investida.'],
    faq: [
      { question: 'Quantos lutadores existem?', answer: 'São três guerreiros cibernéticos, e cada um usa armas e combinações diferentes contra os mesmos inimigos.' },
      { question: 'Como se faz um arremesso?', answer: 'Basta andar direto contra o inimigo: a colisão vira um arremesso que derruba o alvo.' },
      { question: 'O golpe de grupo custa vida?', answer: 'Sim, o ataque que limpa a área ao redor consome um pouco da sua vida, então use com cuidado.' },
    ],
    tips: ['Alinhe-se na vertical com o alvo antes de acertar o soco.', 'Use o golpe especial quando a barra de energia estiver cheia.', 'Limpe primeiro os inimigos fracos para não acabar cercado.'],
  },
  'golden-axe-ii-genesis-1991': {
    howToPlay: ['Escolha entre o guerreiro, o Bárbaro e a Ninja no início.', 'Ande para a frente e ataque o grupo de inimigos.', 'Pule sobre os adversários para escapar dos golpes de baixo.', 'Pegue os livros dos magos verdes para lançar feitiços.'],
    faq: [
      { question: 'O que muda entre os três heróis?', answer: 'Cada um tem uma arma e um conjunto de feitiços próprios, então o estilo muda o ritmo da briga.' },
      { question: 'De onde vem a magia?', answer: 'Magos verdes deixam livros ao serem derrotados, e pegar cada um libera o uso do feitiço correspondente.' },
      { question: 'A montaria é obrigatória?', answer: 'Não, mas o dragão que surge em alguns trechos encurta o caminho e evita parte das lutas.' },
    ],
    tips: ['Escolha a arma oferecida depois de cada chefe conforme o estilo do herói.', 'Guarde o feitiço para os chefes, quando a tela enche de inimigos.', 'Salte entre os grupos para não ficar preso no meio da multidão.'],
  },
  'grand-theft-auto-2-ps1-1999': {
    howToPlay: ['Dirija com o direcional e use o botão de ação para acelerar.', 'Entregue serviços de táxi ou de carga para ganhar dinheiro.', 'Toque no botão de tiro para atirar nas perseguições.', 'Estacione na garagem de repintura para limpar o procurado.'],
    faq: [
      { question: 'Como a polícia é dispensada?', answer: 'É preciso levar o carro até uma garagem de repintura, onde o nível de procurado cai a zero.' },
      { question: 'Servir a uma gangue atrapalha a outra?', answer: 'Sim, trabalhar para uma facção faz as rivais perderem o respeito por você e reagirem de forma hostil.' },
      { question: 'Como se controla o carro?', answer: 'Pelo direcional, com o botão de ação acelerando e o botão de tiro atacando durante as perseguições.' },
    ],
    tips: ['Comece pelos serviços simples para aprender o mapa sem chamar atenção.', 'Abandone o veículo quando ele estiver muito danificado.', 'Cumpra trabalhos de facções diferentes para abrir novas áreas da cidade.'],
  },
  'grand-theft-auto-chinatown-wars-nds-2009': {
    howToPlay: ['Toque nos ícones da tela para mover o personagem.', 'Arraste o dedo embaixo da tela para dirigir o carro.', 'Passe pelo norte do carro para ligar o motor e arrancar.', 'Escolha o coquetel molotov no menu e jogue no grupo.'],
    faq: [
      { question: 'Como Huang Lee ganha dinheiro?', answer: 'Aceitando serviços das facções, que pagam em dinheiro e liberam armas melhores com o tempo.' },
      { question: 'A tela de toque é só um extra?', answer: 'Não, ela reúne os comandos de mover, dirigir, roubar carro e atirar, e o teclado cobre só parte disso.' },
      { question: 'Dá para trocar de veículo?', answer: 'Sim, você toma os carros direto na rua, e cada modelo anda e acelera de um jeito diferente.' },
    ],
    tips: ['Pinte o carro numa oficina para despistar a polícia mais rápido.', 'Guarde o molotov para cercar o grupo quando ele fecha o caminho.', 'Comece nas missões de tráfico para ter dinheiro e armas novas.'],
  },
  'grand-theft-auto-london-1969-ps1-1999': {
    howToPlay: ['Entre num telefonema e aceite o trabalho do submundo', 'Roube carros e fuja com o botão principal acionado', 'Saia do veículo para cumprir objetivos a pé', 'Apague as estrelas de procurado com os ícones de suborno'],
    faq: [
      { question: 'Como os trabalhos são aceitos?', answer: 'Procure os telefonemas espalhados pela cidade e ative o trabalho que quiser assumir.' },
      { question: 'O que o nível de procurado faz?', answer: 'Ele intensifica a resposta policial, e as estrelas só caem quando você some de vista ou suborna.' },
      { question: 'Dá para jogar direto no navegador?', answer: 'A página roda a versão de PlayStation 1 no navegador, sem você instalar emulador algum.' },
    ],
    tips: ['Troque de veículo logo após o crime, porque a polícia segue o carro', 'Explore os ícones de suborno antes de aceitar trabalhos arriscados', 'Atalhos estreitos entre prédios quebram a linha de visão da perseguição'],
  },
  'grand-theft-auto-ps1-1997': {
    howToPlay: ['Ligue para o telefonema e escolha a missão oferecida', 'Conduza com o direcional e ataque com o botão de ação', 'Abandone o carro e use as vielas para despistar a polícia'],
    faq: [
      { question: 'Quantas cidades aparecem no jogo?', answer: 'São três cidades americanas, e a maior parte das missões acontece em Liberty City.' },
      { question: 'Posso escolher a ordem das missões?', answer: 'Não, cada telefonema libera um trabalho por vez, conforme a ordem do mapa.' },
      { question: 'Como se sai de uma perseguição?', answer: 'Some de vista, mude de carro ou apague as estrelas nos pontos de suborno da cidade.' },
    ],
    tips: ['Comece pelos trabalhos simples para juntar dinheiro e comprar carro melhor', 'O perseguidor mira no modelo do veículo, então trocar de carro engana a polícia', 'Guarde as armas espalhadas pelas ruas para as missões mais tensas'],
  },
  'harry-potter-and-the-philosopher-s-stone-ps1-2001': {
    howToPlay: ['Ande com o direcional e interaja usando o botão de ação', 'Aplique o feitiço da aula no objeto que ela indica', 'Alinhe a câmera antes de pular os trechos de plataforma', 'Entre na partida de Quidditch ao final do jogo'],
    faq: [
      { question: 'Quantos feitiços o jogo ensina?', answer: 'Vários ao longo das aulas, e cada um resolve um enigma específico de Hogwarts.' },
      { question: 'Tem Quidditch no jogo?', answer: 'Sim, o último capítulo traz a partida de Quidditch dentro do castelo.' },
      { question: 'Dá para jogar com mais de uma pessoa?', answer: 'Não, é uma aventura de um único jogador do começo ao fim.' },
    ],
    tips: ['Ancore o personagem na borda da plataforma antes de saltar', 'Repita a aula até decorar o feitiço e ganhar tempo nas cenas', 'Os andares extras escondem cartas de bruxo e objetos para colecionar'],
  },
  'hikaru-no-go-gba-2002': {
    howToPlay: ['Alterne os turnos com o adversário, uma peça por vez', 'Encerre grupos inteiros para capturar as peças dele', 'Abra dois olhos no seu grupo para torná-lo vivo'],
    faq: [
      { question: 'Preciso saber jogar go antes?', answer: 'Não, as primeiras cenas explicam como cercar peças e abrir espaços no grupo.' },
      { question: 'Como o jogo avança de fase?', answer: 'Cada partida vencida libera o próximo adversário e novas cenas de história.' },
      { question: 'Tem modo para dois jogadores?', answer: 'Não, os confrontos são contra o sistema, um duelo por vez.' },
    ],
    tips: ['Abra dois olhos antes de investir num grupo grande de pedras', 'Estude as partidas gravadas para decorar aberturas conhecidas', 'Ataque onde o rival tem poucos apoios, não onde há mais peças'],
  },
  'hong-kong-mahjong-html5': {
    howToPlay: ['Compre a peça e descarte uma a cada turno', 'Feche a mão com quatro grupos e um par', 'Confira na tela de regras o mínimo de fan desta versão', 'Valide o fechamento para receber a pontuação'],
    faq: [
      { question: 'Quantas peças tem o jogo?', answer: 'São 136 peças, sendo 108 numeradas entre bambu, caracteres e círculos e 28 de honra.' },
      { question: 'Como a pontuação é calculada?', answer: 'Cada mão vale um número de fan, de um a dez, e apenas quem fecha recebe os pontos.' },
      { question: 'Existe aposta real no site?', answer: 'Não, o jogo é gratuito, sem dinheiro, sem apostas e sem qualquer forma de pagamento.' },
    ],
    tips: ['Só vale fechar depois de passar do mínimo de fan exigido aqui', 'Guardar duas peças iguais evita um descarte que entrega a mão', 'Quem puxa a peça que fecha sozinho paga a mão inteira'],
  },
  'initial-d-another-stage-cn-gba-2002': {
    howToPlay: ['Escolha entre acelerar, frear, derrapar ou ultrapassar', 'Confira o mapa da COURSE para antecipar as curvas fechadas', 'Observe a tensão do carro e a aderência dos pneus'],
    faq: [
      { question: 'É um jogo de direção tradicional?', answer: 'Não, você escolhe comandos em cada decisão e não segura o volante em tempo real.' },
      { question: 'O que indica a tensão do carro?', answer: 'Quanto mais perto do limite, menos controle você tem sobre a derrapagem na curva.' },
      { question: 'Cada etapa tem um rival fixo?', answer: 'Sim, cada trecho da serra é disputado contra um piloto específico da série.' },
    ],
    tips: ['Derrape cedo demais custa velocidade na saída da curva', 'Use a ultrapassagem só quando o rival já saiu da pista', 'Reserve o impulso para a reta depois da sequência de curvas'],
  },
  'initial-d-another-stage-gba-2003': {
    howToPlay: ['Freie e vire ao mesmo tempo para iniciar a derrapagem', 'Acelere durante a derrapagem para não perder o rumo', 'Aprenda o ponto de freio de cada curva da montanha'],
    faq: [
      { question: 'Qual é o objetivo nas corridas?', answer: 'Vencer o rival da vez em uma disputa de montanha, sem deixar o carro girar.' },
      { question: 'As pistas são as mesmas da série?', answer: 'Sim, as corridas acontecem em estradas de montanha conhecidas dos capítulos do anime.' },
      { question: 'Aceita dois jogadores na mesma tela?', answer: 'Não, cada corrida é disputada contra o computador, um adversário por vez.' },
    ],
    tips: ['Um toque curto no freio mantém o carro deslizando e rápido', 'Melhorar o carro compensa quando a pista fica estreita e íngreme', 'Encadeie curvas derrapando, mas não junte dois erros seguidos'],
  },
  'initial-d-ps1-1998': {
    howToPlay: ['Freie antes da curva e vire para derrapar, acelerando depois', 'Use o nitro na reta para abrir distância do rival', 'Desvie dos guardrails, pois a batida encerra a corrida'],
    faq: [
      { question: 'Tem modo de história?', answer: 'Sim, o jogo segue a trama do anime e libera rivais novos capítulo a capítulo.' },
      { question: 'Como funciona a derrapagem?', answer: 'Frear e virar juntos iniciam o slides, e sem acelerar o carro perde velocidade.' },
      { question: 'Quanto tempo dura cada corrida?', answer: 'São duelos curtos de montanha, decididos nas curvas e não no meio da reta.' },
    ],
    tips: ['Toque curto no freio mantém o carro deslizando sem perder o rumo', 'Melhorie o motor antes de aceitar subidas mais exigentes', 'O lugar de largada vale mais do que arriscar a primeira curva'],
  },
  'international-superstar-soccer-pro-ps1-1997': {
    howToPlay: ['Conduza o atleta com a bola usando o direcional.', 'Passe para o companheiro com o botão de ação.', 'Chute em direção ao gol com o botão de finalização.', 'Abra as laterais para criar espaço na área.'],
    faq: [
      { question: 'Quantos atletas ficam em campo em cada equipe?', answer: 'Onze por lado, com substituições ao longo do tempo normal da partida.' },
      { question: 'Como o jogo trata as faltas e o relógio?', answer: 'Uma falta interrompe a jogada, avança o relógio e dá ao adversário uma cobrança perto da área.' },
      { question: 'Existe campanha ou progresso para guardar?', answer: 'Não há campanha: cada partida é independente e nada de atributos ou elenco é salvo.' },
    ],
    tips: ['Comece com passes curtos até acertar o ritmo do time.', 'Chute de fora de área quando o goleiro sair do gol.', 'No escanteio, mire num atacante dentro da pequena área.'],
  },
  'international-superstar-soccer-snes-1995': {
    howToPlay: ['Conduza o atleta da bola com o direcional do controle.', 'Passe curto para o companheiro com o botão de ação.', 'Use o carrinho para tirar a bola do adversário próximo.', 'Chute com força para superar o goleiro adversário.'],
    faq: [
      { question: 'Quantas pessoas podem jogar juntas?', answer: 'Duas: cada uma comanda um time no mesmo teclado, e o controle acompanha a posse de bola.' },
      { question: 'O que a versão de Super Famicom tem de diferente?', answer: 'O elenco é formado por seleções internacionais e a tela tem menos opções de câmera que as versões de PlayStation.' },
      { question: 'Uma falta interrompe a partida?', answer: 'Sim: o relógio avança e o adversário ganha uma cobrança de falta no lugar da jogada.' },
    ],
    tips: ['Passe pela lateral para escapar da marcação do zagueiro.', 'Guarde o chute forte para a área, não para o meio-campo.', 'Recolha a defesa quando estiver vencendo por um gol.'],
  },
  'jackal-nes-1988': {
    howToPlay: ['Leve o jipe em oito direções usando o direcional.', 'Atire para frente com o botão da metralhadora.', 'Solte granadas na direção mirada para destruir bunkers.', 'Passe por cima dos prisioneiros para resgatá-los.'],
    faq: [
      { question: 'O que acontece com os prisioneiros resgatados?', answer: 'Eles entram no helicóptero e o jogo libera uma arma mais forte para a próxima área.' },
      { question: 'É possível jogar com duas pessoas?', answer: 'Sim, a versão de NES tem modo para dois que alterna o controle do jipe na mesma tela.' },
      { question: 'Quantas vidas o jipe tem?', answer: 'São poucas, e cada jipe perdido joga você de volta ao começo do trecho percorrido.' },
    ],
    tips: ['Entre pelo alto do acampamento para escapar dos tanques.', 'Solte a granada e recue, porque a explosão alcança o jipe.', 'Entregue os reféns no helicóptero antes de encarar o chefe.'],
  },
  'jian-xia-qing-yuan-wai-chuan-yue-ying-chuan-shuo-html5-2001': {
    howToPlay: ['Andance pelo mapa isométrico com as teclas de direção.', 'Use o botão de golpe quando o inimigo chegar perto.', 'Golpes especiais acertam vários inimigos de uma vez.', 'Esquive para fora do alcance da arma do adversário.'],
    faq: [
      { question: 'O que o espadachim procura durante a viagem?', answer: 'Ele busca a verdade sobre a morte do pai e domina técnicas marciais mais fortes pelo caminho.' },
      { question: 'Como funciona a energia interna?', answer: 'Golpes técnicos e esquivas gastam energia interna, que volta aos poucos conforme o tempo passa.' },
      { question: 'O combate é por turnos?', answer: 'Não: a luta é em tempo real, com golpes, desvios e itens consumidos durante o confronto.' },
    ],
    tips: ['Guarde poções de vida para os chefes, não para inimigos comuns.', 'Treine combos básicos contra inimigos fracos para ganhar experiência.', 'Converse com os moradores antes de seguir para a próxima região.'],
  },
  'jin-yong-heroes-2-enhanced-flash-2006': {
    howToPlay: ['Distribua pontos de força, agilidade e inteligência.', 'Fale com mestres e aldeões para receber missões.', 'Vença duelos por turnos alternando golpes e itens.', 'Recrute companheiros antes de enfrentar inimigos fortes.'],
    faq: [
      { question: 'As decisões alteram o final da história?', answer: 'Sim: o alinhamento moral do herói muda e abre caminhos diferentes no enredo.' },
      { question: 'O que se aprende com os mestres?', answer: 'Cada mestre ensina uma arte marcial própria, e os livros de técnica escondidos revelam golpes melhores.' },
      { question: 'É preciso vencer combates para avançar?', answer: 'Não: explorar e conversar já abrem caminhos, e só as missões com luta exigem vitória.' },
    ],
    tips: ['Comece com tarefas simples para subir de nível sem gastar itens.', 'Prefira dois ou três golpes fortes a muitos golpes fracos.', 'Gaste pontos de atributo com calma: cada escolha muda o estilo.'],
  },
  'jin-yong-heroes-3-flash-2009': {
    howToPlay: ['Responda ao questionário inicial para fixar seus atributos.', 'Treine os meridianos para aumentar força e agilidade.', 'Encontre mestres de várias seções e peça aulas a eles.', 'Use energia interna em duelos longos contra chefes.'],
    faq: [
      { question: 'O questionário realmente muda o jogo?', answer: 'Sim: as respostas definem os atributos iniciais e o tipo de escola que o herói procura.' },
      { question: 'Existem eventos com horário marcado?', answer: 'Sim: alguns acontecimentos acontecem em datas fixas, então vale organizar a viagem antes.' },
      { question: 'Preciso treinar antes de entrar num torneio?', answer: 'Não é obrigatório, mas chegar com atributos baixos costuma custar energia e itens.' },
    ],
    tips: ['A primeira energia interna aprendida muda o ritmo das lutas.', 'Viaje aos cenários famosos para desbloquear técnicas avançadas.', 'Crie laços com os companheiros antes dos torneios.'],
  },
  'jin-yong-qun-xia-zhuan-dos-1996': {
    howToPlay: ['Crie o herói e distribua os atributos iniciais.', 'Viaje pelo mapa conversando com os moradores de cada cidade.', 'Treine nas escolas de artes marciais para aprender golpes.', 'Use itens de cura nos personagens feridos durante o duelo.'],
    faq: [
      { question: 'O mundo é realmente aberto?', answer: 'Sim: o mapa deixa você ir a qualquer região já visitada e voltar quando quiser, sem ordem fixa.' },
      { question: 'Como os companheiros entram no grupo?', answer: 'Eles aparecem pelo caminho e se juntam a você depois de uma conversa.' },
      { question: 'As escolhas mudam o desfecho?', answer: 'Sim: o comportamento moral e a reputação alteram o rumo da história e dos duelos.' },
    ],
    tips: ['Recrute um grupo equilibrado antes de encarar os chefes.', 'Explore os mapas de dia para achar tesouros escondidos.', 'Compre equipamento no mercado de cada cidade antes de viajar.'],
  },
  'jojo-s-bizarre-adventure-ps1-1998': {
    howToPlay: ['Escolha o lutador e aprenda o golpe básico antes da luta.', 'Invoque o Stand com o botão próprio para atacar e defender.', 'Ataque de perto no ritmo do adversário para abrir combos.', 'Use o super golpe quando o medidor de Stand estiver cheio.'],
    faq: [
      { question: 'O que é o Stand?', answer: 'É a entidade espiritual de cada personagem, com golpes próprios que mudam o andamento da luta.' },
      { question: 'O medidor de Stand pode acabar?', answer: 'Sim: quando esgota, o Stand desaparece e o lutador fica exposto por alguns instantes.' },
      { question: 'Tem modo versus para dois jogadores?', answer: 'A edição de PlayStation é de um jogador, focada no treino contra a máquina.' },
    ],
    tips: ['Segure o Stand só quando for atacar: o medidor acaba rápido.', 'Esquive para trás no momento do golpe para contra-atacar.', 'Treine os combos do seu lutador no modo de treino.'],
  },
  'jurassic-park-genesis-1993': {
    howToPlay: ['Ande com o direcional e mire com o botão de ataque.', 'Use os dardos não letais para atordoar os dinossauros pequenos.', 'Procure cartões de acesso e terminais de computador em cada área.', 'Use a grama alta e as cercas elétricas para fugir dos raptores.'],
    faq: [
      { question: 'Qual é o objetivo principal do jogo?', answer: 'Restaurar a energia dos sistemas de segurança do parque e sobreviver aos dinossauros da ilha.' },
      { question: 'Os dardos machucam os dinossauros?', answer: 'Não, eles apenas atordoam os bichos pequenos por algum tempo; os maiores exigem esquiva e timing.' },
      { question: 'É um jogo para uma pessoa só?', answer: 'Não, é de um jogador só: você controla Grant do começo ao fim da aventura.' },
    ],
    tips: ['Guarde os dardos para as fugas, já que eles não machucam, mas atrasam o predador.', 'Explore os cantos de cada fase, cartões e terminais raramente ficam no caminho principal.', 'Use as cercas elétricas e a grama alta para despistar o tiranossauro.'],
  },
  'king-of-gladiator-arcade-2002': {
    howToPlay: ['Use o ataque leve e o pesado para montar combos de três golpes.', 'Ataque e salto juntos liberam o golpe especial que limpa a área.', 'Mude de posição para não ficar cercado pelos inimigos das laterais.', 'Pegue as armas largadas no chão para aumentar o alcance dos golpes.'],
    faq: [
      { question: 'O golpe especial custa vida?', answer: 'Sim, ele consome uma parte da sua vida, por isso vale guardá-lo para os momentos de aperto.' },
      { question: 'Como enfrentar os chefes de fase?', answer: 'Eles avisam antes de atacar: desvie da investida e contra-ataque enquanto se recuperam.' },
      { question: 'Os itens de cura devem ser usados nos chefes?', answer: 'Guarde os itens para os chefes, porque nas fases comuns é mais fácil se recuperar.' },
    ],
    tips: ['Isole um inimigo por vez em vez de atacar o grupo inteiro de frente.', 'Recolha as armas caídas antes de cada luta de meio de fase.', 'O golpe de pulo derruba vários inimigos de uma vez, útil em corredores estreitos.'],
  },
  'knights-of-valour-plus-arcade-1999': {
    howToPlay: ['Escolha um dos cinco guerreiros e mova-se com o direcional.', 'Combine ataque e salto para executar o golpe especial do personagem.', 'Pegar espadas e lances aumenta o dano dos golpes por alguns instantes.', 'Alimentos no chão recuperam vida, especialmente antes dos chefes.'],
    faq: [
      { question: 'Quantos personagens jogáveis existem?', answer: 'São cinco guerreiros, e cada um tem um visual e um golpe especial diferente.' },
      { question: 'Para que serve a barra de magia?', answer: 'Quando ela enche, os super golpes são liberados e valem mais com vários inimigos por perto.' },
      { question: 'Armas ajudam contra os chefes?', answer: 'Ajudam bastante, porque espadas e lances aumentam o dano e os chefes aguentam muitos golpes.' },
    ],
    tips: ['Aprenda o combo básico do seu lutador antes de atacar em todas as direções.', 'Esquive dos ataques sinalizados dos chefes e contra-ataque na recuperação deles.', 'Recolha a comida do chão: recuperar um pouco de vida evita perder a fase por pouco.'],
  },
  'labrador-and-his-friends-nintendo-ds-2009': {
    howToPlay: ['Escolha o filhote, dê um nome e cuide dele todos os dias.', 'Use a caneta da tela de toque para dar banho e pentear o pelo.', 'Fale o nome do cão no microfone para executar o comando ensinado.', 'Chame o cachorro para buscar a bolinha e subir a felicidade.'],
    faq: [
      { question: 'É preciso ter microfone para jogar?', answer: 'Sim, para os comandos de voz; no navegador o microfone pode não funcionar e alguns comandos ficam sem resposta.' },
      { question: 'Quantos cães posso cuidar ao mesmo tempo?', answer: 'Vários: você desbloqueia outras raças e divide a atenção entre os bichos da casa.' },
      { question: 'O que acontece se eu descuidar do filhote?', answer: 'A saúde e a felicidade caem, o cão fica mais quieto e passa a errar os truques com frequência.' },
    ],
    tips: ['Alimente e dê água em intervalos curtos para manter os medidores estáveis.', 'Ensine um truque por dia, porque o cão esquece o que não é treinado.', 'Brincar cansa o animal, então reserve momentos de descanso na rotina.'],
  },
  'life-force-nes-1988': {
    howToPlay: ['Mova a nave com o direcional e atire com o botão principal.', 'Pegue as cápsulas de laser para disparar mais tiros ao mesmo tempo.', 'Guarde os satélites Option, que acompanham a nave e somam ataques.', 'Desvie dos tiros inimigos em vez de revidar em corredores estreitos.'],
    faq: [
      { question: 'Quantas fases tem o jogo?', answer: 'São seis áreas infestadas por alienígenas, incluindo o interior de uma criatura gigante.' },
      { question: 'O que indica o medidor de força vital?', answer: 'Ele mostra a integridade do casco: quando esvazia, a partida acaba e a fase recomeça do início.' },
      { question: 'As fases verticais são mais difíceis?', answer: 'São, porque o corredor é estreito e a mira é limitada; desça devagar nas curvas.' },
    ],
    tips: ['Pegue os satélites Option cedo, dois deles já dobram o poder de tiro.', 'Memorize a sequência de disparos dos chefes, ela se repete a cada tentativa.', 'Use o laser ondulado contra grupos de inimigos, e não contra um alvo só.'],
  },
  'light-and-darkness-crystal-conflict-nes-2003': {
    howToPlay: ['Fale com os moradores das cidades para receber e entregar missões.', 'Explore as estradas e masmorras, onde os encontros são aleatórios.', 'No menu de batalha escolha atacar, usar magia, item ou fugir.', 'Compre armas e armaduras nas lojas antes de descer às masmorras.'],
    faq: [
      { question: 'Como funciona o combate por turnos?', answer: 'Você escolhe a ação do personagem no menu e o inimigo responde logo em seguida.' },
      { question: 'Dá para fugir de uma batalha?', answer: 'Dá, mas o resultado é aleatório e a fuga pode falhar, expondo o grupo ao contra-ataque.' },
      { question: 'Vale a pena salvar o progresso?', answer: 'Salve antes de entrar em masmorras, porque as lutas gastam itens e vida do grupo.' },
    ],
    tips: ['Comece pelos inimigos fracos perto da cidade inicial para ganhar ouro e experiência.', 'Mantenha itens de cura no inventário e guarde a magia para os chefes.', 'Melhore o equipamento de todo o grupo, e não só do herói da frente.'],
  },
  'lilo-stitch-trouble-in-paradise-ps1-2002': {
    howToPlay: ['Confira na tela de opções o mapeamento de direção, botões e Start.', 'Troque de personagem quando a fase pedir a habilidade do outro.', 'Pule entre plataformas e escadas para alcançar o fim de cada trecho.', 'Recolha os itens brilhantes pelo caminho, eles valem pontos na fase.'],
    faq: [
      { question: 'Como eu troco de personagem?', answer: 'A própria fase avisa qual dos dois está ativo, e você muda conforme o trecho que vem a seguir.' },
      { question: 'O jogo aceita mais de um jogador?', answer: 'Não, cada fase é resolvida com um único controle e apenas um jogador por vez.' },
      { question: 'As habilidades dos dois são iguais?', answer: 'Não, cada personagem tem um conjunto próprio de habilidades, indicado pelos avisos de tela.' },
    ],
    tips: ['Leia o aviso de tela antes de cada trecho, ele indica qual personagem usar.', 'Salve o progresso ao terminar cada fase, porque as lutas podem custar vidas.', 'Não desperdice o botão de ação em itens que você já pegou no caminho.'],
  },
  'magic-tower-flash-2000': {
    howToPlay: ['Mova o herói quadrado a quadrado pelos corredores de cada andar.', 'Encoste num monstro para lutar, o dano é automático e sem botão.', 'Use as chaves amarelas, azuis e vermelhas nas portas da mesma cor.', 'Pegue espadas e escudos antes de encarar monstros dos andares altos.'],
    faq: [
      { question: 'As batalhas têm botão de ataque?', answer: 'Não, ao encostar no monstro, os dois trocam golpes até um dos dois cair.' },
      { question: 'Preciso guardar as chaves?', answer: 'Sim, cada chave abre apenas a porta da mesma cor, e as amarelas são as mais usadas.' },
      { question: 'O que existe no topo da torre?', answer: 'O andar final guarda o chefe principal e a princesa que você precisa resgatar.' },
    ],
    tips: ['Some o dano de cada monstro antes de atacar, uma luta cara pode custar metade da vida.', 'Suba a defesa nos primeiros andares para apanhar menos em cada encontro.', 'Planeje a rota de cada andar para gastar a chave certa só uma vez.'],
  },
  'mahjong-academy-arcade-1989': {
    howToPlay: ['Insira crédito e escolha o personagem que você vai usar na mesa.', 'Pegue uma peça do muro a cada turno e descarte a que não encaixa.', 'Monte grupos de três peças iguais ou três seguidas da mesma família.', 'Complete a mão com um par e confirme a vitória.'],
    faq: [
      { question: 'Como o jogo pontua uma mão vencedora?', answer: 'Cada grupo formado e o par rendem pontos, e sequências completas ou trios de honra valem bem mais.' },
      { question: 'Quantos jogadores cabem numa partida?', answer: 'Quatro: você e três rivais controlados pelo computador, alternando turnos na mesma mesa.' },
      { question: 'O que acontece entre as rodadas?', answer: 'Os personagens trocam diálogos e você vê as reações da sala enquanto a próxima mão é preparada.' },
    ],
    tips: ['Descarte primeiro as peças soltas: elas quase nunca encaixam em algum grupo depois.', 'Se um rival já montou muitos conjuntos, descarte peças que ele provavelmente espera.', 'Guarde as peças de honra até o fim, elas são as que fecham pares e trios.'],
  },
  'mahjong-chao-ji-man-guan-2-arcade-2002': {
    howToPlay: ['Aperte o botão de crédito e confirme o início na tela de título.', 'Clique numa peça do muro para puxá-la e na mão para descartá-la.', 'Forme quatro conjuntos e um par para revelar a mão vencedora.', 'Guarde as peças de honra para fechar o par no fim da rodada.'],
    faq: [
      { question: 'Este jogo aceita dinheiro real?', answer: 'Não, O site apenas emula o arcade, não cobra entrada nem oferece qualquer aposta.' },
      { question: 'O resultado da mão depende só de você?', answer: 'Parcialmente: a combinação depende das suas escolhas, mas o sorteio das peças é aleatório.' },
      { question: 'Quantas rodadas o jogo oferece?', answer: 'São várias mesas sucessivas, e a dificuldade e as regras de pontuação mudam entre elas.' },
    ],
    tips: ['Separe as peças por família antes de procurar combinações valiosas.', 'Não descarte a peça que fecha um par enquanto houver conjunto incompleto.', 'Com pontuação alta, aceite a mão vencedora e garanta o ponto na mesa.'],
  },
  'maplestory-ds-nds-2010': {
    howToPlay: ['Escolha a classe do protagonista e confirme a seleção na tela inicial.', 'Corra com o direcional e use o botão de pulo para vencer os abismos.', 'Ataque conforme a classe e segure o botão para carregar o golpe.', 'Use poções quando a vida ou o mana acabarem antes do chefe.'],
    faq: [
      { question: 'Este jogo tem modo multijogador?', answer: 'Não, É uma aventura para um único jogador, sem conexão com outros jogadores.' },
      { question: 'O que a diferença entre as classes muda?', answer: 'Cada classe tem alcance e tipo de golpe próprios, e isso decide o jeito de enfrentar os grupos.' },
      { question: 'Como a experiência é conquistada?', answer: 'Derrotar monstros e concluir tarefas de fase acumula pontos que sobem o nível do personagem.' },
    ],
    tips: ['Aprenda o alcance do golpe da sua classe antes de encarar o chefe da fase.', 'Explore as bordas da tela, baús e itens escondidos ficam fora do caminho principal.', 'Guarde as poções para a luta contra o chefe e use-as no meio do combate.'],
  },
  'mario-and-luigi-superstar-saga-gba-2003': {
    howToPlay: ['Mova os dois irmãos ao mesmo tempo, cada um no seu botão.', 'Use o botão do irmão certo para o salto alto e para o giro.', 'Acerte o botão no instante em que o golpe conecta para dano crítico.', 'Combine os dois botões na ordem certa para os ataques Bros.'],
    faq: [
      { question: 'Como funcionam os ataques Bros.?', answer: 'São sequências de botões executadas com precisão, e cada uma consome pontos da barra Bros.' },
      { question: 'Dá para jogar no navegador?', answer: 'Sim, A versão emula o cartucho e roda direto na página, com controles no teclado.' },
      { question: 'Por que atacar inimigos antes da batalha?', answer: 'Golpes acertados no mapa dão vantagem inicial quando a tela de combate aparece.' },
    ],
    tips: ['Anote num papel o botão de cada irmão para não trocar na hora do golpe.', 'Ataque um grupo inteiro antes da luta e entre na batalha com vantagem.', 'Guarde os itens de cura para os chefes, que tiram mais vida do que os soldados.'],
  },
  'mario-kart-64-n64-1996': {
    howToPlay: ['Acelere com o botão A e use o direcional para contornar as curvas.', 'Freie antes da curva e solte o acelerador para ganhar impulso.', 'Pegue os caixotes e escolha o item conforme sua posição.', 'Cruze a linha em primeiro para avançar de copa.'],
    faq: [
      { question: 'Quantos adversários aparecem na pista?', answer: 'Sete, todos controlados pelo computador, e o total de corredores chega a oito.' },
      { question: 'O que a estrela faz no meio da corrida?', answer: 'Deixa o kart invencível e acelera por alguns segundos, o que ajuda a fechar a diferença.' },
      { question: 'Para que servem as moedas?', answer: 'Elas liberam pistas extras e melhoram o desempenho dos karts disponíveis.' },
    ],
    tips: ['Freie antes da curva e acelere na saída para ganhar velocidade de graça.', 'Guarde uma banana para o final, quando um adversário cola na sua traseira.', 'Nas retas curtas, alivie o acelerador, o kart ganha velocidade mais rápido.'],
  },
  'megaman-x-snes-1993': {
    howToPlay: ['Corra com o direcional e salte sobre abismos e plataformas estreitas.', 'Atire com o botão de tiro e segure para carregar o disparo mais forte.', 'Encontre a cápsula do chefe e entre na sala pela porta certa.', 'Use a arma de um chefe contra outro, o mais fraco contra o mais forte.'],
    faq: [
      { question: 'Quantos chefes o jogo tem?', answer: 'Oito mecaniloides, cada um com a sua fase temática dentro do mapa.' },
      { question: 'O que as peças escondidas melhoram?', answer: 'A perna libera o avanço rápido e o braço aumenta a força do disparo carregado.' },
      { question: 'Dá para escolher a ordem das fases?', answer: 'Sim, as fases têm ordem livre, e as armas ganhas nas primeiras abrem caminho nas outras.' },
    ],
    tips: ['Pegue logo a perna do avanço rápido, ela encurta muitos trechos de plataforma.', 'Comece por uma fase fácil para juntar peças extras e munição de carga.', 'Recarregue o tiro longe dos inimigos, o carregamento leva alguns segundos.'],
  },
  'metal-gear-2030-cn-gbc': {
    howToPlay: ['Avance pelo cenário, agachado enquanto os guardas olham.', 'Esconda-se nos arbustos e nas caixas até o guarda virar o rosto.', 'Encoste pelas costas nos inimigos e nas caixas para nocauteá-los.', 'Abra o menu de rádio e troque de canal para ouvir as transmissões.'],
    faq: [
      { question: 'Esta é uma versão oficial da Konami?', answer: 'Não, É um projeto de tradução da comunidade, sem vínculo com a publicação oficial da Konami.' },
      { question: 'O que a frequência 140.07 libera?', answer: 'Depois de concluir o jogo uma vez, ela destrava um áudio extra dividido em treze capítulos.' },
      { question: 'Dá para ler os nomes no idioma original?', answer: 'Sim, nas configurações você alterna entre os nomes em chinês e em inglês.' },
    ],
    tips: ['Evite a luz do flash, o guarda vira o rosto quando enxerga o brilho.', 'Ande devagar perto dos guardas, eles escutam o barulho de uma corrida.', 'Salve o jogo antes de entrar em área cheia de inimigos, são trechos curtos.'],
  },
  'metal-slug-arcade-1996': {
    howToPlay: ['Corra para a direita, pule os fossos e atire nos soldados que surgem.', 'Agache-se e mire para acertar inimigos escondidos atrás de caixas.', 'Solte a granada nos grupos de inimigos antes de mudar de posição.', 'Entre no blindado quando ele aparecer e atire pelas fendas do casco.'],
    faq: [
      { question: 'É possível divider a tela com outro jogador?', answer: 'Sim, A versão de arcade aceita dois jogadores ao mesmo tempo, cada um com seu controle.' },
      { question: 'Para que servem os prisioneiros resgatados?', answer: 'Cada resgate soma pontos extras e às vezes entrega munição ou um item de poder.' },
      { question: 'Por que a munição acaba tão rápido?', answer: 'Os armamentos pesados têm poucas balas e recarregam devagar, então o gasto precisa ser planejado.' },
    ],
    tips: ['Guarde as armas pesadas até aparecer um blindado ou um chefe de verdade.', 'Esconda-se atrás de caixas para recarregar sem tomar dano.', 'Pegue os itens de vida espalhados pelo caminho quando a barra estiver baixa.'],
  },
  'metal-slug-x-arcade-1999': {
    howToPlay: ['Corra para os dois lados com o direcional enquanto avança.', 'Atire com o botão de tiro e agache para desviar dos tiros altos.', 'Solte granadas para eliminar grupos de inimigos de uma vez.', 'Resgate os prisioneiros de guerra antes de mudar de fase.'],
    faq: [
      { question: 'O que o resgate de prisioneiros de guerra rende?', answer: 'Cada prisioneiro liberado vale pontos bônus e às vezes solta uma arma ou um item para a fase seguinte.' },
      { question: 'Como funciona o modo de dois jogadores?', answer: 'Sim, o modo cooperativo divide a tela e cada jogador assume um dos dois soldados.' },
      { question: 'Por que vale a pena pegar o tanque de metal?', answer: 'Ele destrói inimigos em massa e resiste a tiros, mas pode ser perdido se você ficar exposto.' },
    ],
    tips: ['Fique nas plataformas altas para ver os inimigos que vêm de baixo.', 'Guarde as granadas para os grupos grandes, não para soldados soltos.', 'Entre no tanque só quando souber que a fase tem tropa blindada.'],
  },
  'mother-2-deluxe-snes-1994': {
    howToPlay: ['Fale com os moradores de cada cidade para descobrir pistas.', 'Abra lixeiras e gavetas para achar itens escondidos.', 'Use PSI de ataque e de cura dentro da batalha por turnos.', 'Derrote os inimigos no campo para evitar encontros aleatórios.'],
    faq: [
      { question: 'Como o jogo lida com encontros aleatórios?', answer: 'Vencer o inimigo antes do contato evita a batalha surpresa e deixa a viagem mais rápida.' },
      { question: 'Para que servem os telefones espalhados pelo mapa?', answer: 'Eles salvam o progresso da aventura e viram pontos de retorno caso você perca uma batalha.' },
      { question: 'Quais opções existem em cada turno de batalha?', answer: 'Atacar, usar um poder psi, consumir um item e, em alguns casos, tentar fugir do adversário.' },
    ],
    tips: ['Guarde pelo menos um PSI de cura para as emergências da exploração.', 'Compre equipamento novo em cada cidade antes de seguir viagem.', 'Anote as pistas dos moradores para resolver os enigmas mais rápido.'],
  },
  'murdoku-html5-2026': {
    howToPlay: ['Leia todas as pistas e a legenda antes de mover qualquer pessoa.', 'Coloque cada personagem numa linha e numa coluna da grade.', 'Marque e apague as casas que contrariam as pistas.', 'Complete o arranjo e depois indique quem ficou sozinho com a vítima.'],
    faq: [
      { question: 'O que mostra a legenda da cena?', answer: 'Ela indica o que cada símbolo representa, como lugares ou posições, para interpretar as pistas.' },
      { question: 'Posso corrigir a disposição depois de montá-la?', answer: 'Sim, você apaga e reposiciona qualquer pessoa antes de confirmar o arranjo final.' },
      { question: 'Quanto tempo dura cada cenário?', answer: 'São poucos minutos por quadro, e o relógio de cada um marca o limite de tempo da solução.' },
    ],
    tips: ['Cruze as pistas antes de fixar a posição de qualquer personagem.', 'Comece pela pessoa que tem o maior número de restrições.', 'Desconfie das casas vazias: elas também eliminam posições possíveis.'],
  },
  'naruto-shippuden-ultimate-impact-psp-2011': {
    howToPlay: ['Mova o personagem com o analógico e gire a câmera.', 'Trave o alvo com o botão de foco para atacar de perto sem errar.', 'Encaixe combos de perto para carregar a barra de chakra.', 'Use a guarda e a substituição para desviar dos golpes do chefe.'],
    faq: [
      { question: 'O que a barra de chakra permite fazer?', answer: 'Quando ela enche, você libera um ninjutsu forte ou uma técnica secreta que causa muito dano.' },
      { question: 'Como o modo história está organizado?', answer: 'Ele percorre os arcos principais da série do anime, com missões e lutas de chefe.' },
      { question: 'Quantos personagens podem ser usados?', answer: 'Vários, cada um com golpes e técnicas próprios, escolhidos antes de cada missão.' },
    ],
    tips: ['Use a substituição no instante em que o golpe ia acertar, não antes.', 'Limpe os inimigos fracos primeiro para encher o chakra com folga.', 'Contra o chefe, desvie mais do que ataque e espere a abertura.'],
  },
  'nba-jam-2000-n64-1999': {
    howToPlay: ['Controle o atleta com o direcional e o analógico para a direção.', 'Passe para o companheiro e receba o retorno para entrar na cesta.', 'Use o turbo para arrancar na direção do gol em lances rápidos.', 'Derrube o adversário com o empurrão quando a cesta estiver bloqueada.'],
    faq: [
      { question: 'Como funciona o medidor de fogo?', answer: 'Ele sobe quando você acerta cestas seguidas sem o adversário marcar, e o arremesso fica quase impossível de bloquear.' },
      { question: 'Quantos atletas ficam em quadra?', answer: 'Dois de cada lado, com substituições ao longo da partida para variar o time.' },
      { question: 'Para que serve o botão de turbo?', answer: 'Ele dá um arranque curto de velocidade, útil para furar a marcação e fechar um ataque no último segundo.' },
    ],
    tips: ['Domine primeiro o arremesso de média distância.', 'Prefira o passe por cima para terminar a jogada com uma dunk.', 'Empatou no último segundo, roube a bola e ataque com o turbo.'],
  },
  'neighbours-from-hell-flash-2003': {
    howToPlay: ['Observe por um ciclo inteiro o caminho que o vizinho faz pela casa.', 'Esconda-se atrás dos móveis quando ele se aproximar do cômodo.', 'Coloque cascas de banana, cola e bombinhas no trajeto dele.', 'Saia da sala pela outra porta antes que o tempo da fase acabe.'],
    faq: [
      { question: 'Como o tempo da fase funciona?', answer: 'Cada cenário tem um cronômetro: é preciso preparar a fofoca e escapar antes que o vizinho chegue.' },
      { question: 'O que acontece quando o vizinho me pega?', answer: 'A fase recomeça e o trabalho feito se perde, então convém testar uma ordem de pegadinhas mais curta.' },
      { question: 'A câmera da TV muda alguma coisa?', answer: 'Sim, o programa acompanha suas ações e o quadro mostra o que o vizinho já percebeu.' },
    ],
    tips: ['Espere o vizinho virar as costas antes de cruzar o corredor.', 'Duas pegadinhas curtas em sequência rendem mais que uma complexa.', 'Esconda-se no armário quando ele parar para investigar um barulho.'],
  },
  'nekketsu-kakutou-densetsu-nes-1992': {
    howToPlay: ['Escolha o lutador e confirme a partida na tela de título.', 'Aproxime-se e golpeie com soco e chute, alternando os comandos.', 'Use o especial quando o adversário estiver no ponto cego.', 'Cubra o golpe no momento certo para reduzir o dano recebido.'],
    faq: [
      { question: 'O jogo tem mais de um lutador?', answer: 'Sim, vários personagens com estilos diferentes, e cada um responde a um conjunto próprio de comandos.' },
      { question: 'Dá para pular durante a luta?', answer: 'Sim, o salto permite ajustar a distância e passar por cima do adversário em alguns duelos.' },
      { question: 'O que dá para fazer quando o golpe do adversário chega?', answer: 'Você pode bloquear ou recuar no instante do golpe, e a escolha muda a duração do combate.' },
    ],
    tips: ['Enfraqueça o oponente antes de tentar o especial decisivo.', 'Alterne soco e chute para o adversário não prever o próximo golpe.', 'Ataque logo após o bloqueio, quando ele ainda está aberto.'],
  },
  'new-super-mario-bros-nds-2006': {
    howToPlay: ['Corra para a direita com o direcional e pule com o botão de pulo.', 'Pise na cabeça dos inimigos para derrotá-los e ganhar moedas.', 'Quebre os blocos de interrogação de baixo para cima para achar itens.', 'Use o cogumelo gigante para arrombar o cenário e alcançar áreas altas.'],
    faq: [
      { question: 'Quantos mundos o jogo tem?', answer: 'São oito, cada um terminando com uma luta de chefe antes de passar ao próximo.' },
      { question: 'Para que serve a tela de toque?', answer: 'Ela guarda um poder ou item extra que você pode usar mais tarde, quando o personagem estiver pequeno.' },
      { question: 'Existem atalhos escondidos nas fases?', answer: 'Têm: algumas escondem saídas secretas e atalhos com itens raros para quem se arriscar.' },
    ],
    tips: ['Pratique o tempo do pulo antes de encarar um abismo sem fundo.', 'Pise nos inimigos em vez de desviar, porque o pulo em cima é mais seguro.', 'Pegue o cogumelo pequeno para entrar nos canos estreitos.'],
  },
  'onet-master-html5': {
    howToPlay: ['Clique em duas peças iguais e veja o caminho entre elas.', 'Conte os cantos do trajeto: mais de duas viradas não vale.', 'Comece pelas bordas, que têm menos obstáculos na frente.', 'Só apague pares ligados, porque os cortados bloqueiam o resto.'],
    faq: [
      { question: 'O tabuleiro muda de tamanho entre as rodadas?', answer: 'Sim, o tamanho varia por fase e cada rodada apresenta um desenho novo de figuras.' },
      { question: 'Tem cronômetro ou limite de tempo?', answer: 'Não, A partida continua enquanto você não travar o tabuleiro nem esgotar as combinações.' },
      { question: 'Dá para jogar só com o mouse?', answer: 'Dá, as peças são escolhidas com o mouse, e o teclado serve para opções e reinício.' },
    ],
    tips: ['Varra as bordas primeiro: pares laterais liberam espaço para o miolo do tabuleiro.', 'Desenhe mentalmente o trajeto antes de clicar, para não gastar jogada à toa.', 'Prefira a rota em L, com um desvio só, para resolver pares distantes sem fechar a tela.'],
  },
  'paperboy-n64-1999': {
    howToPlay: ['Ajuste o mapeamento de direção, acelerar, frear e jogar o exemplar.', 'Alinhe o carrinho com o buzón antes de soltar o jornal na calçada.', 'Passe longe de carros e cães, porque o impacto derruba a carga.', 'Recolha os exemplares ao esbarrar, mas guarde tempo para a entrega.'],
    faq: [
      { question: 'Quantos assinantes tem cada rota?', answer: 'A quantidade muda de rua para rua, e todos precisam receber o exemplar para você fechar o turno.' },
      { question: 'O que acontece ao errar o buzón?', answer: 'Você perde pontos e tempo, e a corrida continua até o cronômetro acabar.' },
      { question: 'Preciso do analógico para dirigir?', answer: 'Sim, a direção usa o analógico, enquanto acelerar e frear ficam nos botões do N64.' },
    ],
    tips: ['Freie antes da curva e do buzón, porque derrapar joga o exemplar para fora da calçada.', 'Não persiga bônus opcionais: uma rota segura vale mais do que o alvo de pontuação.', 'Guarde os exemplares até o momento certo, já que cada entrega bem-feita soma mais.'],
  },
  'parasite-eve-ps1-1998': {
    howToPlay: ['Ande com o analógico e mire com o retículo, que vai carregando.', 'Desvie rolando, porque golpes de área pegam quem fica parado no lugar.', 'Guarde o Parasite Energy na barra de ATB até o medidor encher.', 'Salve o progresso sempre, antes de entrar na luta de cada chefe.'],
    faq: [
      { question: 'O combate é em tempo real ou por turnos?', answer: 'É em tempo real: o golpe acontece quando a barra de ATB chega ao fim.' },
      { question: 'Como o Parasite Energy é usado?', answer: 'Ele se acumula no medidor e é consumido ao usar magias, curas ou bônus de status.' },
      { question: 'As armas podem ser melhoradas?', answer: 'Sim, em terminais do mapa, gastando o dinheiro do jogo, e vale guardar itens de cura para os chefes.' },
    ],
    tips: ['Fique sempre em movimento, porque os ataques de área premiam quem não para no chão.', 'Espere o retículo carregar por completo antes de disparar nos chefes.', 'Guarde as poções para a luta final, já que a cura é cara no começo.'],
  },
  'pipi-and-bibis-other-1991': {
    howToPlay: ['Ande pelas salas com o direcional e ache inimigos nos cantos.', 'Acerte o Shredder Beam para limpar a área à frente da sua rota.', 'Coloque a bomba no ponto certo do andar, longe de você.', 'Saia correndo pela escada assim que a contagem da bomba terminar.'],
    faq: [
      { question: 'Tem mais de um jogador na mesma partida?', answer: 'Sim, o modo cooperativo aceita dois jogadores dividindo a tela do arcade.' },
      { question: 'Para que serve o Shredder Beam?', answer: 'É o tiro especial, que destrói inimigos e abre espaço na sua fuga.' },
      { question: 'O que acontece se a bomba explodir em cima de você?', answer: 'Você perde uma vida e recomeça o andar, e o cronômetro continua correndo.' },
    ],
    tips: ['Planeje a saída antes de acender a bomba final, olhando onde fica a escada.', 'Deixe o segundo jogador cobrindo a porta enquanto o outro planta as bombas.', 'Use o beam nas bordas do andar, que é onde os inimigos se escondem.'],
  },
  'pixeltris-html5-2026': {
    howToPlay: ['Use as setas para deslocar a peça e o botão de giro para encaixá-la.', 'Solte a peça com a queda rápida quando o espaço já está fechado.', 'Monte uma ponte de uma cor só, ligando a parede esquerda à direita.', 'Limpe linhas completas para ganhar pontos e atrasar o ritmo acelerado.'],
    faq: [
      { question: 'O que é a areia que aparece na tela?', answer: 'É o efeito visual das peças quebrando quando a linha fecha e a cor se espalha pela área.' },
      { question: 'As peças aceleram com o tempo?', answer: 'Sim, a cada linha completada o jogo desce mais rápido e pune quem demora para decidir.' },
      { question: 'Preciso de teclado ou dá para usar a tela?', answer: 'Ambos funcionam, com setas e giro no teclado e controles de toque na tela.' },
    ],
    tips: ['Mantenha o tabuleiro raso, sem poços, para sempre ter peça do tipo certo.', 'Evite segurar a peça girada, porque a queda automática castiga a demora.', 'Planeje a ponte de uma cor com duas jogadas de antecedência.'],
  },
  'pok-mon-heartgold-version-nds-2009': {
    howToPlay: ['Fale com o professor da vila e escolha o primeiro Pokémon.', 'Enfraqueça o selvagem e lance a Pokébola quando a captura valer.', 'Entre nos ginásios e acerte a ordem dos golpes para derrubar o líder.', 'Salve pelo menu antes de sair para a rota e cure no Centro Pokémon.'],
    faq: [
      { question: 'Dá para usar o Pokéwalker original?', answer: 'Não, O acessório e os recursos de rede não funcionam no emulador do navegador.' },
      { question: 'Quantos ginásios tem em Johto?', answer: 'São dezesseis, somando as oito insígnias de cada tipo ao longo da região.' },
      { question: 'Posso trocar Pokémon com outro jogador?', answer: 'O link local do DS não é suportado aqui, então a troca de criaturas não funciona.' },
    ],
    tips: ['Equipe dois Pokémon de cada tipo principal para cobrir as fraquezas dos chefes.', 'Curar no Centro Pokémon antes de cada ginásio custa menos do que refazer a luta.', 'Deixe o time nivelado por igual, porque o progresso do grupo define o da liga.'],
  },
  'pokemon-emerald-gba-2004': {
    howToPlay: ['Escolha o inicial no laboratório do professor e salve no menu.', 'Enfraqueça o Pokémon selvagem antes de jogar a Pokébola para capturar.', 'Explore grama alta e cavernas para achar rivais e evoluir o seu time.', 'Cure no Centro Pokémon e treine antes de cada ginásio.'],
    faq: [
      { question: 'Em que idioma vem o jogo?', answer: 'Em chinês tradicional nesta versão, e o idioma escolhido no site não altera o texto.' },
      { question: 'Trocas e batalhas online funcionam?', answer: 'Não foram verificadas no jogador de navegador, e o multiplayer do GBA não é suportado.' },
      { question: 'Quantas insígnias existem em Hoenn?', answer: 'São oito, uma por ginásio, espalhadas pelas rotas, cavernas e pela cidade de Slateport.' },
    ],
    tips: ['Varie os tipos do grupo, porque os líderes de Hoenn exploram fraquezas.', 'Salve com frequência pelo menu, antes de entrar em batalhas longas.', 'Curar todo o grupo antes do ginásio evita perder a insígnia por um golpe.'],
  },
  'pokemon-firered-game-boy-advance-2004': {
    howToPlay: ['Escolha entre Bulbasaur, Charmander e Squirtle na casa do professor.', 'Caminhe pela grama alta, enfraqueça o alvo e jogue a Pokébola.', 'Solucione os puzzles das dungeons e cure no Centro Pokémon.', 'Treine cada Pokémon por igual antes de encarar o próximo ginásio.'],
    faq: [
      { question: 'Quais são os três Pokémon iniciais?', answer: 'Bulbasaur, Charmander e Squirtle, escolhidos uma única vez na primeira visita ao laboratório.' },
      { question: 'O que mudou em relação ao original?', answer: 'Gráficos atualizados, mapa ampliado, dungeons com puzzles e as Ilhas Sevii depois da liga.' },
      { question: 'As Ilhas Sevii ficam acessíveis logo no começo?', answer: 'Não, elas só são liberadas quando você termina a Liga Pokémon e fala com o professor.' },
    ],
    tips: ['Equipe tipos diferentes, como Fogo, Água e Planta, para cobrir os líderes de ginásio.', 'Cada Pokémon do grupo precisa de nível parecido, senão a luta fica quase impossível.', 'Guarde uma Pokébola boa para o lendário e não use todas nas capturas comuns.'],
  },
  'pokemon-gold-gbc-1999': {
    howToPlay: ['Fale com o professor da vila e escolha o seu Pokémon inicial.', 'Ande pela grama alta e enfraqueça os selvagens antes de capturar.', 'Entre nos ginásios e derrote os líderes para ganhar as oito insígnias.', 'Desafie a Elite dos Quatro depois das insígnias para virar Campeão.'],
    faq: [
      { question: 'Em que região o jogo acontece?', answer: 'A aventura se passa na região de Johto, com cidades, rotas e cavernas para explorar.' },
      { question: 'Quantas insígnias são necessárias?', answer: 'São oito insígnias de ginásio, e depois delas o jogador enfrenta a Elite dos Quatro para virar Campeão.' },
      { question: 'O relógio do jogo segue o tempo real?', answer: 'Sim, o relógio do jogo avança como o do mundo real, e o ciclo de dia e noite muda o que aparece nas rotas.' },
    ],
    tips: ['Leve ao menos um Pokémon de cada tipo para cobrir as fraquezas dos ginásios.', 'Treine contra os selvagens e os treinadores antes de encarar um ginásio.', 'Guarde a partida pelo menu, porque a campanha é longa e o relógio não para.'],
  },
  'pokemon-leafgreen-game-boy-advance-2004': {
    howToPlay: ['Escolha entre Charmander, Bulbasaur e Squirtle como Pokémon inicial.', 'Use o direcional para andar e o botão A nos diálogos do mapa.', 'Lance Poké Bolas nos Pokémon selvagens e leve os capturados à equipe.', 'Salve antes de enfrentar um ginásio e volte ao centro de cura.'],
    faq: [
      { question: 'Consigo completar a Pokédex sem trocar Pokémon?', answer: 'Alguns registros só existem em outras versões ou exigem troca entre jogadores, então a Pokédex fica incompleta.' },
      { question: 'Quantos ginásios existem em Kanto?', answer: 'São oito ginásios, e cada insígnia liberada abre caminho para o próximo e, no fim, para a Liga Pokémon.' },
    ],
    tips: ['Cure os Pokémon no Centro Pokémon antes de sair, nunca antes de brigar.', 'Compare os tipos antes de treinar para não encarar um ginásio fraco de frente.', 'Compre Poké Bolas em grupo no Centro Pokémon para baixar o custo por captura.'],
  },
  'pokemon-mystery-dungeon-red-rescue-team-game-boy-advance-2005': {
    howToPlay: ['Responda ao teste de personalidade e veja qual Pokémon você será.', 'Pegue um parceiro e aceite as missões no quadro de avisos da base.', 'Ande uma casa por vez com o direcional e ataque com o botão A.', 'Desça pela escada antes que a fome da barriga zere e você desmaie.'],
    faq: [
      { question: 'Como funciona a fome do personagem?', answer: 'O medidor de barriga cai a cada turno; comer itens achados no chão evita o desmaio por fome.' },
      { question: 'Preciso de outro jogador para avançar?', answer: 'Não, dá para jogar sozinho; o parceiro é um Pokémon recrutado por você no começo da aventura.' },
    ],
    tips: ['Junte itens antes de descer de andar para não voltar com a mochila vazia.', 'Encadeie golpes do mesmo tipo para tirar mais dano dos chefes.', 'Guarde a comida na mochila e cure a vida antes de encarar inimigos.'],
  },
  'pokemon-ruby-gba-2002': {
    howToPlay: ['Escolha Torchic, Treecko ou Mudkip antes de sair pela porta do quarto.', 'Ande pelas rotas e use o direcional para achar itens e criaturas.', 'Entre em combate por turnos e escolha o golpe pelo botão A.', 'Salve o jogo pelo menu antes de enfrentar um ginásio ou a Liga.'],
    faq: [
      { question: 'Quantos ginásios tem a região de Hoenn?', answer: 'São oito ginásios, e as insígnias liberam a entrada na Liga Pokémon ao final do caminho.' },
      { question: 'Posso trocar de Pokémon inicial depois?', answer: 'Não, A escolha entre Torchic, Treecko e Mudkip vale para toda a campanha, sem segunda chance.' },
    ],
    tips: ['Passe no Centro Pokémon sempre que a vida cair antes de seguir a rota.', 'Combine golpes do mesmo tipo para limpar grupos de selvagens com menos turnos.', 'Guarde itens de cura na mochila e use a Pokédex para achar criaturas raras.'],
  },
  'pokemon-team-rocket-game-boy-advance-2000': {
    howToPlay: ['Fale com o líder da Equipe Rocket e receba a missão da cidade.', 'Entregue as criaturas roubadas ao chefe e ganhe experiência.', 'Enfrente treinadores em turnos usando golpes de tipo vantajoso.', 'Guarde o resto do esquadrão para missões que exigem vários Pokémon.'],
    faq: [
      { question: 'Esse jogo é oficial da Nintendo?', answer: 'Não, É um hack de ROM sem criador confirmado, então a história não faz parte das histórias oficiais.' },
      { question: 'O que o jogo pede que eu faça?', answer: 'Roubar criaturas de treinadores e de centros, entregar ao líder e subir de nível dentro da organização.' },
    ],
    tips: ['Comece roubando criaturas fracas para montar a equipe sem gastar recursos.', 'Fuja de batalhas contra treinadores fortes até o nível da sua equipe chegar perto.', 'Mantenha tipos diferentes na equipe para não perder lutas por incompatibilidade.'],
  },
  'prince-of-persia-the-sands-of-time-java-2003': {
    howToPlay: ['Corra e pule com as setas e use o botão de ataque na espada.', 'Passe por colunas e escadas para escalar e subir de andar.', 'Segure o botão da adaga para desacelerar o tempo e evitar armadilhas.', 'Bloqueie ou role pelo chão para evitar o golpe das criaturas de areia.'],
    faq: [
      { question: 'Que tipo de aparelho roda esse jogo?', answer: 'Ele roda em aparelhos com Java ME instalado, mas o desempenho varia conforme o modelo e o tamanho da tela.' },
      { question: 'O que a adaga do tempo faz?', answer: 'Ela guarda o tempo em cubos; ao ser usada, a cena volta alguns segundos e você repete o trecho.' },
      { question: 'Dá para salvar o progresso?', answer: 'A versão Java ME não tem tela de save, então refazer um trecho é parte da proposta do jogo.' },
    ],
    tips: ['Segure a seta para correr mais rápido e ganhar distância das criaturas.', 'Estude o ritmo das armadilhas antes de correr e pule na hora certa.', 'Use a desaceleração só depois de errar, para não desperdiçar os cubos de tempo.'],
  },
  'professor-layton-and-the-curious-village-nds-2007': {
    howToPlay: ['Toque no ícone de sapato para andar entre os lugares da vila.', 'Aperte a caneta em objetos e moradores para conversar e investigar.', 'Resolva o enigma com números ou opções direto na tela de toque.', 'Use o caderno de notas para registrar as pistas que você encontrou.'],
    faq: [
      { question: 'O que são as moedas de dica?', answer: 'São moedas escondidas pela vila, e cada uma libera uma dica extra para um enigma que travou.' },
      { question: 'Preciso de um Nintendo 3DS para jogar?', answer: 'A versão original roda no Nintendo DS, e os modelos mais novos da mesma família ainda reproduzem o cartucho.' },
    ],
    tips: ['Explore as casas e os becos do mapa antes de tentar fechar o enigma principal.', 'Toque em tudo que parecer suspeito: barris e chaminés escondem moedas de dica.', 'Leia o enunciado inteiro duas vezes antes de marcar a resposta.'],
  },
  'ra2web-html5-2026': {
    howToPlay: ['Coloque o pátio de construção e erga usinas de energia e refinadoras.', 'Use os tratores de minério para extrair o campo e financiar sua base.', 'Selecione unidades na barra lateral e clique no mapa para colocá-las.', 'Defenda a base com torretas antes de mandar tropas para o campo.'],
    faq: [
      { question: 'Preciso instalar alguma coisa para jogar?', answer: 'Não, tudo roda dentro do navegador; algumas versões pedem que você importe os arquivos originais do jogo.' },
      { question: 'Como se vence a partida?', answer: 'Destruindo a construção e a economia do adversário, depois de proteger a sua por um tempo.' },
    ],
    tips: ['Deixe a geração de energia sobrando antes de ampliar a base.', 'Tenha infantaria, antiaérea e tanques na mesma composição de ataque.', 'Explore o mapa com unidades leves para achar a base inimiga cedo.'],
  },
  'rainbow-six-rogue-spear-gba-2002': {
    howToPlay: ['Marque um ponto no mapa para o esquadrão andar até lá.', 'Use o botão de fogo quando o alvo estiver na mira, no topo da tela.', 'Cubra a entrada do prédio antes de avançar, para não ser cercado.', 'Cumpra um objetivo por vez e recue quando a vida dos agentes cair.'],
    faq: [
      { question: 'Quantos jogadores participam da missão?', answer: 'Cada missão é jogada por uma pessoa, mas você dá ordens a vários agentes do esquadrão.' },
      { question: 'O que costuma dar errado nas missões?', answer: 'Avançar sem cobertura e deixar agentes sem vida; recuar e curar antes costuma salvar o objetivo.' },
    ],
    tips: ['Mande um agente para cada corredor para não sofrer fogo cruzado.', 'Espere o inimigo chegar perto antes de disparar para não denunciar sua posição.', 'Guarde os itens de cura para a parte final da operação no prédio.'],
  },
  'resident-evil-2-n64-1985': {
    howToPlay: ['Aperte o direcional para baixo e veja o minimapa antes de sair.', 'Mire com um botão e atire com o outro para não desperdiçar munição.', 'Guarde a chave exata do puzzle, bagunçar o inventário atrapalha o uso.', 'Use o gravador com fita de tinta e salve antes de descer de andar.'],
    faq: [
      { question: 'Dá para jogar com mais de um personagem?', answer: 'Sim, leon e Claire têm caminhos diferentes pelo prédio, mas a campanha é de um jogador por vez.' },
      { question: 'A munição é suficiente para os chefes?', answer: 'Raramente. Foge dos zumbis comuns e guarde as balas para os bioarmamentos, que exigem tiros precisos.' },
      { question: 'Como o jogo salva o progresso?', answer: 'Nos gravadores dos andares, usando fitas de tinta que são limitadas e valem mais que os itens comuns.' },
    ],
    tips: ['Anote o mapa de cada andar: portas liberam áreas diferentes do prédio.', 'Não use curativo em arranhão leve, o veneno drena a vida aos poucos.', 'Mire antes de atirar em grupo, o recuo forte deixa você exposto no corredor.'],
  },
  'resident-evil-3-nemesis-ps1-1999': {
    howToPlay: ['Explore com o direcional e pressione correr para sair rápido do beco.', 'Atire com o botão de ataque e recarregue antes de entrar em sala.', 'Esquive do Nemesis com o comando de rolagem para escapar do soco.', 'Guarde a partida no gravador do andar antes de sair dele.'],
    faq: [
      { question: 'O Nemesis pode ser evitado para sempre?', answer: 'Não, ele reaparece em pontos fixos do mapa e volta a perseguir você quando refaz a mesma rota.' },
      { question: 'O lançador de granadas é útil no começo?', answer: 'Serve, mas a munição é contada. Em corredores apertados, um tiro certeiro de pistola gasta menos.' },
      { question: 'Vale comprar a pistola no início?', answer: 'A munição dela é mais fácil de encontrar, e a pressão do tempo no segundo dia faz ela valer o preço.' },
    ],
    tips: ['Compre a pistola assim que achar, o pente pequeno faz diferença nos cercos.', 'Ande em círculo no centro da tela quando ele vier, ele erra a mira no fim.', 'Não gaste tempo limpando zumbis nos andares altos, fuja e volte com munição.'],
  },
  'rhythm-heaven-nds-2008': {
    howToPlay: ['Leia o teste de comandos do começo da fase e repita os gestos.', 'Toque ou deslize na tela do toque quando o som pedir, sem antecipar.', 'Use os botões A, B e o direcional nos minigames de teclado.', 'Repita a fase sem pressa, o compasso não espera por quem atrasou.'],
    faq: [
      { question: 'Preciso de um instrumento musical para jogar?', answer: 'Não, O jogo lê a música pelo controle ou pelo toque, e o fone ajuda a ouvir o compasso.' },
      { question: 'Quantas fases existem na coleção?', answer: 'São cerca de trinta e seis minigemas, cada um com regras e comandos próprios.' },
      { question: 'Existe dificuldade para iniciantes?', answer: 'O começo é bem guiado pelo teste de comandos, mas o ritmo acelera conforme você avança.' },
    ],
    tips: ['Siga o som e não a animação, o boneco às vezes antecipa a batida.', 'Pratique o gesto do teste até sair natural, o erro vem do reflexo atrasado.', 'Não faça toques extras entre as notas, isso quebra a sequência do compasso.'],
  },
  'rhythm-tengoku-japan-gba-2006': {
    howToPlay: ['Confirme no menu o que o botão A, o B e as direções fazem no minigame.', 'Rode a sequência de treino antes de começar, ela mostra o padrão.', 'Aperte os botões no instante do som, a pista avisa a próxima nota.', 'Repita sem apertar fora do lugar, um toque errado encurta a música.'],
    faq: [
      { question: 'Esse jogo tem versão fora do Japão?', answer: 'Não, O lançamento do Game Boy Advance foi apenas no Japão, então o texto aparece em japonês.' },
      { question: 'Funciona bem no celular?', answer: 'Sim, os botões do Advance viram toque na tela, mas convém usar fones para ouvir a batida.' },
      { question: 'Preciso aprender as fases em ordem?', answer: 'Não, cada minigame é independente e você pode treinar o que preferir a qualquer momento.' },
    ],
    tips: ['Use fones com volume baixo, o erro costuma ser ruído e não falta de treino.', 'Olhe a pista na tela antes de reagir, o comando chega antes da nota.', 'Se travar numa fase, volte ao treino e repita, o gesto travado custa caro.'],
  },
  'rich-man-3-dos-1996': {
    howToPlay: ['Role os dados no seu turno para mover a peça e ver onde ela cai.', 'Compre a propriedade livre em que parou, se ela ainda não tiver dono.', 'Construa casas em conjuntos da mesma cor para aumentar o aluguel.', 'Pegue as cartas de chance e sorte e leia o efeito antes de agir.'],
    faq: [
      { question: 'O resultado dos dados pode ser controlado?', answer: 'Não, A rolagem é aleatória a cada turno, e é ela que define os deslocamentos no tabuleiro.' },
      { question: 'Quanto custa construir uma casa?', answer: 'O valor depende da propriedade, e o hotel custa bem mais que as casas, então compare o caixa antes.' },
      { question: 'Esta versão tem mais jogadores que a anterior?', answer: 'O arquivo indica até quatro participantes disputando o mesmo dinheiro no tabuleiro.' },
    ],
    tips: ['Separe dinheiro para as taxas do tabuleiro, sem caixa você perde a peça.', 'Compre barato primeiro e complete um grupo de cor, o monopólio multiplica o aluguel.', 'Leia a carta antes de decidir, uma carta de prejuízo custa mais que uma semana de aluguel.'],
  },
  'richman-2-dos-1993': {
    howToPlay: ['Role os dados e veja em qual quadrado o marcador parou.', 'Escolha comprar ou recusar a propriedade livre em que você caiu.', 'Pague o aluguel a quem é dono do espaço em que parou.', 'Use as cartas sorteadas assim que aparecerem, elas mexem no caixa.'],
    faq: [
      { question: 'Qual é a condição de vitória no tabuleiro?', answer: 'Saindo do jogo com mais dinheiro que todos os outros, ou deixando os adversários sem caixa.' },
      { question: 'As cartas são sorteadas ou escolhidas?', answer: 'São sorteadas ao cair na casa correspondente, por isso você não consegue prever o efeito.' },
      { question: 'O que aparece na tela durante a partida?', answer: 'O tabuleiro com casas coloridas, o contador de dinheiro e o menu de compra de cada terreno.' },
    ],
    tips: ['Não compre tudo que aparecer, guardar recursos evita a falência nas casas de taxa.', 'Cair em espaço de outro jogador já rende aluguel, melhor que comprar e ficar parado.', 'Fique de olho nos rivais, um deles pode comprar seu terreno no próximo turno.'],
  },
  'richman-4-java-2005': {
    howToPlay: ['Aperte o botão de ação para rolar os dados e avançar o personagem.', 'Compre o terreno livre em que parou ou pague o aluguel ao dono.', 'Navegue nos menus com as teclas de direção para ver o saldo.', 'Use a carta de parada ou de roubo quando tirar a vantagem do rival.'],
    faq: [
      { question: 'Por que a edição em Java tem menus diferentes?', answer: 'Ela foi feita para celular, então a interface é enxuta e distribui as funções em botões menores.' },
      { question: 'Comprar ações ajuda a ganhar?', answer: 'Ajuda no caixa, o dinheiro das ações aumenta o que você tem para pagar e comprar ao longo da partida.' },
      { question: 'As deidades da sorte são aleatórias?', answer: 'Sim, elas entram em eventos sorteados e podem melhorar ou piorar sua situação sem aviso.' },
    ],
    tips: ['Guarde a carta de parada para quando o adversário montar casas na sua frente.', 'Veja o saldo antes de comprar, o menu mostra o dinheiro e o preço do terreno.', 'Não gaste todo o caixa em ações, o terreno sustenta o aluguel quando a sorte falha.'],
  },
  'roadster-rush-html5-2020': {
    howToPlay: ['Use as setas esquerda e direita ou o toque para trocar de faixa.', 'Mantenha o carro no meio da pista enquanto o trânsito estiver frouxo.', 'Desvie dos veículos lentos antes de procurar os bônus na pista.', 'Não freie, o jogo acelera sozinho e cada batida encerra a corrida.'],
    faq: [
      { question: 'Como funciona a pontuação?', answer: 'Ela soma com o tempo sobrevivido e com os bônus pegados no caminho, e zera quando o carro bate.' },
      { question: 'Existe final de corrida?', answer: 'Não, O jogo é de sobrevivência no trânsito, e o recorde fica guardado para tentar superar.' },
      { question: 'O toque funciona bem na tela do celular?', answer: 'Sim, o toque está mapeado, mas as setas do teclado dão mais precisão nas trocas de faixa.' },
    ],
    tips: ['Olhe o topo da tela para ver os obstáculos, é de onde vem quase todo o perigo.', 'Não persiga bônus cercados, vale mais a faixa livre do que a batida.', 'Troque de faixa cedo, mudar de direção na última hora faz você perder o carro.'],
  },
  'romance-of-the-three-kingdoms-iv-dos-1994': {
    howToPlay: ['Abra cada cidade e confira a lista de oficiais, tropas e suprimentos.', 'Atribua cada general ao trabalho interno ou à campanha militar.', 'Escolha seu lord e organize os generais antes de avançar a fronteira.', 'Inicie o cerco e ordene as tropas pelo mapa até tomar a cidade.'],
    faq: [
      { question: 'A campanha pode ser dividida entre dois comandantes?', answer: 'É de um jogador só: você comanda um único lord e todas as decisões ficam na sua tela.' },
      { question: 'O que um general faz além de lutar nas batalhas?', answer: 'Aptidão, Carisma e outros atributos definem quanto o oficial rende no trabalho interno e no campo.' },
      { question: 'Dá para guardar o progresso da campanha?', answer: 'A emulação da página define como os arquivos de save são tratados, então confirme isso antes de uma campanha longa.' },
    ],
    tips: ['Não mande todos os generais à guerra: a produção interna mantém suas tropas.', 'Verifique o custo de manutenção de cada cidade antes de anexar novas províncias.', 'Um general com alta Aptidão rende mais na cidade do que no campo de batalha.'],
  },
  'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003': {
    howToPlay: ['Ande com o direcional e ataque com o botão de golpe.', 'Encha o medidor de Cosmo acertando inimigos comuns nas fases.', 'Solte a técnica especial quando o Cosmo estiver cheio contra um chefe.', 'Suba e desça nas plataformas para evitar os projéteis na tela.'],
    faq: [
      { question: 'Preciso conhecer o anime para jogar?', answer: 'Não, A história apenas dá nome aos personagens; os golpes e as fases se aprendem na prática.' },
      { question: 'Quais guerreiros estão disponíveis para o jogador?', answer: 'O jogo traz os Santos de Bronze, e cada um tem o seu conjunto de golpes e a própria barra de Cosmo.' },
      { question: 'Dá para jogar pelo celular?', answer: 'A versão de navegador roda em telas de toque; no WonderSwan Color original os comandos eram o direcional e dois botões.' },
    ],
    tips: ['Acerte inimigos em grupo para carregar o Cosmo mais rápido.', 'Esquive na diagonal quando o chefe telegrafar o ataque pesado.', 'Deixe um golpe reserva para a segunda metade da luta.'],
  },
  'saint-seiya-ougon-densetsu-kanketsu-hen-cn-nes-1988': {
    howToPlay: ['Atravesse as fases de rolagem lateral pulando entre plataformas.', 'Derrote os inimigos comuns para chegar ao templo de cada Santo.', 'Abra o menu de batalha e distribua os pontos do Sétimo Sentido.', 'Escolha o Santo que combina com a narrativa e defenda golpes fortes.'],
    faq: [
      { question: 'As batalhas são em tempo real ou por turno?', answer: 'As fases de exploração são de ação, mas o duelo contra cada Santo de Ouro usa um menu por turno.' },
      { question: 'Para que serve o Sétimo Sentido?', answer: 'Os pontos dele aumentam o ataque e a defesa do personagem escolhido antes de cada round de combate.' },
      { question: 'Por que a página menciona a versão em chinês?', answer: 'Esta edição foi traduzida para o chinês do Famicom, e as opções de menu aparecem nesse idioma.' },
    ],
    tips: ['Escolher o Santo certo pela história pode até reviver um aliado caído.', 'Guarde itens de cura para o fim de cada templo.', 'Não gaste todos os pontos do Sétimo Sentido no primeiro golpe.'],
  },
  'saiyuki-tang-sanzang-nes-1996': {
    howToPlay: ['Explore o mapa e entre nas aldeias para falar com os moradores.', 'Compre armas e armaduras melhores antes de enfrentar os chefes.', 'Prepare ervas de cura antes de entrar nos túneis.', 'No combate, mande atacar, usar magia, recuperar vida ou fugir.'],
    faq: [
      { question: 'Por que o monge é a prioridade do grupo?', answer: 'Se Tang Sanzang for derrotado, a partida acaba na hora; os discípulos existem para protegê-lo.' },
      { question: 'Esse jogo tem história oficial da série?', answer: 'É uma versão chinesa sem licença, inspirada no romance clássico, e não um lançamento oficial da série.' },
      { question: 'Como funciona o encontro aleatório?', answer: 'Caminhar pelo mapa pode disparar um combate por turno contra um demônio, sem aviso na tela.' },
    ],
    tips: ['Use o dano alto do Sun Wukong para abrir caminho nos chefes.', 'Tentar fugir salva a vida em encontros fracos, mas não contra chefes.', 'Não zere o medidor de magia: as masmorras são longas.'],
  },
  'saiyuuki-world-nes-1991': {
    howToPlay: ['Avance para a direita e pule os buracos com o botão de salto.', 'Gire o bastão estendido para acertar os demônios.', 'Pegue a nuvem para voar por cima dos trechos altos.', 'Chegue ao fim da fase e derrube o chefe com o golpe certo.'],
    faq: [
      { question: 'Quais controles o jogo usa?', answer: 'São o direcional para andar, um botão para pular e outro para atacar com o bastão.' },
      { question: 'Dá para voar o tempo todo?', answer: 'Não, A nuvem aparece em pontos do mapa e só transporta o personagem por um trecho curto.' },
      { question: 'É um RPG ou um jogo de ação?', answer: 'É um jogo de ação com fases, sem menu de atributos nem progressão por níveis.' },
    ],
    tips: ['Memorize os golpes do chefe e ataque na brecha entre eles.', 'Pegue os itens mágicos antes de enfrentar o chefe final da fase.', 'Segure o salto para alcançar plataformas mais altas.'],
  },
  'san-guo-qun-ying-zhuan-2-html5-1998': {
    howToPlay: ['Na fase de assuntos internos, procure oficiais e distribua recursos.', 'Equipe os generais com armas e cavalos antes de sair para a campanha.', 'No campo de batalha, posicione as tropas antes de avançar.', 'Gaste o mana na habilidade do general quando o inimigo estiver fraco.'],
    faq: [
      { question: 'Quantos jogadores jogam?', answer: 'É de um jogador só: você comanda todas as forças do seu lado nas batalhas.' },
      { question: 'Como se alterna entre mapa e batalha?', answer: 'A campanha tem duas etapas, uma de preparação e outra de combate, e cada uma tem o seu menu.' },
      { question: 'Para que serve o mana?', answer: 'Ele alimenta as habilidades especiais dos generais, que são gastas no meio da luta.' },
    ],
    tips: ['Não espalhe todas as tropas numa única linha: deixe unidades de reserva.', 'Enfrente o inimigo com a tropa contra a qual ele é fraco.', 'Guarde o mana para o momento em que o campo de batalha virar.'],
  },
  'sanguosha-html5-2011': {
    howToPlay: ['Escolha um personagem e confira a habilidade e os pontos de vida dele.', 'No seu turno, compre duas cartas e jogue da sua mão.', 'Use cartas básicas, de truque e de equipamento conforme a necessidade.', 'Defenda com cartas de defesa quando a vida estiver baixa.'],
    faq: [
      { question: 'Quantas pessoas jogam?', answer: 'São dois jogadores, cada um no seu turno, e o time perde quando todos os seus personagens caem.' },
      { question: 'As cartas saem por sorte?', answer: 'Sim, o sorteio no início de cada turno é aleatório; o site não cobra nem aceita qualquer aposta.' },
      { question: 'Preciso saber a história dos Três Reinos?', answer: 'Não é preciso conhecer o romance, mas saber quem é o líder e o traidor muda a forma de jogar.' },
    ],
    tips: ['Não revele o seu papel cedo: guarde a carta de ataque para quando o rival baixar a guarda.', 'Cartas de equipamento ficam valendo até o fim do jogo, então use com calma.', 'Ter cartas de cura na mão evita perder o turno seguinte.'],
  },
  'satomi-hakkenden-cn-nes-1989': {
    howToPlay: ['Fale com os moradores das aldeias para descobrir o próximo destino.', 'Treine em zonas seguras para ganhar experiência e subir de nível.', 'No combate, escolha entre atacar, defender, usar itens ou magia.', 'Troque de guerreiro quando o inimigo for fraco contra outro elemento.'],
    faq: [
      { question: 'O que são os guerreiros-dog?', answer: 'São oito cães guardiões que carregam as contas sagradas; cada um tem atributos e golpes próprios.' },
      { question: 'Como funciona o deslocamento pelo mapa?', answer: 'Ele é visto de cima, e os encontros com inimigos acontecem por acaso no caminho.' },
      { question: 'É o mesmo jogo que Idol Hakkenden?', answer: 'Não, este é o RPG da SNK de 1989 baseado no romance Nansō Satomi Hakkenden, com os oito cães.' },
    ],
    tips: ['Explore as aldeias antes de sair para o mapa: sempre há alguém com uma dica.', 'Combine a habilidade certa com o guerreiro certo contra cada chefe.', 'Use itens na hora certa, e não só quando a vida estiver no fim.'],
  },
  'shonen-jump-s-one-piece-gba-2005': {
    howToPlay: ['Ande com o direcional e pule os buracos com o botão A.', 'Use o botão B para o golpe de borracha, que gasta a barra de poder.', 'Varra cada corredor em busca de Berries e itens escondidos.', 'Ataque o chefe só depois que ele terminar o golpe.'],
    faq: [
      { question: 'O que o botão B faz?', answer: 'Ele dispara o golpe especial de borracha e consome o medidor de poder que aparece na tela.' },
      { question: 'Quantos trechos o Luffy percorre na aventura?', answer: 'São trechos de rolagem lateral com plataformas, inimigos comuns e um chefe no fim de cada um.' },
      { question: 'Como usar as Berries?', answer: 'As moedas coletadas somam-se à sua quantia e podem ser gastas em melhorias.' },
    ],
    tips: ['Segure o golpe de borracha por mais tempo para alcançar inimigos distantes.', 'Pegue as Berries Polvilhadas antes de gastar na loja de melhorias.', 'Repare no medidor de poder para saber quando recuar do chefe.'],
  },
  'sichuan-mahjong-html5': {
    howToPlay: ['Escolha um naipe para descartar antes de começar a rodada.', 'Troque três peças do mesmo naipe com os outros jogadores.', 'Complete quatro conjuntos e um par para declarar a vitória.', 'Fique atento às peças descartadas para adivinhar a mão rival.'],
    faq: [
      { question: 'Quantas peças tem o baralho?', answer: 'São 108 peças: caracteres, bambus e círculos, sem ventos nem dragões.' },
      { question: 'A partida acaba quando alguém vence?', answer: 'Não, no estilo sangue, o jogo segue até o segundo e o terceiro jogadores também vencerem.' },
      { question: 'É preciso pagar para jogar?', answer: 'Não, O site não cobra nem aceita apostas; só o acaso define quem vence.' },
    ],
    tips: ['Forme kong de quatro peças iguais: isso aumenta a pontuação da mão.', 'Escolha o naipe proibido logo no início para guardar suas peças boas.', 'Se ninguém estiver pronto para vencer, quem espera paga aos outros.'],
  },
  'sims-2-gba-2005': {
    howToPlay: ['Leve o personagem até a geladeira para comer e recuperar a fome.', 'Use a cama à noite e o chuveiro de manhã para recuperar o vigor.', 'Trabalhe no centro da cidade para ganhar Simoletas e comprar móveis.', 'Guarde o progresso antes de trocar de carreira ou sair de casa.'],
    faq: [
      { question: 'Como se controla o personagem?', answer: 'Você o move pelo direcional, cômodo por cômodo, até o objeto que ele precisa usar.' },
      { question: 'O que são os pontos de aspiration?', answer: 'São pontos ganhos ao cumprir desejos do morador e valem recompensas como objetos e móveis.' },
      { question: 'Dá para trabalhar neste jogo?', answer: 'Dá, você consegue um emprego, ganha Simoletas e as usa para melhorar a casa.' },
    ],
    tips: ['Siga uma rotina fixa de comer e dormir para o humor não despencar.', 'Guarde a casa com um único morador antes de ganhar espaço.', 'Os pontos de aspiration rendem mais quando os desejos vêm em sequência.'],
  },
  'snow-bros-arcade-1990': {
    howToPlay: ['Mova o boneco com o direcional e jogue neve com o botão de ataque.', 'Chute a bola de neve na direção certa para acertar vários inimigos.', 'Recolha as poções que aparecem no chão antes que sumam.', 'Limpe todos os inimigos da tela para abrir a próxima fase.'],
    faq: [
      { question: 'O arcade aceita dois jogadores na mesma tela?', answer: 'Sim, o arcade aceita dois jogadores na mesma tela, cada um controlando um boneco.' },
      { question: 'O que acontece com um inimigo atingido?', answer: 'Ele vira uma bola de neve que você chuta para derrubar os outros.' },
      { question: 'As poções ficam na tela?', answer: 'Ficam por pouco tempo e valem só alguns instantes, então pegue rápido.' },
    ],
    tips: ['Envolva cada inimigo com neve antes de chutar a bola por cima dele.', 'Encoste a bola na parede para ricochear e pegar inimigos de lado.', 'Use a poção de velocidade no momento em que a tela fica apertada.'],
  },
  'space-is-key-flash-2011': {
    howToPlay: ['Aperte Espaço uma vez para o cubo saltar no instante certo.', 'Memorize a ordem dos obstáculos antes de arriscar o próximo salto.', 'Segure o botão apenas quando o salto exigir impulso extra.', 'Refaça a mesma sequência até acertar todos os pontos de controle.'],
    faq: [
      { question: 'Preciso de mais de um botão?', answer: 'Não, todo o jogo cabe em uma tecla, o Espaço, e o cubo se move sozinho.' },
      { question: 'Por que o cubo morre tão rápido?', answer: 'O instante do salto é medido em frações de segundo, por isso o erro aparece rápido.' },
      { question: 'Tem fases diferentes?', answer: 'Tem. Cada fase tem um traçado próprio de obstáculos e uma ordem fixa de saltos.' },
    ],
    tips: ['Assista ao trecho inteiro da fase antes de apertar Espaço.', 'Falhar de propósito no começo ajuda a medir o tempo do salto.', 'São fases curtas, então errar algumas vezes faz parte do processo.'],
  },
  'spider-man-2-nds-2004': {
    howToPlay: ['Toque nos marcadores do mapa para alcançar o próximo objetivo.', 'Arraste a tela para soltar a teia e ganhar velocidade nos prédios.', 'Combine soco e teia para derrubar os bandidos de rua.', 'Siga os avisos de toque na tela para contra-atacar os chefes.'],
    faq: [
      { question: 'Dá para explorar fora das missões?', answer: 'Dá, A cidade é livre e aceita que você resolva crimes antes de seguir a história.' },
      { question: 'Como funcionam os movimentos de teia?', answer: 'Eles são acionados pelo toque da tela e dão ataques e esquivas especiais.' },
      { question: 'É um jogo de um jogador só?', answer: 'Sim, tudo acontece em um único aparelho, sem multiplayer online.' },
    ],
    tips: ['Alterne entre o andar no chão e o balanceio para evitar lentidão.', 'Resolva os chamados de crime rápido para manter a reputação alta.', 'Ataque depois que o vilão recuar: o contra-ataque sai mais forte.'],
  },
  'spider-man-ps1-2000': {
    howToPlay: ['Balanceie-se entre os prédios para atravessar os telhados mais rápido.', 'Suba pelas paredes quando o caminho pelas ruas estiver fechado.', 'Use a teia para imobilizar o inimigo e abrir espaço para o soco.', 'Explore cada ambiente em busca de segredos e itens de poder.'],
    faq: [
      { question: 'Quais são os vilões de destaque?', answer: 'Nomes como Venom e Escorpião aparecem como chefes, cada um com ataques próprios.' },
      { question: 'Tem fase de exploração livre?', answer: 'As fases são lineares, mas cada cenário esconde caminhos e segredos para achar.' },
      { question: 'Quantos jogadores?', answer: 'Um jogador só, com o controle dos movimentos e do combate no mesmo aparelho.' },
    ],
    tips: ['O sentido de aranha avisa de um ataque: pule para o lado na hora certa.', 'Pratique os combos de soco e chute contra os capangas comuns.', 'Nos chefes, defenda primeiro e contra-ataque na pausa deles.'],
  },
  'spin-master-arcade-1993': {
    howToPlay: ['Ande e pule com o direcional e o botão A pelo cenário.', 'Gire o ioiô com o botão de ataque para acertar inimigos em volta.', 'Segure o ataque e pressione para cima para lançar o Poochy no alvo.', 'Recolha o cachorro depois do arremesso para voltar a usá-lo.'],
    faq: [
      { question: 'Quantos jogadores o arcade aceita ao mesmo tempo?', answer: 'Duas, uma de cada lado do arcade, jogando o palhaço e o cachorro.' },
      { question: 'O Poochy some quando é arremessado?', answer: 'Ele fica voando até aterrissar e você precisa chamá-lo de volta para reaproveitar.' },
      { question: 'Qual é a arma principal?', answer: 'O ioiô, que pode ser lançado e recuperado e atinge inimigos em arcos diferentes.' },
    ],
    tips: ['O giro do ioiô cobre um arco largo: use-o quando estiver cercado.', 'O salto giratório quebra armadilhas que o salto comum não alcança.', 'Estude o chefe de cada mundo e ataque na falha do padrão.'],
  },
  'streets-of-rage-2-genesis-1992': {
    howToPlay: ['Ande para os lados com o direcional e golpeie com o botão principal.', 'Segure o botão de ataque para montar combos de três golpes.', 'Use o botão de pulo para dar bote aéreo em grupos de inimigos.', 'Agarre um adversário e jogue-o contra os outros para abrir espaço.'],
    faq: [
      { question: 'Quantos personagens jogáveis o título tem?', answer: 'São quatro, cada um com um corpo e um golpe especial diferente, todos com vida e velocidade distintas.' },
      { question: 'Dá para jogar em dupla no modo cooperativo?', answer: 'Sim, o cooperativo aceita dois jogadores na mesma tela, cada um controlando um lutador.' },
      { question: 'O que muda em relação ao primeiro jogo da série?', answer: 'Os golpes são mais variados, o elenco é maior e o cenário noturno ganhou cores mais vivas.' },
    ],
    tips: ['Os golpes especiais gastam um pedaço de vida, então use quando estiver cercado.', 'Pegar canos e facas largados no chão economiza o combo quando a tela lota.', 'Fique sempre se movendo: ficar parado no meio da tela leva a perder vida.'],
  },
  'streets-of-rage-3-genesis-1994': {
    howToPlay: ['Ande para a esquerda ou para a direita e use soco, chute e especial.', 'Monte o combo padrão antes de partir para o golpe especial.', 'Encoste em um inimigo para agarrar e arremessá-lo contra os outros.', 'Pegue o cano ou a faca que os rivais deixam cair no chão.'],
    faq: [
      { question: 'O final muda conforme as escolhas?', answer: 'Sim, os caminhos alternativos de cada área mudam os eventos e o desfecho da história.' },
      { question: 'Quem pode ser escolhido antes de a fase começar?', answer: 'São quatro no total, e a escolha feita antes da fase define quem você controla.' },
      { question: 'As fases escondem itens e atalhos?', answer: 'Sim, alguns cenários escondem objetos e passages que só aparecem se você explorar as bordas.' },
    ],
    tips: ['O especial limpa a área e custa parte da vida: guarde para momentos apertados.', 'Recolher as armas do chão economiza o botão de combo quando a tela lota.', 'Nos chefes, ataque nas brechas do movimento deles em vez de correr atrás.'],
  },
  'streets-of-rage-genesis-1991': {
    howToPlay: ['Ande com o direcional e acerte os bandidos com o botão de soco.', 'Segure o botão de ataque para encadear socos e chutes.', 'Pule com o botão de pulo para passar por cima dos inimigos.', 'Arremesse os adversários capturados contra o grupo para limpar espaço.'],
    faq: [
      { question: 'Quantas vidas o personagem tem?', answer: 'As vidas são limitadas: ao perder todas, a partida volta para a primeira fase.' },
      { question: 'Preciso usar armas ou dá para socar?', answer: 'Só soco, mas as armas que os inimigos largam economizam tempo contra grupos grandes.' },
      { question: 'Como jogar pelo teclado?', answer: 'As setas movem o lutador e o botão principal ataca; os demais comandos ficam na tela.' },
    ],
    tips: ['Fique longe das bordas: ser cercado no canto impede de atacar.', 'O golpe especial custa vida, então guarde para abrir caminho.', 'As armas do chão resolvem os trechos com muitos inimigos.'],
  },
  'super-contra-nes-1988': {
    howToPlay: ['Corra para a direita com o direcional e atire para onde olha.', 'Pule para desviar dos tiros e dos buracos no caminho.', 'Nas fases de cima, ande para dentro da tela e saia das linhas de tiro.', 'Pegue a arma de dispersão para disparar nos cinco sentidos.'],
    faq: [
      { question: 'Quantas missões os soldados cumprem na selva?', answer: 'São oito, alternando trechos de corrida com fases em que você entra na tela.' },
      { question: 'É para um ou dois jogadores?', answer: 'Você pode jogar sozinho ou em dupla, com o segundo assumindo outro personagem.' },
      { question: 'As armas duram a partida toda?', answer: 'Não, valem para a fase inteira, e cada partida nova começa com o tiro básico.' },
    ],
    tips: ['Guardar a metralhadora para o meio da fase rende mais do que gastar no começo.', 'Nas fases de cima, ataque quando o inimigo passa bem na sua frente.', 'Erro no chefe custa caro logo no início, então ataque só na brecha.'],
  },
  'super-luigi-land-snes': {
    howToPlay: ['Corra com o direcional e pule com o botão A nas plataformas.', 'Segure o botão para dar o salto alto e alcançar blocos distantes.', 'Nos trechos vistos de cima, procure as saídas escondidas do caminho.', 'Pegue moedas e itens antes de encarar o chefe de cada mundo.'],
    faq: [
      { question: 'Quantos mundos têm o jogo?', answer: 'São seis mundos, cada um com plataformas, inimigos e um chefe no fim.' },
      { question: 'Luigi tem habilidades diferentes do Mario?', answer: 'Sim, ele tem o chute que quebra paredes e aguenta mais tempo no ar que o Mario.' },
      { question: 'O progresso fica guardado entre as sessões?', answer: 'O progresso vale só para a sessão aberta, então planeje os mundos antes de seguir.' },
    ],
    tips: ['O salto alto tem queda lenta, então dá para acertar inimigos por baixo.', 'Blocos escondidos guardam itens que facilitam as fases mais apertadas.', 'Voltar a uma fase anterior ajuda a pegar o item que faltava.'],
  },
  'super-mario-64-n64-1996': {
    howToPlay: ['Mova o Mario com o direcional e use o botão A para pular.', 'Gire a câmera com o analógico para ver o caminho antes de correr.', 'Corra com o botão Z e pule na beirada para ganhar impulso.', 'Empurre o chapéu do Mario para bater nos inimigos dos cursos.'],
    faq: [
      { question: 'Quantas estrelas de poder existem?', answer: 'São sessenta estrelas de poder, espalhadas por dezessete cursos do castelo.' },
      { question: 'Como o Mario se move no espaço?', answer: 'Com direcional e analógico: a câmera gira em volta dele enquanto ele corre e salta.' },
      { question: 'A estrela vale só depois do desafio?', answer: 'Cada estrela só conta depois de cumprir a tarefa do curso, então repita até conseguir.' },
    ],
    tips: ['Pular na sequência de água e nas rampas dá impulso para atravessar o curso.', 'Some com a câmera antes de pegar estrelas escondidas em paredes falsas.', 'Pegue as estrelas dos cursos fáceis primeiro: elas abrem as áreas do castelo.'],
  },
  'super-mario-all-stars-snes-1993': {
    howToPlay: ['Ande para a direita com o direcional e pule sobre os inimigos.', 'Pise nos Goombas e nos Koopas para derrotá-los.', 'Segure o botão para pular mais alto e alcançar blocos escondidos.', 'Pegue o cogumelo e a flor de fogo para crescer e atirar nas tortugas.'],
    faq: [
      { question: 'Quais jogos entraram nessa coleção?', answer: 'Os quatro primeiros títulos de plataforma do NES, com gráficos e sons renovados.' },
      { question: 'Dá para jogar com o Luigi?', answer: 'Sim, ele substitui o Mario em parte das fases e tem o salto mais alto.' },
      { question: 'O jogo tem fases extras?', answer: 'Tem, além dos clássicos: uma fase de barris e o Star World, com dificuldade maior.' },
    ],
    tips: ['Quatro moedas de vida guardam o jogo de um golpe; pegue-as pelo caminho.', 'Blocos secretos escondem cogumelos extras e às vezes atalhos.', 'No Star World, o chão some aos poucos: corra sem parar.'],
  },
  'super-mario-bros-nes-1985': {
    howToPlay: ['Ande para a direita com o direcional e pule com o botão A.', 'Bata nos blocos de baixo para liberar moedas ou itens.', 'Cresça com o cogumelo e atire bolas de fogo com a flor.', 'Entre na fase do castelo, pegue a chave e abra a porta.'],
    faq: [
      { question: 'Quanto tempo se leva para terminar?', answer: 'Não existe um tempo fixo, e o fim do jogo aparece depois do último mundo.' },
      { question: 'Dá para escolher o personagem?', answer: 'Sim, o jogo deixa escolher Mario ou Luigi, e os saltos têm alturas diferentes.' },
      { question: 'O progresso fica salvo?', answer: 'O progresso vale só para a sessão aberta; fechar a página apaga o que você fez.' },
    ],
    tips: ['Segure o botão de corrida para saltar os vãos largos sem errar o pouso.', 'A estrela dá invencibilidade por um tempo: use quando cercarem você.', 'Cair em um buraco custa uma vida e reinicia a fase do começo.'],
  },
  'super-mario-bros-the-lost-levels-enhanced-snes-1993': {
    howToPlay: ['Corra e pule com o botão principal; toques curtos dão saltos menores.', 'Use o botão de correr para ganhar distância nas plataformas largas.', 'Agache e pule para alcançar blocos secretos escondidos.', 'Caia deitado para passar por corredores estreitos.'],
    faq: [
      { question: 'Quantas áreas o jogo tem?', answer: 'São vários conjuntos de fases curtas; cada área termina num castelo, e o próximo só abre quando você vence.' },
      { question: 'O cogumelo vermelho ainda protege o Mario?', answer: 'Sim, o cogumelo vermelho deixa o Mario maior e absorve um golpe; o cogumelo verde é o que machuca.' },
      { question: 'Dá para pausar a partida?', answer: 'Sim, o botão Start pausa a ação na hora, o que ajuda nos trechos que você precisa refazer muitas vezes.' },
    ],
    tips: ['Salte nos inimigos para eliminá-los; encostar neles custa a vida.', 'Leia a sala antes de correr: a altura das plataformas denuncia o próximo pulo.', 'Pratique os primeiros segundos de cada fase até o pulo virar automático.'],
  },
  'super-mario-kart-snes-1992': {
    howToPlay: ['Acelere e direcione com o direcional; o kart responde bem nas retas.', 'Segure o botão R antes das curvas para derrapar e ganhar velocidade.', 'Pegue as caixas de item e veja o que usar em cada momento.', 'Defenda o primeiro lugar com uma banana jogada na linha.'],
    faq: [
      { question: 'Quantas voltas tem cada corrida?', answer: 'Três voltas, e o resultado de cada uma soma pontos para a copa do Grand Prix.' },
      { question: 'Vale a pena escolher um personagem mais lento?', answer: 'Sim, aceleração alta arranca nas retas, e pilotagem firme perde menos tempo nas curvas.' },
      { question: 'A corrida pode ser disputada por duas pessoas?', answer: 'Esta versão é para um jogador por vez; a corrida é disputada contra o elenco controlado pelo computador.' },
    ],
    tips: ['Derrape tarde demais e você perde velocidade; segure o R só na saída da curva.', 'Jogue a banana na reta, e não na frente do adversário, para ela não voltar.', 'Explore os atalhos das pistas: eles economizam segundos e valem mais que um item.'],
  },
  'super-mario-world-snes-1990': {
    howToPlay: ['Corra, pule e bata nos inimigos pulando na cabeça deles.', 'Pegue o cogumelo para ficar grande e a flor para lançar bolas de fogo.', 'Use a capa de pena para planar sobre buracos e áreas escondidas.', 'Monte o Yoshi e deixe que ele engula inimigos e cascas coloridas.'],
    faq: [
      { question: 'O que o Yoshi acrescenta ao jogo?', answer: 'Ele come inimigos, ganha habilidades com cascas coloridas e serve de montaria para passar por alguns trechos.' },
      { question: 'Para que servem as chaves escondidas?', answer: 'Cada uma abre a Star Road, um mundo extra com fases mais difíceis, liberado ao encontrar todas.' },
      { question: 'Dá para jogar com dois personagens na tela?', answer: 'Não nesta versão: você escolhe Mario ou Luigi e joga um por vez no mesmo teclado.' },
    ],
    tips: ['Aprenda o deslize do Mario: ele ganha distância em plataformas estreitas.', 'Pule na cauda dos Koopa para ganhar segundos e eliminar o inimigo de uma vez.', 'Guarde cogumelos para o fim da fase; gastar todos cedo deixa a vida pela metade.'],
  },
  'taiko-no-tatsujin-taiko-web-html5-2011': {
    howToPlay: ['Aperte F ou J quando a nota vermelha chegar na linha de acerto.', 'Aperte D ou K para as notas azuis da borda, no mesmo instante.', 'Comece por uma música lenta para pegar o ritmo antes de acelerar.', 'Ouça o compasso em vez de olhar só a animação das notas descendo.'],
    faq: [
      { question: 'Preciso de teclado ou dá para usar o mouse?', answer: 'O teclado é o mais preciso: F e J respondem às notas vermelhas, D e K às azuis.' },
      { question: 'Como funciona o modo de duas pessoas?', answer: 'Duas pessoas dividem o teclado e respondem em turnos alternados, mantendo o ritmo da música entre as batidas.' },
      { question: 'O que fazer se o áudio não tocar?', answer: 'Revise as configurações de áudio do navegador e confirme que o volume da página não está zerado.' },
    ],
    tips: ['Mantenha a mão só nas teclas do seu lado para não errar a nota vizinha.', 'Não espere a nota encostar na borda da tela; o acerto é no centro da linha.', 'Acompanhe o refrão da música para saber quando a dificuldade sobe.'],
  },
  'taiwan-mahjong-16-tile-html5': {
    howToPlay: ['Pegue as peças da muralha em turnos, na ordem dos quatro ventos.', 'Monte cinco grupos e um par para ter uma mão vencedora declarada.', 'Troque as flores pelo fundo da muralha assim que aparecerem na mão.', 'Decida a cada turno se vale abrir um grupo ou manter a mão fechada.'],
    faq: [
      { question: 'O que é um tai?', answer: 'É a unidade de pontuação do mahjong taiwanês: mão fechada, flores e padrões especiais somam tai e definem o valor.' },
      { question: 'Como o valor de uma mão é formado?', answer: 'A base da vitória é somada aos tai acumulados, e quem compra a peça final paga esse total aos outros três.' },
      { question: 'Isso aqui é jogo de dinheiro?', answer: 'A ordem das peças é sorteada a cada mão, mas neste site não existe aposta, cota nem prêmio em dinheiro.' },
    ],
    tips: ['A muralha é embaralhada, então a peça que fecha a mão chega por acaso.', 'Guarde uma reserva para o fim: finalizar na hora certa vale mais tai.', 'Recolher as flores cedo aumenta a pontuação e libera espaço na mão.'],
  },
  'tekken-3-ps1-1997': {
    howToPlay: ['Aproxime-se do oponente e teste os quatro botões de ataque.', 'Aprenda dois ou três combos de cada lutador aos poucos.', 'Bloqueie na hora certa e quique na parede para escapar dos combos.', 'Com a vida do oponente baixa, procure golpes que derrubam.'],
    faq: [
      { question: 'Quantos lutadores o jogo tem?', answer: 'São muitos personagens, cada um com velocidade, alcance e combos próprios, o que muda a sensação da luta.' },
      { question: 'Como funciona o quique na parede?', answer: 'Você bate na parede e o lutador quica na direção do oponente, útil para sair de uma pressão de combos.' },
      { question: 'Preciso decorar todos os comandos?', answer: 'Não, comece com socos, chutes e defesa, e vá adicionando golpes especiais conforme cada luta exigir.' },
    ],
    tips: ['Teste cada lutador no treino antes de levar para a arena oficial.', 'Ficar apertando botão sem mover o personagem é o erro mais comum do jogo.', 'Ataque no ritmo do oponente; uma sequência bem encaixada vale mais que golpes soltos.'],
  },
  'tekken-ps1-1995': {
    howToPlay: ['Mapeie os quatro botões: dois socos e dois chutes, um de cada lado.', 'Treine um movimento curto por vez até ele sair no automático.', 'Bloqueie sempre que o oponente preparar um golpe forte.', 'Aproxime-se e quique na parede para evitar ser pego no canto da tela.'],
    faq: [
      { question: 'É possível jogar contra outra pessoa?', answer: 'Sim, a versão de PlayStation tem modo de dois jogadores, em que cada um assume um lutador.' },
      { question: 'Quatro botões bastam para aprender combos?', answer: 'Bastam. Qualquer combinação sai da ordem em que você apertar os botões, então um golpe fixo já vira sequência.' },
      { question: 'Para que serve o quique na parede?', answer: 'É um salto contra a parede que devolve o lutador ao centro da arena, útil quando você está preso no canto.' },
    ],
    tips: ['Treine em um lutador só antes de trocar: o estilo muda bastante entre eles.', 'Defender no tempo certo estraga o ritmo do oponente e abre a sequência.', 'Não gaste vida em golpe sem confirmação; cada erro deixa o outro em vantagem.'],
  },
  'tenchu-2-birth-of-the-stealth-assassins-ps1-2000': {
    howToPlay: ['Mova-se devagar e use a agachada para não fazer barulho nos passos.', 'Observe a ronda inteira antes de atravessar a área do inimigo.', 'Use o gancho para se puxar até os telhados e ver outras rotas.', 'Saia da área pela rota da missão assim que o objetivo for cumprido.'],
    faq: [
      { question: 'Preciso eliminar todos os guardas?', answer: 'Não, em geral, basta cumprir o objetivo e escapar; cada morte chama atenção e prolonga a missão.' },
      { question: 'O que faz a linha de visão?', answer: 'Se o guarda enxerga você, o alarme dispara e a patrulha converge. Cobertura e telhados quebram essa linha.' },
      { question: 'O gancho funciona em qualquer lugar?', answer: 'Ele se prende a vigas e bordas de paredes, então procure pontos altos antes de tentar saltos longos.' },
    ],
    tips: ['Agachar reduz o barulho e esconde o personagem em passagens baixas.', 'Mate apenas quando não houver rota alternativa; cada corpo encontrado gera alerta.', 'Explore o mapa antes de aceitar a ordem: os segredos ficam nos desvios.'],
  },
  'tetris-dx-gb-1998': {
    howToPlay: ['Gire a peça com o botão e desloque-a para os lados.', 'Encaixe as peças para fechar uma linha horizontal inteira.', 'Mantenha a pilha baixa para não perder a partida logo cedo.', 'Guarde a partida no menu de salvar antes de continuar depois.'],
    faq: [
      { question: 'Quantas formas de peça caem no campo?', answer: 'São quatro tetraminós, as formas que descem do topo da tela e que você gira e desloca para encaixar linhas.' },
      { question: 'Quando a partida acaba?', answer: 'O jogo termina quando os blocos empilhados chegam ao topo da tela e não sobra espaço para a peça seguinte.' },
      { question: 'Esta versão guarda o progresso?', answer: 'Sim, a edição de Game Boy tem função de salvar além de modos novos e dos gráficos atualizados.' },
    ],
    tips: ['Feche uma linha de cada vez e mantenha o fundo da tela plano.', 'Gire a peça antes de escolher a coluna, porque a rotação muda o encaixe.', 'A queda acelera com o tempo, então quanto antes limpar linhas, melhor.'],
  },
  'the-killing-blade-arcade-1998': {
    howToPlay: ['Escolha dois lutadores para formar seu time no início da partida.', 'Use o botão de troca para sair de um personagem e entrar no outro.', 'Combine direções e botões para executar os golpes especiais da arma.', 'Encha a barra de super atacando ou apanhando e solte o golpe máximo.'],
    faq: [
      { question: 'Quantos lutadores você controla ao mesmo tempo?', answer: 'Apenas um fica em campo por vez, mas você pode mudar para o parceiro a qualquer momento com o botão de troca.' },
      { question: 'O que a barra de super faz?', answer: 'Ela enche conforme você ataca ou apanha e, quando chega ao fim, libera um golpe especial muito forte.' },
      { question: 'Posso jogar com duas pessoas no mesmo aparelho?', answer: 'Sim, a versão de arcade permite dois jogadores ao mesmo tempo, cada um com o próprio time.' },
    ],
    tips: ['Troque de personagem com o adversário no ar: o golpe de entrada dele é mais forte.', 'Aprenda um combo curto de cada lutador antes de tentar sequências longas.', 'Guarde o super para o momento em que o rival errar um ataque.'],
  },
  'the-king-of-fighters-2002-arcade-2002': {
    howToPlay: ['Monte um time de três lutadores e escolha a ordem de entrada.', 'Ataque com os quatro botões: socos e chutes de forças diferentes.', 'Gaste energia do medidor para entrar em modo Max e prolongar o combo.', 'Derrote os três adversários em sequência para vencer a partida.'],
    faq: [
      { question: 'Como funciona a luta em equipe?', answer: 'Você enfrenta um lutador de cada vez; cada vitória leva ao próximo, até os três caírem.' },
      { question: 'Para que serve o medidor de energia?', answer: 'Ele acumula com ataques e dano recebido e libera superes mais fortes ou o modo Max.' },
      { question: 'Quantos botões de ataque existem?', answer: 'São quatro, com socos e chutes de diferentes potências, como nos arcades da SNK.' },
    ],
    tips: ['Comece com socos leves para medir a distância e ver o que o rival faz.', 'No modo Max, encadeie golpes sem parar para não desperdiçar o tempo curto.', 'Guarde uma reserva de energia para o fechamento, quando o rival estiver com a vida baixa.'],
  },
  'the-king-of-fighters-97-arcade-1997': {
    howToPlay: ['Insira créditos e aperte Iniciar para entrar na seleção de time.', 'Mantenha a ordem dos três lutadores enquanto aprende os comandos.', 'Bloqueie os golpes com a direção oposta antes de contra-atacar.', 'Escolha Avançado para guardar energia ou Extra para carregar na mão.'],
    faq: [
      { question: 'Qual a diferença entre Avançado e Extra?', answer: 'Avançado guarda a energia em estoques; Extra deixa você carregar a barra manualmente.' },
      { question: 'Quantos lutadores entram em cada partida?', answer: 'Três de cada lado, lutando um contra um até alguém derrubar a equipe inteira.' },
      { question: 'A ordem do time pode mudar durante a luta?', answer: 'Não, ela é definida na seleção e o time entra sempre na mesma sequência.' },
    ],
    tips: ['Monte o time com um lutador de projétil, um de aproximação e um de defesa.', 'Pratique o bloqueio até ele virar automático, porque erro de tempo custa vida.', 'Use o ataque de apoio quando o adversário estiver no fim de um combo.'],
  },
  'the-king-of-fighters-98-arcade-1998': {
    howToPlay: ['Escolha o estilo Avançado ou Extra na tela de seleção do time.', 'Mova o personagem com o direcional e combine com os botões de ataque.', 'Saia dos golpes com passos para trás e defenda antes de contra-atacar.', 'Encha o medidor de força atacando e também recebendo dano.'],
    faq: [
      { question: 'O que muda entre o estilo Avançado e o Extra?', answer: 'Avançado permite guardar energia em estoques; Extra prioriza o carregamento manual e a esquiva.' },
      { question: 'Quantos jogadores cabem no mesmo arcade?', answer: 'Duas, cada uma com um time de três lutadores.' },
      { question: 'Existe campanha com enredo neste capítulo?', answer: 'Não, O formato é o de confronto livre, apenas duelos entre os times.' },
    ],
    tips: ['Escolha o estilo antes do time, porque a decisão muda como você guarda energia.', 'Não desperdice combos longos cedo no jogo, quando o medidor ainda está baixo.', 'Voltar o medidor no instante do erro do rival vale mais do que um super qualquer.'],
  },
  'the-legend-of-sword-and-saber-arcade-2003': {
    howToPlay: ['Escolha um dos quatro mestres marciais antes de começar a fase.', 'Use o ataque normal e o salto contra os grupos que cercam você.', 'Ative o golpe especial com a combinação de direção e botão indicada.', 'Gaste a barra de poder no super que limpa a tela quando cercado.'],
    faq: [
      { question: 'Dois jogadores podem jogar juntos?', answer: 'Sim, o modo cooperativo permite que os dois lutem lado a lado no mesmo aparelho.' },
      { question: 'Quantos personagens você pode escolher?', answer: 'Quatro mestres marciais, cada um com um conjunto próprio de golpes.' },
      { question: 'Como funciona a barra de poder?', answer: 'Ela enche com os golpes acertados e libera um super que limpa os inimigos da tela.' },
    ],
    tips: ['Segure o botão para pular e cair sobre os grupos, em vez de andar devagar.', 'Pegue as armas que encontrar no caminho, porque o golpe fica mais forte.', 'Não gaste o super cedo, guarde-o para a luta contra o chefe.'],
  },
  'the-legend-of-the-condor-heroes-ps1-2000': {
    howToPlay: ['Explore os cenários e converse com os personagens para avançar.', 'Escolha a postura certa contra o tipo de ataque do oponente.', 'Acumule energia interna para soltar o golpe especial na hora certa.', 'Melhore as artes marciais com os mestres e guarde os itens de cura.'],
    faq: [
      { question: 'Como funciona o combate?', answer: 'É por turnos, e cada tipo de ataque vence outro; quem acerta o ponto recebe muito mais dano.' },
      { question: 'A história é o único jeito de avançar?', answer: 'Não, você também treina, troca itens e procura atalhos escondidos pelo mapa.' },
      { question: 'Dá para jogar com duas pessoas juntas?', answer: 'É um jogo para um jogador, sem modo para duas pessoas no mesmo aparelho.' },
    ],
    tips: ['Estude o tipo de ataque do chefe antes de entrar, porque cada um revida de um jeito.', 'Guarde os itens de cura para os chefes, não para os inimigos comuns.', 'Siga as pistas do diário para não perder caminhos secundários.'],
  },
  'the-legend-of-zelda-majora-s-mask-n64-2000': {
    howToPlay: ['Use a ocarina para atrasar o tempo e ganhar folga nas masmorras.', 'Pegue as máscaras de Deku, Goron e Zora para abrir novos caminhos.', 'Anote as tarefas extras no caderno que o Duo de Bombos entrega.', 'Derrote o chefe da masmorra ou reinicie o dia para salvar o progresso.'],
    faq: [
      { question: 'O que acontece quando os três dias acabam?', answer: 'O mundo reinicia em Termina, mas máscaras, itens e melodias da ocarina são mantidos.' },
      { question: 'Quantas masmorras existem?', answer: 'Quatro masmorras principais, cada uma com um chefe e um objeto importante.' },
      { question: 'É possível voltar atrás no tempo?', answer: 'Sim, a ocarina tem cantos que desaceleram, aceleram e reiniciam o relógio do dia.' },
    ],
    tips: ['Guarde o golpe final para depois de abrir a masmorra, senão o chefe demora.', 'Guarde as compras e use-as antes de virar o dia, para não perder.', 'Explore Termina antes do primeiro ciclo para saber o que dá tempo de fazer.'],
  },
  'the-legend-of-zelda-ocarina-of-time-n64-1998': {
    howToPlay: ['Ataque com a espada e segure o escudo para bloquear de frente.', 'Trave um inimigo com o botão de mira para acertar golpes precisos.', 'Aprenda os cantos do ocarina para abrir portas e mudar o tempo.', 'Use o gancho e o arco para alcançar plataformas distantes.'],
    faq: [
      { question: 'Por que o Link muda de aparência durante a aventura?', answer: 'Ele alterna entre a infância e a fase adulta conforme os objetos que coleta no mapa.' },
      { question: 'O que são as Pedras Espirituais?', answer: 'São três peças que, junto com as medalhas, abrem o caminho para as masmorras finais.' },
      { question: 'Dá para jogar em dupla ao mesmo tempo?', answer: 'É um jogo de um jogador só, sem modo para duas pessoas.' },
    ],
    tips: ['Fale com todo morador que aparecer, porque quase sempre há uma dica útil.', 'Aprenda o canto da bomba antes das masmorras finais, ele resolve enigmas.', 'Marque os lugares na tela com o botão de mapa para não se perder.'],
  },
  'the-legend-of-zelda-the-minish-cap-gba-2004': {
    howToPlay: ['Ande com o direcional e ataque com o botão A.', 'Encolha com o boné picori para entrar em frestas.', 'Junte as Kinstones na vila para abrir atalhos.', 'Use o item da masmorra no chefe certo.'],
    faq: [
      { question: 'Para que serve o boné picori?', answer: 'Ele encolhe o Link até o tamanho dos picori, abrindo caminhos e interlocutores que a escala normal esconde.' },
      { question: 'Quantas áreas o mapa tem?', answer: 'Quatro: a jornada começa na vila de Hyrule e termina com as quatro mazmorras elementais.' },
      { question: 'Preciso de um console portátil para jogar?', answer: 'Não, A versão em navegador roda no computador do mesmo jeito, com os botões na tela.' },
    ],
    tips: ['Varra os cantos da vila: as Kinstones ficam em becos e escadarias.', 'Não gaste o item da masmorra em inimigo comum.', 'Encolha-se quando o caminho parecer estreito demais.'],
  },
  'theme-hospital-dos-1997': {
    howToPlay: ['Pause e arraste salas e portas com o cursor.', 'Abra recepção, consulta e um tratamento inicial.', 'Contrate a equipe conforme o diagnóstico pedido.', 'Aperte o botão de diagnóstico para ver o exame necessário.'],
    faq: [
      { question: 'As doenças do jogo são reais?', answer: 'Não, são apelidos engraçados para sintomas comuns, criados para testar sua lógica de triagem.' },
      { question: 'Por que a fila da recepção cresce tanto?', answer: 'Falta de espaço ou de pessoal na consulta. A recepção trava a entrada e tudo atrás dela para.' },
      { question: 'Dá para jogar só com o teclado?', answer: 'Sim, O ponteiro e o teclado controlam tudo, e os botões de pausa e de velocidade ficam à mão.' },
    ],
    tips: ['Contrate faxineira e auxiliar antes de abrir mais salas.', 'Diagnóstico rápido vale mais do que salas novas.', 'Coloque o tratamento perto da consulta para o paciente andar menos.'],
  },
  'three-wonders-arcade-1991': {
    howToPlay: ['Insira crédito e aperte Start para ver os três modos.', 'Em Midnight Wanderers, pule entre plataformas e ataque.', 'Em Chariot, role de lado e atire para cima.', 'Em Don\'t Pull, empurre blocos para fora do corredor.'],
    faq: [
      { question: 'São três jogos ou um jogo só?', answer: 'São três partidas curtas e independentes, escolhidas na tela inicial do mesmo cartucho.' },
      { question: 'Os botões mudam de função entre os modos?', answer: 'Mudam sim: as direções e o botão de ação têm papéis diferentes em cada um dos três jogos.' },
      { question: 'Dá para jogar em dupla?', answer: 'Em Chariot sim, duas pessoas dividem o teclado; os outros dois modos são para um jogador só.' },
    ],
    tips: ['Leia o painel de instruções de cada modo antes de começar.', 'Empurre os blocos pela borda da tela para não travar o corredor.', 'Escolha o modo de plataforma se você quer treinar pulo e golpe.'],
  },
  'tom-and-jerry-in-house-trap-ps1-2000': {
    howToPlay: ['Corra com o analógico e pule para alcançar as prateleiras.', 'Encoste o cursor nas fatias de queijo para pegá-las.', 'Solte objetos no Tom ou use a mola para segurá-lo.', 'Troque entre Jerry, Nibbles e Tuffy no botão de seleção.'],
    faq: [
      { question: 'Preciso pegar todo o queijo de uma fase?', answer: 'Sim, A porta do cômodo só abre quando você junta todas as fatias espalhadas pelo ambiente.' },
      { question: 'O Tom consegue machucar o Jerry?', answer: 'Consegue, se encostar nele. Por isso vale soltar a armadilha antes de sair correndo.' },
      { question: 'Os outros personagens têm as mesmas habilidades?', answer: 'Não, Nibbles e Tuffy são menores e mais ágeis, e passam por vãos que o Jerry não alcança.' },
    ],
    tips: ['Desenhe a rota do cômodo antes de aparecer, o layout não muda.', 'Use o Tom como distração e só então pegue o queijo.', 'Salte entre os móveis em vez de contorná-los, o trajeto por cima é mais rápido.'],
  },
  'vice-city-html5-2002': {
    howToPlay: ['Dirija com as setas ou com A e D.', 'Acelere com W ou a seta para cima.', 'Freie com Espaço para derrapar nas curvas.', 'Pegue arma e remédio antes de aceitar um trabalho.'],
    faq: [
      { question: 'As missões do original estão todas no navegador?', answer: 'Sim, a versão web mantém as missões do lançamento de 2002 e acrescenta um gerenciador de progresso.' },
      { question: 'Posso pilotar barco e avião?', answer: 'Pode. Cada veículo aparece a partir do ponto do mapa em que a missão correspondente começa.' },
      { question: 'A campanha foi feita para uma pessoa por vez?', answer: 'Não nesta versão: a campanha em HTML5 foi feita para uma pessoa por vez.' },
    ],
    tips: ['Salve a partida pelo menu, a versão web oferece backup do progresso.', 'Compre colete e remédio antes de uma missão arriscada.', 'Use as ruas de trás para despistar a polícia, o centro vira beco sem saída.'],
  },
  'warriors-of-fate-ii-arcade-1992': {
    howToPlay: ['Escolha um dos cinco guerreiros antes de começar.', 'Encadeie golpes no direcional para derrubar grupos.', 'Recolha os alimentos no chão para devolver vida.', 'Estoure o especial quando estiver cercado.'],
    faq: [
      { question: 'Quantos guerreiros dá para escolher?', answer: 'Cinco, e cada um tem uma arma e um conjunto de golpes diferente do dos outros.' },
      { question: 'Dá para jogar a dois no mesmo teclado?', answer: 'Sim, O modo cooperativo junta dois jogadores e libera golpes combinados.' },
      { question: 'Por que o especial custa vida?', answer: 'Porque ele tira um pedaço da sua barra de vida, então serve para momentos de aperto.' },
    ],
    tips: ['Derrube o soldado primeiro e bata nele enquanto está no chão.', 'A comida deixada pelos inimigos repõe vida, vale desvio na briga.', 'Troque de personagem quando o atual estiver com a vida baixa.'],
  },
  'warriors-of-fate-ii-sanjiansheng-arcade-1993': {
    howToPlay: ['Escolha um general e teste o botão de especial logo no início.', 'Ataque sem parar para derrubar o grupo que cerca você.', 'Use a comida do chão para recuperar vida entre lutas.', 'Lute perto da borda da tela e empurre os inimigos.'],
    faq: [
      { question: 'Esta versão é oficial da Capcom?', answer: 'Não, É uma modificação feita por fãs chineses, que nunca chegou a ser publicada pela empresa.' },
      { question: 'O que a modificação mudou em relação ao jogo de 1992?', answer: 'Os inimigos perdem vida mais rápido, os chefes são mais frágeis e os especiais são bem mais baratos.' },
      { question: 'Preciso de placa ou de arcade para jogar?', answer: 'Não, A versão em navegador roda direto no computador, sem emulação externa.' },
    ],
    tips: ['Guarde o especial para o grupo inteiro, não gaste com um soldado solto.', 'Varra as bordas da fase, a comida quase sempre aparece escondida ali.', 'Mantenha a sequência de golpes, o dano cresce a cada acerto encadeado.'],
  },
  'winning-eleven-4-ps1-1999': {
    howToPlay: ['Mova o jogador com o direcional e corra com o botão de velocidade.', 'Passe curto e depois use o passe em profundidade.', 'Chute mirando o canto, ajustando com a direção.', 'Na defesa, use o botão de carrinho para tomar a bola.'],
    faq: [
      { question: 'Preciso de um controle com muitos botões?', answer: 'Não, O teclado do navegador cobre as ações principais, mas um controle costuma responder melhor.' },
      { question: 'Tem jogo entre dois jogadores?', answer: 'Nesta versão as partidas são só contra o computador, sem modo para duas pessoas.' },
      { question: 'Faltas e escanteios mudam o placar?', answer: 'Podem. A falta pega o goleiro de frente e o escanteio é boa chance de gol no fim da partida.' },
    ],
    tips: ['Comece com passes curtos e mantenha a posse, isso cansa o adversário.', 'Cobre o canto de quem chuta, não o corpo do goleiro.', 'Corra para o lado da bola e não em direção ao gol, o passe nasce pelo movimento.'],
  },
  'worms-armageddon-n64-1999': {
    howToPlay: ['Mova o verme com o direcional e ajuste o ângulo do canhão.', 'Espere sua vez: cada jogador controla um verme por turno.', 'Escolha a arma no menu e confirme o disparo.', 'Cave buracos no terreno para empurrar os adversários até a água.'],
    faq: [
      { question: 'Quantos vermes eu controlo por vez?', answer: 'Apenas um a cada turno; os outros ficam parados no terreno enquanto você joga.' },
      { question: 'O vento atrapalha os disparos?', answer: 'Sim, a direção e a força dele mudam a cada turno e desviam os projéteis no ar.' },
      { question: 'O que dá para fazer além de atirar?', answer: 'Você pode cavar, erguer barricadas e usar o jetpack para alcançar pontos altos.' },
    ],
    tips: ['A mira pesa mais que a arma: ajuste o ângulo ao vento antes de confirmar o tiro.', 'Comece com bazooka e granada e guarde os ataques aéreos para o fim da partida.', 'Leve os rivais até a beira da água: o afogamento economiza munição e tempo.'],
  },
  'xian-jian-qi-xia-zhuan-gba-2001': {
    howToPlay: ['Fale com os moradores das vilas para aceitar missões e obter pistas.', 'Use o botão de ação para examinar cenários e conversar.', 'Em batalha, escolha ataque, magia ou item, gastando vida ou magia.', 'Distribua os pontos de nível em um atributo antes de seguir a viagem.'],
    faq: [
      { question: 'Quantos capítulos o jogo tem?', answer: 'São três volumes na versão para o Game Boy Advance, com mapas e personagens próprios.' },
      { question: 'Quem conduz a história?', answer: 'Li Xiaoyao, que parte de Yuhang atrás de um remédio e encontra Zhao Ling\'er na ilha.' },
      { question: 'Vale gravar antes de trocar de volume?', answer: 'Depende do recurso de save do emulador usado no navegador, que nem sempre está disponível.' },
    ],
    tips: ['Guarde o dinheiro dos baús, porque poções e armas melhores custam caro nas lojas.', 'Derrote inimigos comuns em grupo para ganhar experiência mais rápido do que em chefes.', 'Salve a cada vila nova, já que a saída raramente fica perto da entrada.'],
  },
  'xiangqi-traveler-html5-2026': {
    howToPlay: ['Rola os dados e escolha entre rota segura e atalho perigoso.', 'Na partida, clique na peça e depois no destino correto.', 'Posicione as estratégias antes de abrir o tabuleiro.', 'Gaste energia a cada jogada e recupere parte só ao vencer.'],
    faq: [
      { question: 'A partida é contra o computador?', answer: 'Sim, o adversário é uma IA de xiangqi em cinco níveis, do mais fácil ao mais forte.' },
      { question: 'As rotas mudam a cada jogo?', answer: 'Sim, os dados e os encontros são sorteados, então dois percursos nunca são iguais.' },
      { question: 'Preciso pagar ou apostar para jogar?', answer: 'Não há dinheiro envolvido: o jogo roda offline, sem compras internas e sem qualquer aposta.' },
    ],
    tips: ['A ordem das estratégias decide a cadeia, então as mais raras devem vir primeiro.', 'Guarde energia para os chefes, já que cada rodada custa um ponto a mais.', 'Os dados sorteiam rota e efeitos, então o mesmo início pode terminar de formas diferentes.'],
  },
  'xuan-yuan-sword-dos-1990': {
    howToPlay: ['Ande pelo mapa-múndi e entre nas vilas para comprar itens.', 'Fale com os aldeões para receber pistas e a missão principal.', 'Na batalha, escolha atacar, usar magia ou tomar um item.', 'Use as teclas de comando para andar, interagir e abrir o menu.'],
    faq: [
      { question: 'Em que idioma vem a versão de DOS?', answer: 'O jogo está em chinês, sem dublagem nem legendas em português.' },
      { question: 'Como cada turno se decide?', answer: 'É por turnos: você escolhe ataque, magia ou item, e o inimigo responde em seguida.' },
      { question: 'Vale gravar no meio de um capítulo?', answer: 'Sim, a versão de DOS salva nos pontos de descanso, e vale gravar de tempos em tempos.' },
    ],
    tips: ['Guarde as poções de cura para quando a vida cai nos confrontos longos.', 'Enfrente inimigos comuns com frequência, porque a experiência vem do volume de batalhas.', 'Resolva os enigmas dos túmulos antes de sair, já que a chave da próxima área está lá.'],
  },
  'xuan-yuan-sword-ii-dos-1994': {
    howToPlay: ['Explore o mapa superior e entre em cada local para negociar.', 'Procure os itens escondidos que destravam portas e enigmas.', 'Escolha a técnica do elemento certo e reserve a cura.', 'Guarde a magia poderosa para a luta final e para os chefes.'],
    faq: [
      { question: 'Quem é o protagonista do segundo jogo?', answer: 'Hefu, um jovem que parte em busca de impedir a ressurreição do senhor dos demônios.' },
      { question: 'Como as técnicas elementais agem?', answer: 'Cada elemento tem efeito próprio, então vale conferir qual inimigo é fraco a qual ataque.' },
      { question: 'Quantas áreas o jogador percorre?', answer: 'É uma jornada longa, com várias áreas e um chefe final, e o ritmo depende de quanto você explora.' },
    ],
    tips: ['Fale com todo mundo na primeira vila, porque cada morador guarda uma pista do rumo.', 'Observe o padrão do chefe antes de atacar, já que os golpes vêm em sequência.', 'Suba de nível nas batalhas comuns para chegar forte à segunda metade da jornada.'],
  },
  'yan-loong-story-flash-2008': {
    howToPlay: ['Ande com as setas e ataque com Z mirando o inimigo da frente.', 'Pule com a barra de espaço para passar por cima dos projéteis.', 'Pegue os orbes vermelhos pela fase para fortalecer a espada.', 'Espere a barra de poder encher para soltar a habilidade do dragão.'],
    faq: [
      { question: 'Quais são os controles?', answer: 'As setas movem, o botão de pulo sobe e Z dispara a espada, e a barra indica o dragão carregado.' },
      { question: 'Preciso zerar todos os inimigos?', answer: 'Sim, a fase avança quando a área é limpa e o chefe aparece no fim do percurso.' },
      { question: 'O jogo roda em que navegador?', answer: 'É um arquivo Flash: em navegadores atuais ele depende de emulador ou plugin compatível.' },
    ],
    tips: ['Solte o vórtice de vento quando o grupo se empilha, porque ele limpa a tela.', 'Um combo curto e bem cronometrado vale mais do que muitos golpes soltos.', 'Estude o ritmo do chefe antes de avançar, já que cada golpe tem sua janela de esquiva.'],
  },
  'yanlong-chuanshuo-2-erdu-chongji-flash-2009': {
    howToPlay: ['Mova com as setas, salte com Z e acerte com X no inimigo.', 'Recolha os orbes azuis para encher a barra especial.', 'Enfraqueça o chefe com a espada antes de gastar a transformação.', 'Ataque em movimento, pulando entre os grupos para escapar.'],
    faq: [
      { question: 'Como se transforma em dragão?', answer: 'Encha a barra especial com os orbes azuis e acione a transformação quando ela estiver completa.' },
      { question: 'Quantos botões são usados?', answer: 'São três: mover, pular e atacar, todos pelo teclado, sem precisar do mouse.' },
      { question: 'O segundo jogador encontra controle próprio?', answer: 'Esta versão foi feita para um jogador, e a tela não divide o controle entre duas pessoas.' },
    ],
    tips: ['Guarde a forma de dragão para quando a tela estiver cheia, e não para o meio do caminho.', 'Os orbes vermelhos devolvem vida, então pegue os que ficam perto do chão nas fases longas.', 'Pratique o salto nos trechos com buracos, porque errar o tempo custa vida.'],
  },
  'yanlong-chuanshuo-2-shuang-long-flash-2009': {
    howToPlay: ['Use o ataque básico de perto e reserve a magia para os grupos.', 'Troque de irmão com o botão de seleção conforme o inimigo.', 'Pegue poções e orbes de mana no chão durante a fase.', 'Estude o ataque do chefe e aprenda a ordem em que os golpes vêm.'],
    faq: [
      { question: 'Quantos irmãos lutam na tela?', answer: 'Dois irmãos, com habilidades diferentes, e você alterna entre eles quando quiser.' },
      { question: 'Como funciona o multiplicador de pontos?', answer: 'Cada acerto em sequência aumenta o multiplicador, e quanto maior a sequência, maior o valor final.' },
      { question: 'O que muda em relação ao primeiro jogo?', answer: 'Agora você troca entre dois heróis com golpes diferentes e pode usar a magia com mais frequência.' },
    ],
    tips: ['A troca entre os irmãos corta o combo, então use-a apenas no momento certo.', 'Segure o ataque por alguns quadros para soltar o golpe forte, que derruba vários inimigos.', 'Entre uma onda e outra, recupere a mana em vez de gastar com o primeiro inimigo.'],
  },
  'yanlong-chuanshuo-3-chifeng-flash-2010': {
    howToPlay: ['Ande com as setas e pule com a seta para cima ou com a tecla Z.', 'Ataque com a tecla X e encadeie golpes no inimigo atordoado.', 'Carregue o medidor de energia para soltar o ataque especial de fogo.', 'Troque de elemento conforme o adversário: vento empurra, fogo queima.'],
    faq: [
      { question: 'Quantos tipos de ataque elemental o personagem usa?', answer: 'Dois: fogo e vento. Cada um tem alcance e efeito próprios, então vale alternar conforme o inimigo na tela.' },
      { question: 'Para que serve a energia carregada?', answer: 'Ela é gasta nos golpes especiais, que limpam grupos de inimigos e atingem os chefes com mais força.' },
      { question: 'O jogo funciona direto no navegador?', answer: 'Sim, É um título Flash, então roda dentro da página, sem precisar instalar nada.' },
    ],
    tips: ['Gaste o especial com calma: ele resolve ondas inteiras, mas demora a recarregar.', 'Pule por cima dos projéteis em vez de tentar desviar no ar.', 'Ataque de perto logo após o golpe do inimigo, quando ele fica aberto.'],
  },
  'yanlong-chuanshuo-3-shuang-yan-flash-2009': {
    howToPlay: ['Ande com as setas e ataque com a tecla Z, segurando para encadear.', 'Salte para alcançar plataformas e desvie dos ataques altos dos chefes.', 'Use a tecla X para o golpe especial, que consome pontos de magia.', 'Troque entre o herdeiro de fogo e o de gelo para variar os ataques.'],
    faq: [
      { question: 'Por que existem dois personagens jogáveis?', answer: 'Um domina o elemento fogo e o outro o gelo. Cada inimigo e cada chefe reage de forma diferente a eles.' },
      { question: 'Como os pontos de magia se recuperam?', answer: 'Eles voltam aos poucos com o tempo e também sobem quando você recolhe os itens que os inimigos deixam.' },
      { question: 'É preciso limpar a área para passar de fase?', answer: 'Sim, O avanço só acontece quando a tela fica sem inimigos, e o chefe aparece logo depois.' },
    ],
    tips: ['Troque de herdeiro quando o inimigo resiste ao elemento que você está usando.', 'Guarde a magia para o chefe e use o restante contra os inimigos comuns.', 'Segure o ataque para prolongar a espada e limpar vários inimigos de uma vez.'],
  },
  'yie-ar-kung-fu-nes-1985': {
    howToPlay: ['Use o direcional para andar de um lado para o outro da sala.', 'Pule com a seta para cima e agache com a seta para baixo.', 'Soco e chute ficam nos botões da frente, e o aerial sai ao pular.', 'Mantenha distância para não ser encurralado e ataque na recuperação.'],
    faq: [
      { question: 'Quantos adversários tem no total?', answer: 'Onze mestres de artes marciais, enfrentados um após o outro até o torneio decidir.' },
      { question: 'Dá para jogar contra outra pessoa?', answer: 'Sim, A versão de Famicom aceita dois jogadores, que se enfrentam no mesmo aparelho.' },
      { question: 'O que muda de um mestre para o outro?', answer: 'Cada um tem um estilo e golpes especiais próprios, então a tática precisa mudar a cada luta.' },
    ],
    tips: ['Espere o ataque falhar e entre para contra-atacar no ritmo do próprio mestre.', 'Golpes altos e baixo alternam: acompanhe a altura antes de responder.', 'Comece devagar nos primeiros mestres para decorar o ritmo de cada um.'],
  },
}
