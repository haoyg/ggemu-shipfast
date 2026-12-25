import type { PlatformCollectionPageCopy } from '#/lib/collections/types'

export const pt = {
  title: 'Jogue jogos de Game Boy online grátis | Sem download | POKOPIE',
  description:
    'Jogue jogos de Game Boy e Game Boy Color direto no navegador. Encontre clássicos de combate, RPG, enigmas e jornadas de 8 bits sem instalar emulador.',
  schemaName: 'Jogar jogos de Game Boy online',
  breadcrumbName: 'Jogos de Game Boy',
  heroTitle: 'Jogue jogos de Game Boy no navegador',
  heroDescription:
    'Volte aos clássicos de 8 bits direto no navegador: Pokémon, Kirby, Tetris DX, Mega Man e outros títulos de Game Boy e Game Boy Color.',
  ctaLabel: 'Ver os jogos de Game Boy',
  libraryTitle: 'Biblioteca de jogos de Game Boy',
  libraryDescription:
    'Veja os {total} jogos de Game Boy e Game Boy Color listados hoje no catálogo do POKOPIE.',
  unavailableMessage:
    'Os jogos de Game Boy estão temporariamente fora do ar. Volte em breve.',
  featuredLabel: 'Jogos de Game Boy em destaque',
  coverAlt: 'Capa de um jogo de Game Boy',
  articleTitle: 'Os jogos de bolso que ainda funcionam no navegador',
  articleParagraphs: [
    'O Game Boy original desenhava cada cena em quatro tons de cinza, e foi o Game Boy Color que depois deu a essa mesma máquina de bolso uma paleta própria. As duas bibliotecas continuam valendo a visita: há plataformas que cabem no intervalo de um café, jornadas de RPG que duram semanas e enigmas que exigem mais do que o hardware aparenta entregar.',
    'Esta página reúne os títulos de Game Boy e Game Boy Color do catálogo do POKOPIE em um só lugar. Cada entrada abre uma página própria com a capa, o idioma do jogo, os controles que o seu aparelho entende e os jogos que as pessoas costumam escolher em seguida.',
    'Antes de uma sessão longa, vale conferir duas coisas: se o título salva o progresso e se os botões que você espera estão mapeados do jeito que o jogo precisa. Um quebra-cabeça rápido é a porta de entrada mais fácil para a lista, enquanto um RPG merece um teste de save bem antes.',
  ],
  benefits: [
    {
      icon: 'bolt',
      title: 'Sem etapa de instalação',
      body: 'Abra um título de Game Boy compatível e comece direto na aba do navegador.',
    },
    {
      icon: 'grid',
      title: 'Um só lugar para o portátil',
      body: 'Passe pelas listas de Game Boy e de Game Boy Color a partir de uma única página.',
    },
    {
      icon: 'gamepad',
      title: 'Feito para sessões curtas',
      body: 'Encaixe um enigma ou uma plataforma no tempo de um trajeto até o trabalho.',
    },
    {
      icon: 'monitor',
      title: 'Teclado ou toque',
      body: 'Muitos títulos aceitam teclado, controle ou a própria tela do celular.',
    },
  ],
  genresTitle: 'Gêneros famosos de Game Boy',
  genres: [
    {
      name: 'Combate',
      description: 'Disparos, brigas e desafios de reflexo em fases curtas',
      icon: 'swords',
      matchTerms: ['Action'],
    },
    {
      name: 'RPG',
      description: 'Batalhas contra monstros e viagens que duram semanas',
      icon: 'wand',
      matchTerms: ['RPG', 'Role'],
    },
    {
      name: 'Enigmas',
      description: 'Quebra-cabeças, cartas e jogos de tabuleiro',
      icon: 'puzzle',
      matchTerms: ['Puzzle', 'Card', 'Cards'],
    },
    {
      name: 'Plataformas',
      description: 'Saltos e desvios em fases que rolam de lado',
      icon: 'platform',
      matchTerms: ['Platform', 'Platformer'],
    },
    {
      name: 'Jornadas',
      description: 'Missões com mapa, segredos e caminhos a explorar',
      icon: 'compass',
      matchTerms: ['Adventure'],
    },
    {
      name: 'Competições',
      description: 'Partidas em estilo arcade e corridas de bolso',
      icon: 'ball',
      matchTerms: ['Sports', 'Sport'],
    },
  ],
  faqs: [
    {
      question: 'Dá para jogar os jogos de Game Boy sem instalar emulador?',
      answer:
        'Dá. Os títulos de Game Boy e de Game Boy Color listados aqui abrem a partir das páginas de cada jogo em um navegador atual, então não existe emulador para configurar antes.',
    },
    {
      question: 'Qual é a diferença entre os jogos de Game Boy e de Game Boy Color?',
      answer:
        'Os títulos de Game Boy Color somam cor e mais memória ao mesmo aparelho, o que traz gráficos mais ricos e trilhas mais longas. As duas famílias aparecem nesta lista porque compartilham os mesmos oito botões.',
    },
    {
      question: 'Esses jogos funcionam no celular?',
      answer:
        ' Muitos funcionam, porque a tela pequena e os poucos botões combinam com o toque. Outros esperam teclado ou controle, então vale ler a observação sobre o aparelho na página do jogo antes de começar.',
    },
    {
      question: 'Posso salvar meu progresso em um jogo de Game Boy?',
      answer:
        'Depende do título. Alguns salvam sozinhos, outros mantêm apenas a sessão em andamento, e o player do navegador pode oferecer um save rápido separado. Teste salvar e carregar antes de encarar um jogo longo.',
    },
  ],
} satisfies PlatformCollectionPageCopy
