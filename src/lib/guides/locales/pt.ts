import type { Guide, GuidesUiCopy } from '#/lib/guides/types'

export const ptGuides: Record<string, Guide> = {
  'browser-retro-gaming-guide': {
    title: 'Guia de jogos retrô no navegador: comece a jogar em minutos',
    description: 'Comece a jogar jogos retrô no navegador. Escolha uma plataforma conforme o tempo que você tem, defina teclado ou controle e veja como salvar o progresso.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['O NES é uma família de consoles de 8 bits; o SNES migrou para um projeto de 16 bits.', 'O Game Boy Advance foi lançado em 2001 e foi pensado para sessões curtas e portáteis.', 'O suporte no navegador depende do player incorporado e do título, então a compatibilidade pode variar de um jogo para outro.'],
    faqs: [
      { question: 'Preciso baixar um emulador?', answer: 'Não. Os títulos suportados abrem direto no navegador. O player exato, os controles e o suporte a dispositivos podem variar de um jogo para outro.' },
      { question: 'Qual plataforma é melhor para uma sessão rápida?', answer: 'Jogos de NES, fliperama e boa parte dos títulos de GBA costumam ser mais fáceis de começar em uma sessão curta; jogos maiores de PS1 e N64 se beneficiam de um controle e de mais tempo.' },
    ],
    sources: [
      { label: 'História da Nintendo', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
      { label: 'História do Game Boy Advance', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html' },
    ],
    sections: [
      { heading: 'Escolha a plataforma certa', paragraphs: ['Comece por NES, SNES, Game Boy Advance ou jogos de fliperama quando quiser uma sessão rápida. Jogos de PlayStation 1 e Nintendo 64 costumam exigir mais tempo de carregamento e funcionam melhor em uma conexão estável.', 'Use as coleções de plataforma para comparar controles, duração dos jogos e o estilo de jogos disponíveis antes de abrir um título.'] },
      { heading: 'Deixe a jogada no navegador confiável', paragraphs: ['Use uma versão atual do Chrome, Edge, Safari ou Firefox. Feche abas que não está usando quando o jogo exigir mais memória e mantenha a aba do player visível enquanto ele inicia.', 'Um controle Bluetooth ou USB ajuda bastante nos jogos de ação. Para jogos de puzzle, cartas e baseados em turnos, o teclado costuma bastar.'] },
      { heading: 'Salve seu progresso', paragraphs: ['Muitos players trazem o próprio menu de save. Salve antes de sair da página e evite limpar os dados do site se quiser que os salvamentos do navegador continuem disponíveis.'] },
    ],
    links: [{ label: 'Ver jogos de NES', href: '/$locale/nes-games' }, { label: 'Ver jogos de GBA', href: '/$locale/gba-games' }, { label: 'Ler o guia de controles', href: '/$locale/guides/retro-game-controller-guide' }],
  },
  'retro-game-controller-guide': {
    title: 'Guia de controles retrô para jogar no navegador',
    description: 'Escolha entre teclado, toque ou controle ao jogar jogos retrô no navegador. Veja quando analógicos e botões de ombro ajudam e o que verificar se os comandos falham.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Os layouts de NES e Game Boy precisam de um direcional e de poucos botões de frente.', 'O SNES acrescenta os comandos X, Y, L e R, o que torna um controle físico mais útil.', 'Jogos de PlayStation e N64 dependem mais de movimento analógico e se beneficiam de um gamepad.'],
    faqs: [
      { question: 'Por que meu controle não responde?', answer: 'Clique dentro do player do jogo primeiro, reconecte o controle e veja o menu de controles do player. Em geral, os navegadores detectam um controle com mais confiabilidade quando ele já está conectado antes do jogo começar.' },
      { question: 'É obrigatório usar um controle?', answer: 'Não. Muitos jogos funcionam com o teclado, mas controles são mais confortáveis em jogos que usam botões de ombro, movimento analógico ou entradas direcionais rápidas.' },
    ],
    sources: [{ label: 'História dos controles da Nintendo', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' }],
    sections: [
      { heading: 'Controles de teclado e toque', paragraphs: ['O teclado é prático para sessões rápidas. Use um layout completo quando o jogo exigir botões de ombro ou várias teclas ao mesmo tempo. No celular, o toque funciona melhor em jogos mais lentos e em menus.', 'Antes de começar uma fase difícil, abra o menu do player e confirme o layout dos botões. Pequenas diferenças entre plataformas podem mudar qual tecla corresponde a Start, Select ou a um botão de ombro.'] },
      { heading: 'Como escolher um gamepad', paragraphs: ['Um controle XInput ou Bluetooth padrão atende à maioria dos navegadores modernos. Um direcional costuma ser mais confortável que um analógico em títulos de NES, SNES e Game Boy.', 'Prefira a conexão por cabo se o atraso no comando for um problema. Mantenha o controle conectado antes de abrir o player para que o navegador o detecte de forma consistente.'] },
      { heading: 'Solução de problemas nos comandos', paragraphs: ['Se os botões não fizerem nada, clique dentro do player, verifique o aviso de permissão do navegador e reconecte o controle. Teste um segundo título para saber se o problema é específico de uma plataforma.'] },
    ],
    links: [{ label: 'Jogar jogos de SNES', href: '/$locale/snes-games' }, { label: 'Jogar jogos de fliperama', href: '/$locale/arcade-games' }, { label: 'Entender como funciona jogar no navegador', href: '/$locale/guides/browser-retro-gaming-guide' }],
  },
  'nes-vs-snes-games': {
    title: 'NES ou SNES: qual biblioteca clássica combina com você?',
    description: 'Compare jogos de NES e SNES pelo layout do controle, estilo visual e duração da sessão. Descubra qual biblioteca combina com desafios rápidos ou aventuras mais longas.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['A Nintendo lançou o Super Famicom no Japão em 1990; o nome SNES veio depois em outros mercados.', 'Os Game Paks de SNES podiam incluir chips de melhoria como o Super FX, o que habilitou efeitos de polígonos em alguns títulos.', 'As duas bibliotecas diferem no layout do controle, na capacidade audiovisual e na escala típica dos jogos.'],
    faqs: [
      { question: 'Os jogos de SNES são sempre mais longos que os de NES?', answer: 'Nem sempre. Os dois sistemas têm jogos curtos de estilo arcade e aventuras mais longas, mas a biblioteca de SNES inclui mais títulos pensados para comandos adicionais de controle e um alcance audiovisual maior.' },
      { question: 'O mesmo controle funciona para os dois?', answer: 'Sim. Um gamepad moderno pode mapear os comandos para os dois, mas jogos de SNES costumam usar mais botões de frente e de ombro do que os de NES.' },
    ],
    sources: [{ label: 'História do Super Nintendo', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Super-Nintendo/Super-Nintendo-627040.html' }],
    sections: [
      { heading: 'O que torna o NES diferente?', paragraphs: ['Os jogos de NES valorizam controles simples, objetivos legíveis e fases compactas. São uma ótima escolha quando você quer uma sessão rápida no navegador ou está apresentando o design de 8 bits para alguém.', 'O layout reduzido de botões deixa a jogada com teclado direta, embora jogos de plataforma ainda se beneficiem de um gamepad.'] },
      { heading: 'Quando o SNES é a melhor escolha', paragraphs: ['O SNES acrescenta cores mais ricas, som mais detalhado e jogos pensados para quatro botões de frente e comandos de ombro. Sua biblioteca funciona bem em sessões mais longas e em clássicos cooperativos.', 'Escolha o SNES quando quiser mais exploração, sistemas de combate mais profundos ou uma variedade maior de jogos de RPG e de corrida.'] },
      { heading: 'Um jeito simples de decidir', paragraphs: ['Comece pelo NES para desafios curtos e focados. Mude para o SNES quando quiser mundos maiores ou controles mais complexos. As duas coleções são fáceis de navegar por gênero e por título.'] },
    ],
    links: [{ label: 'Explorar jogos de NES', href: '/$locale/nes-games' }, { label: 'Explorar jogos de SNES', href: '/$locale/snes-games' }, { label: 'Comparar outras plataformas', href: '/$locale/guides/retro-platform-comparison' }],
  },
  'retro-platform-comparison': {
    title: 'Comparação de plataformas retrô: NES, GBA, PS1 e N64',
    description: 'Compare NES, SNES, GBA, PS1 e N64 para jogar no navegador. Veja como controles, duração da sessão e compatibilidade de dispositivos podem ajudar na escolha.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['O Game Boy Advance foi lançado em 2001 como o sistema portátil de nova geração da Nintendo.', 'O PlayStation original foi lançado no Japão em 3 de dezembro de 1994 e usava software em CD-ROM.', 'O Nintendo 64 é uma plataforma 3D baseada em cartuchos cujo analógico é central em muitos jogos.'],
    faqs: [
      { question: 'Qual plataforma é mais fácil de jogar com o teclado?', answer: 'Jogos de NES e GBA costumam usar menos comandos simultâneos. N64 e muitos jogos de PlayStation são mais confortáveis com um controle por causa do movimento analógico e dos botões extras.' },
      { question: 'A plataforma define a compatibilidade no navegador?', answer: 'Sozinha, não. A compatibilidade depende do título e do player incorporado, então confira cada página de jogo antes de supor que uma plataforma vai se comportar sempre da mesma forma.' },
    ],
    sources: [
      { label: 'História do Game Boy Advance', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html' },
      { label: 'História do PlayStation de 1994', href: 'https://www.playstation.com/en-us/playstation-history/1994-ps-one/' },
    ],
    sections: [
      { heading: 'NES e SNES', paragraphs: ['O NES é ideal para ação concisa de 8 bits e desafios de estilo arcade. O SNES acrescenta mais botões, um design audiovisual mais rico e aventuras mais longas.'] },
      { heading: 'Game Boy Advance', paragraphs: ['O GBA é um meio-termo versátil: sessões do tamanho de um dispositivo portátil, ótimos jogos de plataforma e uma grande biblioteca de RPG. Seus jogos são fáceis de pegar no celular ou no notebook.'] },
      { heading: 'PlayStation 1 e Nintendo 64', paragraphs: ['PS1 e N64 oferecem mundos 3D maiores e controles mais exigentes. São mais adequados ao desktop, a uma conexão estável e a um gamepad. Consulte a página de compatibilidade quando um título exigir um tratamento especial.'] },
    ],
    links: [{ label: 'Ver jogos de GBA', href: '/$locale/gba-games' }, { label: 'Ver jogos de PS1', href: '/$locale/ps1-games' }, { label: 'Ver jogos de N64', href: '/$locale/n64-games' }],
  },
  'game-boy-browser-guide': {
    title: 'Jogos de Game Boy no navegador: um guia prático',
    seoTitle: 'Jogar jogos de Game Boy online no navegador: um guia prático',
    description: 'Jogue clássicos de Game Boy e Game Boy Color no navegador. Veja o que mudou entre os dois portáteis, como os comandos estão mapeados e como guardar o progresso.',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      'O Game Boy chegou ao mercado em 1989 com um ecrã de 160 por 144 píxeis que desenhava tudo em quatro tons de cinzento.',
      'O Game Boy Color apareceu em 1998, com paleta de cor e ecrã retroiluminado, e manteve os mesmos oito botões.',
      'Um Game Boy Color corre as cartuchos originais do Game Boy, por isso as duas bibliotecas respondem ao mesmo esquema de comandos.',
    ],
    faqs: [
      { question: 'Preciso de instalar um emulador para jogar os jogos de Game Boy no navegador?', answer: 'Não. Os títulos suportados abrem a partir da própria página do jogo num navegador atual, por isso não há nada para instalar nem contas para criar antes de começar.' },
      { question: 'Os jogos originais de Game Boy e os de Game Boy Color estão na mesma lista?', answer: 'Sim. A coleção de Game Boy reúne as duas bibliotecas lado a lado, já que o portátil a cores aceita as cartuchos originais e ambas partilham os mesmos botões.' },
      { question: 'Um jogo de Game Boy funciona no telemóvel?', answer: 'Muitas vezes sim. O ecrã pequeno e os poucos botões combinam com um ecrã tátil, mas alguns títulos esperam teclado ou gamepad, por isso leia a nota de dispositivo na página do jogo antes de começar.' },
      { question: 'Posso guardar o progresso num jogo de Game Boy?', answer: 'Depende do título. Alguns gravam sozinhos, outros mantêm apenas a sessão aberta naquele momento, e o player do navegador pode oferecer um save rápido à parte. Teste a gravação e o carregamento antes de uma aventura longa.' },
    ],
    sources: [
      { label: 'História do hardware da Nintendo', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
    ],
    sections: [
      { heading: 'O que mudou de facto entre os dois portáteis', paragraphs: ['O Game Boy de 1989 era sóbrio por desenho: um ecrã de matriz de pontos de 160 por 144 píxeis, quatro tons de cinzento e uma coleção de jogos que só pediam uma direcional e dois botões. Essa contenção explica a variedade da biblioteca, com puzzles que cabem numa pausa para o café ao lado de jogos de rôle que duram semanas.', 'O Game Boy Color de 1998 manteve o formato da máquina e os mesmos oito botões, e mudou a imagem. A cor e a retroiluminação facilitaram a leitura dos jogos de plataforma e das lutas de monstros, e qualquer cartucho original do Game Boy continuava a funcionar nele.'] },
      { heading: 'Jogar um jogo de Game Boy no navegador', paragraphs: ['Abra um título da coleção de Game Boy e o player é carregado dentro da própria página. Não há emulador para descarregar, nem instalador para correr, nem conta para criar, e o mesmo vale para os títulos de Game Boy Color que estão na lista ao lado.', 'O esquema de comandos importa mais do que o hardware. A direcional e os botões A e B são todo o vocabulário de grande parte destes jogos, por isso um teclado ou um gamepad com direcional real encaixa de imediato. Comece por um puzzle ou um jogo de plataforma curto, porque mostram se o mapeamento lhe serve antes de se comprometer com uma aventura mais longa.'] },
      { heading: 'Escolher o primeiro jogo e saber quanto tempo leva', paragraphs: ['Tetris DX é uma boa primeira paragem para uma sessão curta: as regras percebem-se em segundos e uma ronda acaba depressa, o que torna fácil verificar se a rotação e a descida respondem bem no seu equipamento.', 'Pokémon Gold é a escolha oposta. É um jogo de rôle com uma viagem longa à frente, por isso vale a pena testar o save e o load antes de sair da primeira aldeia. Assim que souber que os comandos estão certos, a coleção está ordenada por género e por popularidade, e os dois tipos de primeira escolha ficam à distância de um clique.'] },
      { heading: 'Saves, telemóveis e gamepads', paragraphs: ['Sessões longas vivem ou morrem do save. Alguns destes títulos gravam sozinhos, outros guardam apenas a sessão aberta naquele momento, e o player pode acrescentar um save rápido próprio. Um teste de gravação e carregamento nos primeiros dez minutos custa pouco e poupa uma noite inteira.', 'No telemóvel, o ecrã tátil trata bem a direcional e os dois botões, porque o hardware original pedia tão pouco. No computador portátil, um gamepad com direcional é mais confortável do que as setas nos jogos de ação, e nas longas campanhas de RPG um controlador com cabo mantém a resposta estável.'] },
    ],
    links: [{ label: 'Ver jogos de Game Boy', href: '/$locale/game-boy-games' }, { label: 'Jogar Tetris DX', href: '/$locale/games/tetris-dx-gb-1998' }, { label: 'Jogar Pokémon Gold', href: '/$locale/games/pokemon-gold-gbc-1999' }, { label: 'Ler o guia de controles', href: '/$locale/guides/retro-game-controller-guide' }],
  },
  'how-browser-game-saves-work': {
    title: 'Como funcionam os salvamentos de jogos no navegador',
    description: 'Entenda como os salvamentos do jogo e os estados do emulador diferem. Descubra por que perfis do navegador e dados apagados importam e quando dá para exportar um backup.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['O save do jogo é gravado pelo próprio sistema de salvamento dele; um estado do emulador captura a memória do emulador em um determinado momento.', 'O armazenamento do navegador é restrito a um site e a um perfil, então a navegação privada ou a limpeza de dados do site pode apagar o progresso local.', 'A compatibilidade dos estados de save pode mudar quando o emulador incorporado ou o núcleo do jogo é atualizado.'],
    faqs: [
      { question: 'Meu save vai me seguir em outro navegador?', answer: 'Geralmente não. O armazenamento do navegador costuma ser isolado por perfil e por site. Use a função de exportação quando o player oferecer uma.' },
      { question: 'Estado de save é a mesma coisa que save do jogo?', answer: 'Não. O save do jogo usa o sistema de salvamento original dele. Um estado de save captura o emulador em um momento preciso e pode ser menos portátil entre versões do player.' },
    ],
    sections: [
      { heading: 'Saves do jogo e estados de save', paragraphs: ['O save do jogo é criado pelo jogo original e normalmente aparece em um checkpoint, em um menu ou em um ponto de salvamento. Um estado de save captura a sessão atual do emulador e é útil antes de uma parte difícil.', 'Use os saves do jogo para o progresso de longo prazo sempre que possível, e os estados de save pela conveniência dentro de uma mesma sessão.'] },
      { heading: 'Mantenha os saves disponíveis', paragraphs: ['Os saves do navegador costumam ficar no armazenamento do site. Não use navegação privada, não limpe os dados do site e não troque de navegador se precisar continuar a mesma sessão.', 'Se o player oferecer uma opção de exportação, guarde um arquivo de backup em um lugar seguro e importe-o somente pelo menu do player.'] },
      { heading: 'Quando um save some', paragraphs: ['Confirme que você está usando o mesmo navegador e o mesmo domínio, recarregue o jogo e verifique o menu de saves. Se o player original mudou, um formato de save mais antigo pode não ser mais compatível.'] },
    ],
    links: [{ label: 'Jogar jogos de GBA', href: '/$locale/gba-games' }, { label: 'Jogar jogos de PS1', href: '/$locale/ps1-games' }, { label: 'Voltar ao guia de jogos retrô', href: '/$locale/guides/browser-retro-gaming-guide' }],
  },
  'wasm-arcade-review': {
    title: 'Análise do WASM Arcade: jogos, compatibilidade e alternativas',
    seoTitle: 'Análise do WASM Arcade: jogos, compatibilidade e alternativas | POKOPIE',
    description: 'Análise independente do WASM Arcade cobrindo o catálogo de jogos, a compatibilidade com navegadores, os salvamentos locais, os anúncios e as alternativas ao POKOPIE.',
    publishedAt: '2026-10-13', updatedAt: '2026-10-13',
    heroImage: {
      alt: 'Ilustração original de jogos em WebAssembly rodando em um navegador de desktop',
      src: '/guide-art/wasm-arcade-review.webp',
    },
    notice: 'Página editorial independente. O POKOPIE não é afiliado, endossado nem patrocinado pelo WASM Arcade. Esta página não hospeda nem incorpora os jogos dele.',
    externalLink: { href: 'https://wasmarcade.com/', label: 'Visite o site oficial do WASM Arcade' },
    facts: [
      'O WASM Arcade se apresenta como um arquivo gratuito e não oficial de jogos de navegador, e não como uma loja ou um serviço oficial de publicação.',
      'Em 13 de outubro de 2026, o catálogo público dele informava 1.082 títulos entre as coleções de PC, Neo Geo, fliperama Capcom, clássicos de fliperama e Flash.',
      'Os totais do catálogo, as builds individuais, o comportamento dos anúncios e o suporte dos navegadores podem mudar; confira as páginas oficiais antes de depender de um jogo específico.',
    ],
    comparison: [
      { item: 'Jogos de PC', officialDescription: 'Foram listados cinco títulos: GTA V, GTA: Vice City, GTA III, The Simpsons: Hit & Run e Minecraft.', practicalNote: 'São as listagens mais exigentes e são apresentadas principalmente para navegadores de desktop atuais.' },
      { item: 'Neo Geo', officialDescription: 'O catálogo informava 90 jogos.', practicalNote: 'Esta seção é organizada como uma coleção de fliperama emulizada, e não como um conjunto de ports nativos de PC.' },
      { item: 'Fliperama Capcom', officialDescription: 'O catálogo informava 62 títulos de CPS1, CPS2 e CPS3.', practicalNote: 'Os controles e o desempenho dependem do navegador, do dispositivo e da configuração do emulador.' },
      { item: 'Clássicos de fliperama', officialDescription: 'O catálogo informava 75 jogos de várias famílias de hardware de fliperama.', practicalNote: 'O teclado pode funcionar, mas muitos jogos de fliperama ficam mais confortáveis com um controle.' },
      { item: 'Jogos em Flash', officialDescription: 'O catálogo informava 850 jogos executados pelo Ruffle.', practicalNote: 'A compatibilidade do Ruffle varia porque alguns recursos originais do Flash não foram implementados em todos os jogos.' },
    ],
    sections: [
      {
        heading: 'O que é o WASM Arcade?',
        paragraphs: [
          'O WASM Arcade é um site de terceiros que reúne vários tipos de jogáveis no navegador em um único catálogo. O nome se refere ao WebAssembly, uma tecnologia de navegador capaz de rodar código compilado dentro de uma página web. O site diz que sua coleção inclui motores de jogo nativos ou reimplementados, emulação de fliperama e jogos em Flash rodando pelo Ruffle.',
          'Essa distinção importa. Nem toda listagem usa a mesma abordagem técnica: a seção de PC cita projetos como re3, reVC e EaglercraftX, além de outras builds de WebAssembly, enquanto o catálogo de fliperama usa o EmulatorJS com o FinalBurn Neo e a seção de Flash usa o Ruffle. "WASM Arcade" é, portanto, o nome do site, e não um emulador ou motor de jogo único e universal.',
        ],
      },
      {
        heading: 'Quais jogos estão listados no WASM Arcade?',
        paragraphs: [
          'O catálogo oficial informava 1.082 títulos quando esta página foi revisada em 13 de outubro de 2026. A maioria eram jogos em Flash, seguidos de Neo Geo, Capcom e outros títulos de fliperama. A seção menor de PC chamou atenção por listar jogos 3D e de sandbox bem conhecidos.',
          'Trate esses números como um retrato datado, e não como uma promessa permanente. O site estava mudando durante a análise: páginas oficiais diferentes exibiram por pouco tempo totais diferentes, e o catálogo pode adicionar, remover ou reclassificar jogos. Use a página oficial da coleção para ver a lista atual, em vez de supor que todo título citado aqui continuará disponível.',
        ],
      },
      {
        heading: 'Compatibilidade com navegadores e requisitos de dispositivo',
        paragraphs: [
          'A coleção de PC oficial recomenda uma versão atual do Chrome, Edge ou Firefox em desktop ou notebook, com teclado e mouse ou um gamepad. A página sobre também menciona Safari 15.4 ou superior para suporte geral a WebAssembly e WebGL 2, mas descreve o Chrome, Edge e Firefox de desktop como a opção mais adequada para as builds de GTA.',
          'O desempenho real não pode ser previsto apenas pelo suporte do navegador. Uma página pode passar na verificação de WebAssembly e ainda rodar devagar por causa da velocidade da CPU, dos drivers de vídeo, da memória disponível, dos limites térmicos, das extensões ou do tamanho dos dados do jogo. O POKOPIE não benchmarkou de forma independente as builds do WASM Arcade, por isso esta análise não atribui notas de quadros por segundo nem de velocidade de carregamento.',
        ],
      },
      {
        heading: 'Carregamento, cache e comportamento dos salvamentos locais',
        paragraphs: [
          'O WASM Arcade afirma que os dados dos jogos podem ser transmitidos e armazenados em cache no navegador, o que significa que a primeira visita pode esperar por mais dados do que uma visita seguinte. Não existe um número único confiável de tempo de carregamento, porque o tamanho do jogo, as condições do servidor, a velocidade da conexão, o estado do cache e o desempenho do dispositivo influenciam o resultado.',
          'Segundo as páginas de privacidade e sobre do site, os saves ficam no armazenamento do navegador e algumas páginas de jogo oferecem um Save Manager para exportar e importar. Limpar os dados do site, usar outro perfil de navegador ou trocar de dispositivo pode remover o acesso ao progresso local. Exporte os saves importantes quando a opção existir, em vez de tratar o armazenamento do navegador como um backup permanente.',
        ],
      },
      {
        heading: 'Anúncios e o dilemma entre publicidade e privacidade',
        paragraphs: [
          'De acordo com o site, não é preciso criar conta para navegar ou jogar. A política de privacidade afirma que ele usa publicidade para sustentar a hospedagem e identifica o Google AdSense e o Monetag como parceiros. Ela também informa que apertar Play pode abrir uma página de patrocinador em outra aba e que navegar pelas páginas pode abrir uma aba de anúncios depois de um clique.',
          'Esse comportamento importa antes de abrir um jogo, especialmente em um dispositivo compartilhado. Leia a política de privacidade atual, mantenha os controles de pop-up do navegador habilitados e feche qualquer aba de patrocinador inesperada em vez de digitar informações nela. O POKOPIE não consegue verificar nem controlar os anúncios de terceiros exibidos por outro site.',
        ],
      },
      {
        heading: 'Propriedade, ports e disponibilidade',
        paragraphs: [
          'O WASM Arcade declara que é não oficial, que não possui os jogos listados e que não é afiliado às editoras nem aos detentores de direitos. Ele também publica um processo de copyright e de retirada de conteúdo. O trabalho de motores de código aberto não torna automaticamente a arte original, o áudio, os mapas ou outros dados de um jogo livremente redistribuíveis.',
          'Para quem visita, a regra prática é simples: não presuma que a disponibilidade no navegador encerra questões de propriedade ou licenciamento. Siga os requisitos indicados para cada build, use os arquivos apenas quando você tiver o direito de usá-los e espere que listagens desapareçam se um mantenedor ou detentor de direitos mudar a disponibilidade.',
        ],
      },
      {
        heading: 'Alternativas ao WASM Arcade no POKOPIE',
        paragraphs: [
          'O POKOPIE não espelha a biblioteca do WASM Arcade. Ele oferece um caminho diferente para jogar no navegador: coleções de plataforma para NES, SNES, GBA, PS1, N64, Genesis e títulos de fliperama, além de links verificados separados para LibreQuake e Surfd e um jogo original de Word Ladder.',
          'Escolha o WASM Arcade quando quiser inspecionar o catálogo atual de PC, fliperama ou Flash dele. Escolha o POKOPIE quando quiser descoberta por plataforma, informações individuais de cada jogo, orientação de compatibilidade e recomendações relacionadas de jogos retrô. Nenhum dos dois catálogos deve ser tratado como substituto de um lançamento comercial oficial quando ele for exigido.',
        ],
      },
    ],
    faqs: [
      { question: 'O WASM Arcade faz parte do POKOPIE?', answer: 'Não. O WASM Arcade é um site de terceiros separado. O POKOPIE não o opera, não hospeda seu catálogo e não controla sua disponibilidade nem seus anúncios.' },
      { question: 'Posso jogar os jogos do WASM Arcade no celular?', answer: 'O suporte varia de um jogo para outro. O site recomenda Chrome, Edge ou Firefox de desktop para a coleção de PC, embora diga que algumas builds de GTA oferecem controles por toque. Um celular com suporte a WebAssembly não garante desempenho fluido.' },
      { question: 'O WASM Arcade exige download?', answer: 'O site apresenta seus jogos como jogáveis no navegador, sem um instalador tradicional. Ainda assim, os dados do jogo precisam ser transferidos para o navegador e podem ficar em cache local, então "sem download" não significa uso zero de dados de rede ou de armazenamento.' },
      { question: 'Onde ficam os saves do WASM Arcade?', answer: 'O site diz que os saves ficam no navegador, principalmente por meio do IndexedDB, com o armazenamento local usado para algumas configurações. Limpar os dados do site pode apagar os saves, por isso use a função de exportação quando ela estiver disponível.' },
      { question: 'Todo jogo do WASM Arcade é um port nativo de WebAssembly?', answer: 'Não. O catálogo combina várias abordagens, incluindo ports ou reimplementações de motores, emulação de fliperama por meio do EmulatorJS e do FinalBurn Neo, e execução de jogos em Flash pelo Ruffle.' },
      { question: 'O POKOPIE testou todos os jogos do WASM Arcade?', answer: 'Não. Esta página analisou o catálogo público e a documentação oficial até 13 de outubro de 2026. Ela não afirma ter testado de forma independente o desempenho de cada build de jogo.' },
    ],
    sources: [
      { label: 'Página inicial e catálogo atual oficial do WASM Arcade', href: 'https://wasmarcade.com/' },
      { label: 'Coleção de jogos de PC do WASM Arcade', href: 'https://wasmarcade.com/pc-games' },
      { label: 'Página sobre e visão técnica do WASM Arcade', href: 'https://wasmarcade.com/about' },
      { label: 'Política de privacidade do WASM Arcade', href: 'https://wasmarcade.com/privacy' },
      { label: 'Termos de serviço do WASM Arcade', href: 'https://wasmarcade.com/terms' },
      { label: 'Guia de conteúdo útil para pessoas do Google', href: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
    ],
    links: [
      { label: 'Jogar Freedoom Online', href: '/en/games/freedoom-online' },
      { label: 'Ver os jogos de fliperama do POKOPIE', href: '/$locale/arcade-games' },
      { label: 'Ler o guia de jogos retrô no navegador', href: '/$locale/guides/browser-retro-gaming-guide' },
      { label: 'Verificar a compatibilidade do navegador', href: '/$locale/ps1-compatibility' },
    ],
  },
  'gta-games-browser-guide': {
    title: 'Como jogar GTA no navegador: controles, saves e desempenho',
    seoTitle: 'Como jogar GTA online no seu navegador | POKOPIE',
    description: 'Jogue GTA no navegador com confiança. Configure os controles, salve seu progresso, entenda os tempos de carregamento e escolha o título ideal para seu dispositivo.',
    publishedAt: '2026-12-06', updatedAt: '2026-12-06',
    notice: 'O POKOPIE hospeda ports e emulações de navegador dos lançamentos originais. Grand Theft Auto e os nomes de jogos usados aqui pertencem à Rockstar Games. Este guia é independente e não é afiliado nem endossado pela Rockstar Games.',
    facts: [
      'GTA: Vice City roda no POKOPIE como um port HTML5 construído sobre a base de código revcDOS, então ele abre em uma aba do navegador e transmite o mapa enquanto você dirige, em vez de baixar um jogo de console inteiro primeiro.',
      'Esse port mantém todas as missões do lançamento de 2002 e adiciona um gerenciador de saves que consegue enviar arquivos .b de um PC ou PS2 e baixar backups.',
      'Grand Theft Auto, Grand Theft Auto 2 e London 1969 são os títulos de PlayStation da série em perspectiva superior, e Chinatown Wars é o título de Nintendo DS.',
      'A jogada no navegador depende de WebAssembly e WebGL 2. IndexedDB, memória compartilhada, entrada por gamepad e suporte a tela cheia melhoram saves, desempenho e controle, mas não são obrigatórios para começar um jogo.',
    ],
    sections: [
      {
        heading: 'Escolha o GTA certo para o seu navegador',
        paragraphs: [
          'GTA: Vice City é a porta de entrada mais tranquila na web. É um port nativo de navegador, e não uma emulação de console: o mapa é transmitido enquanto você dirige e todas as missões do lançamento original estão no jogo. Se você quer o mundo aberto sem uma primeira carga longa, comece por aqui.',
          'Os outros quatro títulos são mais antigos e de escopo menor, e cada um tem seu caráter. Grand Theft Auto e Grand Theft Auto 2 são jogos de PlayStation em perspectiva superior em que a cidade é o quebra-cabeça: você pega trabalho em telefones públicos, dirige pelas ruas e mantém a polícia longe. London 1969 coloca as mesmas ideias na Londres dos anos 1960 e depois te manda para o campo. Chinatown Wars é o título de handheld feito em torno de trabalhos curtos em Liberty City, e foi pensado para uma tela de toque.',
          'Os cinco são jogáveis no navegador hoje. A diferença é o esforço de configuração, não a disponibilidade: um título de console pede um pouco mais de tempo de carregamento e uma tela maior, enquanto o port HTML5 começa quase na hora.',
        ],
      },
      {
        heading: 'Configure os controles antes da primeira missão',
        paragraphs: [
          'Em GTA: Vice City, a direção, o acelerador e o freio de mão estão vinculados ao teclado. Dirija com as setas ou com A e D, acelere com W ou com a seta para cima e pressione Espaço para acionar o freio de mão. Clique primeiro dentro da área do jogo, porque um campo de busca ou a barra de endereço em foco mantêm as teclas com a página em vez do carro.',
          'Um controle também funciona, mas o mapeamento depende do título e do navegador. Conecte o gamepad antes do jogo começar, para que o player consiga detectá-lo, e confirme os botões de direção, confirmação, cancelamento, Start e Select no menu de controles do player antes de sair dirigindo. Os títulos de PlayStation foram pensados para um botão de ombro e um botão de frente, por isso um gamepad fica mais perto do original do que o teclado.',
          'Os jogos em perspectiva superior exigem menos comandos do que parecem. O movimento é direcional, um botão confirma a missão do telefone público e o nível de procurado só pede que você troque de veículo ou despiste a patrulha. Aprenda a cidade com o teclado primeiro e depois passe para o gamepad nas sessões longas de exploração livre.',
        ],
      },
      {
        heading: 'Salve seu progresso e mantenha um backup',
        paragraphs: [
          'O port de Vice City mantém o sistema de saves do lançamento de 2002 e adiciona um gerenciador de saves no menu do jogo. É nesse menu que você envia um arquivo de save .b existente de um PC ou PS2 e baixa um backup do seu progresso atual, de modo que perder a sessão não significa perder a história.',
          'Teste um save e um load antes de uma partida longa. Se o load funcionar, o armazenamento está saudável e você pode continuar com confiança. Se não funcionar, exporte um backup imediatamente, porque a próxima visita pode não encontrar mais o save local.',
          'Os títulos de console guardam o progresso na camada de emulação, então trate-os como qualquer jogo de navegador: o save fica no armazenamento do site do perfil de navegador que você está usando. Limpar os dados do site, trocar de navegador ou abrir uma janela anônima remove o acesso a ele. Exporte um backup quando o player oferecer a opção e guarde o arquivo em um lugar seguro.',
        ],
      },
      {
        heading: 'Entenda os tempos de carregamento',
        paragraphs: [
          'Um jogo de navegador ainda precisa buscar seus dados. O port de Vice City carrega um motor WebAssembly em segundos e transmite o mapa enquanto você dirige, então a primeira missão começa muito antes de a cidade inteira estar resident. Os títulos de PlayStation precisam de mais assets antes do primeiro quadro, por isso uma pausa curta em uma conexão lenta é normal e não significa que o jogo falhou.',
          'Quando um jogo trava ou fica lento, a causa costuma ser o navegador, e não o jogo. Feche as abas que você não está usando, mantenha a aba do player em primeiro plano enquanto ele inicia e ative a aceleração de hardware nas configurações do navegador. Extensões que reescrevem páginas e modos de economia de energia também custam quadros.',
          'A verificação de compatibilidade de PS1 deste site informa exatamente os recursos que o seu navegador expõe, então você consegue distinguir uma implementação ausente de WebAssembly ou WebGL 2 de um disco lento. Rode a verificação antes de uma sessão longa, e não depois do primeiro travamento.',
        ],
      },
      {
        heading: 'Jogue bem os títulos antigos de PlayStation e DS',
        paragraphs: [
          'Os três primeiros jogos são em perspectiva superior, e isso muda a forma de abordá-los. Você não está seguindo uma câmera atrás de um carro; está lendo a rua inteira de uma vez, e por isso o traçado do mapa importa mais do que a velocidade. Aprenda primeiro os atalhos entre os telefones públicos e as garagens de pintura rápida, e só depois aceite os trabalhos mais difíceis.',
          'London 1969 esconde coletáveis de suborno espalhados pela cidade. Eles reduzem o nível de procurado sem perseguição, e são a diferença entre um trabalho de dois minutos e uma fuga de cinco minutos. Em Chinatown Wars o mesmo trabalho fica a cargo de uma oficina de pintura que muda a cor do seu carro, que é a resposta de handheld para a garagem.',
          'Chinatown Wars também aposta na tela de toque para pular a ignição de carros e arremessar coquetéis molotov. No desktop, essas ações correspondem ao teclado ou ao mouse, então confira o menu de controles do player antes de começar um trabalho de gangue. O jogo é feito em torno de missões curtas, por isso é uma boa segunda sessão, e não uma noite inteira.',
        ],
      },
      {
        heading: 'Saiba o que as versões de navegador deixam de fora',
        paragraphs: [
          'O port HTML5 de Vice City preserva as missões e o mundo aberto do lançamento original. O que ele não consegue reproduzir é o hardware em volta do jogo: o memory card da era PlayStation, o áudio em CD da trilha sonora original e a segunda tela e o stylus do Nintendo DS.',
          'Esse é um limite normal da jogada no navegador, e não um defeito do port. Isso também significa que as dicas de save, controle e desempenho deste guia importam mais do que importariam em um console, porque o navegador é a única camada que você realmente pode mudar. Atualize o navegador, mantenha o player em primeiro plano, salve antes de uma sessão longa e exporte um backup, e o resto da experiência acompanha de perto o desenho original.',
        ],
      },
    ],
    faqs: [
      { question: 'Posso jogar jogos de GTA no navegador?', answer: 'Sim. GTA: Vice City roda como um port HTML5 em uma aba do navegador, e Grand Theft Auto, Grand Theft Auto 2, London 1969 e Chinatown Wars abrem no player do POKOPIE. Não é preciso console nem download, embora os títulos de console precisem de um instante para carregar seus assets antes do primeiro quadro.' },
      { question: 'Qual jogo de GTA eu devo jogar primeiro?', answer: 'Comece por GTA: Vice City. É o mundo aberto mais moderno do grupo, inicia quase na hora e vem com um gerenciador de saves. Jogue Grand Theft Auto ou Grand Theft Auto 2 depois para ver como a série começou, com a cidade em perspectiva superior e o sistema de estrelas de procurado que todo jogo posterior copiou.' },
      { question: 'Como salvo GTA: Vice City no navegador?', answer: 'O port mantém o menu de saves do lançamento de 2002 e adiciona um gerenciador de saves no menu do jogo. Ele consegue enviar um arquivo de save .b existente de um PC ou PS2 e baixar um backup do seu progresso. Salve e carregue uma vez antes de uma sessão longa e lembre-se de que limpar os dados do navegador remove o save local.' },
      { question: 'Os jogos de GTA de PlayStation funcionam no celular?', answer: 'Eles são jogáveis, mas precisam de uma tela maior e de uma conexão estável. Os títulos de PlayStation em perspectiva superior e Chinatown Wars foram feitos em torno de uma tela e de um controle, então um desktop com teclado ou gamepad é o lugar ideal para eles. O port de Vice City oferece controles por toque no celular.' },
      { question: 'Por que o GTA roda devagar no meu navegador?', answer: 'A maior parte das lentidão vem do navegador, e não do jogo. Feche as abas que você não está usando, mantenha a aba do player em primeiro plano enquanto ele inicia, ative a aceleração de hardware e confira as extensões do navegador que modificam páginas. A verificação de compatibilidade de PS1 deste site mostra se WebAssembly, WebGL 2 e os demais recursos que o seu navegador expõe estão realmente disponíveis.' },
    ],
    sources: [
      { label: 'Portal oficial de Grand Theft Auto da Rockstar Games', href: 'https://www.rockstargames.com/gta' },
      { label: 'Visão geral de Grand Theft Auto (1997)', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_(video_game)' },
      { label: 'Visão geral de Grand Theft Auto 2', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_2' },
      { label: 'Visão geral de Grand Theft Auto: London 1969', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_London_1969' },
      { label: 'Visão geral de Grand Theft Auto: Vice City', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_Vice_City' },
      { label: 'Visão geral de Grand Theft Auto: Chinatown Wars', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_Chinatown_Wars' },
    ],
    links: [
      { label: 'Ver todos os jogos de GTA', href: '/$locale/gta-games' },
      { label: 'Jogar GTA: Vice City online', href: '/$locale/games/vice-city-html5-2002' },
      { label: 'Ver jogos de PS1', href: '/$locale/ps1-games' },
      { label: 'Como funcionam os salvamentos de jogos no navegador', href: '/$locale/guides/how-browser-game-saves-work' },
      { label: 'Guia de controles retrô', href: '/$locale/guides/retro-game-controller-guide' },
    ],
  },
}

export const ptUi: GuidesUiCopy = {
  indexTitle: 'Guias de jogos retrô',
  indexDescription:
    'Leia os guias do POKOPIE sobre plataformas retrô, teclado e controle, salvamentos no navegador e compatibilidade. Compare opções antes de escolher seu próximo jogo.',
  indexIntro: 'Referências claras e práticas para jogar jogos clássicos no navegador.',
  readGuide: 'Ler o guia',
  breadcrumbHome: 'Início',
  breadcrumbGuides: 'Guias',
  byline: 'Pela equipe editorial do POKOPIE · Atualizado em {date}',
  catalogTitle: 'Retrato do catálogo',
  catalogNote: 'Listagens públicas oficiais verificadas em {date}. Quantidades e disponibilidade podem mudar.',
  columnCollection: 'Coleção',
  columnOfficial: 'Listagem oficial',
  columnPractical: 'Nota prática',
  faqTitle: 'Perguntas frequentes',
  relatedTitle: 'Explore páginas relacionadas',
  sourcesTitle: 'Fontes',
  disclaimer:
    'O comportamento no navegador, os controles e o suporte a saves dependem do player incorporado atual e de cada jogo.',
}
