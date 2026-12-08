import type { EditorialPostCopy, EditorialUiCopy } from '../types'

export const ptEditorialPosts: Record<string, EditorialPostCopy> = {
  'how-to-play-roms-in-browser': {
    title: 'Como jogar ROMs no navegador: controles, salvamentos e compatibilidade',
    excerpt: 'Entenda como funcionam os players de jogos retrô no navegador, como verificar controles e salvamentos e o que conferir no dispositivo antes de começar.',
    content: `Um player de jogo retrô baseado em navegador consegue rodar um jogo compatível sem pedir que você instale um emulador de desktop separado. A página web oferece a interface do player, enquanto o jogo carregado continua seguindo os controles, o sistema de salvamento e as limitações da plataforma original. Antes de começar, confira a versão exata do jogo, o mapeamento de entrada e as opções de salvamento em vez de supor que toda página se comporta do mesmo jeito.

Este guia explica o processo sem oferecer downloads de ROMs. Use apenas arquivos de jogos e serviços que você possa usar legalmente. As páginas de jogos do POKOPIE mostram a entrada disponível no navegador e as notas de versão; elas não fazem com que todo acessório original, serviço de rede ou recurso de console funcione em um navegador moderno.

## Escolha o jogo e a plataforma exatos

Comece pela página de detalhes do jogo, e não por uma janela genérica de player. Leia a plataforma listada, o ano de lançamento, o idioma e as notas de versão. Um título pode ter edições separadas de NES, SNES, Game Boy Advance, Nintendo 64, PlayStation ou Arcade, com controles, fases e sistemas de salvamento diferentes.

Não suponha que um nome conhecido identifique o lançamento exato. Paperboy no Nintendo 64 não é o mesmo build do jogo de Arcade ou do NES. Donkey Kong no NES omite uma tela do lançamento completo de Arcade. Uma página de navegador deve descrever a edição carregada, e não misturar fatos de todas as versões.

Use as coleções de plataforma do POKOPIE para reduzir a biblioteca:

https://pokopie.com/pt/nes-games

https://pokopie.com/pt/snes-games

https://pokopie.com/pt/gba-games

https://pokopie.com/pt/n64-games

https://pokopie.com/pt/ps1-games

## Inicie o player e dê foco a ele

Selecione o botão Play visível e espere o player terminar de carregar. Algumas páginas têm um botão de lançamento na página de detalhes e outro dentro do player. Complete cada etapa visível uma única vez, em vez de clicar repetidamente enquanto os dados do jogo ainda estão carregando.

Clique dentro da área do jogo antes de usar o teclado. Se um campo de busca, a barra de endereço do navegador ou a página ao redor estiver em foco, as setas e as letras podem controlar a página em vez do jogo. Abra o menu de controles do player e identifique direções, confirmar, cancelar, Start, Select e eventuais botões de ombro ou de crédito de Arcade.

O mapeamento do teclado varia conforme o player e a plataforma. Um exemplo comum em alguns builds verificados do POKOPIE é W/A/S/D para as direções, K para o botão A original, J para B e Enter para Start, mas esse não é um layout universal. Jogos de luta, jogos de Nintendo 64 e puzzles nativos do navegador podem usar mapeamentos diferentes.

## Teste os controles antes de uma sessão longa

Use a tela de título ou uma área inicial segura para testar uma ação de cada vez. Confirme movimento, ação principal, cancelar e pausa. Em um jogo de luta, identifique todos os botões de ataque. Em um jogo de Arcade, verifique se ele pede crédito antes do Start. Em um jogo de Nintendo DS, confirme como o player exibe duas telas e oferece o toque.

Se houver um controle moderno conectado, verifique a porta de controle selecionada e a atribuição do Jogador 1. Só a detecção do navegador não prova que o jogador correto ou todos os botões estão mapeados. Teste movimento e uma ação antes de confiar no controle.

Os controles de toque são específicos do player. O overlay de um celular pode omitir botões necessários a um controle original, e alguns jogos upstream restringem explicitamente o uso no celular. Trocar o idioma do site não remove uma limitação de dispositivo imposta pelo player carregado.

## Entenda os salvamentos do jogo, os save states e o armazenamento do navegador

Um save dentro do jogo é criado pelo próprio menu do jogo. Um save state captura o estado atual da máquina no emulador. São coisas diferentes, e um não garante que o outro esteja disponível.

Depois de fazer um pequeno progresso, crie um save de teste usando o método que a página oferece. Recarregue-o antes de se comprometer com uma sessão longa. Se o player oferece exportação ou download dos dados de save, guarde um backup antes de limpar os dados do navegador, trocar de perfil ou mudar de dispositivo.

O armazenamento do navegador pode estar atrelado ao domínio e ao perfil atuais. Navegação privada, limpeza de armazenamento e ajustes de privacidade do navegador podem remover ou isolar o progresso. Não limpe os dados do site como primeira reação a um problema de carregamento.

Leia o guia de save dedicado:

https://pokopie.com/pt/guides/how-browser-game-saves-work

## Corrija tela preta, som ausente e teclas sem resposta

Uma tela preta pode significar que o player ainda está carregando, esperando o Start, travado em um dispositivo incompatível ou sem conseguir buscar um recurso do jogo. Espere a etapa de carregamento visível e depois compare com um jogo menor para saber se o problema afeta um título ou a conexão inteira.

Para som ausente, interaja com o player primeiro. Navegadores modernos podem atrasar o áudio até um gesto do usuário. Depois verifique o volume do player, a aba do navegador mutada, a saída do sistema operacional e o dispositivo Bluetooth conectado.

Para teclas sem resposta, clique no player, reabra o mapeamento de controles e certifique-se de que nenhum outro campo de entrada está em foco. Recarregue apenas depois de proteger os dados de save. Se a falha continuar, anote a URL do jogo, o navegador, o dispositivo e a mensagem visível.

Use o guia de solução de problemas:

https://pokopie.com/pt/blog/browser-game-black-screen-no-sound-controls-fix

## Saiba quais recursos originais podem não funcionar

Jogar no navegador não reproduz automaticamente acessórios de hardware originais nem serviços de rede descontinuados. O Pokéwalker de Pokémon HeartGold usava comunicação infravermelha com um Game Card físico de Nintendo DS. O Nintendo Wi-Fi Connection para softwares de Nintendo DS foi descontinuado em 2014. Esses recursos não devem ser anunciados como disponíveis só porque o jogo principal inicia.

A mesma cautela vale para armas de luz, microfones, cabos de link, memory cards, portas de multijogador local e controles analógicos. A página de detalhes deve informar as limitações conhecidas; caso contrário, teste o recurso necessário antes de investir tempo no jogo.

## Um checklist rápido para jogar no navegador

1. Confirme o título, a plataforma, o idioma e a versão do jogo.
2. Abra o player e espere o carregamento terminar.
3. Dê foco à área do jogo e inspecione os controles atuais.
4. Teste movimento, ações, Start e pausa.
5. Verifique recursos específicos do dispositivo, como toque, entrada analógica ou duas telas.
6. Crie e restaure um pequeno save de teste.
7. Guarde uma exportação ou um backup se o player oferecer isso.
8. Trate os recursos originais de rede e acessórios como não suportados, a menos que sejam verificados.

## Referências técnicas

O MDN explica como o IndexedDB oferece armazenamento persistente no navegador para aplicações web:

https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API

A política de reprodução automática do Chrome explica por que o áudio pode esperar a interação do usuário:

https://developer.chrome.com/blog/autoplay

O EmulatorJS documenta o mapeamento de controles para players que usam o EmulatorJS:

https://emulatorjs.org/docs4devs/control-mapping/`,
  },
  'murdoku-beginner-solving-guide': {
    title: 'Como resolver Murdoku: um guia de dedução para iniciantes',
    excerpt: 'Aprenda Murdoku com um exemplo original resolvido: anote candidatos, elimine linhas e colunas, interprete pistas de lado e descubra quem ficou sozinho com a vítima.',
    content: `Murdoku pede que você reconstrua uma cena de crime, e não que preencha uma grade com números. Posicione cada pessoa conforme as pistas, mantendo cada uma em uma linha e uma coluna diferentes. Quando o arranjo funcionar, identifique a pessoa que ficou sozinha com a vítima na mesma área. Comece por um posicionamento certo e use-o para eliminar possibilidades em outros lugares.

Este guia usa um exemplo inventado, e não a solução de um caso oficial. Para as regras originais, veja o puzzle imprimível Courtroom de Manuel Garand. As definições abaixo seguem esse caso; leia sempre a legenda do puzzle que você realmente abrir.

## Leia a cena antes de posicionar qualquer pessoa

Procure a vítima, as áreas nomeadas, os móveis e a legenda da cena. Uma área é uma parte marcada da cena; ela não é necessariamente a linha ou a coluna inteira. Uma pista que diz que alguém está em um ambiente restringe essa pessoa a essa área, mas pode deixar várias casas possíveis.

Não suponha que toda casa com móvel esteja bloqueada. A legenda do Courtroom distingue espaços ocupáveis, incluindo cadeiras e tapetes, de objetos que não podem ser ocupados, como mesas e plantas. Consulte a legenda da cena atual em vez de aplicar uma regra geral a todos os objetos.

## Percorra um exemplo original de eliminação

Imagine uma cena inventada de cinco por cinco. Casey tem dois candidatos: linha 2, coluna 2 e linha 2, coluna 5. Uma pista certa coloca Rin na linha 4, coluna 2. Rin ocupa a coluna 2, então Casey não pode usar essa coluna e precisa ficar na linha 2, coluna 5.

Os candidatos de Nori são linha 1, coluna 5 e linha 1, coluna 3. Casey agora ocupa a coluna 5, deixando Nori na linha 1, coluna 3. Os candidatos de Owen são linha 1, coluna 4 e linha 3, coluna 4. Como Nori ocupa a linha 1, Owen precisa ficar na linha 3, coluna 4. Uma pista confirmada produziu uma cadeia de três deduções.

Apenas para este exemplo, a vítima está na linha 5, coluna 1, e a área Studio cobre as duas linhas de baixo. Rin, na linha 4, coluna 2, é a única outra pessoa nessa área: Casey, Nori e Owen estão todas nas três linhas de cima. Portanto, Rin é o assassino do exemplo. Verifique se as cinco pessoas, incluindo a vítima, ocupam linhas e colunas diferentes antes de aceitar a conclusão.

Estes nomes, candidatos e o layout do Studio são fictícios, não uma solução secreta de um puzzle publicado. Se a posição inicial de Rin fosse apenas uma anotação provisória, os posicionamentos posteriores também seriam provisórios. A cadeia de deduções precisa de um fato inicial confirmado.

## Separe as anotações das posições confirmadas

Anote todas as casas em que uma pessoa poderia estar até que as pistas deixem só uma. No build embutido para desktop verificado anteriormente no POKOPIE, um clique curto registra um candidato e um pressionar-e-soltar confirma um posicionamento depois de selecionar uma pessoa. Siga o tutorial do jogo atual se os controles forem diferentes e use Undo para desfazer uma ação acidental.

Antes de confirmar uma casa, pergunte: ela satisfaz a pista da pessoa, está em uma linha e uma coluna livres, e a legenda permite que alguém fique ali? Uma casa que passa em apenas uma dessas verificações ainda é um candidato.

## Interprete "ao lado" sem somar casas na diagonal

Nas regras oficiais do Courtroom, ao lado significa imediatamente à esquerda, à direita, acima ou abaixo de um objeto, dentro da mesma área. Uma casa na diagonal não vale. Uma casa do outro lado de um limite de área também não vale só porque encosta no objeto.

Para uma planta ao lado de um limite, liste primeiro as casas vizinhas ortogonais. Remova as que estão fora da área relevante, as bloqueadas pela legenda e as que estão em linhas ou colunas ocupadas. Isso combina a pista espacial com a regra global de posicionamento.

## Identifique o assassino depois de conferir o arranjo

A pergunta final diz respeito à área da vítima. Encontre a única pessoa que divide essa área com a vítima e com mais ninguém. Não escolha a pessoa mais próxima na grade nem pare depois de uma pista apenas suspeita. Reconfirme todos os posicionamentos antes de enviar sua conclusão.

Se você travar, volte ao último fato confirmado e examine as anotações que dependiam dele. Erros comuns são tratar uma anotação como fato, colocar duas pessoas na mesma coluna, contar diagonais como "ao lado" ou ignorar um limite de área.

## Abra um caso e confira o suporte do dispositivo

A página de detalhes no POKOPIE inclui um cartão de início rápido e a entrada para jogar no navegador. O build embutido é indicado para uso em desktop. Se ele recusar um celular, use o link do site oficial na página de detalhes em vez de trocar o idioma do site várias vezes.

Jogue Murdoku e leia os controles:

https://pokopie.com/pt/games/murdoku-html5-2026

## Fontes e leituras complementares

Puzzle oficial Courtroom e legenda das regras:

https://murdoku.com/pdf/the-courtroom-bw.pdf

Murdoku, de Manuel Garand, com casos gratuitos online e imprimíveis:

https://murdoku.com/?lang=en`,
  },
  'browser-game-black-screen-no-sound-controls-fix': {
    title: 'Jogo no navegador não funciona? Corrija tela preta, som e controles',
    excerpt: 'Resolva passo a passo os jogos no navegador: diferencie carregamento de tela travada, restaure o áudio, foque o teclado e proteja os salvamentos antes de resetar.',
    content: `Quando um jogo no navegador deixa de responder, primeiro identifique o que está falhando: a página, o player, o processo de carregamento do jogo, o áudio ou a entrada. Comece por verificações reversíveis. Atualizar ou apagar dados do site cedo demais pode descartar o progresso e dificultar o diagnóstico.

Esta é uma sequência de solução de problemas, e não a afirmação de que todo navegador ou jogo foi testado. As verificações anteriores do POKOPIE com Pokémon Emerald no navegador chegaram à introdução com teclado de desktop e toque no celular; esse resultado limitado não estabelece suporte para todo título, controle ou modo multijogador.

## Uma tela preta nem sempre é um jogo que falhou

Verifique se você realmente iniciou o player. Algumas entradas mostram Play Now na página de detalhes e outro controle de início dentro do player embutido. Complete essas etapas visíveis uma vez e depois observe um indicador de progresso ou a tela de título do jogo.

Se o player ainda está transferindo os dados do jogo, aguarde a conclusão antes de clicar em Start repetidamente. Uma página de detalhes que carrega corretamente prova apenas que a página está acessível; o jogo embutido pode depender de outro host ou de um download maior. Compare com outro título pequeno para saber se a falha afeta um jogo ou a conexão inteira.

Se a página carregada disser explicitamente que o dispositivo é incompatível, pare de tentar a mesma build embutida. A página de detalhes de Murdoku, por exemplo, oferece um link para o site oficial quando o visitante está no celular e a entrada upstream funciona apenas em desktop. Um navegador de celular que funciona não anula a restrição de dispositivo do player.

## O jogo roda, mas não há som

Clique ou toque no próprio controle de start ou play do jogo. A política de reprodução automática do Chrome pode suspender o áudio até você interagir com a página. Depois verifique o volume do player, o estado de mudo da aba do navegador e a saída selecionada no seu dispositivo. Fones Bluetooth podem mandar o som para um lugar inesperado.

Se o som desaparece depois que uma aba ficou em segundo plano, traga a aba para frente e use o controle de retomada do jogo ou do player, se existir. Não mexa em flags experimentais do navegador para forçar a reprodução automática. Uma interação deliberada e as configurações normais de som são as primeiras verificações certas.

## Os controles de teclado não fazem nada ou rolam a página

Clique dentro do player antes de pressionar as teclas. Se uma caixa de busca ou a barra de endereço do navegador estiver em foco, a mesma tecla pode digitar texto ou rolar a página ao redor em vez de chegar ao jogo. Abra o menu de controles do player e leia o mapeamento da plataforma real do jogo.

Na build de Pokémon Emerald verificada anteriormente, W/A/S/D eram as direções, K era A, J era B e Enter era Start. Esses são exemplos de atalhos para aquela build, não um layout universal do POKOPIE. Um jogo de luta, um jogo de N64 ou um puzzle nativo do navegador pode usar controles diferentes.

Para controles de toque, teste um movimento de menu e uma ação de confirmação antes de começar uma sessão longa. Se um toque rápido não for registrado, tente um pressionamento curto. Não suponha que o idioma da interface do site também mude o idioma dentro do jogo.

## Um controle conecta, mas o jogador errado se move

Abra as configurações de entrada e verifique o jogador ou a porta de controle selecionada. Um gamepad visível para o navegador não garante que ele esteja atribuído ao Jogador 1, nem que o Jogador 2 tenha um mapeamento separado. Teste o movimento e uma ação de cada jogador separadamente antes de testar os dois juntos.

Desconecte e reconecte o dispositivo se o player não detectar nada e depois volte ao menu de entrada. Consulte o guia de controles para ver os passos de configuração. Essas verificações não conseguem oferecer suporte de rede a um jogo que só tem multijogador no mesmo aparelho.

## Recarregue apenas depois de proteger o progresso

Use o comando de save do jogo ou o recurso de save/exportação do player, quando disponíveis. Confirme o que foi salvo: um save dentro do jogo e um save state do emulador são diferentes. Leia o guia de save antes de limpar o armazenamento, trocar de perfil do navegador ou abrir uma sessão privada.

Se você conseguir reproduzir o problema depois de um recarregamento normal, anote a URL exata do jogo, o dispositivo, a versão do navegador, a mensagem visível e a última ação antes da falha. Essa informação vale mais do que dizer apenas que o site não funciona. Evite limpar todos os dados do navegador como primeiro passo de diagnóstico.

## Páginas úteis do POKOPIE

Configuração de teclado e controles:

https://pokopie.com/pt/guides/retro-game-controller-guide

Save states, saves do jogo e armazenamento do navegador:

https://pokopie.com/pt/guides/how-browser-game-saves-work

Notas de entrada específicas da build de Pokémon Emerald:

https://pokopie.com/pt/games/pokemon-emerald-gba-2004

## Fontes técnicas

A explicação do Chrome sobre reprodução automática e interação do usuário:

https://developer.chrome.com/blog/autoplay

Documentação de mapeamento de controles do EmulatorJS, relevante para players que realmente usam esse emulador:

https://emulatorjs.org/docs4devs/control-mapping/`,
  },
  'two-player-browser-retro-games-guide': {
    title: 'Jogos retrô para dois jogadores no navegador: guia de configuração do cooperativo local',
    excerpt: 'Escolha um jogo retrô para dois jogadores, verifique os dois mapeamentos de controle e diferencie o cooperativo local do modo online antes de começar.',
    content: `Para duas pessoas dividindo o mesmo computador, comece conferindo se o jogo original oferece um modo simultâneo para dois jogadores e se o player carregado no navegador expõe dois conjuntos de entrada. Um rótulo de catálogo que diz "dois jogadores" não é prova de multijogador online, e ter um gamepad conectado não é prova de que o Jogador 2 entrou.

Este guia separa os recursos do jogo original das verificações do player no navegador. Ele não apresenta uma campanha cooperativa completa nem promete multijogador remoto. Use o teste rápido de entrada abaixo antes de se comprometer com uma sessão longa.

## Cooperativo local, turnos alternados e jogo online

Cooperativo local significa que as duas pessoas jogam em um único computador, com mapeamentos de teclado separados ou controles distintos. Jogos de turnos alternados também têm dois jogadores, mas apenas um fica ativo por vez. O multijogador online exige um recurso de rede separado, como uma sala ou um serviço de netplay compatível; ele não vem automaticamente só porque o jogo original aceita dois controles.

Decida qual experiência você quer antes de navegar. Para um notebook compartilhado, layouts de teclado bem separados ajudam. Para casas diferentes, procure um recurso explícito de sala ou de jogo em rede e leia as instruções, em vez de tentar entrar em um jogo local a partir de uma segunda aba.

## Contra: confira a versão exata e o menu de dois jogadores

Contra é um bom ponto de partida para uma sessão de ação em tela compartilhada, mas identifique a entrada de NES em vez de assumir que uma versão de Arcade tem os mesmos menus e controles. Abra a tela de título, selecione o modo de dois jogadores quando disponível e confirme que os dois slots respondem antes de avançar.

Uma verificação no Chrome para desktop em 15 de outubro de 2026 chegou ao player embutido desta entrada e ao guia de teclado do Jogador 1: W/A/S/D para as direções, J para B, K para A, Shift para Select/Coin e Enter para Start. A verificação não comprovou uma entrada independente do Jogador 2. Trate isso como uma checagem de inicialização e controles, e não como um cooperativo validado nem como a promessa de um segundo layout de teclado.

Mantenha os dois personagens visíveis e coordene os movimentos conforme a tela avança. Antes de começar uma sequência séria, teste pulo e ataque de cada jogador sozinho e junto. Se um personagem nunca entra, verifique os mapeamentos de Start e de ação do Jogador 2 em vez de apertar repetidamente os controles do Jogador 1.

Abra a entrada de Contra para NES:

https://pokopie.com/pt/games/contra-nes-1988

## Yan Loong Legend 2: escolha The Double Dragon

A coleção oficial da Creetor identifica The Double Dragon como a versão da série que introduziu o modo para dois jogadores. Não troque pelo primeiro capítulo nem por 2nd Impact só porque os nomes são parecidos. A versão importa mais do que o rótulo amplo da série.

Este é um cooperativo local. Confira no build carregado as instruções de movimento, ataque e pulo dos dois jogadores. Os layouts de teclado e o comportamento do wrapper podem variar, então este guia não inventa um mapeamento para o segundo jogador nem anuncia uma sala online que não foi verificada.

Abra The Double Dragon:

https://pokopie.com/pt/games/yanlong-chuanshuo-2-shuang-long-flash-2009

## Faça um teste rápido de entrada antes de jogar

Primeiro, leia a tela de controles do próprio jogo ou o menu de entrada do player. Identifique o Jogador 1 e o Jogador 2, incluindo os controles de Start ou de entrada na partida. Confirme qual opção do menu inicia um jogo simultâneo, e não um modo de turnos alternados.

Segundo, peça para o Jogador 1 se mover e executar uma ação enquanto o Jogador 2 não faz nada. Depois inverta o teste. Se uma entrada mover os dois personagens, verifique as atribuições de porta e os atalhos sobrepostos. Se apenas um personagem responder, veja se o segundo realmente entrou na partida.

Terceiro, mova os dois personagens e execute ações ao mesmo tempo. Alguns teclados não registram certas combinações de teclas pressionadas. Se os controles falharem apenas quando as duas pessoas apertam várias teclas, tente outro layout ou gamepads com mapeamento próprio, se o player carregado der suporte a isso. Não suponha que trocar de navegador adicione hardware de entrada sem suporte.

## O que um teste bem-sucedido mostra e o que não mostra

Dois personagens respondendo de forma independente demonstra o caminho básico de entrada no mesmo aparelho para aquele build e aquela configuração. Não prova que fases seguintes, saves, todo controle ou outro dispositivo vão se comportar igual. Uma tela de título que só mostra uma opção de dois jogadores é uma evidência mais fraca do que ver os dois personagens responderem.

Para celulares, verifique explicitamente o suporte a toque para dois jogadores. Um overlay de toque pensado para uma pessoa não é automaticamente uma forma prática de duas pessoas dividirem a tela. Jogar em desktop com controles bem separados é a configuração mais direta para investigar primeiro.

## Fontes e ajuda relacionada

A página oficial da série na Konami distingue as entradas de Arcade, NES e Famicom:

https://www.konami.com/games/50th/ac/contra/asia/en/

A coleção oficial da Creetor descreve The Double Dragon e seu recurso de dois jogadores:

https://store.steampowered.com/app/2615380/12/

O EmulatorJS documenta mapeamentos distintos por jogador; isso vale apenas quando o player carregado usa o EmulatorJS:

https://emulatorjs.org/docs4devs/control-mapping/

Leia o guia de configuração dos controles:

https://pokopie.com/pt/guides/retro-game-controller-guide

Se o som ou os controles falharem antes do segundo jogador entrar:

https://pokopie.com/pt/blog/browser-game-black-screen-no-sound-controls-fix`,
  },
  'best-contra-games-to-play-online': {
    title: 'Melhores jogos de Contra para jogar online: NES, SNES e Genesis',
    excerpt: 'Compare Contra no NES, Super Contra, Contra III e Contra: Hard Corps e escolha o jogo certo no navegador pela dificuldade, plataforma e estilo de jogo.',
    content: `O melhor jogo de Contra para começar depende do tipo de sessão que você quer. Contra no NES é a introdução mais clara à série. Super Contra mantém o formato de 8 bits, mas muda as fases e o desafio. Contra III: The Alien Wars é a opção de 16 bits mais veloz, enquanto Contra: Hard Corps oferece rotas alternativas e um jeito diferente de sentir o Sega Genesis.

Esta comparação cobre as versões atualmente linkadas pelo POKOPIE. A disponibilidade no navegador, os mapeamentos de controle e o suporte a dois jogadores podem mudar conforme o player carregado, então abra a página de cada jogo e teste os controles atuais antes de começar uma sequência séria.

## Comece com Contra no NES pela fórmula clássica

A versão de NES é o lugar mais fácil de entender o ciclo básico de Contra: atravessar fases de rolagem lateral e fases com visão por trás, desviar do fogo dos inimigos, pegar melhorias de arma e aprender a posição dos perigos que se repetem. Ainda é exigente, mas a estrutura ajuda a identificar por que uma sequência falhou.

Abra a página revisada de Contra para NES:

https://pokopie.com/pt/games/contra-nes-1988

Use esta versão quando quiser o ponto de partida mais reconhecível, um caminho mais curto até a série e uma página com controles dedicados, contexto de versão e notas de solução de problemas no navegador. Antes de escolher o modo de dois jogadores, confirme se o player atual expõe entradas separadas para os dois jogadores; o jogo original suportar duas pessoas não garante que toda configuração no navegador suporte.

## Escolha Super Contra para outro desafio de NES

Super Contra é uma entrada de NES separada, e não um ajuste de dificuldade dentro do primeiro jogo. Ele mantém o foco de correr e atirar, mas muda as fases, os padrões de inimigos e as seções de visão de cima. Quem já entendeu o movimento e a coleta de armas do primeiro jogo pode usá-lo como o próximo passo de 8 bits.

Abra Super Contra:

https://pokopie.com/pt/games/super-contra-nes-1988

Confira a tela de título e o mapeamento dos jogadores antes de aplicar um guia escrito para Contra no NES. Nomes parecidos não significam que os layouts de fase, os chefes ou as posições seguras sejam intercambiáveis.

## Escolha Contra III para uma ação de SNES mais veloz

Contra III: The Alien Wars é a opção de 16 bits deste grupo. Ele aumenta a intensidade visual e usa mecânicas associadas ao controle do Super Nintendo, então o mapeamento no navegador merece atenção antes de jogar. Verifique todos os botões de ação, o Start e qualquer função de botão de ombro mostrada pelo player atual.

Abra Contra III:

https://pokopie.com/pt/games/contra-iii-the-alien-wars-snes-1992

Escolha-o quando quiser uma apresentação mais agressiva e se sentir confortável aprendendo um layout de controles mais denso. Se a página rolar quando você pressiona uma direção, clique dentro do player de novo e reabra o menu de controles.

## Experimente Contra: Hard Corps pelas rotas alternativas do Genesis

Contra: Hard Corps é a escolha do Sega Genesis. Seus personagens jogáveis e as escolhas de rota o tornam menos adequado como substituto direto do NES original, mas mais interessante quando você quer repetir sequências com caminhos diferentes.

Abra Contra: Hard Corps:

https://pokopie.com/pt/games/contra-hard-corps-genesis-1994

Use a coleção do Genesis para comparar com outros jogos no navegador construídos em torno da mesma família de controles:

https://pokopie.com/pt/sega-genesis-games

## Qual jogo de Contra você deve jogar primeiro?

Escolha Contra no NES se você é novo na série ou quer a introdução mais direta. Migre para Super Contra quando quiser outro jogo de 8 bits com conhecimento de fases diferente. Escolha Contra III pela velocidade de 16 bits e por um esquema de controles mais movimentado. Opte por Hard Corps quando os personagens e as rotas alternativas importam mais do que recriar a experiência original do NES.

Qualquer que seja a versão escolhida, faça primeiro um teste curto de entrada. Confirme movimento, pulo, tiro, Start e pausa. Se você pretende jogar com outra pessoa, teste cada jogador de forma independente e depois pressione várias entradas ao mesmo tempo; algumas combinações de teclado não são registradas de forma confiável.

## Fontes e guias relacionados

A página oficial de aniversário de Contra na Konami distingue os lançamentos de Arcade, Famicom e NES:

https://www.konami.com/games/50th/ac/contra/asia/en/

Leia o guia de configuração do multijogador local:

https://pokopie.com/pt/blog/two-player-browser-retro-games-guide

Revise os fundamentos de teclado, controles e save antes de uma sessão mais longa:

https://pokopie.com/pt/blog/how-to-play-roms-in-browser`,
  },
  'geometry-dash-advance-controls-levels-practice-guide': {
    title: 'Guia de controles, fases e modo prática de Geometry Dash Advance',
    excerpt: 'Aprenda a verificar os controles do GBA, entrar no modo prática, entender as fases que mudam por versão e resolver problemas de Geometry Dash Advance no navegador.',
    content: `Geometry Dash Advance é uma recriação feita pela comunidade do jogo Geometry Dash Advance para Game Boy Advance, criada por AleFunky. No navegador, o primeiro passo mais importante não é memorizar uma tecla universal: é abrir os controles atuais do player e identificar qual entrada de teclado ou controle corresponde ao botão de ação do GBA, ao Start e ao Select.

O projeto tem versões estáveis e nightly, enquanto um player embutido no navegador pode carregar outra build. A lista de fases, o conteúdo personalizado, o modo infinito e os efeitos visuais precisam ser conferidos na versão que você realmente abrir.

## Abra a página revisada de Geometry Dash Advance

Use a página de detalhes do jogo, e não uma janela genérica de emulador. Ela contém a entrada no navegador, as ressalvas de versão, as notas de início rápido e os links para o repositório do desenvolvedor.

https://pokopie.com/pt/games/geometry-dash-advance-gba-2025

Clique dentro do player antes de pressionar as teclas. Se a página rolar ou o navegador reagir em vez do jogo, o foco está fora do player. Reabra os controles do player e teste a entrada de ação mapeada, o Start e o Select em um menu antes de escolher uma fase difícil.

## Entenda os controles essenciais

Geometry Dash Advance usa um conjunto pequeno de ações, mas as teclas físicas do teclado são fornecidas pelo player no navegador, e não fixadas pelo projeto do jogo. A entrada de ação cuida da interação principal de ritmo. O Start abre ou pausa os menus relevantes, e o Select é usado pela sequência do modo prática descrita nas notas de versão do desenvolvedor.

Não copie uma lista de controles de outro emulador sem conferir o mapeamento atual. Um controle também pode ser detectado e ainda assim estar atribuído à porta errada. Teste um pulo ou uma ação de menu antes de confiar nele.

## Entre no modo prática com cuidado

As notas de versão do desenvolvedor descrevem o modo prática assim: pressione Start para abrir a tela de pausa e depois pressione Select. Essa sequência é específica da versão. Se o Select não fizer nada, primeiro verifique o mapeamento dele no navegador e depois confirme se a build carregada e a fase atual oferecem o modo prática.

Use o modo prática para dividir uma fase difícil em trechos curtos de ritmo. Repita uma sequência de obstáculos até o tempo do pulo ficar consistente e depois siga em frente. Completar a prática é útil para aprender uma rota, mas não deve ser confundido com concluir a fase normal.

## Confira quais fases e recursos estão incluídos

O repositório do desenvolvedor descreve fases principais, fases personalizadas, personalização de ícones, um teste de música e o modo infinito ao longo das versões do projeto. A build exata do navegador pode não conter todos os itens listados na versão mais recente.

Consulte os menus dentro do jogo para ter a resposta definitiva sobre a build atual. Se um guia mencionar uma fase ou um modo que você não encontra, compare a versão exibida com as notas de versão estável e nightly em vez de supor que o player está quebrado.

Repositório do desenvolvedor:

https://github.com/AleFunky/geometry_dash_advance

Histórico de versões:

https://github.com/AleFunky/geometry_dash_advance/releases

## Melhore o ritmo sem adicionar atraso na entrada

Mantenha o player em foco e evite trocar de aba rapidamente durante uma sequência. Feche páginas pesadas desnecessárias se a animação ficar irregular. Ao usar áudio por Bluetooth, julgue os pulos pela pista visual se o som atrasar; a latência do áudio pode fazer um ritmo visual correto parecer atrasado.

O modo tela cheia pode reduzir distrações, mas primeiro descubra a atalho de saída e verifique os controles fora da tela cheia. Se uma entrada for ignorada apenas enquanto várias teclas estão pressionadas, teste uma combinação de teclado mais simples ou um controle mapeado.

## Corrija problemas comuns no navegador

Se o player continuar preto, espere os dados do jogo carregarem e conclua uma única vez qualquer etapa de início visível. Se não houver som, interaja com o player e verifique o estado de mudo da aba. Se as teclas rolarem a página, clique na área do jogo e inspecione o foco. Não limpe o armazenamento do navegador como primeira solução, porque isso pode apagar o progresso salvo localmente.

Use a sequência completa de solução de problemas do navegador:

https://pokopie.com/pt/blog/browser-game-black-screen-no-sound-controls-fix

Para o comportamento de save no GBA e no navegador, leia:

https://pokopie.com/pt/guides/how-browser-game-saves-work

## Checklist rápido

1. Abra a página de detalhes de Geometry Dash Advance.
2. Dê foco ao player e inspecione o mapeamento atual do GBA.
3. Teste o botão de ação, o Start e o Select.
4. Confirme quais build, fases e modos estão presentes.
5. Use Start e depois Select para o modo prática, quando houver suporte.
6. Aprenda uma sequência curta de obstáculos por vez.
7. Proteja o progresso salvo no navegador antes de limpar os dados do site.

Geometry Dash Advance é um projeto independente de fãs, e não um lançamento oficial da RobTop Games. Use o repositório do desenvolvedor para afirmações específicas do projeto e os menus do jogo carregado para saber os recursos disponíveis na build do navegador.`,
  },
}

export const ptEditorialUi: EditorialUiCopy = {
  promoEyebrow: 'Comece por aqui',
  promoTitle: 'Como jogar ROMs no navegador',
  promoDescription:
    'Confira versões dos jogos, controles, salvamentos, armazenamento do navegador e compatibilidade antes de começar uma longa sessão retrô.',
  promoCta: 'Leia o guia de ROMs no navegador',
}
