import type { Locale, PublicGame } from './ggemu'

export type GameEditorial = {
  reviewedAt?: string
  summary: string
  description: string[]
  howToPlay: string[]
  tips: string[]
  faq: Array<{ question: string; answer: string }>
  quickStart?: {
    title: string
    intro: string
    entries: Array<{ label: string; detail: string; keys?: string }>
  }
  sources: Array<{ label: string; href: string }>
}

// Entries with reviewedAt were checked against their linked sources on that date.
// Player builds may still differ from the documented original release.
const editorials: Record<string, GameEditorial> = {

























  'neighbours-from-hell-flash-2003': {
    reviewedAt: '2026-11-02',
    summary: 'Neighbours from Hell is a 2003 comedy puzzle game about setting up elaborate pranks while staying out of the neighbour’s sight. Each episode rewards careful observation, timing and using household objects in the right place.',
    description: [
      'The action takes place inside the neighbour’s home as part of a fictional television show. Move between rooms, collect useful objects and combine them with interactive spots to prepare pranks before the neighbour arrives.',
      'The neighbour follows a repeated routine. Watch where he walks, which rooms he visits and how long each action takes, then choose a route that lets Woody prepare the next prank without being caught. Hiding or leaving a room is often safer than rushing one more interaction.',
      'This catalog URL labels the game as a Flash title, while the documented original was released for PC. The available browser build may therefore use a wrapper or adapted player; check its current pointer, keyboard and save controls instead of assuming they match the retail release.',
    ],
    howToPlay: [
      'Open the player controls, click inside the game and test movement plus interaction. Inspect rooms for objects that can be collected or used.',
      'Observe one full part of the neighbour’s routine before acting. Prepare a prank only when there is enough time to leave the room safely.',
      'Chain several successful pranks to improve the episode rating, but avoid the neighbour’s line of sight. If he approaches unexpectedly, retreat to a safe room or hiding place.',
    ],
    tips: [
      'Learn the route first; most failures come from entering a room without knowing where the neighbour goes next.',
      'Collect nearby objects before setting a trap so fewer return trips are needed.',
      'Do not assume every highlighted object is used immediately. Keep it until the matching interaction becomes clear.',
    ],
    faq: [
      { question: 'What is the goal in Neighbours from Hell?', answer: 'Set up pranks around the house, trigger the neighbour’s angry reactions and finish the episode without being caught.' },
      { question: 'Is Neighbours from Hell an action game?', answer: 'It is primarily an observation and point-and-click puzzle game. Timing and route planning matter more than fast combat.' },
      { question: 'Why does this page say Flash?', answer: 'That is the platform label used by this catalog entry. The documented 2003 original was a PC release, so the browser version may be an adapted build rather than the original delivery format.' },
    ],
    sources: [
      { label: 'Steam: Neighbours from Hell gameplay overview', href: 'https://store.steampowered.com/app/260750/Neighbours_from_Hell/?l=english' },
      { label: 'GameSpot: Neighbors from Hell release and game information', href: 'https://www.gamespot.com/games/neighbors-from-hell/' },
    ],
  },
  'crash-bandicoot-2-cortex-strikes-back-ps1-1997': {
    reviewedAt: '2026-11-02',
    summary: 'Crash Bandicoot 2: Cortex Strikes Back is Naughty Dog’s 1997 PlayStation platform game. Explore stages from the warp rooms, collect each level’s crystal and master Crash’s jump, spin, slide, crawl and body-slam moves.',
    description: [
      'The main route is organized through warp rooms. Enter a stage, reach its crystal and return to unlock further progress. Crates, bonus areas and hidden routes add optional challenges beyond simply reaching the exit.',
      'Crash can use movement skills together: a slide can pass under low hazards, a body slam can break reinforced crates and a well-timed jump can avoid enemies or reach a safer route. Some gems require special conditions or a later return to a stage.',
      'This page runs the original PlayStation version through a browser player. Open the control panel to identify the mapped directional, jump, spin, crouch, Start and shoulder-button inputs before relying on a console guide.',
    ],
    howToPlay: [
      'Check the browser mapping and test movement, jump, spin, slide and body slam near the start of a level.',
      'Follow the main path to collect the crystal, but watch crate patterns and side routes for bonus opportunities. Use checkpoints before attempting a risky sequence.',
      'Return to the warp room after completing the objective. Revisit a stage later when a colored-gem route or alternate condition cannot yet be completed safely.',
    ],
    tips: [
      'Use short jumps for narrow platforms and keep the spin attack available when an enemy blocks the landing area.',
      'Count crate groups around checkpoints; a missed side crate can prevent a clear-gem result even after the exit is reached.',
      'Test that normal in-game saving or the player’s save state can be restored before a long session.',
    ],
    faq: [
      { question: 'What is the main objective in Crash Bandicoot 2?', answer: 'Collect the crystal in each stage and return through the warp rooms while optionally pursuing gems and complete crate runs.' },
      { question: 'Is this the N. Sane Trilogy version?', answer: 'No. This page is cataloged as the original 1997 PlayStation release, not the later remastered collection.' },
      { question: 'Why are some gem routes unavailable?', answer: 'Certain routes depend on a colored gem or a special level condition. Continue the main route and revisit the stage after meeting the requirement.' },
    ],
    sources: [
      { label: 'Activision: Crash Bandicoot 2 PlayStation manual', href: 'https://support.activision.com/servlet/servlet.FileDownload?file=00P0B0000166KeeUAE&retURL=%2Fapex%2Fmanuals' },
      { label: 'PSX Data Center: Crash Bandicoot 2 release information', href: 'https://psxdatacenter.com/games/U/C/SCUS-94154.html' },
    ],
  },
  'harry-potter-and-the-philosopher-s-stone-ps1-2001': {
    reviewedAt: '2026-11-02',
    summary: 'Harry Potter and the Philosopher’s Stone is a 2001 PlayStation action-adventure set during Harry’s first year at Hogwarts. Explore the castle, learn spells, solve environmental challenges and take part in broom and story activities.',
    description: [
      'Progress follows an adaptation of the first book and film. Lessons introduce spells that are then used for exploration and puzzles, while castle routes mix platforming, collecting and encounters with familiar characters.',
      'Chocolate Frog cards and other collectibles reward careful exploration. Some areas ask for precise jumping, climbing or spell use, so inspect the route before moving and repeat a lesson if its input pattern is unclear.',
      'The PlayStation edition is different from contemporary PC and later console versions. This page uses the PS1 build through a browser player, so rely on the displayed control mapping for movement, actions, spells, camera and menu input.',
    ],
    howToPlay: [
      'Open the browser controls and identify movement, action, spell, jump, camera and Start inputs. Click inside the player if the keyboard does not respond.',
      'Follow lesson prompts to learn each spell, then use the newly learned ability on matching objects around Hogwarts. Explore side paths for cards and useful items.',
      'For platforming sections, line Harry up before jumping and adjust the camera when possible. Save at a safe point before longer challenges or broom sequences.',
    ],
    tips: [
      'Listen to lesson instructions and practice a new spell before leaving the area.',
      'Search rooms and side corridors, but return to the marked story route when an object cannot yet be activated.',
      'Treat guides for the PC or newer-console releases cautiously because their levels and controls can differ from this PS1 game.',
    ],
    faq: [
      { question: 'Is Philosopher’s Stone the same as Sorcerer’s Stone?', answer: 'They are regional titles for the same first Harry Potter story. Game packaging and on-screen wording can vary by release region.' },
      { question: 'Can you explore Hogwarts in this game?', answer: 'Yes. The adventure connects lessons and story events with castle exploration, platforming, spell challenges and collectibles.' },
      { question: 'Is this the PC version?', answer: 'No. This page is cataloged as the 2001 PlayStation version, whose stages and controls differ from the separate PC release.' },
    ],
    sources: [
      { label: 'Harry Potter and the Philosopher’s Stone PlayStation manual', href: 'https://oldgamesdownload.com/wp-content/uploads/Harry_Potter_and_the_Philosophers_Stone_PS_Manual_EN.pdf' },
      { label: 'The Centre for Computing History: PlayStation release information', href: 'https://www.computinghistory.org.uk/det/39249/Harry-Potter-and-the-Philosopher-s-Stone/' },
    ],
  },
  'tenchu-2-birth-of-the-stealth-assassins-ps1-2000': {
    reviewedAt: '2026-11-02',
    summary: 'Tenchu 2: Birth of the Stealth Assassins is Acquire’s 2000 PlayStation stealth-action prequel. Study guard routes, use rooftops and shadows, complete mission objectives and avoid turning every encounter into a direct fight.',
    description: [
      'Missions reward remaining unseen and eliminating threats quietly. Watch the awareness indicator, separate guards when possible and keep an escape route ready before dropping from cover or entering an open courtyard.',
      'Items can create distractions, support movement or provide a safer answer to a difficult patrol. Direct sword combat is available, but multiple alerted enemies make a mission much harder than a patient stealth route.',
      'The original game was designed for the PlayStation controller and also included a mission editor. In this browser player, verify movement, camera, crouch, attack, item and grappling-hook mappings before starting a scored mission.',
    ],
    howToPlay: [
      'Open the player controls and test movement, camera, crouch, attack, item selection, item use and the grappling hook in a safe area.',
      'Pause at the edge of each new area and observe the full guard patrol. Move behind cover, approach from outside the guard’s view and act only when nearby enemies are separated.',
      'Complete the stated objective and locate the exit instead of chasing every enemy. If detected, break line of sight and regain stealth rather than fighting several guards at once.',
    ],
    tips: [
      'Use roofs and elevated routes to inspect an area before committing to the ground path.',
      'Save limited items for patrol patterns that cannot be passed safely with timing alone.',
      'A fast mission is not automatically a good mission; avoiding detection and unnecessary combat is more reliable.',
    ],
    faq: [
      { question: 'Is Tenchu 2 a sequel or a prequel?', answer: 'It is the second released Tenchu game, but its story is a prequel set before the original Tenchu: Stealth Assassins.' },
      { question: 'Should I fight every guard?', answer: 'No. The game is built around stealth, observation and silent takedowns. Direct combat is usually the riskier option.' },
      { question: 'Does Tenchu 2 include a mission editor?', answer: 'The original PlayStation release includes a mission editor. Browser-player storage and compatibility can affect whether created missions persist.' },
    ],
    sources: [
      { label: 'GameSpot: Tenchu 2 review and stealth gameplay overview', href: 'https://www.gamespot.com/reviews/tenchu-2-birth-of-the-stealth-assassins-review/1900-2613253/' },
      { label: 'PSX Data Center: Tenchu 2 release information', href: 'https://www.psxdatacenter.com/games/U/T/SLUS-00939.html' },
    ],
  },
  'super-mario-bros-the-lost-levels-enhanced-snes-1993': {
    reviewedAt: '2026-11-01',
    summary: 'Super Mario Bros.: The Lost Levels is Nintendo’s difficult follow-up to the original Super Mario Bros. This page is labeled as an enhanced SNES edition, so its presentation can differ from the Japanese Famicom Disk System release.',
    description: [
      'The goal remains familiar: move from left to right, reach the flagpole and rescue the princess. The level design is less forgiving than the first game, with tighter jumps, hidden blocks placed near jump arcs and routes that can send an unprepared player backward.',
      'A Poison Mushroom is harmful rather than a power-up. Its appearance can be confused with a helpful mushroom at a glance, so identify the item before collecting it. Some Lost Levels stages also use wind and unusually strong springboards; exact audiovisual details can vary in enhanced releases.',
      'This browser entry is cataloged as an SNES build. The browser player supplies the keyboard, controller, save-state and fullscreen mappings, so check its controls instead of assuming the original console layout.',
    ],
    howToPlay: [
      'Open the player controls and identify movement, jump, run, start and pause. Click inside the player before testing keyboard input.',
      'Use short taps near narrow platforms and hold run only after checking the landing area. Hidden blocks can interrupt a jump, so avoid taking an unfamiliar route at full speed.',
      'Treat unfamiliar mushrooms as hazards until their appearance is clear. On windy stages, watch how the character drifts before committing to a long jump.',
    ],
    tips: [
      'Keep momentum for long gaps, but release the direction input before landing on a small platform.',
      'Test suspicious blocks from a safe position; a hidden block above a jump can redirect the character into danger.',
      'Use save states only after confirming that the player can restore them, and keep the game’s own progress separate from browser storage.',
    ],
    faq: [
      { question: 'Why is The Lost Levels harder than the original Super Mario Bros.?', answer: 'Its stages use tighter jumps, deceptive item placement, hidden blocks and routes designed for players already familiar with the first game.' },
      { question: 'Is every mushroom helpful?', answer: 'No. The Poison Mushroom damages the player, so inspect an unfamiliar mushroom before collecting it.' },
      { question: 'Is this the original Japanese release?', answer: 'The catalog labels this page as an enhanced SNES edition. Graphics, sound and some presentation details can differ from the original Famicom Disk System release.' },
    ],
    sources: [
      { label: 'Nintendo Mario history: Super Mario Bros. 2 / The Lost Levels', href: 'https://www.nintendo.com/jp/character/mario/en/history/smb2/index.html?lang=en' },
      { label: 'Nintendo Support: games included with Game & Watch Super Mario Bros.', href: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/53499/' },
    ],
  },
  'paperboy-n64-1999': {
    reviewedAt: '2026-11-01',
    summary: 'Paperboy for Nintendo 64 turns the newspaper route into an arcade challenge. Deliver papers to subscribers, avoid neighborhood hazards and finish the route with as many customers and points as possible.',
    description: [
      'Each route mixes delivery targets with moving vehicles, pedestrians, animals and fixed obstacles. A successful throw reaches a subscriber’s mailbox or doorstep; a careless throw can miss the property or break something that was not a delivery target.',
      'The Nintendo 64 version expands the older arcade concept with selectable characters, routes and power-ups. Scoring rewards accurate deliveries and other route actions, while collisions cost time or a life depending on the active mode.',
      'The original manual uses the Nintendo 64 Control Stick and controller buttons. This browser player remaps those inputs, so open its controls and test steering, throwing and braking before beginning a serious route.',
    ],
    howToPlay: [
      'Check the browser mapping for steering, acceleration, braking and paper throws. Use the opening part of a route to learn how quickly the bicycle turns.',
      'Look ahead for the next subscriber while keeping the bicycle away from traffic and roadside obstacles. Line up a delivery before throwing instead of correcting at the last moment.',
      'Complete the route rather than chasing every optional score opportunity. A safe finish with retained subscribers is more useful than a risky detour that ends the run.',
    ],
    tips: [
      'Steer smoothly; repeated full-direction corrections make it harder to aim a throw.',
      'Prioritize subscriber deliveries before bonus targets when the route becomes crowded.',
      'Learn one route’s obstacle timing before trying to maximize score.',
    ],
    faq: [
      { question: 'What is the goal in Paperboy?', answer: 'Deliver newspapers to subscriber homes, avoid hazards and reach the end of the route while preserving customers and earning points.' },
      { question: 'Is this the original arcade version?', answer: 'No. This page is cataloged as the Nintendo 64 version, which expands the arcade concept with its own routes, presentation and options.' },
      { question: 'Why do the controls feel different in a browser?', answer: 'The Nintendo 64 game was designed for an analog Control Stick. The browser player maps that input to a keyboard, touch layout or modern controller, so sensitivity can differ.' },
    ],
    sources: [
      { label: 'Paperboy Nintendo 64 instruction manual archive', href: 'https://www.gamesdatabase.org/Media/SYSTEM/Nintendo_N64/manual/Formated/Paperboy_-_1999_-_Midway_Games.pdf' },
    ],
  },
  'phoenix-wright-ace-attorney-gba-2001': {
    reviewedAt: '2026-12-19',
    summary: 'Phoenix Wright: Ace Attorney is Capcom’s 2001 Game Boy Advance courtroom adventure. You defend clients as a defence attorney: search the scene, question witnesses, and in court press a statement until it contradicts itself and answer with the one piece of evidence that breaks it.',
    description: [
      'The first entry of the series splits every case into two halves. Outside the courtroom you walk a location, talk to the people in it, examine the objects they point at and collect evidence. Nothing in that phase is timed, so the game rewards reading a room rather than rushing it.',
      'The courtroom half is where the case is won or lost. A witness gives testimony, one statement at a time, and you can press a statement to make the witness say more. Pressing too often is punished, so the skill is knowing which single line is worth pulling and which ones only sound suspicious.',
      'When you spot the contradiction you answer with an objection and present the evidence that breaks it. Getting it right moves the trial forward; getting it wrong costs health. The health bar is the game’s pressure system, and a defence attorney who runs out of it loses the case however well the rest of the investigation went.',
      'The catalog copy for this entry is a single line shared with several other entries in the series, so the details below follow the Game Boy Advance original rather than the record. The browser player runs the 2001 release, which predates the later remakes and keeps the original presentation and the original case order.',
    ],
    howToPlay: [
      'Work the investigation first: talk to every person you can reach, examine the objects that matter and keep every document you are given. The trial cannot use evidence you never collected.',
      'Read each line of testimony and write down what it claims. A statement that cannot be true, or that contradicts a piece of evidence you already hold, is the one to press.',
      'Press a statement once and read what the witness adds. If the new detail does not help, stop pressing and look elsewhere; pressing every line costs health in the same way a wrong answer does.',
      'When you have the contradiction, present the matching evidence. A correct answer ends the testimony and moves the trial on; a wrong one loses health, so be certain before you object.',
      'Watch the health bar, not only the witness. Losing all of it ends the trial, and a case that looked decided can still be lost to a single premature objection.',
    ],
    tips: [
      'Keep a short list of what each piece of evidence proves. The contradiction is usually between a line of testimony and one document, not between two lines of testimony.',
      'Visit every location before the trial starts. New characters open up once a case has moved forward, and an area you skipped may hold the evidence the court asks for.',
      'Save before a trial. The health bar carries over between hearings of the same case, and a lost health point is often the difference between a win and a restart.',
    ],
    faq: [
      { question: 'How do you win a trial in Phoenix Wright: Ace Attorney?', answer: 'Find the contradiction in the witness testimony and present the evidence that disproves it. The defence attorney wins when the prosecutor runs out of a way to explain the evidence away.' },
      { question: 'What does pressing a statement do?', answer: 'Pressing asks the witness for more detail about the line you chose. It can reveal the contradiction, and it can also cost health when you press the wrong line or press the same line again.' },
      { question: 'What happens when the health bar empties?', answer: 'The defence attorney loses the case. Health is lost for presenting the wrong evidence, so a witness who has not been fully read is the usual reason a case turns against you.' },
      { question: 'Is this the Game Boy Advance original or a later remake?', answer: 'This entry is cataloged as the 2001 Game Boy Advance release, the first game of the series. Later entries and the Nintendo DS remake changed the case order, the artwork and the difficulty.' },
      { question: 'Can I play Phoenix Wright: Ace Attorney on a phone?', answer: 'The browser player maps the original Game Boy Advance controls to keyboard, touch or controller input. The exact buttons available depend on the build that loads here, so open the controls menu before a trial.' },
    ],
    sources: [
      { label: 'Ace Attorney series overview on Wikipedia', href: 'https://en.wikipedia.org/wiki/Ace_Attorney' },
      { label: 'Phoenix Wright: Ace Attorney in the GGEMU catalog', href: 'https://ggemu.com/en/game/69c2083ea5baa4a7195406e1' },
    ],
  },
  'phoenix-wright-ace-attorney-justice-for-all-gba-2002': {
    reviewedAt: '2026-12-19',
    summary: 'Ace Attorney: Justice for All is Capcom’s 2002 Game Boy Advance case, built around a prosecutor who fights with emotion rather than evidence. You still investigate and cross-examine, but the court expects you to answer an accusation on her terms, and her partner is a robot with a very short temper.',
    description: [
      'The second Game Boy Advance entry keeps the structure of the original and changes what the trial asks of you. Justice for All is the case of Franziska von Karma, a prosecutor who runs on anger and performance. She does not need to prove your client guilty; she only needs the court to doubt you, and she is very good at that.',
      'Because the argument is emotional, the questions you ask in court matter as much as the answers. The trial asks you to account for the prosecution’s own claims, so the defence has to hold the ground it has and refuse the frame von Karma is building, rather than simply hunting for a contradiction in a witness.',
      'The catalogue record for this entry is thin: a single line about investigating scenes and cross-examining witnesses, shared with other entries of the series. The gameplay below follows the 2002 Game Boy Advance release, which is the second case of the Japanese series and the entry that introduced von Karma.',
      'Losing health is harsher here than in the first game. A wrong piece of evidence or a bad objection costs more than one bar, so the trial punishes guesswork far more than it punishes hesitation, and reading the court’s framing before answering it is what carries the case.',
    ],
    howToPlay: [
      'Treat the trial as two separate problems: what the evidence proves, and what the prosecutor is claiming. Answer the accusation before you chase the contradiction, or von Karma will talk the court past you.',
      'Question the prosecution’s own statements. When a claim cannot hold together, present the evidence that undoes it and let the court see the gap in the story rather than only in the witness.',
      'Press a line only when you know what the extra detail will be used for. In this case a press can cost more health than a wrong answer, because the answer and the framing have to agree.',
      'Protect your health bar above all else. There is more room to be wrong in the investigation phase than there is in the trial, and a case is lost by health rather than by a single mistake.',
      'Watch the robot. He is the prosecutor’s partner, he acts on his own initiative, and a case that is going badly can get worse without the defence doing anything at all.',
    ],
    tips: [
      'Von Karma wins by making the court doubt you, so answer her framing directly instead of answering only the evidence.',
      'Do not present evidence in a hurry just because a line looks wrong; the cost of a wrong presentation in this case is higher than in the first game.',
      'The case has its own logic around the theme of fear, and the dialogue of the courtroom often points at the answer that the investigation gives no hint of.',
    ],
    faq: [
      { question: 'What makes Justice for All different from the first game?', answer: 'The prosecution is the difference. Franziska von Karma argues from emotion and performance rather than from solid evidence, so the trial asks you to answer her claims as well as to cross-examine witnesses, and the health cost of a mistake is higher.' },
      { question: 'Who is the prosecutor in Justice for All?', answer: 'Franziska von Karma. She is an emotional prosecutor whose partner is a robot assistant that can act on his own and punish the defence for weak answers.' },
      { question: 'How do I beat Franziska von Karma?', answer: 'Hold the defence’s ground: question the claims the prosecution makes in court, present the evidence that contradicts them, and do not spend health on presentations you are not certain about.' },
      { question: 'Is this the same game as the first Ace Attorney?', answer: 'No. It is the second Game Boy Advance entry, with its own prosecutor, its own case and a stricter health system.' },
      { question: 'Can I play this case in a browser?', answer: 'The catalog lists it as a playable Game Boy Advance title and this page starts the browser player. Controls are mapped to keyboard, touch or controller input, and the exact layout depends on the build that loads.' },
    ],
    sources: [
      { label: 'Ace Attorney series overview on Wikipedia', href: 'https://en.wikipedia.org/wiki/Ace_Attorney' },
      { label: 'Ace Attorney: Justice for All in the GGEMU catalog', href: 'https://ggemu.com/en/game/69c208e5a5baa4a719540700' },
    ],
  },
  'phoenix-wright-ace-attorney-trials-and-tribulations-gba-2004': {
    reviewedAt: '2026-12-19',
    summary: 'Ace Attorney: Trials and Tribulations is Capcom’s 2004 Game Boy Advance entry, built around a case that has already been tried once and lost. The defence has to reopen it, and the person who convicted the client is back in the courtroom with a defence attorney of their own.',
    description: [
      'The third Game Boy Advance entry takes a case that the court has already settled and puts it back on the docket. A previous defence attorney failed to get an acquittal for a client who was innocent, and the retrial is the only chance to set that record straight.',
      'That premise changes how the courtroom feels. The prosecution is not a stranger with a new theory; it is a returning opponent who knows the case, and it brings a defence attorney of its own to the bench. A witness can also retract a statement they gave in the first trial, so the testimony you remember from the earlier hearing is not always the testimony you get.',
      'The catalog record for this entry carries one line that reads like a summary of every entry in the series. The gameplay below follows the 2004 Game Boy Advance release, the third case of the Japanese series, which is where the masked figure later known as Godot appears.',
      'The trial also has a witness who can change their story between hearings, and a defence attorney who can be coached by the player. Those two features make this entry the one where preparation matters most: the case is won by the evidence you gathered before the second trial, not only by the answers you give during it.',
    ],
    howToPlay: [
      'Treat the retrial as a fresh investigation, not a replay. A witness may retract an earlier statement, so re-check every person and every object instead of trusting what you heard the first time.',
      'Use the defence attorney who offers to help. A second opinion can point at the contradiction you have not seen, and this case is the one where accepting help is part of the design.',
      'Read the testimony for what changed, not only for what is false. A witness who softens a detail is usually doing it because the new detail is the one that breaks the prosecution’s version.',
      'Present the evidence that matches the change, and answer the moment the court asks rather than building a longer case first.',
      'Keep the health bar in mind: this entry is unforgiving, and a case that has already been lost once cannot afford a second collapse.',
    ],
    tips: [
      'Write down the differences between the first and the second testimony. The retrial is built on what moved, not on what stayed.',
      'Accept the help of the defence attorney when it is offered. This is one of the few entries where the game explicitly guides you, and it does so where it matters.',
      'Do not skip the new areas that open after the first hearing. The evidence the retrial needs is not always in the rooms where the first case started.',
    ],
    faq: [
      { question: 'What is Trials and Tribulations about?', answer: 'It is a retrial. A client was convicted in an earlier hearing despite being innocent, and Phoenix Wright takes the case again to set the record straight, against a prosecution that brings its own defence attorney.' },
      { question: 'Can witnesses change their story in this game?', answer: 'Yes. A witness can retract a statement given in the first trial, which is the point of the case and the reason the earlier investigation has to be repeated carefully.' },
      { question: 'Who is the masked prosecutor?', answer: 'A mysterious figure who appears in this entry under a name that the series later explains. The courtroom treats him as more important than his position suggests, and he is not the main opponent of the case.' },
      { question: 'Is Justice for All or the first game the same entry?', answer: 'No. Each of the three Game Boy Advance entries has its own prosecutor and its own case, and the catalog lists them as separate pages.' },
      { question: 'Does this entry work with a controller?', answer: 'The browser player maps the original Game Boy Advance controls onto keyboard, touch or modern controller input. Confirm the mapping in the player menu before the retrial, since the trial needs precise button presses.' },
    ],
    sources: [
      { label: 'Ace Attorney series overview on Wikipedia', href: 'https://en.wikipedia.org/wiki/Ace_Attorney' },
      { label: 'Ace Attorney: Trials and Tribulations in the GGEMU catalog', href: 'https://ggemu.com/en/game/69c20981a5baa4a71954071d' },
    ],
  },
  'phoenix-wright-ace-attorney-nds-2005': {
    reviewedAt: '2026-12-19',
    summary: 'Phoenix Wright: Ace Attorney on Nintendo DS is the 2005 remake of Capcom’s first courtroom adventure. The case structure is the one from the 2001 Game Boy Advance game, drawn for a dual screen and driven by the stylus instead of the D-pad.',
    description: [
      'This entry is the Nintendo DS remake of the first game. The story and the cast are the ones from the 2001 Game Boy Advance release, but the presentation was rebuilt for two screens: the upper one shows the court and the characters, the lower one carries the commands, the evidence profile and the statements you press.',
      'That rebuild changed how a case is played. The touch screen puts the evidence list, the dialogue choices and the press-and-present commands under the pointer rather than on buttons, so the reading and the searching happen in one place instead of being split between a menu and a control pad.',
      'The health system is the same pressure device as in the original: every wrong objection and every wrong piece of evidence costs one bar, and an empty bar ends the trial. What changes on the DS is the pace of the interface, which makes the trial feel faster than the Game Boy Advance original.',
      'The catalog record for this entry describes the general loop of the series rather than this remake, and it shares that description with other entries. The details below follow the 2005 Nintendo DS release, which is a remake of the first game rather than a new case.',
    ],
    howToPlay: [
      'Read the lower screen and the upper screen together. The testimony is spoken and written on the top screen while the statement list and the evidence profile live on the touch screen.',
      'Collect evidence with the touch screen: point at an object, a person or a document to examine it, and keep the profile open so you can compare a testimony with what you are holding.',
      'Press a statement by tapping it, then read the answer the witness gives before deciding whether to press again. The health bar is the cost of pressing the wrong line.',
      'Answer with an objection and pick the evidence that breaks the statement. The confirmation step matters, because a wrong piece of evidence costs a bar just as a wrong objection does.',
      'If the browser player maps the stylus to a mouse or a touch screen, keep the mapping in view. The remake is built around pointing at things, so the pointer and the button layout are the two settings worth checking first.',
    ],
    tips: [
      'The DS remake was built for touch input. If the browser player only exposes buttons, the evidence profile becomes the slowest part of the case, so open it before the testimony starts.',
      'The evidence profile in the remake holds more of the case than the original did, and reading it is the quickest way to spot the contradiction.',
      'Do not treat the remake as a fresh case if you have played the Game Boy Advance original. The remake also ships with the international changes, so the order and content of the hearings differ from the Japanese release.',
    ],
    faq: [
      { question: 'Is this a new Ace Attorney game or a remake?', answer: 'It is the 2005 Nintendo DS remake of the first game. The case is the one from the 2001 Game Boy Advance release, rebuilt for the dual screen and the stylus.' },
      { question: 'How do I press a statement on the DS version?', answer: 'Tap the statement on the lower touch screen. Pressing asks the witness for more detail about that line, and pressing the wrong line costs health.' },
      { question: 'Does the health bar still end a trial?', answer: 'Yes. A wrong objection or a wrong piece of evidence costs one bar, and the defence loses the case when the bar runs out.' },
      { question: 'Why do several catalog entries share the same description?', answer: 'The upstream record repeats one summary across the entries of the series. Each page on this site carries its own reviewed copy, so the description here follows this specific remake.' },
      { question: 'Will it run on a phone?', answer: 'The browser player supports touch layouts for many builds, and this remake is a pointer-driven game, so a touch device suits it. Confirm the control mapping in the player menu, since the stylus actions need a pointer.' },
    ],
    sources: [
      { label: 'Ace Attorney series overview on Wikipedia', href: 'https://en.wikipedia.org/wiki/Ace_Attorney' },
      { label: 'Phoenix Wright: Ace Attorney (Nintendo DS) in the GGEMU catalog', href: 'https://ggemu.com/en/game/69d19a4feb21396d6195a05d' },
    ],
  },
  'pok-mon-heartgold-version-nds-2009': {
    reviewedAt: '2026-11-01',
    summary: 'Pokémon HeartGold Version is a Nintendo DS return to the Johto region. Choose a first partner, collect Pokémon, challenge Gym Leaders and work toward completing the Johto Pokédex.',
    description: [
      'HeartGold revisits the adventure first told in Pokémon Gold while using Nintendo DS presentation and fourth-generation battle systems. The journey begins in Johto and centers on exploration, training a balanced party and earning Gym Badges.',
      'The official release also supported the Pokéwalker accessory through an infrared connection and Nintendo DS communication features. Those hardware and discontinued network features should not be assumed to work in a browser player.',
      'Nintendo DS games can depend on two screens, touch input and system time. Check how the current player exposes both screens and save controls before beginning, and verify that a test save reloads successfully.',
    ],
    howToPlay: [
      'Open the browser controls and identify the directional pad, A, B, Start, Select and any touch-screen input. Confirm which screen is active before selecting a menu item.',
      'Begin the story, choose a partner Pokémon and explore each route methodically. Talk to characters, collect items and heal the party before longer battles.',
      'Use type matchups and a varied party rather than relying on one overleveled Pokémon. Save through the game menu and test the browser player’s storage before a long session.',
    ],
    tips: [
      'Keep several Pokémon trained so one unfavorable type matchup does not stop progress.',
      'Return to a Pokémon Center before entering an unfamiliar cave, route or Gym.',
      'Do not rely on original infrared, Pokéwalker or Nintendo Wi-Fi features in browser emulation.',
    ],
    faq: [
      { question: 'Where does Pokémon HeartGold take place?', answer: 'The main adventure begins in the Johto region, which first appeared in Pokémon Gold and Pokémon Silver.' },
      { question: 'Does the Pokéwalker work in the browser?', answer: 'The original accessory used an infrared connection with a physical Nintendo DS Game Card. This page does not claim browser support for that hardware feature.' },
      { question: 'Can I use the original Nintendo Wi-Fi features?', answer: 'Nintendo discontinued the Nintendo Wi-Fi Connection service for Nintendo DS software in 2014. Browser-player networking should not be assumed to replace it.' },
    ],
    sources: [
      { label: 'The Pokémon Company: HeartGold and SoulSilver overview', href: 'https://www.pokemon.com/us/pokemon-video-games/pokemon-heartgold-and-soulsilver-versions' },
      { label: 'Nintendo Pokémon HeartGold instruction booklet', href: 'https://csassets.nintendo.com/noaext/image/private/t_KA_PDF/DS_Pokemon_HeartGold' },
      { label: 'Nintendo UK: Pokémon HeartGold Version', href: 'https://www.nintendo.com/en-gb/Games/Nintendo-DS/Pokemon-HeartGold-Version-272365.html' },
    ],
  },
  'donkey-kong-nes-1983': {
    reviewedAt: '2026-11-01',
    summary: 'Donkey Kong for NES is Nintendo’s home-console adaptation of the arcade climbing game. Guide Mario up ladders and platforms, avoid rolling hazards and reach the top of each included stage.',
    description: [
      'Movement is deliberately simple: walk, climb and jump. The challenge comes from reading barrel paths, choosing safe ladders and deciding whether a hammer is worth taking before an enemy reaches Mario.',
      'A hammer can destroy barrels and fire enemies for points, but it temporarily changes what Mario can do. Plan where the effect will end instead of grabbing it automatically beside a ladder or gap.',
      'The NES edition is not the complete arcade release. It contains three of the arcade game’s four original screens, so guides for the full cabinet version may describe a stage that is absent here.',
    ],
    howToPlay: [
      'Check the player mapping for movement, jump, start and pause. Align Mario with a ladder before pressing up or down.',
      'Watch a barrel’s direction before choosing between jumping, waiting or changing ladders. Jump only when the landing path is clear.',
      'Use a hammer when several hazards are approaching and there is enough safe ground for its duration. Continue climbing after the effect ends.',
    ],
    tips: [
      'Waiting for a safer barrel pattern is often better than forcing a jump.',
      'Do not enter a broken or unsafe ladder path without checking where the next barrel can roll.',
      'The hammer earns points, but survival and route position matter more than chasing every target.',
    ],
    faq: [
      { question: 'How do you play Donkey Kong on NES?', answer: 'Move Mario across platforms, climb ladders, jump over hazards and reach Donkey Kong at the top of the stage.' },
      { question: 'What does the hammer do?', answer: 'It temporarily lets Mario destroy barrels and fire enemies for points, but it limits normal movement while active.' },
      { question: 'Does the NES game include every arcade stage?', answer: 'No. The NES adaptation contains three of the original arcade game’s four screens.' },
    ],
    sources: [
      { label: 'Nintendo Donkey Kong controls and gameplay guide', href: 'https://csassets.nintendo.com/noaext/image/private/t_KA_PDF/DS_GameWatch_Club' },
      { label: 'Nintendo: Arcade Archives Donkey Kong', href: 'https://www.nintendo.com/en-ca/store/products/arcade-archives-donkey-kong-switch/' },
      { label: 'Nintendo UK: Donkey Kong for NES', href: 'https://www.nintendo.com/en-gb/Games/NES/Donkey-Kong-780429.html' },
    ],
  },
  'tekken-ps1-1995': {
    reviewedAt: '2026-11-01',
    summary: 'Tekken is Namco’s original 3D fighting game, released first in arcades and then for PlayStation in 1995. Its four main attack buttons correspond to a fighter’s limbs.',
    description: [
      'Matches are built around one-on-one rounds. Each fighter has a distinct move set, but the shared left-punch, right-punch, left-kick and right-kick layout makes it possible to learn the basic control idea before memorizing combinations.',
      'The first Tekken is an early entry in the series and should not be described with mechanics introduced by later sequels. Start with movement, blocking and simple attacks before attempting longer strings.',
      'This browser page runs the PlayStation version. Keyboard and controller buttons come from the player mapping, so confirm all four attacks, directions and Start before entering a match.',
    ],
    howToPlay: [
      'Open the player controls and identify movement, the four attack buttons, Start and pause. Test each attack separately so you know which limb it controls.',
      'Choose one fighter and learn a small set of reliable attacks. Block after an unsafe move and watch the opponent’s distance rather than pressing every button continuously.',
      'Combine attacks only after their individual range and timing are clear. Use practice through repeated early matches instead of switching characters after every loss.',
    ],
    tips: [
      'Keep one consistent button layout; changing mappings makes move timing harder to learn.',
      'Use quick single attacks to test distance before committing to a slower sequence.',
      'If the game appears unresponsive, focus the player and verify Start plus all four attack mappings before reloading.',
    ],
    faq: [
      { question: 'What kind of game is the original Tekken?', answer: 'It is Namco’s early 3D one-on-one fighting game, released in arcades in 1994 and on PlayStation in 1995.' },
      { question: 'How do Tekken’s four attack buttons work?', answer: 'The core layout assigns the main buttons to left punch, right punch, left kick and right kick.' },
      { question: 'Can I play Tekken unblocked in a browser?', answer: 'This page provides a browser player for the available PlayStation build. Access still depends on the device, network policy and browser compatibility.' },
    ],
    sources: [
      { label: 'Bandai Namco history: the original Tekken', href: 'https://www.bandainamco.co.jp/en/about/history/namco.html' },
      { label: 'Bandai Namco Studios: Tekken series', href: 'https://www.bandainamcostudios.com/en/products/tekken.html' },
      { label: 'PlayStation history: Tekken on the original PlayStation', href: 'https://www.playstation.com/en-us/playstation-history/1994-ps-one/' },
    ],
  },
  'commandos-dos-1998': {
    reviewedAt: '2026-11-01',
    summary: 'Commandos: Behind Enemy Lines is Pyro Studios’ 1998 real-time tactics game. Lead a six-person specialist squad through stealth, sabotage and rescue missions set during World War II.',
    description: [
      'Each commando has a different role, so progress depends on combining their abilities rather than sending the whole squad into a direct firefight. Observe patrol routes, isolate guards and plan an escape path before acting.',
      'Steam describes 20 missions across Europe and North Africa, with an isometric camera and six commandos. The browser catalog labels this build as DOS, while the official Steam requirements describe the original PC release for Windows; this page does not claim that the browser build matches every retail edition.',
      'This page runs the available build through a browser player. Keyboard, controller, save-state and fullscreen behavior belong to that player, so inspect its controls before starting a mission.',
    ],
    howToPlay: [
      'Open the player controls and identify selection, movement, action, pause and menu inputs. Click inside the player first if keyboard commands do not register.',
      'At the start of a mission, inspect guard patrols and lines of sight. Select the specialist whose equipment fits the immediate obstacle, then move one commando at a time until the route is secure.',
      'Coordinate actions instead of rushing. Use distractions, cover and specialist tools to complete the objective, then bring surviving commandos to the required extraction point.',
    ],
    tips: [
      'Save before a coordinated move if the current player provides a working save-state feature.',
      'Keep inactive commandos out of patrol routes and check every escape path before triggering an objective.',
      'If a command appears unavailable, confirm that the correct commando is selected and that the browser player has input focus.',
    ],
    faq: [
      { question: 'What kind of game is Commandos: Behind Enemy Lines?', answer: 'It is a 1998 real-time tactics game built around stealth, observation and coordinating six specialists during World War II missions.' },
      { question: 'How many commandos and missions are in the original game?', answer: 'The official Steam listing describes six commandos with distinct skills and 20 missions across Europe and North Africa.' },
      { question: 'Can I play Commandos online without installing it?', answer: 'This page runs the available catalog build in a browser player. Player compatibility, controls and saving can vary by device, so check the controls and test saving before a long session.' },
    ],
    sources: [
      { label: 'Steam: Commandos — Behind Enemy Lines', href: 'https://store.steampowered.com/app/6800/Commandos_Behind_Enemy_Lines/' },
      { label: 'GOG: Commandos Ammo Pack', href: 'https://www.gog.com/en/game/commandos_ammo_pack' },
    ],
  },
  'the-king-of-fighters-97-arcade-1997': {
    reviewedAt: '2026-11-01',
    summary: "The King of Fighters '97 is SNK's 1997 team fighting game and the conclusion of the Orochi Saga. Build a three-fighter team and choose between Advanced and Extra battle systems.",
    description: [
      "SNK's official series history describes KOF '97 as the final chapter of the Orochi trilogy. Its roster brings together fighters associated with series such as Fatal Fury and Art of Fighting, alongside original KOF teams.",
      'Advanced mode follows the KOF ’96 style, while Extra mode draws from KOF ’94 and ’95. They change how movement and power resources work, so choose a mode before trying to learn a character’s timing.',
      'This page runs an arcade build through a browser player. Keyboard, controller, credit and start bindings belong to the player rather than the original cabinet, so inspect the control panel before beginning.',
    ],
    howToPlay: [
      'Open the player controls and identify movement, the four attack buttons, credit and start. Add a credit, press start, then choose team or single play if the loaded build offers both.',
      'Choose three fighters and set their order. Use the first round to learn movement, blocking and the difference between light and heavy attacks before relying on special moves.',
      'Select Advanced or Extra mode deliberately. Their movement and power-gauge behavior differ; switching systems while learning makes inputs and resource timing harder to compare.',
    ],
    tips: [
      'Keep one consistent team order while learning matchups.',
      'Practice blocking and simple normal attacks before adding special-move inputs.',
      'If the game does not respond, focus the player and verify credit and start mappings before reloading.',
    ],
    faq: [
      { question: "What is The King of Fighters '97?", answer: "It is SNK's 1997 team fighting game and the final chapter of the Orochi Saga." },
      { question: "What is the difference between Advanced and Extra mode?", answer: "They are distinct battle systems based on different earlier KOF entries. They change movement and power-resource behavior, so the same fighter can require a different approach." },
      { question: 'Why will the arcade game not start immediately?', answer: 'Arcade builds normally require a credit input followed by start. Open the browser player controls and confirm both mappings.' },
    ],
    sources: [
      { label: "SNK official KOF '97 series history", href: 'https://www.snk-corp.co.jp/us/games/kof-portal/series/97/' },
      { label: "SNK ACA NEOGEO KOF '97 overview", href: 'https://www.snk-corp.co.jp/us/games/acaneogeo/kof97/' },
    ],
  },
  'lilo-stitch-trouble-in-paradise-ps1-2002': {
    summary: "Disney's Lilo & Stitch: Trouble in Paradise is a 2002 PlayStation action platform game. Play as Lilo and Stitch across Hawaiian island stages.",
    description: [
      "Sony's original release announcement describes an action-platform journey in Hawaii where players control either Lilo or Stitch. The European title adds the Trouble in Paradise subtitle; the North American PlayStation release was titled Disney's Lilo & Stitch.",
      'The two characters support different actions and stage situations. Watch the current level introduction and on-screen prompts before assuming that an action available to one character also belongs to the other.',
      'This browser page emulates the PlayStation game. Input, save-state and controller support come from the player, and can differ from the original console setup.',
    ],
    howToPlay: [
      'Open the player controls before starting and identify the directional controls, face buttons, start and any shoulder-button mappings.',
      'Begin a new game and follow the stage prompts. Explore carefully, collect the required items and use the active character’s abilities to avoid hazards and enemies.',
      'Use the game’s own save system where available. If the browser player provides save states, verify that a saved state reloads before relying on it for a longer session.',
    ],
    tips: [
      'Check which character the current stage uses before testing every button.',
      'Protect progress before reloading the page or clearing browser storage.',
      'If controls do not respond, click inside the player and check the current mapping first.',
    ],
    faq: [
      { question: 'Is Trouble in Paradise the same as Disney’s Lilo & Stitch on PlayStation?', answer: 'The subtitle was used for the European release, while the North American PlayStation title was Disney’s Lilo & Stitch.' },
      { question: 'Can you play as both Lilo and Stitch?', answer: 'Yes. The game uses both characters, with different abilities and stage situations.' },
      { question: 'Does browser play use the original PlayStation controller?', answer: 'The game is the PlayStation entry, but the browser player maps its controls to keyboard, touch or a connected controller. Check the displayed mapping before playing.' },
    ],
    sources: [
      { label: 'Sony 2002 Lilo & Stitch release announcement', href: 'https://sony.mediaroom.com/2002-06-18-Sony-Computer-Entertainment-America-Releases-Two-Action-Packed-Titles-Based-on-Disneys-New-Animated-Summer-Feature-Lilo-and-Stitch' },
    ],
  },
  'prince-of-persia-the-sands-of-time-java-2003': {
    summary: "Prince of Persia: The Sands of Time for Java-enabled phones is Gameloft's 2D action-platform adaptation of Ubisoft's 2003 game.",
    description: [
      'The mobile edition translates the larger 3D console adventure into a side-view game for keypad-era phones. It is a separate version with its own presentation and level design, rather than the full console game running at a smaller resolution.',
      'Contemporary catalog records list Gameloft as publisher and Gameloft Software Beijing as developer, with J2ME, BREW and Symbian releases beginning in 2003. Exact layouts could vary across phone editions, so the loaded browser build may not match every historical handset version.',
      'The browser player converts phone-keypad actions to modern inputs. Check the control overlay for directions, action keys and menu buttons before starting.',
    ],
    howToPlay: [
      'Open the control panel and identify directional, action and menu inputs. Start the game, then use the first safe area to test movement and interaction.',
      'Watch the full path before crossing traps. Move in short steps, time jumps around hazards and use available combat actions when guards block the route.',
      'If progress appears stuck, check for a ledge, switch, climb point or alternate direction before resetting. Keypad games often assign more than one action to contextual buttons.',
    ],
    tips: [
      'Treat this as the 2D mobile adaptation, not the 3D console release.',
      'Learn the browser key mapping in a safe area before attempting timed traps.',
      'Different historical phone builds may have different screen layouts and controls.',
    ],
    faq: [
      { question: 'Is this the full 3D Sands of Time console game?', answer: 'No. This is the 2D mobile adaptation made for keypad-era phones.' },
      { question: 'Who made the mobile version?', answer: 'Catalog records credit Gameloft Software Beijing as developer and Gameloft as publisher.' },
      { question: 'Why can the controls differ from old screenshots?', answer: 'The game was released for several mobile platforms and screen formats. The browser player also remaps phone keypad input to modern controls.' },
    ],
    sources: [
      { label: 'Ubisoft history of The Sands of Time', href: 'https://news.ubisoft.com/en-us/article/3oAqiLg5k7GazIw5OWYTO2/prince-of-persia--creating-the-sands-of-time-trilogy' },
      { label: 'MobyGames mobile release and credits', href: 'https://www.mobygames.com/game/130812/prince-of-persia-the-sands-of-time/' },
    ],
  },
  'pokemon-emerald-gba-2004': {
    summary: 'Play Pokémon Emerald in your browser. Check the listed game language before starting: the version tested on POKOPIE uses Traditional Chinese text.',
    description: [
      'This page launches the Game Boy Advance entry in the browser player. The English website interface does not change the language inside the game. Refer to the language shown beside the play button for the catalog version.',
      'Browser checks on October 4, 2026 reached the new-game introduction using desktop keyboard and mobile touch controls. These checks confirm starting and basic input, rather than completion of the adventure or multiplayer support.',
    ],
    howToPlay: [
      'Click Play Now on this page. If the player shows another Play Now button, select it and then select Start when available. After the title sequence, use Start to open the game menu.',
      'On the default desktop mapping, use W/A/S/D for directions, K for A (confirm), J for B (cancel), and Enter for Start. Click inside the game before pressing keys; customized bindings may differ.',
      'On a phone, use the directional pad and A/B buttons. Press and briefly hold a button if a quick tap is not registered. Check the player controls menu if a button behaves differently.',
      'For saving, distinguish the game’s own save command from a player save state. Read the browser-save guide linked below before relying on progress surviving a browser reset. Export a backup if the loaded player offers that option.',
    ],
    tips: ['Check the game language before beginning a long play session.', 'If the screen appears inactive, focus the game and try Start before reloading. Reloading can discard unsaved progress.'],
    faq: [
      { question: 'Is this Pokémon Emerald version in English?', answer: 'The version tested on POKOPIE uses Traditional Chinese. The website language and the game language are separate; check the current language label before playing.' },
      { question: 'What are the default desktop controls?', answer: 'W/A/S/D control directions, K maps to A, J maps to B, and Enter maps to Start. Focus the game first and check the player menu if bindings have been customized.' },
      { question: 'Has browser trading been verified?', answer: 'No. The browser checks covered startup and basic input, not trading or multiplayer.' },
    ],
    quickStart: {
      title: 'Before you play Pokémon Emerald',
      intro: 'Startup and basic input checked on October 4, 2026. Game language is independent of website language.',
      entries: [
        { label: 'Desktop controls', detail: 'Focus the game before using the default keyboard mapping.', keys: 'W/A/S/D · K: A · J: B · Enter: Start' },
        { label: 'Phone controls', detail: 'Use the on-screen directional pad and A/B buttons; briefly hold a button if a quick tap does not register.' },
        { label: 'Game language', detail: 'The tested version uses Traditional Chinese. Check the current language label above the play button.' },
        { label: 'Save before leaving', detail: 'Use the game or player save menu and check how browser storage works before clearing site data.' },
      ],
    },
    sources: [{ label: 'Browser saves: game saves, save states and storage', href: '/en/guides/how-browser-game-saves-work' }],
  },
  '69cc9932a1f847282b35b6a5': {
    summary: 'Play Super Mario 64 in the browser with keyboard or touch controls. Mobile controls include a directional stick, A/B, Z, L/R and C-Up/C-Down; C-Left/C-Right are not exposed by the current player.',
    description: [
      'Desktop and phone checks on October 4, 2026 reached a new game and the opening letter. The mobile control layout was checked for touch input, including Z, L/R and C-Up/C-Down.',
      'The directional touch stick is not a guarantee of full analog-controller behavior. Camera controls are incomplete on the current mobile player, so check whether the available controls suit your play session before proceeding.',
    ],
    howToPlay: [
      'Open the player, select Play Now if shown, and wait until Start becomes available. Follow the title screen to select a file and begin a new game.',
      'Default desktop controls use W/A/S/D for movement, K for A, J for B and Enter for Start. Shift maps to Z, L/O to L/R, and U/I to C-Up/C-Down. Focus the game before using the keyboard and check the player bindings if customized.',
      'On a phone, use the directional stick and labeled A, B, Z, L, R, C-Up and C-Down buttons. C-Left and C-Right are currently unavailable; the layout should not be treated as a complete N64 controller.',
      'Use the player’s save menu where available and consult the linked browser-save guide. If input stops responding, focus the game first; reload only after protecting any unsaved progress.',
    ],
    tips: ['Check the mobile camera-control limitation before starting a long session.', 'If no sound plays, interact with the game and check the player mute setting before reloading.'],
    faq: [
      { question: 'Does mobile play have all N64 buttons?', answer: 'No. The mobile layout includes movement, A/B, Z, L/R and C-Up/C-Down, but the current player does not expose C-Left/C-Right.' },
      { question: 'What has been tested?', answer: 'Desktop and mobile startup reached a new game and the opening letter. Mobile Z, L/R and C-Up/C-Down touch inputs were also checked. A full playthrough was not tested.' },
    ],
    quickStart: {
      title: 'Super Mario 64 controls and limitations',
      intro: 'Check the available controls before playing. Startup and mobile input checked on October 4, 2026.',
      entries: [
        { label: 'Move and start', detail: 'Focus the game before using desktop controls.', keys: 'W/A/S/D · Enter: Start' },
        { label: 'Action buttons', detail: 'Default desktop mapping; check the player menu for customized bindings.', keys: 'K: A · J: B · Shift: Z' },
        { label: 'Camera and shoulders', detail: 'Phone buttons are labeled on screen.', keys: 'U/I: C-Up/Down · L/O: L/R' },
        { label: 'Mobile limitation', detail: 'C-Left/C-Right are unavailable. The touch stick does not guarantee full analog control.' },
      ],
    },
    sources: [{ label: 'Browser saves: game saves, save states and storage', href: '/en/guides/how-browser-game-saves-work' }],
  },

  'murdoku-html5-2026': {
    summary: 'Murdoku is a deduction puzzle by Manuel Garand. Use the clues to place people in a crime scene, then identify who was alone with the victim.',
    description: [
      'The grid contains people and locations rather than a conventional set of Sudoku numbers. Each person must occupy a different row and column, while also satisfying the clues for that case.',
      'Read the scene legend before placing anyone: furniture and other marked spaces can restrict where a person may stand. The official site offers free online cases and separate puzzle books.',
      'Worked example (invented for this guide, not a solution to an official case): imagine Mira can stand at either row 2, column 1 or row 2, column 4. A different clue fixes Leo at row 5, column 1. Because two people cannot share a column, Mira’s first candidate is eliminated, leaving row 2, column 4.',
      'That placement also removes row 2 and column 4 from the remaining people’s candidates. Keep repeating this process, but check every clue before confirming a location. A clue about a room narrows the options; it does not necessarily identify a single square.',
      'The final question is about the area containing the victim, not simply the nearest person on the grid. Identify the one person alone with the victim after the full arrangement satisfies the clues.',
    ],
    howToPlay: [
      'Read every clue and the scene legend. Start with a person whose clue identifies a specific area or feature.',
      'After placing a person, rule out their row and column for everyone else. Recheck earlier clues whenever a new placement removes possibilities.',
      'When all positions fit the clues, find the person sharing an area with the victim and nobody else. That person is the killer.',
    ],
    tips: ['Treat “beside” as a horizontal or vertical neighbor in the same area, not a diagonal.', 'Use the clues and occupied rows to eliminate options before guessing.', 'Do not place a person on furniture just because it fits a clue: check the scene legend for blocked squares.', 'Avoid naming a killer from one clue. Finish the arrangement and verify the victim’s area first.'],
    quickStart: {
      title: 'Murdoku rules and first moves',
      intro: 'Start with definite placements, eliminate impossible squares, and use the completed scene to identify the killer. Rules and a full desktop Car Repair case checked on October 11, 2026.',
      entries: [
        { label: 'Start and choose a case', detail: 'Select Play Now in the embedded player, then Start. You can continue as a guest. For an unrevealed case, click once to reveal it and again to open the puzzle.' },
        { label: 'Notes versus confirmed placements', detail: 'Select a suspect. A short click on the grid writes a note; press and hold to confirm that person’s location. Use Undo to reverse your last action.' },
        { label: 'One person in each row and column', detail: 'Every placement rules out that row and column for the remaining people.' },
        { label: 'Read the scene legend', detail: 'Objects can mark blocked spaces; rooms and floor markings help interpret the clues.' },
        { label: 'Check what “beside” means', detail: 'Use a neighboring square above, below, left or right, within the same area. Diagonal squares do not qualify.' },
        { label: 'Separate candidates from facts', detail: 'If several squares still fit, keep them as possibilities rather than treating a guess as a confirmed placement.' },
        { label: 'Find who was alone with the victim', detail: 'Solve the positions first, then check who shares the victim’s area with nobody else.' },
        { label: 'Phone availability', detail: 'The upstream embedded version blocked phones during the October 11 check. Use a desktop here, or open the official site using the link above the player.' },
      ],
    },
    faq: [
      { question: 'What kind of puzzle is Murdoku?', answer: 'Murdoku is a deduction puzzle with people, locations and clues. It uses row-and-column elimination, but its goal is to identify the person who was alone with the victim.' },
      { question: 'How do I solve a Murdoku case?', answer: 'Use the clues and scene legend to place each person in a unique row and column. Then find the person who shares an area with the victim and nobody else.' },
      { question: 'Where can I find the original Murdoku rules?', answer: 'The Game references section links to Manuel Garand’s official Murdoku site and a printable case with the full rules.' },
      { question: 'Does “beside” include diagonal squares?', answer: 'No. In the official Courtroom rules, beside means a horizontal or vertical neighboring square in the same area.' },
      { question: 'Is the worked example an answer to a real case?', answer: 'No. Mira and Leo are fictional names in an original teaching example. It demonstrates elimination without revealing an official puzzle solution.' },
      { question: 'Why will the embedded game not start on my phone?', answer: 'The upstream player currently restricts this entry to desktop computers. Use the official-site link above the player for phone play. Website language settings do not remove the upstream device restriction.' },
    ],
    sources: [{ label: 'Official Murdoku rules: The Courtroom', href: 'https://murdoku.com/pdf/the-courtroom-bw.pdf' }, { label: 'Murdoku by Manuel Garand', href: 'https://murdoku.com/?lang=en' }],
  },
  'onet-master-html5': {
    summary: 'Onet Master is a pair-connecting puzzle. Select matching pictures and clear a route between them to remove both tiles.',
    description: [
      'In the standard Onet Master rules, a pair must connect through empty space using at most three straight segments: that means no more than two turns. This differs from the exposed-left-or-right-edge rule used in Mahjong solitaire.',
      'Check the instructions in the loaded game for its timer and available hints. Similarly named mobile apps can use different rules; this page is the browser tile-matching entry.',
    ],
    howToPlay: [
      'Select a tile, then select another with the same picture. Look for a clear connecting path with no more than two corners.',
      'If a pair is rejected, inspect the route for a blocking tile or an extra turn. Try a different pair to open more space.',
      'Repeat until the board is empty. If the current level provides a timer or hint button, check those before committing to a long search.',
    ],
    tips: ['An identical picture alone does not make a valid match: the connecting route matters.', 'Look again after each removal, because the newly empty spaces can unlock other pairs.'],
    faq: [
      { question: 'How do pairs connect in Onet Master?', answer: 'A matching pair needs a clear path through empty space with at most three straight segments. That means the path can turn no more than twice.' },
      { question: 'Why does an identical pair not clear?', answer: 'Another tile may block the path, or the route may need more than two turns. Remove a different available pair to create more space.' },
      { question: 'Is Onet Master the same as Mahjong solitaire?', answer: 'No. Onet uses a path between matching tiles; Mahjong solitaire uses exposed tile positions. Similar-looking versions may also differ in timers and hints.' },
    ],
    sources: [{ label: 'Onet Master published rules and controls', href: 'https://poki.com/en/g/onet-master' }],
  },
  'gals-panic-arcade': {
    reviewedAt: '2026-11-01',
    summary: 'Gals Panic is Kaneko’s 1990 arcade area-capture game. Draw lines to enclose sections of the playfield while avoiding enemies.',
    description: [
      'The core mechanic is drawing and enclosing areas, not firing projectiles upward or clearing colored blocks. Move along an established boundary, then draw a route through open space and reconnect it to a boundary.',
      'The original game contains adult imagery. The browser player’s button assignments can differ from the arcade cabinet, so check the control menu before starting.',
      'The documented cabinet uses a four-way joystick and one Draw button. A stage advances after 80 percent of the screen is captured, but the safest route is usually a series of smaller enclosures rather than one long exposed line.',
    ],
    howToPlay: [
      'Open the player controls and identify the directional inputs, draw button, credit and start mappings. The original cabinet uses a four-way joystick and one draw button.',
      'Move along a boundary and use the draw control to trace into the open playfield. Reconnect to a boundary to close off an area.',
      'Avoid enemies while drawing. Contact with your marker or its unfinished line can cost a life; favor shorter routes when enemies approach.',
      'Keep enclosing sections until the required area target is reached. The original game advances after 80 percent of the screen is captured.',
    ],
    tips: [
      'Plan where your line will reconnect before leaving a boundary.',
      'Use the on-screen progress indicator to judge how much area remains.',
      'Prefer a short capture when an enemy is close to your unfinished line.',
    ],
    faq: [
      { question: 'How do you play Gals Panic?', answer: 'Draw lines that reconnect to a boundary and enclose areas. Avoid enemies touching your marker or unfinished line, and reach the stage’s area target.' },
      { question: 'Is Gals Panic a block-breaking game?', answer: 'No. Its main mechanic is capturing areas by drawing lines, rather than firing upward to break blocks.' },
      { question: 'Is Gals Panic suitable for children?', answer: 'The original arcade game contains adult imagery. Consider that content before choosing the game for children.' },
    ],
    sources: [{ label: 'Museum of the Game: Gals Panic controls and gameplay', href: 'https://www.arcade-museum.com/Videogame/gals-panic' }],
  },
  'geometry-dash-advance-gba-2025': {
    reviewedAt: '2026-11-01',
    summary: 'Geometry Dash Advance is AleFunky’s community-made Geometry Dash demake for Game Boy Advance. This page lets you play a supported GBA build online in the browser.',
    description: [
      'Geometry Dash Advance, sometimes searched for as Geometry Dash GBA or GD Advance, recreates the obstacle-timing platform game within Game Boy Advance hardware limits. It is an independent fan project, not an official Geometry Dash release from RobTop Games.',
      'The developer’s release notes describe main and custom levels, icon customization, practice mode, a music test and an endless mode. Features depend on the version: the GBA build loaded by this browser player may not match the latest stable or nightly release.',
      'Use the player on this page to run the available build online without installing a separate emulator. For source code, current project releases and version-specific details, follow the developer repository in Game references.',
    ],
    howToPlay: [
      'Open the browser player controls and identify the mapped GBA action button, Start and Select before choosing a level. Click or tap inside the player first if keyboard input is not detected.',
      'Use the action input to jump or respond to the current game mode as obstacles approach. Keep your timing consistent and learn one short section at a time instead of reacting late to each hazard.',
      'For practice mode, the developer’s release notes say to press Start to open the pause screen and then press Select. Check the loaded build’s menu if that sequence or the available options differ.',
      'If you want to compare custom levels, endless mode or other newer features, check the version shown in the game and consult the developer’s releases. Their availability is not guaranteed in this embedded build.',
    ],
    tips: [
      'Use practice mode to learn difficult obstacle sequences before attempting a normal completion.',
      'Keep the game focused so Start, Select and action inputs go to the player instead of the browser.',
      'Treat latest-release feature lists as version-specific; verify what the loaded build actually includes.',
    ],
    faq: [
      { question: 'What is Geometry Dash Advance for GBA?', answer: 'Geometry Dash Advance is AleFunky’s community-made demake of Geometry Dash for Game Boy Advance hardware. It is also commonly described as Geometry Dash GBA or GD Advance.' },
      { question: 'Is Geometry Dash Advance an official Geometry Dash release?', answer: 'No. It is an independent fan project rather than an official RobTop Games mobile or PC release. The Game references section links to the developer repository.' },
      { question: 'Can I play Geometry Dash Advance online without downloading a ROM?', answer: 'This page runs the available GBA build through a browser player, so you do not need to install a separate emulator or download a ROM to use this page.' },
      { question: 'How do I start practice mode in Geometry Dash Advance?', answer: 'The developer’s release notes describe opening the pause screen with Start, then pressing Select. Check the current player mapping and loaded build because controls and features can differ by version.' },
      { question: 'Does this browser build include every Geometry Dash Advance level and feature?', answer: 'Not necessarily. The developer maintains stable and nightly releases separately, while this player may load a different build. Check the in-game menus for the levels, custom content, practice mode and endless mode available here.' },
    ],
    quickStart: {
      title: 'Geometry Dash Advance GBA quick start',
      intro: 'Confirm the browser controls and loaded version before starting a longer run.',
      entries: [
        { label: 'Focus the player', detail: 'Click or tap inside the game so keyboard or controller inputs reach the GBA player.' },
        { label: 'Check GBA buttons', detail: 'Identify the action input, Start and Select in the player controls before choosing a level.' },
        { label: 'Use practice mode', detail: 'The developer notes specify Start to pause, then Select for practice mode. Availability can differ by build.' },
        { label: 'Verify the version', detail: 'Custom levels, endless mode and other features depend on the build loaded by the player.' },
      ],
    },
    sources: [
      { label: 'Geometry Dash Advance developer repository', href: 'https://github.com/AleFunky/geometry_dash_advance' },
      { label: 'Geometry Dash Advance release notes', href: 'https://github.com/AleFunky/geometry_dash_advance/releases' },
    ],
  },
  'three-wonders-arcade-1991': {
    reviewedAt: '2026-11-01',
    summary: 'Three Wonders is Capcom’s three-game arcade collection: Midnight Wanderers, Chariot and Don’t Pull.',
    description: [
      'Midnight Wanderers is the action-platform adventure. Chariot is the scrolling flying shooter. Don’t Pull is the block-pushing puzzle game. Choose the mode you want from the game’s selection screen.',
      'Looking for Midnight Wanderers? It is part of Three Wonders, so you do not need a separate page to identify the collection. This page provides a browser player, not a downloadable game installer.',
      'Capcom’s collection manual lists support for one or two cooperative players. Browser multiplayer still depends on the loaded player and its available local controls; this page does not promise online matchmaking.',
    ],
    howToPlay: [
      'Check the arcade player’s credit, start and action mappings, then choose one of the three games.',
      'In Midnight Wanderers, use movement, jumping and attacks to progress. In Chariot, steer through the flying stages and avoid incoming attacks.',
      'In Don’t Pull, plan how to push blocks against enemies. Check the controls again when switching modes, since each game uses a different style of play.',
    ],
    tips: [
      'Choose Midnight Wanderers for platform action, Chariot for shooting, or Don’t Pull for puzzles.',
      'Check the player’s options before assuming a second controller or online multiplayer is supported.',
      'Return to the collection menu when you want to change genres instead of searching for a separate game page.',
    ],
    faq: [
      { question: 'Which games are included in Three Wonders?', answer: 'The collection contains Midnight Wanderers, the action-platform game; Chariot, the flying shooter; and Don’t Pull, the block-pushing puzzle game.' },
      { question: 'Is Midnight Wanderers a separate game?', answer: 'Midnight Wanderers is one of the three games in Three Wonders. Select it from the collection’s game menu.' },
      { question: 'Does Three Wonders have online multiplayer?', answer: 'This page does not promise online multiplayer. Check the current player controls and options before assuming a second controller or multiplayer mode is available.' },
    ],
    sources: [{ label: 'Capcom Classics Collection Remixed manual: Three Wonders, page 23', href: 'https://static.capcom.com/cccr/manuals/PSP_Manual.pdf' }],
  },
  'pipi-and-bibis-other-1991': {
    reviewedAt: '2026-11-01',
    summary: 'Pipi & Bibi’s, also known as Whoopee!!, is a Toaplan arcade action game about planting bombs and escaping safely.',
    description: [
      'The original uses four-direction movement and a Shredder Beam to deal with enemies. Its stage-clear bonus imagery includes adult themes, so it is not presented here as a children’s game.',
      'The browser player’s key assignments are separate from the original cabinet controls. Check its control menu before starting.',
      'Toaplan’s official catalog lists the arcade release as 1992 and describes 24 stages. The upstream browser catalog uses 1991 in this page’s URL, so this guide follows the official release year instead of treating the slug as authoritative.',
    ],
    howToPlay: [
      'Find the required bomb locations and plan a route through the stage that leaves a safe way out.',
      'Use the Shredder Beam against enemies. Continued hits can knock an enemy down a floor, giving you room to move.',
      'After planting the bombs, escape safely. Enemy contact, enemy attacks and your own bomb blasts can cost a life.',
    ],
    tips: [
      'Plan the escape before placing the final bomb.',
      'Keep enough distance from planted bombs because their blast can cost a life.',
      'Do not assume local two-player support means online multiplayer.',
    ],
    faq: [
      { question: 'What is the objective in Pipi & Bibi’s?', answer: 'Plant the required bombs and escape safely. Plan the route before placing the final bomb, because enemy contact and blasts can cost a life.' },
      { question: 'What is the Shredder Beam for?', answer: 'It is the only weapon in Pipi & Bibi’s, a wide beam that clears the enemies in front of you. Continued hits can knock an enemy down a floor and create room to move.' },
      { question: 'Is Pipi & Bibi’s suitable for children?', answer: 'The original stage-clear bonus imagery includes adult themes. Look at the bonus stage of Pipi & Bibi’s before choosing it for a child.' },
    ],
    sources: [{ label: 'Toaplan / TATSUJIN: Pipi & Bibi’s controls', href: 'https://www.toaplangames.co.jp/en/license/license-21.html' }],
  },
  'taiko-no-tatsujin-taiko-web-html5-2011': {
    summary: 'Taiko Web is a browser drum-rhythm game with red center notes and blue rim notes. Choose a song and match your hits to the timing marker.',
    description: [
      'This page is the HTML5 browser entry. Song lists, difficulty options and controller support depend on the loaded player; do not assume they match a console edition.',
      'The supplied game guide lists F or J for red notes and D or K for blue notes. If those keys do not respond, focus the game and inspect its current control settings.',
    ],
    howToPlay: [
      'Choose a song and an accessible difficulty. Check the volume and focus the game area before the first note.',
      'Use the center hit for red notes and the rim hit for blue notes as they reach the timing marker. The supplied mapping is F/J for center and D/K for rim.',
      'The supplied guide lists Escape or Q to pause. Check the loaded game’s settings before enabling autoplay, a second player or an external drum controller.',
    ],
    tips: ['Start with a slower chart to separate timing mistakes from missed key inputs.', 'If sound and notes feel out of sync, check whether the game offers timing adjustment.'],
    faq: [
      { question: 'Which keys play Taiko Web notes?', answer: 'The supplied guide lists F or J for red center notes and D or K for blue rim notes. Focus the game first and check the loaded player’s controls if they do not respond.' },
      { question: 'What do red and blue notes mean in Taiko Web?', answer: 'Red notes use the drum center hit; blue notes use the rim hit. Match the correct hit as the note reaches the timing marker.' },
      { question: 'How do I browse Taiko Web song categories?', answer: 'The supplied guide lists Shift + Left Arrow and Shift + Right Arrow while selecting a song. Available songs and categories can differ between player builds.' },
      { question: 'Can I use a drum controller with Taiko Web?', answer: 'The upstream listing says compatible USB controllers are supported. Check the loaded player settings before relying on an external drum or second-player mode.' },
    ],
    quickStart: {
      title: 'Taiko Web controls at a glance',
      intro: 'Focus the game before playing. These shortcuts come from the current upstream guide; song availability and settings can differ by player build.',
      entries: [
        { label: 'Red note · center hit', detail: 'Hit when the red note reaches the timing marker.', keys: 'F or J' },
        { label: 'Blue note · rim hit', detail: 'Hit when the blue note reaches the timing marker.', keys: 'D or K' },
        { label: 'Browse song categories', detail: 'Use while choosing a song.', keys: 'Shift + ← / →' },
        { label: 'Try player modes', detail: 'Use while choosing difficulty: hold Shift for autoplay or Ctrl for 2P.', keys: 'Shift / Ctrl' },
      ],
    },
    sources: [{ label: 'Upstream Taiko Web game guide', href: 'https://ggemu.com/en/game/69a412bab9aa381e667b08cf' }],
  },
  'pokemon-ruby-gba-2002': {
    summary: 'Pokémon Ruby is a Game Boy Advance RPG set in Hoenn. Build a team, earn eight Gym Badges and challenge the Pokémon League while opposing Team Magma.',
    description: [
      'Choose Treecko, Torchic or Mudkip, then travel through Hoenn’s towns, routes, caves and waterways. Wild Pokémon can be caught and trained, while battles against other Trainers provide experience and prize money.',
      'Ruby introduced Double Battles, Pokémon Contests and Pokéblocks alongside the main Gym challenge. It differs from Pokémon Sapphire in its version-exclusive Pokémon and Team Magma storyline.',
    ],
    howToPlay: [
      'Check the browser player’s current GBA key mapping before starting. Use the directional controls to explore, the primary action button to talk or confirm, and the secondary button to cancel or return.',
      'Choose a starter whose strengths fit your preferred approach. Keep several Pokémon with different types instead of relying on one over-levelled team member.',
      'Explore side paths for items, heal at Pokémon Centers and save before major battles. The original cartridge’s trading and multiplayer features should not be assumed to work in the browser player.',
    ],
    tips: ['Carry Poké Balls and status-healing items before leaving a town.', 'Build coverage for upcoming Gyms, but avoid teaching every useful move to the same Pokémon.'],
    faq: [
      { question: 'Where does Pokémon Ruby take place?', answer: 'Pokémon Ruby is set in Hoenn, a region of cities, caves, lakes, sea routes and hidden areas.' },
      { question: 'Which starter Pokémon can I choose in Ruby?', answer: 'The three starters are Treecko, Torchic and Mudkip.' },
      { question: 'What is different between Pokémon Ruby and Sapphire?', answer: 'Ruby focuses on Team Magma and has its own version-exclusive Pokémon. Sapphire instead features Team Aqua and a different set of exclusives.' },
    ],
    sources: [{ label: 'Nintendo: Pokémon Ruby for Game Boy Advance', href: 'https://www.nintendo.com/en-gb/Games/Game-Boy-Advance/Pokemon-Ruby-267167.html' }],
  },
  'pokemon-leafgreen-game-boy-advance-2004': {
    summary: 'Pokémon LeafGreen Version is a Game Boy Advance remake of the original Kanto adventure. Catch and train Pokémon, collect eight Gym Badges and challenge the Pokémon League.',
    description: [
      'The journey begins in Pallet Town with a choice of Bulbasaur, Charmander or Squirtle. From there, explore Kanto, complete the Pokédex and confront Team Rocket while preparing for the Elite Four.',
      'LeafGreen updates the early Pokémon adventure with Game Boy Advance graphics and additional areas. It is paired with FireRed, and each version includes Pokémon that are not normally found in the other.',
    ],
    howToPlay: [
      'Review the browser player’s GBA controls before leaving the title screen. Use the directional controls to move, the primary action button to confirm or interact, and the secondary button to cancel.',
      'Catch Pokémon with different types and train more than your starter. Type advantages make Gym battles and longer routes easier to manage.',
      'Talk to characters, inspect buildings and save before difficult battles. Trading, battling and Wireless Club features from the original hardware are not guaranteed in this browser player.',
    ],
    tips: ['Buy Poké Balls and healing supplies before long routes or caves.', 'Use the Pokédex and party summary to check types and moves before changing your team.'],
    faq: [
      { question: 'Is Pokémon LeafGreen a remake?', answer: 'Yes. Nintendo describes LeafGreen as a Game Boy Advance remake of Pokémon Green Version, known as Pokémon Blue Version in Europe.' },
      { question: 'Which region is in Pokémon LeafGreen?', answer: 'The main adventure takes place in Kanto and later opens additional areas.' },
      { question: 'Does browser play support trading?', answer: 'Do not assume it does. The original game used Game Boy Advance connectivity, while browser-player networking depends on the current emulator implementation.' },
    ],
    sources: [
      { label: 'Nintendo: Pokémon LeafGreen Version overview', href: 'https://www.nintendo.com/fr-fr/Jeux/Jeux-a-telecharger-sur-Nintendo-Switch/Pokemon-LeafGreen-Version-3031289.html' },
      { label: 'Nintendo Support: FireRed and LeafGreen connectivity FAQ', href: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/71365/' },
    ],
  },
  'fire-emblem-the-blazing-blade-gba-2003': {
    summary: 'Fire Emblem: The Blazing Blade is a turn-based tactical RPG set on the continent of Elibe. Direct Lyn, Eliwood, Hector and their allies across grid-based battles.',
    description: [
      'Each chapter places a limited group of units on a tactical map with an objective such as defeating a commander, protecting a position or reaching a destination. Character classes, weapons, terrain and support relationships affect how safely the army can advance.',
      'The game first introduces its systems through Lyn’s story before continuing with Eliwood and Hector. Nintendo identifies it as the first Fire Emblem installment released outside Japan.',
    ],
    howToPlay: [
      'Check the browser player’s GBA controls, then select a unit and choose where it should move. Review enemy movement and attack ranges before confirming an action.',
      'Match weapons carefully: swords are effective against axes, axes against lances, and lances against swords. Bows attack at range, while magic uses its own strengths and resistances.',
      'Protect vulnerable units and keep recovery options nearby. A defeated character may be lost for the rest of the campaign, so save only when you are comfortable with the current result.',
    ],
    tips: ['Check an enemy’s weapon and attack range before moving into its reach.', 'Share experience across useful units instead of letting one character take every finishing blow.'],
    faq: [
      { question: 'Is Fire Emblem: The Blazing Blade the same as Fire Emblem on GBA?', answer: 'Yes. Nintendo says the Game Boy Advance release titled Fire Emblem is also known as Fire Emblem: The Blazing Blade.' },
      { question: 'Who are the main characters?', answer: 'The story follows Lyn, Eliwood and Hector, with each leading or supporting the army during different parts of the campaign.' },
      { question: 'What happens when a unit is defeated?', answer: 'The original game uses permanent character loss for most units. Treat exposed positions carefully and verify the loaded game’s difficulty and save options.' },
    ],
    sources: [
      { label: 'Nintendo: Fire Emblem for Game Boy Advance', href: 'https://www.nintendo.com/us/whatsnew/fire-emblem-for-game-boy-advance-rekindles-the-flames-of-battle-on-nintendo-switch-online-expansion-pack-june-22/' },
      { label: 'Fire Emblem Heroes: Blazing Knight Eliwood', href: 'https://guide.fire-emblem-heroes.com/en-US/06001001000393/' },
    ],
  },
  'professor-layton-and-the-curious-village-nds-2007': {
    summary: 'Professor Layton and the Curious Village is a Nintendo DS puzzle adventure. Explore St. Mystere with Professor Layton and Luke while investigating the secret of the Golden Apple.',
    description: [
      'The investigation advances through conversations, environmental clues and more than 135 logic and lateral-thinking puzzles. Solving key puzzles opens new parts of the story, while optional puzzles can be found by examining the village and speaking with its residents.',
      'The original game was designed around the Nintendo DS Touch Screen. In a browser player, pointer or touch behavior depends on the current emulator and device, so review the player controls before starting a puzzle.',
    ],
    howToPlay: [
      'Check how the browser maps the Nintendo DS stylus and buttons. Use the pointer or touch input to inspect scenes, choose dialogue options and enter puzzle answers.',
      'Read every condition before answering. When a puzzle includes a diagram, test what the wording actually requires instead of relying only on the illustration.',
      'Use hints sparingly when you are stuck, then revisit missed puzzles as the story progresses. The discontinued Nintendo Wi-Fi puzzle service should not be expected in this browser version.',
    ],
    tips: ['Tap or click around each scene for hidden hint coins and optional puzzles.', 'For counting puzzles, list the valid cases before choosing an answer.'],
    faq: [
      { question: 'How many puzzles are in Professor Layton and the Curious Village?', answer: 'Nintendo describes the Nintendo DS game as containing more than 135 puzzles.' },
      { question: 'What is Professor Layton investigating?', answer: 'Layton and Luke visit St. Mystere to investigate a mysterious will and the hidden treasure called the Golden Apple.' },
      { question: 'Do the old downloadable puzzles still work?', answer: 'Nintendo discontinued the Nintendo Wi-Fi Connection service in 2014. Do not expect its downloadable-puzzle feature to work in the browser player.' },
    ],
    sources: [
      { label: 'Nintendo: Professor Layton and the Curious Village', href: 'https://www.nintendo.com/en-gb/Games/Nintendo-DS/Professor-Layton-and-the-Curious-Village-272563.html' },
      { label: 'Nintendo: Professor Layton comes to Nintendo DS', href: 'https://www.nintendo.com/en-gb/News/2008/Professor-Layton-comes-to-Nintendo-DS-250766.html' },
    ],
  },
  'theme-hospital-dos-1997': {
    summary: 'Theme Hospital is Bullfrog Productions’ 1997 hospital-management game. Build treatment rooms, hire staff and keep the hospital functioning while handling unusual fictional illnesses.',
    description: [
      'Each level asks you to turn an empty building into a working hospital. Patients need reception, diagnosis and treatment, while staff require sensible workloads and access to the rooms they need.',
      'Money, space and patient flow are connected. Expanding too quickly can leave expensive rooms idle, but too few diagnosis or treatment facilities create queues and reduce the hospital’s effectiveness.',
    ],
    howToPlay: [
      'Review the browser player’s mouse and keyboard controls. Start with reception, a GP’s office and the basic facilities required by the current level rather than filling the entire building immediately.',
      'Hire enough doctors, nurses, receptionists and handymen to keep essential rooms open. Watch queues and move or duplicate bottleneck rooms when patients wait too long.',
      'Balance treatment income against wages, construction and equipment costs. Read the level messages and objectives before spending heavily on optional rooms.',
    ],
    tips: ['Keep frequently used diagnosis rooms close together to shorten patient routes.', 'Build for current demand and leave room to expand after new illnesses or machines appear.'],
    faq: [
      { question: 'What is the goal of Theme Hospital?', answer: 'Design and manage a hospital that diagnoses and cures patients while meeting the financial and operational goals of each level.' },
      { question: 'Why are patients waiting so long?', answer: 'Look for queues at reception, GP offices and diagnosis rooms. Add staff or another high-demand room, and reduce unnecessary walking distance.' },
      { question: 'Who developed Theme Hospital?', answer: 'Bullfrog Productions developed Theme Hospital, and Electronic Arts published it in 1997.' },
    ],
    sources: [{ label: 'Electronic Arts: Theme Hospital', href: 'https://www.ea.com/games/theme/theme-hospital' }],
  },
  'pokemon-mystery-dungeon-red-rescue-team-game-boy-advance-2005': {
    summary: 'Pokémon Mystery Dungeon: Red Rescue Team is a Game Boy Advance dungeon RPG. Play as a Pokémon, form a rescue team and complete jobs in changing dungeons.',
    description: [
      'The story begins after the player wakes up as a Pokémon and meets a partner. Rescue requests arrive through the mailbox and notice board, sending the team into dungeons to find Pokémon, deliver items or reach specific floors.',
      'Dungeon movement is turn-based: opponents act as the player moves or takes an action. Items, hunger, positioning and move usage all matter, especially during longer jobs where a careless step can expose the team to several enemies.',
    ],
    howToPlay: [
      'Check the browser player’s GBA controls before entering a dungeon. Prepare in Pokémon Square, select a rescue request and bring suitable items in the Toolbox.',
      'Move one tile at a time and use corridors to avoid being surrounded. Regular attacks conserve move uses, while Pokémon moves provide stronger effects when needed.',
      'Complete the job objective and leave safely. Store important items between trips, because failing a dungeon can cost carried money or supplies depending on the situation.',
    ],
    tips: ['Check the mailbox and job list before choosing a dungeon.', 'Carry food and recovery items, then watch enemy positions before moving into an open room.'],
    faq: [
      { question: 'What do you do in Red Rescue Team?', answer: 'Form a Pokémon rescue team, accept jobs and explore dungeons to rescue Pokémon, retrieve items and progress the story.' },
      { question: 'Is dungeon movement turn-based?', answer: 'Yes. Enemies generally act when the player moves or performs an action, allowing you to plan positioning one turn at a time.' },
      { question: 'Where do rescue jobs come from?', answer: 'Requests arrive through the mailbox and can also be selected from the job listings before entering a dungeon.' },
    ],
    sources: [{ label: 'Nintendo: Pokémon Mystery Dungeon Red Rescue Team manual', href: 'https://www.nintendo.com/eu/media/downloads/games_8/emanuals/game_boy_advance_8/Manual_GameBoyAdvance_PokemonMysteryDungeonRedRescueTeam_EN.pdf' }],
  },
  'jin-yong-qun-xia-zhuan-dos-1996': {
    summary: 'Heroes of Jin Yong is a 1996 DOS wuxia RPG by Heluo Studio. Explore an open-ended martial-arts world, recruit companions and search for fourteen books connected to Jin Yong’s novels.',
    description: [
      'The player is transported from the modern world into a jianghu setting populated by characters and locations drawn from Jin Yong’s fiction. Progress depends on exploration, conversations and quests rather than a single straight route.',
      'Combat uses a tactical layout and character-specific martial arts. Recruiting allies, improving techniques and choosing how to handle different encounters shape the route through the game.',
    ],
    howToPlay: [
      'Check the DOS player’s keyboard mapping before leaving the opening area. Speak with characters and inspect locations carefully, because quest information is often delivered through dialogue rather than a modern objective marker.',
      'Build a party whose skills cover different ranges and situations. Before a difficult fight, review health, internal energy, equipment and the martial arts available to each character.',
      'Keep multiple saves as you explore. Some decisions, recruitment conditions and quest sequences can affect which options remain available later.',
    ],
    tips: ['Write down unresolved names and locations when dialogue points to another part of the world.', 'Avoid training only one fighter; a balanced group gives you more options on tactical maps.'],
    faq: [
      { question: 'What is the goal in Heroes of Jin Yong?', answer: 'The central objective is to travel through the jianghu world and recover fourteen books associated with Jin Yong’s novels so the protagonist can return home.' },
      { question: 'Is Heroes of Jin Yong a linear RPG?', answer: 'No. It is known for open-ended exploration, recruitable characters and quests that can be approached in different orders.' },
      { question: 'Was Heroes of Jin Yong officially released in English?', answer: 'This page uses the established English catalog title, but the original 1996 DOS release was a Chinese-language game. Do not assume the loaded build contains an official English translation.' },
    ],
    sources: [
      { label: 'Heroes of Jin Yong game overview', href: 'https://en.wikipedia.org/wiki/Heroes_of_Jin_Yong' },
      { label: 'Heluo Studio official site', href: 'https://hl.cubejoy.com/' },
    ],
  },
  'xuan-yuan-sword-dos-1990': {
    summary: 'Xuan-Yuan Sword is DOMO Studio and Softstar’s 1990 DOS role-playing game. It began the long-running historical-fantasy series built around Chinese mythology.',
    description: [
      'The first game follows a young swordsman through a world threatened by conflict between humans and monsters. Exploration, party development and turn-based encounters provide the foundation for the series’ later games.',
      'This is the original DOS-era entry, not Xuan-Yuan Sword VII or one of the later English releases. The interface and available language depend on the loaded build, and the 1990 release should be expected to use Chinese text.',
    ],
    howToPlay: [
      'Review the DOS keyboard controls before starting. Explore towns and routes, speak with characters and check menus for party status, equipment and available commands.',
      'Use turn-based battles to gain experience and strengthen the party. Monitor health and resources before travelling farther from safe areas.',
      'Save regularly and keep more than one save point. Early DOS role-playing games provide fewer navigation prompts than modern entries, so record useful dialogue and unexplored routes.',
    ],
    tips: ['Confirm the loaded game’s language before investing time in a new save.', 'Prepare recovery supplies before exploring unfamiliar areas or entering a long sequence of battles.'],
    faq: [
      { question: 'Is this Xuan-Yuan Sword VII?', answer: 'No. This page covers the original Xuan-Yuan Sword released for DOS in 1990.' },
      { question: 'Who developed the first Xuan-Yuan Sword?', answer: 'DOMO Studio developed it and Softstar Entertainment published the game.' },
      { question: 'Does the original Xuan-Yuan Sword have an official English version?', answer: 'The series now uses the official English name Xuan-Yuan Sword, but the original 1990 game was not an English-language release. Check the loaded build’s language before playing.' },
    ],
    sources: [
      { label: 'Softstar corporate overview: Xuan-Yuan Sword', href: 'https://group.softstar.com.tw/uploads/news/6111-20211020%28EN%29.pdf' },
      { label: 'Xuan-Yuan Sword series and first-game overview', href: 'https://en.wikipedia.org/wiki/Xuan-Yuan_Sword' },
    ],
  },
  'mario-and-luigi-superstar-saga-gba-2003': {
    summary: 'Mario & Luigi: Superstar Saga is a Game Boy Advance action RPG set in the Beanbean Kingdom. Control both brothers to solve puzzles and recover Princess Peach’s stolen voice.',
    description: [
      'Mario and Luigi travel beyond the Mushroom Kingdom after Cackletta and Fawful steal Peach’s voice. Exploration uses each brother’s movement abilities, while environmental puzzles often require them to act in sequence.',
      'Battles mix menu-based RPG commands with timed button presses. Accurate timing can strengthen attacks or help the brothers avoid damage, and Bros. techniques combine their abilities for stronger results.',
    ],
    howToPlay: [
      'Check the browser player’s GBA button mapping before starting. Pay attention to which button controls Mario and which controls Luigi during exploration and timed actions.',
      'Watch enemy movement and press the indicated brother’s button at the right moment to defend. Practice basic timing before spending Bros. Points on advanced techniques.',
      'Use each brother’s field abilities to cross obstacles and solve puzzles. If a route appears blocked, check whether the brothers need to separate, jump in sequence or use a newly learned move.',
    ],
    tips: ['Keep both brothers equipped and healed, because puzzles and battles rely on the pair.', 'Learn enemy attack cues instead of pressing both buttons at random.'],
    faq: [
      { question: 'Where does Superstar Saga take place?', answer: 'Most of the adventure takes place in the Beanbean Kingdom, beyond the Mushroom Kingdom.' },
      { question: 'Is combat turn-based?', answer: 'Commands are selected like a turn-based RPG, but timed button presses affect attacks and defense.' },
      { question: 'Does this browser version support the original link features?', answer: 'Do not assume it does. Nintendo notes that some rereleases omit the original Game Boy Advance communication features, and browser-player support depends on the emulator.' },
    ],
    sources: [
      { label: 'Nintendo: Mario & Luigi Superstar Saga', href: 'https://www.nintendo.com/en-gb/Games/Game-Boy-Advance/Mario-Luigi-Superstar-Saga-267024.html' },
      { label: 'Nintendo: Classic Mario RPG adventures', href: 'https://www.nintendo.com/us/whatsnew/adventure-with-mario-in-classic-rpgs-available-with-nintendo-switch-online-expansion-pack/' },
    ],
  },
  'dad-n-me-flash-2005': {
    summary: 'Dad ’n Me is a 2005 Newgrounds side-scrolling brawler programmed by Tom Fulp with art by Dan Paladin. Fight through the neighborhood using light attacks, heavy attacks and combos.',
    description: [
      'The game sends its purple protagonist through short combat areas filled with groups of opponents. Movement, spacing and attack combinations matter more than simply repeating one button.',
      'Dad ’n Me uses cartoon violence and is not presented as a children’s game. The original Flash controls use the arrow keys to move, A for a light jab and S for a heavy attack.',
    ],
    howToPlay: [
      'Focus the game area, then test the current wrapper controls. The original mapping is the arrow keys for movement, A for a light jab and S for a heavy attack.',
      'Approach enemies from an angle instead of walking directly into a group. Mix light and heavy attacks to find combos that keep opponents from responding.',
      'Keep moving after a knockdown and avoid being surrounded. If performance is uneven, the original author notes that Q toggles the Flash quality setting, though this may differ in an emulated player.',
    ],
    tips: ['Use movement to line up one or two opponents instead of fighting a whole group at once.', 'Experiment with light-to-heavy attack sequences rather than holding one key.'],
    faq: [
      { question: 'Who made Dad ’n Me?', answer: 'The original Newgrounds page credits Tom Fulp for programming, Dan Paladin for art and Dustball for music.' },
      { question: 'What are the original Dad ’n Me controls?', answer: 'Arrow keys move, A performs a light jab and S performs a heavy attack. The browser wrapper may remap these controls.' },
      { question: 'Is Dad ’n Me suitable for children?', answer: 'It contains cartoon violence centered on fighting other characters, so it should not be treated as a children’s game despite its stylized artwork.' },
    ],
    sources: [{ label: 'Newgrounds: original Dad ’n Me release', href: 'https://www.newgrounds.com/portal/view/254456' }],
  },
  'chobits-atashi-dake-no-hito-game-boy-advance-2002': {
    summary: 'Chobits: Atashi Dake no Hito is a Japan-only 2002 Game Boy Advance character-development adventure published by Marvelous Entertainment.',
    description: [
      'The game follows Hideki and Chi through conversations and training activities based on the Chobits series. The official product page describes three development methods: story choices, button-input imitation exercises and learning through conversations with other characters.',
      'This Japanese release should not be confused with the later PlayStation 2 game Chobits: Chii Dake no Hito. The loaded GBA build may contain Japanese text unless it has been separately translated.',
    ],
    howToPlay: [
      'Check the browser player’s GBA controls and the language shown on the opening screen. Progress through dialogue and choose responses carefully during story-based training.',
      'Follow the on-screen button prompts during imitation exercises. These sequences are designed to teach Chi through repeated actions rather than conventional combat.',
      'Keep more than one save if the game allows it. Conversation choices can change how training progresses, and a Japanese text-heavy adventure can be difficult to retrace without notes.',
    ],
    tips: ['Do not assume the loaded ROM includes an English translation.', 'Record unfamiliar menu choices before experimenting with a different response.'],
    faq: [
      { question: 'Was Chobits: Atashi Dake no Hito released in English?', answer: 'The original Game Boy Advance game was released in Japan. Do not assume the browser build contains an official English translation.' },
      { question: 'What kind of game is it?', answer: 'It is a story and character-development game built around conversation choices, button-input imitation activities and interactions with other characters.' },
      { question: 'Is this the PlayStation 2 Chobits game?', answer: 'No. This page covers the 2002 Game Boy Advance title Atashi Dake no Hito, not the later PlayStation 2 game Chii Dake no Hito.' },
    ],
    sources: [
      { label: 'Marvelous: Chobits for Game Boy Advance', href: 'https://www.marv.jp/titles/cs/312/' },
      { label: 'TBS Chobits software catalog', href: 'https://www.tbs.co.jp/chobits/old/goods/soft.html' },
    ],
  },
  'labrador-and-his-friends-nintendo-ds-2009': {
    summary: 'Nintendogs: Labrador & Friends is Nintendo’s 2005 pet simulation for Nintendo DS. Care for a puppy, teach voice commands and enter obedience or agility competitions.',
    description: [
      'The Labrador edition begins with a selection that includes the Labrador Retriever and other breeds. Daily play revolves around feeding, grooming, walking, training and using toys through the Nintendo DS Touch Screen and microphone.',
      'This catalog entry is a Chinese translation of the Nintendo game, not a 2009 Ubisoft release. Its original developer and publisher are Nintendo, and the European Labrador & Friends version was released in 2005.',
    ],
    howToPlay: [
      'Check how the browser player maps the Nintendo DS Touch Screen and microphone. Choose and name a puppy, then use the available care items to maintain its condition.',
      'Repeat voice commands consistently when teaching tricks. Browser microphone support depends on the emulator, browser permissions and the loaded build, so do not assume every original feature will work.',
      'Walk and train the dog before entering competitions. Use rewards and regular care to improve its responsiveness instead of attempting advanced commands immediately.',
    ],
    tips: ['Confirm microphone permission only if the current player explicitly requests it.', 'Keep feeding, water and grooming routines consistent before focusing on competitions.'],
    faq: [
      { question: 'Who developed Nintendogs: Labrador & Friends?', answer: 'Nintendo developed and published the original Nintendo DS game.' },
      { question: 'Was Labrador & Friends released in 2009?', answer: 'The original Labrador & Friends edition dates to 2005. This page corrects the upstream 2009 metadata.' },
      { question: 'Does the microphone work in the browser?', answer: 'It depends on the emulator, browser permissions and loaded build. The original DS used its built-in microphone, but browser support is not guaranteed.' },
    ],
    sources: [
      { label: 'Nintendo: Nintendogs Labrador & Friends', href: 'https://www.nintendo.com/en-gb/Games/Nintendo-DS/Nintendogs-Labrador-Friends-272057.html' },
    ],
  },
  'ghost-chaser-densei-snes-1994': {
    summary: 'Ghost Chaser Densei is Winkysoft and Banpresto’s 1994 Super Famicom beat ’em up. Choose a fighter and battle through side-scrolling stages with standard attacks, special moves and throws.',
    description: [
      'The game is the Japan-only Super Famicom adaptation associated with the arcade title Denjin Makai. It keeps the belt-scrolling combat format while adapting the roster and action for the home console.',
      'This release should not be confused with the unrelated 1984 computer game Ghost Chaser. The Super Famicom title was developed by Winkysoft and published by Banpresto.',
    ],
    howToPlay: [
      'Check the browser player’s Super Famicom controls, then choose a character and test the normal attack, jump and special-move buttons before advancing.',
      'Move vertically as well as horizontally to line enemies up without standing inside a group. Use throws and crowd-control attacks when several opponents close in.',
      'Learn the selected character’s range and recovery time. Avoid repeating special moves without checking their cost or risk in the loaded version.',
    ],
    tips: ['Approach groups from above or below to avoid a direct line of attacks.', 'Test each character briefly, because speed, reach and special moves differ.'],
    faq: [
      { question: 'Is Ghost Chaser Densei related to Denjin Makai?', answer: 'Yes. Ghost Chaser Densei is the Super Famicom release associated with the arcade beat ’em up Denjin Makai.' },
      { question: 'Was it released outside Japan?', answer: 'The Super Famicom version was a Japan-only release. Do not assume the loaded build contains an official English localization.' },
      { question: 'Who made Ghost Chaser Densei?', answer: 'Winkysoft developed the Super Famicom game and Banpresto published it in 1994.' },
    ],
    sources: [
      { label: 'Ghost Chaser Densei release details', href: 'https://gamefaqs.gamespot.com/snes/567027-ghost-chaser-densei/faqs' },
      { label: 'Denjin Makai and Ghost Chaser Densei credits', href: 'https://www.mobygames.com/game/47335/denjinmakai/credits/arcade/' },
    ],
  },
  '1944-cn-nes-1988': {
    summary: 'This “1944” cartridge is an unofficial NES modification of Capcom’s 1943: The Battle of Midway. It is a ROM hack, not an official Capcom sequel or release.',
    description: [
      'The underlying game is a vertical-scrolling shooter built from the NES version of 1943. Fly over ocean stages, attack aircraft and ships, collect upgrades and manage the plane’s energy while progressing toward each target.',
      'Hack variants can change the title screen, weapon behavior, starting upgrades or difficulty. Because copies circulate with different modifications, verify the behavior of the loaded build instead of relying on instructions for one specific cartridge.',
    ],
    howToPlay: [
      'Check the browser player’s NES controls and test both action buttons. Steer with the directional pad, fire at incoming formations and watch the energy meter while avoiding concentrated shots.',
      'Collect upgrades from enemy formations and learn what the loaded hack changes. Preserve energy during ordinary waves so that stronger attacks remain available for ships and bosses.',
      'Treat the title as an unofficial 1943 variant. If a guide for “1944” does not match the loaded game, consult instructions for the NES version of 1943 and then account for the hack’s differences.',
    ],
    tips: ['Prioritize survival and energy management over chasing every target.', 'Test weapon and upgrade behavior early because different hack dumps may not behave identically.'],
    faq: [
      { question: 'Is 1944 an official Capcom NES game?', answer: 'No. This catalog entry is an unofficial modification of the NES version of 1943: The Battle of Midway.' },
      { question: 'Why was the developer and year removed?', answer: 'The hack should not inherit Capcom’s developer credit or the original game’s release year as though it were a separate official release.' },
      { question: 'Is this 1944: The Loop Master?', answer: 'No. 1944: The Loop Master is a different official arcade game. This page covers an unofficial NES hack of 1943.' },
    ],
    sources: [
      { label: '1944 NES hack catalog record', href: 'https://www.vgdb.com.br/nes-nintendo-entertainment-system/jogos/1944-hack/' },
      { label: '1943: The Battle of Midway overview', href: 'https://en.wikipedia.org/wiki/1943%3A_The_Battle_of_Midway' },
    ],
  },
  'pokemon-team-rocket-game-boy-advance-2000': {
    summary: 'This catalog entry is an unofficial Pokémon ROM hack built around Team Rocket. It is not an official Game Freak release, and the current record does not identify the exact hack version reliably.',
    description: [
      'Several separate fan projects use the Pokémon Team Rocket name, including hacks built from different Pokémon games. The title alone is therefore not enough to assign this copy to a particular creator, story or base ROM.',
      'The page deliberately leaves the developer and release year unassigned. Check the loaded game’s title screen, credits and version label before using a walkthrough, because a guide for another Team Rocket hack may describe different maps and mechanics.',
    ],
    howToPlay: [
      'Open the player controls and confirm the mapped Game Boy Advance buttons. On the title or save screen, record any creator name, subtitle or version number shown by the loaded build.',
      'Use the familiar Pokémon loop of exploration, conversations, party management and turn-based battles, but follow the objectives presented by this version instead of assuming it matches an official Pokémon storyline.',
      'Keep more than one save and choose guides only after identifying the exact hack. Fan projects with similar names can use different base games, events and compatibility requirements.',
    ],
    tips: ['Photograph or write down the title-screen version before looking for help.', 'Do not apply patches or save files made for a different Team Rocket hack to this browser build.'],
    faq: [
      { question: 'Is Pokémon Team Rocket an official Pokémon game?', answer: 'No. This catalog entry is an unofficial fan-made ROM hack and should not be attributed to Game Freak as a separate official release.' },
      { question: 'Who created this Pokémon Team Rocket hack?', answer: 'The current catalog record does not identify the exact version reliably. Multiple unrelated fan projects use similar titles, so the loaded build’s title screen or credits are needed for a defensible attribution.' },
      { question: 'Which Pokémon game is this hack based on?', answer: 'That cannot be confirmed from the catalog title alone. Team Rocket hacks exist for different base games; identify the version shown in the player before following a version-specific guide.' },
    ],
    sources: [
      { label: 'Example Team Rocket hack based on Pokémon Emerald', href: 'https://www.pokeharbor.com/2022/02/pokemon-edicion-team-rocket/' },
      { label: 'Separate Team Rocket Edition catalog record based on FireRed', href: 'https://thegamesdb.net/game.php?id=134396' },
    ],
  },
  'light-and-darkness-crystal-conflict-nes-2003': {
    summary: 'Final Fantasy IV: The Conflict of Light and Dark Crystals is an unlicensed 8-bit demake for Famicom-compatible hardware. It is not an official Square or NES release of Final Fantasy IV.',
    description: [
      'The project recreates material from Final Fantasy IV within the technical limits of an unlicensed Famicom game. Its presentation and systems are simplified, so it should not be treated as a complete port of the original Super Famicom RPG.',
      'Public catalog records attribute the demake to Nanjing, but release dates are inconsistent. This page therefore removes the unsupported 2003 year instead of presenting it as settled fact.',
    ],
    howToPlay: [
      'Check the browser player’s NES controls before starting. Explore towns and routes, speak with characters and use the menu to review the party, equipment and items.',
      'Battles use command-based RPG decisions. Watch party health, choose targets carefully and prepare recovery items before leaving safe areas.',
      'Save regularly and expect differences from official Final Fantasy IV versions. If a console walkthrough does not match, follow the objectives and map layout visible in this demake.',
    ],
    tips: ['Treat guides for the official Final Fantasy IV as general context, not exact maps.', 'Keep multiple saves because unlicensed builds can differ in stability and progression.'],
    faq: [
      { question: 'Is this an official NES version of Final Fantasy IV?', answer: 'No. It is an unlicensed Famicom-compatible demake and was not released by Square as an official NES title.' },
      { question: 'Who made the demake?', answer: 'The cited catalog record attributes it to Nanjing. Because unlicensed releases can circulate under variant labels, the page states that attribution without inventing a more specific studio history.' },
      { question: 'Why is there no release year?', answer: 'Available catalog records do not establish one consistent date. The previous 2003 label was removed rather than retained as an unsupported fact.' },
    ],
    sources: [{ label: 'RetroAchievements catalog: unlicensed Final Fantasy IV demake', href: 'https://retroachievements.org/game/15155' }],
  },
  'saiyuki-tang-sanzang-nes-1996': {
    summary: 'Zui You Ji: Tang Sanzang is an unlicensed Chinese-language Famicom-compatible RPG catalogued under the Chinese title 最游记之唐三藏 and attributed to Nanjing.',
    description: [
      'The title refers to Tang Sanzang and the upstream catalog presents the game as a Journey to the West-themed role-playing game. That does not establish an official connection to any manga, anime or licensed Saiyuki release.',
      'Public records identify it as an unlicensed Chinese RPG, but the release date is not consistent enough to preserve the old 1996 label. The romanized title avoids implying a verified English localization.',
    ],
    howToPlay: [
      'Check the browser player’s NES controls and the language shown by the loaded build. Explore with the directional pad, interact with characters and inspect the menus before travelling farther.',
      'Use the game’s turn-based commands to manage attacks, abilities, items and party health. Prepare supplies before longer routes and return to safe areas when resources run low.',
      'Keep multiple saves and take notes if you cannot read the Chinese text. Do not rely on guides for unrelated games named Saiyuki, because this catalog entry is a separate unlicensed title.',
    ],
    tips: ['Confirm the loaded language and menu layout before beginning a long playthrough.', 'Search by the Chinese title 最游记之唐三藏 when looking for version-specific information.'],
    faq: [
      { question: 'Is Zui You Ji: Tang Sanzang an official Saiyuki game?', answer: 'No licensed manga or anime connection is established by the available catalog records. It is presented here as an unlicensed Chinese-language RPG.' },
      { question: 'Who developed Zui You Ji: Tang Sanzang?', answer: 'The cited catalog record attributes the game to Nanjing, a producer of unlicensed Famicom-compatible titles.' },
      { question: 'Why was the 1996 release year removed?', answer: 'The available public records do not provide a consistent, dependable release date, so the page no longer presents 1996 as verified.' },
    ],
    sources: [{ label: 'FEMOOC catalog: 最游记之唐三藏', href: 'https://www.femooc.com/game/detail?id=20229' }],
  },
  'chinese-paladin-dos-1995': {
    summary: 'The Legend of Sword and Fairy is Softstar’s 1995 DOS role-playing game. Follow Li Xiaoyao on a Chinese fantasy journey shaped by swordplay, mythology and the companions Zhao Ling’er, Lin Yueru and Anu.',
    description: [
      'Originally released as 仙劍奇俠傳, the game combines menu-based battles and world exploration with a story about Li Xiaoyao’s relationships and responsibilities. This page covers the original DOS-era game, not a later remake, television adaptation or mobile title.',
      'The loaded version may use Traditional or Simplified Chinese and may differ from later Windows releases. Check the title screen before choosing a walkthrough, because maps, presentation and save compatibility can vary between editions.',
    ],
    howToPlay: [
      'Review the DOS player’s keyboard mapping, then explore towns and field areas while speaking with characters and inspecting nearby objects. Dialogue often provides the next destination.',
      'In battle, balance normal attacks, techniques and recovery items. Check equipment and party status before entering caves or other areas with repeated encounters.',
      'Save in several slots and note the current location or objective. Use a guide written for the DOS edition if you need help, rather than assuming instructions for a remake will match.',
    ],
    tips: ['Keep recovery items available before leaving a town.', 'Confirm the edition and language on the title screen before following a version-specific guide.'],
    faq: [
      { question: 'Is this the original Legend of Sword and Fairy?', answer: 'This page is for the 1995 DOS game, originally titled 仙劍奇俠傳. It is not one of the later remakes or mobile adaptations.' },
      { question: 'Who made The Legend of Sword and Fairy?', answer: 'Softstar Entertainment released the original game in 1995.' },
      { question: 'Does the DOS game have an official English version?', answer: 'The original release is a Chinese-language RPG. The English page title identifies the game, but it does not mean the loaded build contains an official English localization.' },
    ],
    sources: [
      { label: 'Softstar: Legend of Sword and Fairy 1 DOS retrospective', href: 'https://km.softstar.com.tw/topic.aspx?tid=483' },
      { label: 'Softstar corporate history', href: 'https://www.softstar.com.tw/about/About/about_04.aspx' },
    ],
  },
  'xuan-yuan-sword-ii-dos-1994': {
    summary: 'Xuan-Yuan Sword II is DOMO Studio and Softstar’s 1994 DOS role-playing game. He Ran, Yang Kunshuo and Jiang Ruhong travel through a mythic world divided by conflict between humans and monsters.',
    description: [
      'The sequel expands the ideas of the first Xuan-Yuan Sword into a fuller adventure with party-based battles, elemental relationships and several categories of special techniques. Its story follows He Ran after the earlier game’s events.',
      'The Lianyao Pot becomes both a story object and a game system: weakened enemies can be captured, then combined outside battle. The browser page covers the DOS-era title; features in the modern Steam release should not automatically be assumed here.',
    ],
    howToPlay: [
      'Check the DOS keyboard controls, then speak with characters and explore each accessible route. Review the menu descriptions before spending health, technique points or materials on special abilities.',
      'Learn the elemental relationships used by attacks and enemies. A technique that performs well in one encounter may be a poor choice against a different affinity.',
      'After obtaining the Lianyao Pot, weaken an enemy before attempting to capture it. Save before experimenting with combinations, because the result and level requirements may not suit the current party.',
    ],
    tips: ['Read technique descriptions and resource costs before using them.', 'Keep a separate save before combining creatures in the Lianyao Pot.'],
    faq: [
      { question: 'When was Xuan-Yuan Sword II originally released?', answer: 'Softstar’s company timeline lists Xuan-Yuan Sword II in February 1994.' },
      { question: 'What does the Lianyao Pot do?', answer: 'It can capture sufficiently weakened enemies in battle and combine captured creatures outside battle, subject to the game’s restrictions.' },
      { question: 'Is this the modern Steam version?', answer: 'No. This page targets the DOS-era game. The official Steam release is a useful reference, but its platform features should not be assumed to exist in the browser player.' },
    ],
    sources: [
      { label: 'Softstar release timeline', href: 'https://www.softstar.com.tw/about/about/about_04-1.aspx' },
      { label: 'Official Xuan-Yuan Sword II Steam page', href: 'https://store.steampowered.com/app/1508740/XuanYuan_Sword_2/' },
    ],
  },
  'flame-dragon-knights-seal-of-the-evil-god-dos-1994': {
    summary: 'Flame Dragon Knights: Seal of the Evil God is a 1994 DOS tactical RPG developed by Taiwan’s Han Tang International Information. Move a party across grid-based battlefields and develop its fighters between encounters.',
    description: [
      'This is the first single-player Flame Dragon Knights game, originally titled 炎龍騎士團：邪神之封印. Combat plays out in turns, with positioning, attack range and the order of actions determining how safely the party advances.',
      'The browser build may use a different revision from later collections or mobile rereleases. Treat its in-game menus and save files as specific to the loaded DOS version.',
    ],
    howToPlay: [
      'Check the DOS controls and inspect every unit before moving. Note movement range, attack range, health and available actions before committing to a position.',
      'Advance as a group and protect vulnerable units. Use terrain and spacing to avoid exposing several party members to the same enemy counterattack.',
      'Save before a new battle and keep a separate earlier save. Tactical RPG campaigns can punish poor resource use or lost units over several stages rather than immediately.',
    ],
    tips: ['Check enemy movement and attack range before ending a turn.', 'Do not send a fast unit so far ahead that the rest of the party cannot support it.'],
    faq: [
      { question: 'What type of game is Flame Dragon Knights?', answer: 'It is a single-player tactical role-playing game with turn-based movement and combat on grid-based maps.' },
      { question: 'Who developed Seal of the Evil God?', answer: 'Taiwanese developer Han Tang International Information developed the game.' },
      { question: 'Is this Flame Dragon Knights II?', answer: 'No. Seal of the Evil God is the first game. Legend of the Golden Castle is the 1995 sequel and has its own page.' },
    ],
    sources: [{ label: 'Soft-World history of Flame Dragon Knights', href: 'https://www.soft-world.com/News/NewsDetail?Sn=25' }],
  },
  'flame-dragon-knight-2-dos-1995': {
    summary: 'Flame Dragon Knights II: Legend of the Golden Castle is Han Tang International Information’s 1995 DOS tactical RPG. Lead a growing party through turn-based battles while searching maps for equipment, shops and optional routes.',
    description: [
      'The sequel expands the first game with character development choices, hidden objects and stages that require special conditions. These systems reward careful exploration, but they also make version-specific guides more useful than a general series overview.',
      'The complete English-facing title includes Legend of the Golden Castle, corresponding to 黃金城之謎. This distinguishes the game from the first Flame Dragon Knights and from the later mobile nostalgia edition.',
    ],
    howToPlay: [
      'Before moving, inspect allied and enemy ranges. Position durable units where they can protect weaker party members, then focus attacks rather than spreading damage across many targets.',
      'Search suspicious map positions when it is safe to do so. Some items and shops are hidden, but chasing them should not leave the party exposed or cause the battle objective to fail.',
      'Keep saves from before each stage and before major character-development decisions. Some optional content depends on conditions that cannot be reconstructed after a battle is complete.',
    ],
    tips: ['Balance hidden-item searches against the immediate battle objective.', 'Keep a pre-stage save so a missed condition does not require restarting the campaign.'],
    faq: [
      { question: 'What is the full title of Flame Dragon Knights II?', answer: 'The game is Flame Dragon Knights II: Legend of the Golden Castle, originally 炎龍騎士團II：黃金城之謎.' },
      { question: 'Does Flame Dragon Knights II have hidden content?', answer: 'Yes. The publisher’s retrospective describes hidden items and three hidden chapters that require special conditions.' },
      { question: 'Is this the mobile nostalgia edition?', answer: 'No. This page covers the 1995 DOS game. The later mobile version adapts the original and adds platform-specific changes.' },
    ],
    sources: [{ label: 'Soft-World: Flame Dragon Knights II retrospective', href: 'https://www.soft-world.com/News/NewsDetail?Sn=25' }],
  },
  'pokemon-firered-game-boy-advance-2004': {
    summary: 'Pokémon FireRed is a 2004 Game Boy Advance remake of the original Pokémon Red adventure. Explore Kanto, build a team, earn eight Gym Badges and confront Team Rocket.',
    description: [
      'The journey starts in Pallet Town with Bulbasaur, Charmander or Squirtle. FireRed retains the Kanto structure while using Game Boy Advance-era systems such as abilities, natures, held items and updated battle presentation.',
      'FireRed and LeafGreen have different normally available Pokémon. The original cartridge also used link hardware for trading and battles; those connectivity features should not be assumed to work in this browser player.',
    ],
    howToPlay: [
      'Check the browser player’s GBA controls, then choose a starter and explore each route carefully. Talk to characters, collect useful items and heal at Pokémon Centers before long areas.',
      'Train a varied party instead of relying only on the starter. Type matchups, status effects and held items can make Gym and rival battles easier to manage.',
      'Save before major battles or difficult captures. If completing the Pokédex matters to you, remember that some Pokémon normally require trading or another version, which may not be available here.',
    ],
    tips: ['Carry Poké Balls and healing items before leaving a town.', 'Check the browser player’s connectivity support before planning around trades.'],
    faq: [
      { question: 'Is Pokémon FireRed a remake?', answer: 'Yes. It is a 2004 Game Boy Advance remake of Pokémon Red, with updated graphics and mechanics from the GBA era.' },
      { question: 'Which region is in Pokémon FireRed?', answer: 'The main adventure takes place in Kanto, followed by additional areas including the Sevii Islands.' },
      { question: 'Can I trade Pokémon in the browser version?', answer: 'Do not assume so. The original game used Game Boy Advance link features, while browser connectivity depends on the current emulator.' },
    ],
    sources: [
      { label: 'Nintendo: Pokémon FireRed for Game Boy Advance', href: 'https://www.nintendo.com/en-gb/Games/Game-Boy-Advance/Pokemon-FireRed-267123.html' },
      { label: 'Nintendo: FireRed and LeafGreen version FAQ', href: 'https://en-americas-support.nintendo.com/app/answers/detail/a_id/71365/' },
    ],
  },
  'maplestory-ds-nds-2010': {
    summary: 'MapleStory DS is a 2010 single-player action RPG co-developed by Nexon and Nintendo for the Korean Nintendo DS market. Four character classes experience connected sides of the same story.',
    description: [
      'The four protagonists use the Warrior, Thief, Archer and Magician classes. Each follows a separate route, and their stories overlap to reveal different parts of the central events.',
      'This is not the online PC version of MapleStory. It was designed as a standalone handheld adventure, and the original Korean release should not be assumed to contain an official English localization.',
    ],
    howToPlay: [
      'Confirm the loaded language and Nintendo DS control mapping before choosing a character. Learn the selected class’s attack range and movement options in the early areas.',
      'Explore each map for exits, characters and usable objects. Equip suitable items and use class skills deliberately rather than spending resources on every encounter.',
      'Save regularly and try another protagonist after finishing or reaching a natural stopping point. The four routes are meant to show connected events from different perspectives.',
    ],
    tips: ['Choose a class whose range and pace suit you; each protagonist plays differently.', 'Do not expect progress or characters from the online MapleStory account system.'],
    faq: [
      { question: 'Is MapleStory DS an online game?', answer: 'No. It is a standalone single-player action RPG made for Nintendo DS, not a portable client for the MapleStory MMO.' },
      { question: 'Which classes are playable?', answer: 'The four protagonists represent the Warrior, Thief, Archer and Magician classes.' },
      { question: 'Was MapleStory DS released in English?', answer: 'The original 2010 release targeted South Korea. Check the loaded build’s language rather than assuming it includes an official English version.' },
    ],
    sources: [{ label: 'Nexon release announcement for MapleStory DS', href: 'https://www.newswire.co.kr/newsRead.php?no=458822' }],
  },
  'naruto-shippuden-ultimate-impact-psp-2011': {
    summary: 'Naruto Shippuden: Ultimate Ninja Impact is CyberConnect2’s 2011 PSP action game. Control Naruto and other characters in large battles against groups of enemies and story bosses.',
    description: [
      'Story Battle follows events from Naruto Shippuden through mission-based stages. Combat emphasizes movement, crowd attacks, substitutions and character-specific techniques rather than the one-on-one structure of some other Ultimate Ninja games.',
      'The original PSP release supported one player and two-player ad hoc cooperative play. A browser emulator does not automatically reproduce PSP ad hoc networking, so this page does not promise online co-op.',
    ],
    howToPlay: [
      'Check the PSP button mapping before starting a mission. Practice movement, normal attacks, chakra use, guarding and substitution timing against early groups.',
      'Avoid standing inside a crowd after completing a combo. Reposition, watch warning indicators and save stronger techniques for dense groups or tougher targets.',
      'Review mission conditions and character setup before deployment. Upgrade or customize the available character when the game opens those options, then replay stages if you need more practice.',
    ],
    tips: ['Keep moving after a combo so surrounding enemies cannot attack from behind.', 'Verify emulator networking support before trying to use the original ad hoc co-op mode.'],
    faq: [
      { question: 'Who developed Ultimate Ninja Impact?', answer: 'CyberConnect2 developed the game and Bandai Namco Games published the original PSP release.' },
      { question: 'What kind of combat does it use?', answer: 'It is a mission-based action game built around large groups of enemies, playable Naruto Shippuden characters and boss encounters.' },
      { question: 'Does browser play support two-player co-op?', answer: 'It is not guaranteed. The PSP game used local ad hoc communication, which requires explicit support from the browser emulator.' },
    ],
    sources: [
      { label: 'CyberConnect2: Ultimate Ninja Impact product overview', href: 'https://www.cc2.co.jp/naruto_generation/?page_id=33' },
      { label: 'Bandai Namco: Ultimate Ninja Impact trailer and feature overview', href: 'https://www.youtube.com/watch?v=u8RFoYpdjCU' },
    ],
  },
  'initial-d-another-stage-cn-gba-2002': {
    summary: 'Initial D: Another Stage is Sammy’s 2002 Game Boy Advance racing RPG, and this entry holds the Chinese translation of the Japan-only original.',
    description: [
      'Another Stage adapts Initial D into a handheld story game in which conversations, preparation and command choices frame the mountain-pass races. It is distinct from Sega’s arcade-focused Initial D: Arcade Stage series.',
      'Sega’s catalog confirms the original Japanese GBA release on April 26, 2002. The Chinese text belongs to the translated build loaded here; it should not be mistaken for a separate officially documented Chinese retail release.',
    ],
    howToPlay: [
      'Check the GBA controls and read the current story objective before entering a race. Menus and dialogue matter because this game uses RPG-style choices rather than direct arcade steering alone.',
      'During a battle or race sequence, watch the situation text and choose actions that fit the current distance, corner or opponent. Learn what each translated command does before committing important resources.',
      'Keep multiple saves and do not use a guide for Initial D: Arcade Stage as though it were the same game. Search for Another Stage when checking characters, routes or command systems.',
    ],
    tips: ['Confirm the meaning of each translated race command in an early event.', 'Use guides written specifically for the GBA game Another Stage.'],
    faq: [
      { question: 'Is Initial D: Another Stage an arcade racing game?', answer: 'No. It is a Game Boy Advance racing RPG with story scenes and command-based race decisions, separate from Initial D: Arcade Stage.' },
      { question: 'When was the original game released?', answer: 'Sega’s official catalog lists the Japanese Game Boy Advance release on April 26, 2002.' },
      { question: 'Was the original release in Chinese?', answer: 'The documented original release was Japanese. This catalog entry is labeled as a Chinese translation, not as a separately verified Chinese retail edition.' },
    ],
    sources: [
      { label: 'Sega Game Boy Advance catalog: Initial D Another Stage', href: 'https://www.sega.jp/game/gba/' },
      { label: 'Initial D Another Stage release record', href: 'https://gamefaqs.gamespot.com/gba/565817-initial-d-another-stage/data' },
    ],
  },
  '1942-cn-nes-1985': {
    summary: '1942 is Capcom’s vertical-scrolling shooter, adapted for the NES in 1985. This catalog entry adds a Chinese translation to the original game rather than representing a separate Capcom release.',
    description: [
      'Guide the aircraft through waves of enemy planes while managing limited lives and special evasive moves. Enemy formations reward pattern recognition: chasing every target is less important than keeping a safe route open.',
      'The original game’s combat imagery uses a fictionalized World War II setting. The translated text may change menus or labels, but the underlying developer and NES release year remain Capcom and 1985.',
    ],
    howToPlay: [
      'Check the browser player’s NES mapping and test both action buttons. Keep firing while moving in controlled arcs rather than staying directly beneath incoming formations.',
      'Use the evasive loop when a dense pattern leaves no safe path, but do not waste it on shots that can be avoided with ordinary movement. Watch for formations that provide bonuses when fully cleared.',
      'Prioritize survival near the edges of the screen and learn where larger enemies enter. Continue only after confirming how the loaded translation handles pause, start and status information.',
    ],
    tips: ['Leave yourself an escape lane instead of following one enemy across the screen.', 'Treat the Chinese text as a translation layer; gameplay guides for the NES original should still apply.'],
    faq: [
      { question: 'Is this an official Chinese edition of 1942?', answer: 'No official Chinese retail release is established by the catalog record. This page identifies the loaded ROM as a Chinese translation of Capcom’s NES game.' },
      { question: 'Who developed the original 1942?', answer: 'Capcom created the original game and released the NES adaptation in 1985.' },
      { question: 'What type of game is 1942?', answer: 'It is a vertically scrolling shooter built around aircraft movement, continuous fire, enemy formations and evasive loops.' },
    ],
    sources: [{ label: 'Capcom 1942 NES instruction manual', href: 'https://captown.capcom.com/uploads/game/manual/44/1942_en_G.73731e07-448b-4fda-9112-abfe5e6b73b9.pdf' }],
  },
  '1943-the-battle-of-midway-cn-nes-1988': {
    summary: '1943: The Battle of Midway is Capcom’s NES vertical shooter from 1988. This page uses a Chinese-translated ROM while retaining the identity of the original console game.',
    description: [
      'The NES version combines air combat with an energy system and permanent aircraft improvements. Its stages and progression differ substantially from the arcade release, so an arcade walkthrough will not always match this version.',
      'The translation does not make the game a separate 1988 Chinese release. Developer and year refer to Capcom’s NES version; the translation author and date are not established by the current catalog record.',
    ],
    howToPlay: [
      'Confirm the NES fire and special-action buttons, then watch both incoming shots and the aircraft’s energy. Avoid unnecessary collisions even when trying to finish an enemy formation.',
      'Collect useful items and choose upgrades that address the current weakness, such as attack power or survivability. Permanent improvements make long-term planning more important than in a simple score run.',
      'Learn the approach to each large target and preserve energy before the encounter. Use an NES-specific guide if needed, because the arcade stage sequence and systems are not identical.',
    ],
    tips: ['Protect the energy meter before boss encounters.', 'Use NES-specific upgrade advice rather than assuming the arcade version behaves the same way.'],
    faq: [
      { question: 'How does the NES version differ from the arcade game?', answer: 'The NES adaptation changes progression and adds permanent aircraft upgrades, making it more than a direct copy of the arcade release.' },
      { question: 'Is the Chinese translation an official Capcom release?', answer: 'The current record does not establish an official Chinese retail edition. The page labels it as a translation of Capcom’s NES version.' },
      { question: 'When did the NES version release?', answer: 'Capcom released the Japanese and North American NES/Famicom versions in 1988.' },
    ],
    sources: [
      { label: '1943 NES release record', href: 'https://gamefaqs.gamespot.com/nes/587059-1943-the-battle-of-midway/data' },
      { label: '1943 platform version comparison', href: 'https://strategywiki.org/wiki/1943%3A_The_Battle_of_Midway/Versions' },
    ],
  },
  'double-dragon-ii-revenge-nes-1989': {
    summary: 'Double Dragon II: The Revenge is Technōs Japan’s 1989 NES beat ’em up. This entry applies a Chinese translation to the console game and does not claim a separate official Chinese release.',
    description: [
      'Billy and Jimmy Lee fight through side-scrolling missions using punches, kicks, jumps and combination attacks. The NES version expands beyond the arcade structure and should be treated as its own console adaptation.',
      'Attack direction matters: the game’s two main attack buttons strike toward different sides of the character. Test the mapping early, because the useful button changes when an enemy crosses behind you.',
    ],
    howToPlay: [
      'Check which browser keys map to the NES A and B buttons. Face a lone enemy and confirm which button attacks left and which attacks right before entering a crowded area.',
      'Use vertical movement to line enemies up, then attack without allowing opponents to surround both sides. Throws, jumping attacks and stronger techniques are safer when you understand their timing.',
      'Treat moving platforms and hazards as part of the challenge, not only the fights. Keep a save before difficult missions if the browser player provides save-state support.',
    ],
    tips: ['Learn the direction-based attack buttons before trying advanced techniques.', 'Move above or below a group so enemies approach along a narrower line.'],
    faq: [
      { question: 'Who developed Double Dragon II on NES?', answer: 'Technōs Japan developed and published the NES game in 1989.' },
      { question: 'Is the NES game identical to the arcade version?', answer: 'No. The NES release is a substantially adapted version with its own stages and console-specific design.' },
      { question: 'Is this an official Chinese release?', answer: 'The catalog record identifies a Chinese translation, but it does not establish a separate official Chinese retail edition.' },
    ],
    sources: [
      { label: 'Double Dragon II NES instruction manual', href: 'https://www.gamingalexandria.com/highquality/NES/Double%20Dragon%20II%20-%20The%20Revenge/Double%20Dragon%20II%20-%20The%20Revenge%20-%20Manual.pdf' },
      { label: 'Technos Collection manual: Double Dragon II release details', href: 'https://evercade.info/wp-content/uploads/2020/10/Technos-Collection-1.pdf' },
    ],
  },
  'saint-seiya-ougon-densetsu-kanketsu-hen-cn-nes-1988': {
    summary: 'Saint Seiya: Ougon Densetsu Kanketsu Hen is a 1988 Famicom action RPG developed by TOSE and published by Bandai. This page runs a Chinese-translated version.',
    description: [
      'The game follows the Sanctuary and Gold Saints storyline across the Twelve Houses. It combines short action sequences with character selection, dialogue and role-playing systems rather than playing like a conventional one-on-one fighter.',
      'Kanketsu Hen is the sequel to the earlier Ougon Densetsu game. The Chinese text helps identify commands and story scenes, but the current record does not verify an official Chinese cartridge release.',
    ],
    howToPlay: [
      'Check the NES controls and read the translated status screens before choosing a Saint. Monitor both Life and Cosmo-related resources instead of treating every encounter as a basic action stage.',
      'Learn each opponent’s pattern and avoid losing resources to repeated contact. Character choice and story conditions can matter, so pause before confirming translated menu options.',
      'Keep saves before entering a new House. If a guide does not match, verify that it covers Kanketsu Hen rather than the first Ougon Densetsu game.',
    ],
    tips: ['Search for the full Kanketsu Hen subtitle when using a walkthrough.', 'Read translated dialogue and status screens before committing a character to the next battle.'],
    faq: [
      { question: 'Which part of Saint Seiya does Kanketsu Hen cover?', answer: 'It focuses on the Sanctuary storyline and the battles through the Twelve Houses to the final confrontation.' },
      { question: 'Who made the original Famicom game?', answer: 'TOSE developed it and Bandai published it in Japan in 1988.' },
      { question: 'Is this the first Ougon Densetsu game?', answer: 'No. Kanketsu Hen is the follow-up and uses a different structure while completing the Sanctuary storyline.' },
    ],
    sources: [
      { label: 'Saint Seiya Kanketsu Hen release record', href: 'https://gamefaqs.gamespot.com/nes/562974-saint-seiya-ougon-densetsu-kanketsu-hen/data' },
      { label: 'Famicom catalog overview of Kanketsu Hen', href: 'https://www.gavas.jp/products/detail.php?product_id=4103' },
    ],
  },
  'satomi-hakkenden-cn-nes-1989': {
    summary: 'Satomi Hakkenden is a 1989 Famicom RPG by Alpha Denshi, published by SNK, in the Chinese translation of the Japan-only original.',
    description: [
      'The game draws from the Japanese epic Nansō Satomi Hakkenden and uses a traditional console-RPG structure of towns, field exploration, conversations and command-based battles.',
      'Do not confuse it with Idol Hakkenden, another 1989 Famicom title with a similar word in its name. The Chinese translation is useful for play, but its author and patch date are not established by the current catalog metadata.',
    ],
    howToPlay: [
      'Check the NES controls and inspect the translated menu. Talk to characters more than once when the next destination is unclear, and review equipment before leaving a town.',
      'Use turn-based commands to manage attacks, items and recovery. Build experience steadily and avoid travelling deep into a new area when the party is already low on resources.',
      'Keep several saves and note important names or locations from dialogue. Use guides for SNK’s Satomi Hakkenden, not Idol Hakkenden or unrelated adaptations of the novel.',
    ],
    tips: ['Restock and save before crossing into an unfamiliar region.', 'Include SNK or Alpha Denshi in searches to avoid similarly named games.'],
    faq: [
      { question: 'What kind of game is Satomi Hakkenden?', answer: 'It is a command-based Famicom role-playing game inspired by the Japanese epic Nansō Satomi Hakkenden.' },
      { question: 'Who developed Satomi Hakkenden?', answer: 'Alpha Denshi developed it and SNK published the original Japanese release in 1989.' },
      { question: 'Is Satomi Hakkenden the same as Idol Hakkenden?', answer: 'No. They are separate Famicom games with different developers, stories and gameplay.' },
    ],
    sources: [
      { label: 'Satomi Hakkenden game and release overview', href: 'https://strategywiki.org/wiki/Satomi_Hakkenden' },
      { label: 'SNK Famicom catalog record for Satomi Hakkenden', href: 'https://www.gavas.jp/products/detail.php?product_id=4115' },
    ],
  },
  'richman-2-dos-1993': {
    summary: 'Richman 2 is Softstar’s 1993 DOS board game about property, cash flow and unpredictable events. Roll the dice, buy useful spaces and outlast the other players financially.',
    description: [
      'Originally titled 大富翁2, the game mixes a property-trading board with cards and random events. A strong position depends on cash reserves and where opponents are likely to land, not simply owning the largest number of properties.',
      'This is the early DOS sequel, not Richman 4 or a modern online entry. Expect a Chinese-language interface and check the loaded version before relying on instructions for a later game in the series.',
    ],
    howToPlay: [
      'Check the DOS keyboard controls, choose the available players or computer opponents and read the board options before starting. Keep enough cash after purchases to survive fees and bad events.',
      'Buy or improve valuable spaces when the price and traffic make sense. Cards can create openings or protect a lead, so learn their translated names before using them under pressure.',
      'Watch every player’s cash and position as the board changes. Avoid spending everything on one turn when an expensive area is only a few spaces ahead.',
    ],
    tips: ['Keep a cash reserve instead of purchasing every available property.', 'Use DOS-era Richman 2 guides; later sequels add systems that may not exist here.'],
    faq: [
      { question: 'Who developed Richman 2?', answer: 'Softstar Entertainment developed the game and lists its original release in January 1993.' },
      { question: 'What kind of game is Richman 2?', answer: 'It is a turn-based property and finance board game with dice movement, purchasable spaces, cards and random events.' },
      { question: 'Is Richman 2 the same as Monopoly?', answer: 'It shares property-board ideas, but Richman uses its own characters, maps, events, cards and series-specific rules.' },
    ],
    sources: [{ label: 'Softstar official release timeline', href: 'https://www.softstar.com.tw/about/about/about_04-1.aspx' }],
  },
  'rich-man-3-dos-1996': {
    summary: 'Richman 3 is Softstar’s 1996 DOS property board game. Manage money, acquire useful spaces and respond to cards and events while trying to remain solvent longer than your rivals.',
    description: [
      'The third main entry continues the series’ mix of dice movement, property development and disruptive items. Decisions are partly strategic and partly shaped by the board, so a flexible cash reserve often matters more than a perfect plan.',
      'This page covers the DOS-era Richman 3, originally 大富翁3. Do not assume its maps, cards or controls match Richman 2, Richman 4 or current mobile adaptations.',
    ],
    howToPlay: [
      'Review the DOS controls and match settings, then identify which spaces can be purchased or improved. Read card descriptions before using a limited item.',
      'Balance property spending against near-term risk. A valuable upgrade can increase future income, but it can also leave too little cash for tolls or unexpected costs.',
      'Track opponent positions and inventories. Use cards when they alter an important landing or protect you from a costly section, rather than spending them immediately.',
    ],
    tips: ['Plan around the next few spaces, not only the property under the current token.', 'Keep enough cash to absorb an unlucky roll or event.'],
    faq: [
      { question: 'When was Richman 3 released?', answer: 'Softstar’s official timeline lists Richman 3 in March 1996.' },
      { question: 'Who made Richman 3?', answer: 'Softstar Entertainment developed the original DOS game.' },
      { question: 'Does this page cover Richman 4?', answer: 'No. This is Richman 3 for DOS; later entries use different maps, presentation and systems.' },
    ],
    sources: [{ label: 'Softstar official release timeline', href: 'https://www.softstar.com.tw/about/about/about_04-1.aspx' }],
  },
  'romance-of-the-three-kingdoms-iv-dos-1994': {
    summary: 'Romance of the Three Kingdoms IV: Wall of Fire is Koei’s 1994 historical strategy game. Govern cities, appoint officers, conduct diplomacy and command campaigns across ancient China.',
    description: [
      'A campaign combines domestic administration with warfare. Officers have different strengths, so assigning the right person to development, recruitment, diplomacy or command is as important as choosing the next target.',
      'Battles add tactics such as pushing or pulling enemy units, along with battlefield tools including fire and defensive works. This page covers the DOS-era game, not the later Power Up Kit rerelease on Steam.',
    ],
    howToPlay: [
      'Choose a ruler and scenario, then inspect each city’s officers, troops, supplies and economy. Stabilize vulnerable territory before committing the main force to a long campaign.',
      'Assign officers according to their abilities and preserve strong commanders for important tasks. Recruitment and diplomacy can change the balance without an immediate battle.',
      'In combat, check terrain, unit position and available tactics before advancing. Fire and other battlefield actions can be powerful, but poor placement can expose your own force.',
    ],
    tips: ['Build the economy and supplies that the next campaign will consume.', 'Do not leave newly captured cities without suitable officers or defenses.'],
    faq: [
      { question: 'What is the goal in Romance of the Three Kingdoms IV?', answer: 'Choose a ruler and expand through administration, diplomacy and war until the competing forces are brought under control.' },
      { question: 'What does Wall of Fire add to the series?', answer: 'Koei highlights freer battlefield tactics, defensive works, fire traps and a broader set of diplomatic and military options.' },
      { question: 'Is this the Power Up Kit version?', answer: 'The slug identifies a 1994 DOS game, so this page does not assume features exclusive to a later Power Up Kit or Steam rerelease.' },
    ],
    sources: [
      { label: 'Koei Tecmo: Romance of the Three Kingdoms series history', href: 'https://www.koeitecmoamerica.com/rtk40th/us/history/' },
      { label: 'Koei Tecmo: Romance IV with Power Up Kit archive', href: 'https://store.steampowered.com/app/521730/Romance_of_the_Three_Kingdoms_IV_with_Power_Up_Kit/' },
    ],
  },
  'san-guo-qun-ying-zhuan-2-html5-1998': {
    summary: 'Heroes of the Three Kingdoms 2 is Odin Soft’s 1999 strategy game, presented here through a browser adaptation. Manage officers and cities on the campaign map, then command large battles directly.',
    description: [
      'Originally titled 三國群英傳II, the sequel combines strategic movement with real-time battlefield action. Generals lead troop formations and use character-specific abilities, so army composition and timing both affect the result.',
      'The URL retains the catalog’s older 1998 label, but that year belongs to the first game in the series. The displayed metadata is corrected to 1999; the exact creator and feature set of this HTML5 wrapper are not independently established.',
    ],
    howToPlay: [
      'Check the browser controls and begin by reviewing every controlled city, officer and army. Avoid moving all capable generals away from a border that can be attacked immediately.',
      'On the campaign map, recruit and organize forces before choosing a target. In battle, match troop types and formations to the opponent, then time general abilities for a meaningful advantage.',
      'Save before major movements or difficult sieges. The HTML5 wrapper may handle saves and shortcuts differently from the original PC release, so verify its menu first.',
    ],
    tips: ['Leave enough officers and troops to defend important cities.', 'Use general abilities at decisive moments instead of spending them as soon as battle begins.'],
    faq: [
      { question: 'Was Heroes of the Three Kingdoms 2 released in 1998?', answer: 'The first game dates to 1998. Public release records place the sequel in 1999, which is the year displayed by this page.' },
      { question: 'Who developed the original game?', answer: 'Odin Soft developed the original PC title before the company became part of UserJoy.' },
      { question: 'Is this browser version identical to the original PC release?', answer: 'Do not assume so. The underlying game is identified as Heroes of the Three Kingdoms 2, but the HTML5 wrapper may change controls, saves or available features.' },
    ],
    sources: [
      { label: 'UserJoy series history', href: 'https://file.uj.com.tw/PathFile/UJ_Image/PDF/20231114_slides.pdf' },
      { label: 'Heroes of the Three Kingdoms II release record', href: 'https://bangumi.tv/subject/9659' },
    ],
  },
  'sanguosha-html5-2011': {
    summary: 'Sanguosha is a Three Kingdoms-themed strategy card game built around hidden roles, character abilities and careful card timing. This page provides an HTML5 browser implementation.',
    description: [
      'In the standard identity format, players receive roles such as Lord, Loyalist, Rebel or Renegade. Those roles shape the victory conditions, while the chosen character supplies a separate set of abilities.',
      'Sanguosha has many official editions, expansions and online rule sets. The exact cards, characters, player count and computer-opponent behavior in this HTML5 build must be confirmed inside the loaded game.',
    ],
    howToPlay: [
      'Read the role, character ability and current victory condition before acting. Identify which information is public and which intentions should remain hidden.',
      'Use basic attack, defense and recovery cards with attention to distance and timing. Saving a defensive response can matter more than dealing one extra point of damage immediately.',
      'Watch how other players target, assist or avoid one another. Update your role assessment as cards and abilities are revealed, but do not assume the browser build includes every modern rule.',
    ],
    tips: ['Separate a character’s ability from the hidden role’s victory condition.', 'Confirm the loaded edition before applying card limits or rulings from another Sanguosha version.'],
    faq: [
      { question: 'What is Sanguosha?', answer: 'It is a Three Kingdoms-themed strategy card game in which hidden roles, character abilities and card interactions determine each player’s objectives.' },
      { question: 'Which roles are used in the identity mode?', answer: 'The established identity format uses Lord, Loyalist, Rebel and Renegade roles, although the exact player setup depends on the edition.' },
      { question: 'Is this HTML5 build the same as Sanguosha Online?', answer: 'That is not established by the current catalog record. Treat it as a browser implementation and verify its rules, card pool and account features inside the loaded game.' },
    ],
    sources: [
      { label: 'Yoka Games company and Sanguosha history', href: 'https://www.yokagames.com/about-history/' },
      { label: 'Official Sanguosha web game notice', href: 'https://web.sanguosha.com/login/online/index' },
    ],
  },
  'the-killing-blade-arcade-1998': {
    summary: 'The Killing Blade is International Games System’s 1998 weapon-based fighting game for the PGM arcade platform. Choose a fighter, manage spacing and learn when to commit to stronger attacks.',
    description: [
      'Matches use one-on-one combat with character-specific normal moves, special techniques and weapons. Success depends on recognizing reach and recovery rather than pressing attacks continuously.',
      'The browser player emulates the arcade release. Credit, start and action mappings belong to the wrapper, so check them before relying on instructions written for an original cabinet layout.',
    ],
    howToPlay: [
      'Insert a virtual credit, start the game and choose a fighter. Test movement, basic attacks and the available buttons at a safe distance before attempting special-move inputs.',
      'Control the space between the fighters. Use quick attacks to interrupt unsafe approaches and reserve slower moves for a confirmed opening.',
      'Watch what happens after an attack is blocked or misses. Learning recovery time and reliable follow-ups is more useful than memorizing a long move list immediately.',
    ],
    tips: ['Learn one dependable anti-air response and one safe ground attack first.', 'Check the emulator button order before assuming an arcade notation matches your keyboard.'],
    faq: [
      { question: 'Who developed The Killing Blade?', answer: 'Taiwanese arcade developer International Games System, commonly known as IGS, developed and released it for PGM hardware.' },
      { question: 'When was The Killing Blade released?', answer: 'IGS lists The Killing Blade in its 1998 company milestone.' },
      { question: 'Is The Killing Blade a beat ’em up?', answer: 'No. It is a one-on-one fighting game. IGS also made scrolling action games, but those use a different stage-based structure.' },
    ],
    sources: [{ label: 'IGS official company milestones', href: 'https://www.igs.com.tw/en/about/41/' }],
  },
  'the-legend-of-sword-and-saber-arcade-2003': {
    summary: 'The Gladiator is International Games System’s 2003 PGM arcade beat ’em up, also known as The Gladiator: Road of the Sword. Fight through scrolling stages with martial-arts characters and weapons.',
    description: [
      'This page corrects the vague upstream title “The Legend of Sword and Saber.” The game is a stage-based action title rather than a one-on-one fighter, with groups of enemies, bosses and character-specific techniques.',
      'Arcade credit and control mappings vary by browser wrapper. Local multiplayer from the cabinet should not be interpreted as internet multiplayer unless the current player explicitly provides it.',
    ],
    howToPlay: [
      'Check the credit, start and action mappings, then choose a character. Test the normal attack, jump and special-action buttons before the first crowded encounter.',
      'Move vertically to avoid standing in the center of an enemy group. Line opponents up, complete a short attack sequence and reposition before they surround the character.',
      'Pick up useful weapons or recovery items when the path is safe. Save stronger techniques for dense groups and bosses if they consume a limited resource.',
    ],
    tips: ['Approach groups from above or below instead of walking into a straight line of attacks.', 'Do not assume cabinet multiplayer means the browser build supports online co-op.'],
    faq: [
      { question: 'Is The Gladiator the same game as The Legend of Sword and Saber?', answer: 'The catalog’s older English label refers to the IGS arcade game The Gladiator, also subtitled Road of the Sword.' },
      { question: 'What kind of game is The Gladiator?', answer: 'It is a scrolling arcade beat ’em up with selectable characters, martial-arts attacks, weapons and boss battles.' },
      { question: 'Who developed The Gladiator?', answer: 'International Games System developed and released the PGM arcade game in 2003.' },
    ],
    sources: [{ label: 'The Gladiator arcade release record and IGS product reference', href: 'https://www.arcade-history.com/?id=4151&n=the-gladiator&page=detail' }],
  },
  'metal-gear-2030-cn-gbc': {
    summary: 'Metal Gear 2030 is an unofficial Chinese-language Game Boy Color entry. The current catalog record does not identify its exact patch lineage, creator or release date reliably.',
    description: [
      'The title appears alongside Chinese versions associated with the Game Boy Color Metal Gear games, but “2030” is not an established official Konami release title. It may be a translated or modified build, so the page does not assign Konami as the developer of this specific version.',
      'Check the title screen and credits inside the loaded ROM. If they identify Metal Gear Solid or Metal Gear: Ghost Babel, guides for that GBC game may help; if maps or dialogue differ, treat this build as its own unofficial version.',
    ],
    howToPlay: [
      'Confirm the GBC controls and inspect the title or version screen first. In play, observe guards and move carefully instead of treating every encounter as a direct firefight.',
      'Use walls, corners and available equipment to avoid detection. Check the translated inventory and communication screens before entering a guarded area.',
      'Keep multiple saves and compare a guide against the loaded map before following it closely. A walkthrough for another region or revision may not match this unofficial build.',
    ],
    tips: ['Record any version or translator credit shown on the title screen.', 'Verify map layouts before relying on a Metal Gear Solid or Ghost Babel walkthrough.'],
    faq: [
      { question: 'Is Metal Gear 2030 an official Konami title?', answer: 'No official Konami game with this exact title is established. This page treats the loaded Chinese GBC build as unofficial.' },
      { question: 'Is this Metal Gear: Ghost Babel?', answer: 'It may be related to a Chinese version of the GBC Metal Gear game, but the current catalog record is not sufficient to confirm the exact patch lineage. Check the loaded title screen and credits.' },
      { question: 'Why is no release year shown?', answer: 'The original game date and the translation or modification date are separate facts, and this catalog entry does not verify the latter.' },
    ],
    sources: [
      { label: 'Metal Gear Solid Game Boy Color instruction manual', href: 'https://www.gamesdatabase.org/Media/SYSTEM/Nintendo_Game_Boy_Color/Manual/formated/Metal_Gear_Solid_-_2000_-_Konami.pdf' },
      { label: 'Catalog example of a Chinese-translated GBC Metal Gear ROM', href: 'https://nesninja.com/game/gbx/metal-gear-solid/roms' },
    ],
  },
  'xian-jian-qi-xia-zhuan-gba-2001': {
    summary: 'This Game Boy Advance version of The Legend of Sword and Fairy is an unofficial fan port of Softstar’s DOS RPG. It is not a licensed 2001 Softstar GBA release.',
    description: [
      'The port attempts to bring Li Xiaoyao’s adventure and the original game’s turn-based role-playing structure to GBA-compatible hardware. Its technical behavior, completeness and presentation may differ from the official DOS and Windows editions.',
      'The previous catalog metadata incorrectly credited Softstar and 2001 as though this were an official product. Those fields are now cleared; Softstar created the source game, not this unidentified handheld port.',
    ],
    howToPlay: [
      'Check the GBA controls and identify which volume or build is loaded. Explore towns, speak with characters and review the Chinese menu before travelling into combat areas.',
      'Manage party health, techniques, equipment and recovery items during turn-based battles. Expect balance or scripting differences from the official DOS game.',
      'Save often and keep more than one slot. If a DOS walkthrough does not match the map or event sequence, follow the port’s visible objectives instead of forcing the original route.',
    ],
    tips: ['Confirm the loaded volume or build before looking for a walkthrough.', 'Do not move saves or patches between the unofficial GBA port and official PC editions.'],
    faq: [
      { question: 'Is the GBA port an official Softstar release?', answer: 'No. Contemporary reference material distinguishes the GBA version from the licensed Traditional Chinese releases and identifies it as unofficial.' },
      { question: 'Why were Softstar and 2001 removed from the metadata?', answer: 'Softstar developed the original PC game, but the available evidence does not support crediting it as developer of this GBA port or treating 2001 as a verified port release year.' },
      { question: 'Is it identical to the DOS game?', answer: 'No. It is an unofficial handheld adaptation, so maps, events, balance, presentation and completeness may differ.' },
    ],
    sources: [
      { label: 'Reference distinguishing licensed Sword and Fairy releases from GBA versions', href: 'https://forum.gamer.com.tw/G2.php?bsn=2417&sn=4804' },
      { label: 'Softstar history of the original 1995 release', href: 'https://km.softstar.com.tw/topic.aspx?tid=483' },
    ],
  },
  'naruto-rpg-cn-gba-2003': {
    summary: 'Naruto RPG: Uketsugareshi Hi no Ishi is TOSE’s 2004 Game Boy Advance role-playing game, published by Tomy in Japan. This catalog entry uses a Chinese translation labeled V3.',
    description: [
      'The game adapts early Naruto story material into exploration and turn-based party battles. It should not be confused with the later Nintendo DS localization titled Naruto: Path of the Ninja.',
      'The catalog slug says 2003, but release records place the Japanese GBA game on July 22, 2004. The displayed metadata now uses 2004 while the address keeps the catalog slug.',
    ],
    howToPlay: [
      'Check the GBA control mapping and review the translated party menu. Speak with characters and follow mission objectives before moving into a new combat area.',
      'In battle, consider turn order, health and available jutsu before choosing an action. Build a balanced party instead of spending every resource through one character.',
      'Keep several saves and confirm that any walkthrough covers Uketsugareshi Hi no Ishi for GBA. Guides for the later DS localization can contain version differences.',
    ],
    tips: ['Search by the full Japanese subtitle when checking GBA-specific information.', 'Treat V3 as the translation revision, not as the third Naruto RPG game.'],
    faq: [
      { question: 'Was Naruto RPG released in 2003?', answer: 'No. Release records place Naruto RPG: Uketsugareshi Hi no Ishi for Game Boy Advance in Japan on July 22, 2004.' },
      { question: 'Who developed the original Naruto RPG?', answer: 'TOSE developed the GBA game and Tomy published it.' },
      { question: 'What does Chinese Translation V3 mean?', answer: 'V3 identifies the revision of the Chinese translation used by this catalog entry. It does not mean this is Naruto RPG 3.' },
    ],
    sources: [
      { label: 'Naruto RPG GBA credits and release record', href: 'https://gamefaqs.gamespot.com/gba/921224-naruto-rpg-uketsugareshi-hi-no-ishi/credit' },
      { label: 'Naruto RPG GBA and DS release comparison', href: 'https://www.mobygames.com/game/89456/naruto-path-of-the-ninja/releases/' },
    ],
  },
  'yan-loong-story-flash-2008': {
    summary: 'Yan Loong Legend is Creetor’s side-scrolling Flash action RPG. Fight through enemy-filled stages, build experience and learn sword techniques as the opening chapter of the series.',
    description: [
      'Combat combines beat ’em up movement with character growth. Short combos, qigong skills, recovery items and earned levels give each run more structure than a simple arena fight.',
      'This is the first chapter, before later versions expanded the roster and systems. The catalog slug contains 2008, but the page does not present that as a verified original release date because Creetor’s current official material does not publish a version-by-version Flash timeline.',
    ],
    howToPlay: [
      'Check the keyboard mapping, then test movement, attack, jump and the skill or pause button. Learn a short safe combo before trying longer sequences in a crowd.',
      'Approach groups from above or below and line enemies up before attacking. Pick up food or energy items when the area is safe, and use gained experience to strengthen the character.',
      'Watch the resource cost of qigong attacks. Save stronger techniques for dense waves or bosses rather than spending everything on minor enemies.',
    ],
    tips: ['Keep enemies on one side whenever possible.', 'Treat guides for later Yan Loong versions cautiously because their characters and systems differ.'],
    faq: [
      { question: 'Who created Yan Loong Legend?', answer: 'Creetor identifies itself as the developer and publisher of the official Yan Loong Legend collection.' },
      { question: 'Does the first game support two players?', answer: 'Creetor’s official collection says two-player mode begins with The Double Dragon, so this first chapter should not be described as a co-op release.' },
      { question: 'Is the 2008 date confirmed?', answer: 'The existing URL contains 2008, but the current official series page does not provide an original date for each Flash build. The page therefore leaves the release-year field unset.' },
    ],
    sources: [{ label: 'Creetor official Yan Loong Legend 1+2 collection', href: 'https://store.steampowered.com/app/2615380/12/' }],
  },
  'yanlong-chuanshuo-2-erdu-chongji-flash-2009': {
    summary: 'Yan Loong Legend 2: 2nd Impact is a Creetor Flash beat ’em up with RPG progression. Its defining addition is an ability-point system that lets players shape a character after leveling up.',
    description: [
      'The game keeps the series’ side-scrolling sword combat, combo experience and qigong skills while giving level gains a more deliberate role. Ability points can be allocated differently on a new run, changing how the character develops.',
      'Do not confuse 2nd Impact with The Double Dragon. Creetor’s official description assigns ability points to 2nd Impact, while local two-player mode begins with The Double Dragon.',
    ],
    howToPlay: [
      'Confirm the controls and choose the available character. Test basic attacks and movement before spending limited energy on skills.',
      'Build combo hits when it is safe because the official collection ties higher combo counts to more experience. After leveling, open the character panel and allocate ability points with a clear priority.',
      'Keep enemies grouped on one side and reposition after a completed combo. Preserve recovery items and qigong energy for difficult waves and bosses.',
    ],
    tips: ['Choose an ability-point plan instead of spreading every level evenly.', 'Do not advertise this version as the series’ first two-player build.'],
    faq: [
      { question: 'What did 2nd Impact add?', answer: 'Creetor says 2nd Impact introduced allocatable character ability points earned on level-up.' },
      { question: 'Is 2nd Impact a two-player game?', answer: 'The official collection says two-player mode starts with The Double Dragon, a separate version.' },
      { question: 'Who developed this version?', answer: 'Creetor is the developer and publisher of the Yan Loong Legend series collection.' },
    ],
    sources: [{ label: 'Creetor official Yan Loong Legend 1+2 features', href: 'https://store.steampowered.com/app/2615380/12/' }],
  },
  'yanlong-chuanshuo-2-shuang-long-flash-2009': {
    summary: 'Yan Loong Legend 2: The Double Dragon is the Creetor series version that introduced local two-player play. Two players can share the keyboard and fight through the side-scrolling stages together.',
    description: [
      'The Double Dragon builds on the series’ combo combat, leveling and qigong skills with same-device cooperation. Creetor’s official collection explicitly identifies this version as the point where two-player mode began.',
      'Local co-op does not mean internet multiplayer. The browser player must expose both sets of controls, and some keyboards may have trouble registering several simultaneous keys.',
    ],
    howToPlay: [
      'Check both players’ mappings before starting and make sure each side can move, attack and jump. If several keys fail together, change the mapping or use compatible controllers if the player supports them.',
      'Stay close enough to support one another without stacking both characters in the same enemy attack. One player can hold a group’s attention while the other approaches from a safer angle.',
      'Share recovery items according to current health and preserve strong skills for crowded encounters. Coordinate movement before advancing the screen.',
    ],
    tips: ['Test simultaneous key input before committing to a co-op run.', 'Call the mode local co-op, not online co-op.'],
    faq: [
      { question: 'Which Yan Loong Legend version first added two-player mode?', answer: 'Creetor’s official collection identifies The Double Dragon as the first version with two-player mode.' },
      { question: 'Can two people play online together?', answer: 'The original feature is local two-player play. Internet co-op is not implied unless the browser wrapper separately provides remote-play support.' },
      { question: 'Who made The Double Dragon?', answer: 'Creetor developed the Yan Loong Legend series and publishes its official collection.' },
    ],
    sources: [{ label: 'Creetor official Yan Loong Legend 1+2 features', href: 'https://store.steampowered.com/app/2615380/12/' }],
  },
  'yanlong-chuanshuo-3-chifeng-flash-2010': {
    summary: 'Yan Loong Legend 3: Phenix is a Creetor Flash action game that adds the Phenix character, vertically scrolling scenes, a power-burst mechanic and expanded stages.',
    description: [
      'This page uses the version title “Phenix,” the spelling preserved by public Flash archives, rather than silently normalizing it to “Phoenix.” The game continues the series’ combination of combos, qigong skills and level-based growth.',
      'Archived descriptions identify Phenix as a new character and mention an intellect attribute, new bosses and new stages. Those records do not establish a trustworthy original release date, so the catalog’s old year is not displayed as verified metadata.',
    ],
    howToPlay: [
      'Check the loaded build and controls, then choose an available character. Practice movement and a reliable short combo before using advanced skills.',
      'Use vertical space to avoid being surrounded, especially in scenes that scroll up or down. Learn when power burst is available and save it for encounters where the temporary advantage matters.',
      'Watch health, energy and character growth between waves. Pick up items safely and avoid spending all resources just before a boss.',
    ],
    tips: ['Search for the official version spelling “Phenix” when looking for build-specific help.', 'Use vertical movement rather than fighting every group head-on.'],
    faq: [
      { question: 'Is the title Phenix or Phoenix?', answer: 'Archived releases use “Yan Loong Legend 3: Phenix.” This page keeps that version spelling.' },
      { question: 'What does the Phenix version add?', answer: 'Archived version notes describe the Phenix character, vertical scrolling, power burst, an intellect attribute, new stages and a new boss.' },
      { question: 'Is 2010 a confirmed release year?', answer: 'The URL retains the catalog’s year label, but a reliable original version date was not established, so the displayed release year is left blank.' },
    ],
    sources: [
      { label: 'Creetor official Yan Loong Legend collection', href: 'https://store.steampowered.com/app/2615380/12/' },
      { label: 'Flash Museum archived Phenix version notes', href: 'https://flashmuseum.net/game/yan-loong-legend-3-phenix-1dz/' },
    ],
  },
  'yanlong-chuanshuo-3-shuang-yan-flash-2009': {
    summary: 'Yan Loong Legend 3: Double Swallow is a later Creetor Flash-series build featuring Pink Swallow, an equipment system, new super combos and expanded stages.',
    description: [
      'Archived version notes describe Double Swallow as the second edition of the third chapter. Alongside Pink Swallow, it adds equipment, new enemies, new stages and a higher-resolution game screen.',
      'The archive’s 2013 date reflects its own published record and should not automatically be treated as the original Flash release. The existing 2009 URL is preserved for links, but no year is shown until a primary version timeline is available.',
    ],
    howToPlay: [
      'Check the controls and available roster, then test each selected character’s basic combo and special moves. Open the equipment interface before leaving useful items unused.',
      'Move vertically to line up groups and avoid attacks from both sides. Use new super combos when they can hit a boss or a dense wave rather than spending them on a single weak enemy.',
      'Compare equipment effects and keep recovery resources for longer stages. In two-player play, verify both mappings and coordinate item pickups.',
    ],
    tips: ['Review equipment after collecting new items.', 'Do not turn a later archive upload date into an unsupported original release date.'],
    faq: [
      { question: 'What does Double Swallow add?', answer: 'Archived notes list Pink Swallow, new super combos, an equipment system, a larger game resolution, new enemies and new stages.' },
      { question: 'Is the 2009 date confirmed?', answer: 'No reliable primary source for the original version date was found. The old URL remains stable, while the release-year field is intentionally unset.' },
      { question: 'Who created the Yan Loong Legend series?', answer: 'Creetor identifies itself as the developer and publisher of the official series collection.' },
    ],
    sources: [
      { label: 'Creetor official Yan Loong Legend collection', href: 'https://store.steampowered.com/app/2615380/12/' },
      { label: 'Flash Museum archived Double Swallow version notes', href: 'https://flashmuseum.org/yan-loong-legend-3-double-swallow/' },
    ],
  },
  'jin-yong-heroes-2-enhanced-flash-2006': {
    summary: 'Heroes of Jin Yong 2 — Enhanced Edition is Guo Lei’s browser-based martial-arts RPG, published under his pen name Half a Bottle of Vinegar. Explore the jianghu, train skills and make choices that open different events.',
    description: [
      'This is an unofficial fan work inspired by Jin Yong’s novels, not the 1996 DOS game made by Heluo Studio. Progress depends on attributes, learned techniques and decisions made when meeting factions and characters.',
      'The slug retains 2006 from the original game, but a contemporary portal records the Enhanced Edition itself in March 2008. The displayed year now reflects that edition rather than its predecessor.',
    ],
    howToPlay: [
      'Review the starting attributes and choose which combat strengths to develop. Use the mouse-driven interface to travel, talk to characters and select actions during events.',
      'Train useful techniques and keep recovery items before difficult encounters. Some opportunities depend on earlier choices, morality or faction membership, so one route cannot collect everything.',
      'Save before joining a faction or making a major story decision. If a walkthrough mentions another release, confirm that it covers the Enhanced Edition rather than the original Flash build.',
    ],
    tips: ['Treat faction choices as route decisions, not simple upgrades.', 'Use a guide marked for the Enhanced Edition because event conditions can differ.'],
    faq: [
      { question: 'Who made Heroes of Jin Yong 2?', answer: 'Independent developer Guo Lei created it under the name Half a Bottle of Vinegar.' },
      { question: 'Is this the original 1996 Heroes of Jin Yong?', answer: 'No. It is an unofficial Flash fan RPG and is separate from Heluo Studio’s licensed DOS game.' },
      { question: 'Why does the page show 2008 instead of 2006?', answer: '2006 is associated with the earlier Flash game. A contemporary game portal published the Enhanced Edition in March 2008.' },
    ],
    sources: [
      { label: 'Creator profile listing Heroes of Jin Yong 2 and 3', href: 'https://weibo.com/jygame' },
      { label: 'Contemporary Enhanced Edition publication record', href: 'https://www.mhhf.com/game/detail/828' },
    ],
  },
  'jin-yong-heroes-3-flash-2009': {
    summary: 'Heroes of Jin Yong 3 is Guo Lei’s 2009 unofficial Flash martial-arts RPG. Create a character, join a school, learn techniques and form a party while navigating a compact open-ended jianghu.',
    description: [
      'The third game expands character creation, quests, items and companions. Its progression includes cultivation points and a meridian system, so improving health, internal energy and advanced skills involves more than ordinary experience levels.',
      'This fan-made game is distinct from the official 1996 DOS title. Version numbers matter: the creator published guides for builds such as 1.08, while archived distribution posts also document earlier revisions.',
    ],
    howToPlay: [
      'Create the protagonist and read what the opening answers change before assigning attributes. Early choices influence the build, but no single setup is required for every route.',
      'Complete village activities and quests, then decide whether to join a school. Train martial arts and spend cultivation points with the requirements of later techniques in mind.',
      'Recruit companions when party space and conditions allow. Keep multiple saves before monthly tasks, faction decisions or battles that may close another path.',
    ],
    tips: ['Check the loaded version before following a detailed event guide.', 'Plan meridian and cultivation spending around the techniques you want to learn.'],
    faq: [
      { question: 'Who developed Heroes of Jin Yong 3?', answer: 'Guo Lei, known by the pen name Half a Bottle of Vinegar, created the Flash game.' },
      { question: 'What is the meridian system?', answer: 'Leveling can provide cultivation points that are spent to open meridian nodes, improve core stats and meet requirements for some advanced techniques.' },
      { question: 'Is every Heroes of Jin Yong 3 guide compatible?', answer: 'Not necessarily. Public records show several revisions, so confirm the version displayed by the loaded build before following exact event conditions.' },
    ],
    sources: [
      { label: 'Creator’s official guide for version 1.08', href: 'https://blog.sina.cn/dpool/blog/s/blog_3f66060e0100c7cb.html' },
      { label: 'Archived 2009 release and version notes', href: 'https://tiexuedanxin.net/thread-413439-1-1.html' },
    ],
  },
  'magic-tower-flash-2000': {
    summary: 'Magic Tower 1.1 is Fat Mouse Studio’s 2004 expansion of the Chinese Flash strategy RPG. Climb the tower by comparing fixed combat costs and preserving keys, health, attack and defense for later floors.',
    description: [
      'Unlike an action RPG, battles are resolved from fixed statistics when the hero touches an enemy. The puzzle is deciding which monsters to fight, which doors to open and when an upgrade saves more health than it costs to reach.',
      'Fat Mouse Studio released the initial 21-floor Chinese version in 2003 and expanded it to 24 floors through 2004 revisions. Because this catalog entry is specifically version 1.1, the old 2000 slug year has been corrected to 2004 without changing the URL.',
    ],
    howToPlay: [
      'Inspect an enemy’s attack and defense before moving into it. Estimate the health cost, then compare that cost with the keys, gems or equipment available beyond the enemy.',
      'Use yellow, blue and red keys carefully because an unnecessary door can block a later route. Collect attack or defense upgrades when they reduce the cost of several future battles.',
      'Save before spending rare keys or entering a new floor. If progress becomes impossible, return to an earlier save and change the order of fights rather than trying to grind fixed enemies.',
    ],
    tips: ['Treat health and keys as puzzle resources.', 'A small defense increase can be more valuable when it reduces damage from many repeated attacks.'],
    faq: [
      { question: 'Is Magic Tower an action game?', answer: 'No. This version is a fixed-stat strategy RPG in which route planning and resource costs determine most battles.' },
      { question: 'Who made this Chinese Flash version?', answer: 'Fat Mouse Studio created the Chinese Flash adaptation and its expanded revisions.' },
      { question: 'Why is Magic Tower 1.1 dated 2004?', answer: 'The first Fat Mouse Studio version appeared in 2003; version 1.1 belongs to the 2004 revisions that expanded the tower beyond the original 21 floors.' },
    ],
    sources: [
      { label: 'Flash archive record for Fat Mouse Studio’s Magic Tower', href: 'https://flash.homes/flash/5WB8-3BW6-TA04/download' },
      { label: 'Magic Tower release and revision overview', href: 'https://zh.wikipedia.org/wiki/%E9%AD%94%E5%A1%94%E6%B8%B8%E6%88%8F' },
    ],
  },
  'mahjong-academy-arcade-1989': {
    summary: 'Mahjong Academy is a Japanese arcade riichi mahjong entry presented through an emulator. Read the tile controls, build a legal hand and confirm the exact title on the opening screen before using a version-specific guide.',
    description: [
      'The catalog name and 1989 slug are ambiguous. Public arcade records place Mahjong Gakuen: Sotsugyohen in 1988 and its sequel, Mahjong Gakuen 2: Gakuen-chou no Fukushuu, in 1989, so this page does not claim which ROM is loaded without title-screen evidence.',
      'These arcade releases may contain adult-oriented imagery. The page should not be presented as a children’s mahjong tutorial, and the exact content depends on the emulated build.',
    ],
    howToPlay: [
      'Insert a virtual credit and inspect the mahjong-panel mapping. Identify the buttons used to select a discard and to call chi, pon, kan, riichi or ron when those actions are legal.',
      'Build four groups and a pair while watching suit structure, honor tiles and the need for at least one valid yaku. Do not call every available tile, because opening the hand removes some yaku options.',
      'Check the title screen before following character, opponent or progression instructions. Rules and presentation can differ between the 1988 game, the 1989 sequel and later home conversions.',
    ],
    tips: ['Learn the emulator’s mahjong-panel mapping before the first discard.', 'Confirm the exact Japanese subtitle before using a walkthrough.'],
    faq: [
      { question: 'Which Mahjong Academy game is this?', answer: 'The catalog data is not enough to distinguish the 1988 Mahjong Gakuen: Sotsugyohen from its 1989 sequel. Check the loaded title screen for the Japanese subtitle.' },
      { question: 'Does the game use Japanese mahjong rules?', answer: 'The identified arcade series uses Japanese riichi mahjong, but exact rule options should be checked in the loaded build.' },
      { question: 'Is Mahjong Academy suitable for children?', answer: 'Some entries in this arcade series contain adult-oriented imagery, so the page should not be treated as child-focused content.' },
    ],
    sources: [
      { label: 'Arcade board record for Mahjong Gakuen: Sotsugyohen', href: 'https://www.tops-game.jp/products/detail.php?product_id=4419' },
      { label: 'Mahjong Gakuen release distinction', href: 'https://w.atwiki.jp/gcmatome/pages/1800.html' },
    ],
  },
  'doudizhu-html5-2013': {
    summary: 'Dou Dizhu, or Fight the Landlord, is a three-player Chinese climbing card game. One landlord plays against a two-player farmer team, and the first side to empty a hand wins.',
    description: [
      'A standard game uses 54 cards including two jokers. Bidding selects the landlord, who takes the three reserved cards and starts with 20 cards; each farmer holds 17.',
      'Players must follow the current combination with the same type and number of cards at a higher rank, or pass. Bombs and the two-joker rocket are exceptions, but exact bidding and scoring options vary between implementations. The old 2013 date is not backed by a traceable release record, so it is no longer displayed.',
    ],
    howToPlay: [
      'Bid only after checking high cards, jokers, twos and useful combinations. The winning bidder becomes the landlord and receives the three reserved cards.',
      'When leading a trick, choose a legal single, pair, triple or sequence-based combination. When following, play a higher combination of the same structure, use a bomb or rocket when allowed, or pass.',
      'The landlord wins by emptying the 20-card hand first. The farmers share a side, so a farmer may pass to preserve a partner’s lead instead of beating it automatically.',
    ],
    tips: ['Keep track of both jokers and the four twos.', 'As a farmer, judge whether helping your partner is better than taking the lead.'],
    faq: [
      { question: 'How many people play Dou Dizhu?', answer: 'The standard form uses three players: one landlord against two farmers who win or lose as a team.' },
      { question: 'How many cards does the landlord receive?', answer: 'Each player begins with 17 cards and three are reserved. The landlord takes those three cards for a total of 20.' },
      { question: 'Are all Dou Dizhu scoring systems the same?', answer: 'No. Bidding, multipliers, bombs and special rules can vary, so check the options shown by this HTML5 build.' },
    ],
    sources: [{ label: 'Pagat Dou Dizhu rules', href: 'https://www.pagat.com/climbing/doudizhu.html' }],
  },
  'doudizhu-gcoin-html5-2013': {
    summary: 'Dou Dizhu — GCoin Edition is a browser version of the three-player Chinese climbing game. Take the landlord role against two farmers, or cooperate as a farmer to empty your team’s cards first.',
    description: [
      'The card game uses the familiar one-versus-two structure: bidding chooses the landlord, the landlord receives three reserved cards, and play continues with increasingly strong combinations until one hand is empty.',
      'GCoin identifies this site-specific edition and its virtual reward layer; it does not change the basic identity of Dou Dizhu. The public catalog does not establish an original 2013 release, so that year has been removed from displayed metadata. Check the game interface for current reward and scoring behavior.',
    ],
    howToPlay: [
      'Review the hand before bidding. Jokers, twos, bombs and connected combinations can support a landlord bid, but a scattered hand may be safer on the farmer side.',
      'Match the current play with a stronger combination of the same shape, or pass. Use a bomb or the two-joker rocket only when taking control is worth the multiplier or resource cost shown in this build.',
      'As landlord, empty the 20-card hand before either opponent. As a farmer, watch your partner’s remaining card count and avoid breaking a useful lead without a reason.',
    ],
    tips: ['Treat GCoin as the edition’s virtual reward label, not as part of standard Dou Dizhu rules.', 'Check the live interface before assuming rewards have monetary value or can be withdrawn.'],
    faq: [
      { question: 'What is the GCoin Edition?', answer: 'It is POKOPIE’s labeled browser edition of Dou Dizhu with a virtual GCoin reward layer around the card game.' },
      { question: 'Does GCoin change the card rules?', answer: 'The underlying game remains Dou Dizhu. Reward presentation and scoring may differ, so use the loaded interface as the source for edition-specific behavior.' },
      { question: 'Was this version released in 2013?', answer: 'The old URL contains 2013, but no reliable original release record was found. The URL remains stable while the displayed year is left blank.' },
    ],
    sources: [
      { label: 'Pagat Dou Dizhu rules', href: 'https://www.pagat.com/climbing/doudizhu.html' },
      { label: 'GGEMU public GCoin catalog', href: 'https://ggemu.com/en' },
    ],
  },
  'hong-kong-mahjong-html5': {
    summary: 'Hong Kong Mahjong is a four-player draw-and-discard game in which players build a legal hand and score it in fan. This browser version may use its own minimum-fan and payout settings.',
    description: [
      'A common winning structure is four groups and a pair, with groups formed as chows, pungs or kongs. Players can draw from the wall or claim eligible discards, but opening the hand affects which scoring patterns remain available.',
      'Hong Kong mahjong is a family of closely related rules rather than one universal scoring table. Minimum fan, limit hands, flowers and payment rules can vary, so the loaded game’s rule screen takes priority over a general guide.',
    ],
    howToPlay: [
      'On each turn, draw a tile and discard one unless a claim changes the sequence. Organize the hand around four groups and a pair while tracking the minimum fan required by the room.',
      'Claim chow only from the player on the left; pung and kong claims generally use matching tiles and can interrupt turn order. Decide whether exposing a group is worth losing concealed-hand options.',
      'Declare a win only when the hand is structurally complete and meets the configured scoring minimum. Review flowers and payout rules before the first round.',
    ],
    tips: ['Confirm the minimum fan before building the hand.', 'Do not assume a household scoring sheet matches this HTML5 implementation.'],
    faq: [
      { question: 'How many tiles are in a normal Hong Kong Mahjong hand?', answer: 'A player normally holds 13 tiles between turns and completes a standard winning hand with 14, apart from replacement draws associated with kongs or flowers.' },
      { question: 'What is fan?', answer: 'Fan measures qualifying patterns and is used to determine the value of a winning hand under the selected scoring table.' },
      { question: 'Does every Hong Kong Mahjong game use the same minimum fan?', answer: 'No. Table and tournament rules can set different minimums, so check this game’s settings.' },
    ],
    sources: [{ label: 'Hong Kong Mahjong Association rules', href: 'https://www.hkmahjong.org/rules?lang=en' }],
  },
  'sichuan-mahjong-html5': {
    summary: 'Sichuan Mahjong: Xue Zhan Dao Di is a fast four-player variant built around numbered suits, a missing-suit requirement and continued play after the first winner leaves the hand.',
    description: [
      'The widely documented Chengdu-style form uses 108 suited tiles without winds or dragons. Players must eliminate one suit before winning, may pung or kong but not chow, and continue until three players have won or the wall ends.',
      'Rules called “Sichuan Mahjong” still vary. Exchanging three tiles, choosing a missing suit, kong payments, ready-hand penalties and scoring caps depend on the room or implementation, so this page does not promise every regional option.',
    ],
    howToPlay: [
      'If the game uses an exchange phase, choose three same-suit tiles as required. Then select the suit to discard and clear that suit before pursuing a win.',
      'Build a legal hand from the remaining two suits. Pung and kong claims are available in common Sichuan rules, while chow is normally disabled.',
      'After the first player wins in Xue Zhan Dao Di, the remaining players continue. Track which opponents have left and avoid reaching the wall with an unready hand if the build applies ready-hand penalties.',
    ],
    tips: ['Choose the missing suit from tiles that are both sparse and poorly connected.', 'Check whether the current room uses exchange-three and end-of-wall penalties.'],
    faq: [
      { question: 'What does Xue Zhan Dao Di mean in play?', answer: 'The hand continues after the first win; play normally ends after three players have won or the wall is exhausted.' },
      { question: 'Can you chow in Sichuan Mahjong?', answer: 'In the commonly documented Chengdu-style rules, chow is not allowed, while pung and kong are.' },
      { question: 'Does every Sichuan Mahjong game exchange three tiles?', answer: 'No. Exchange-three and related opening procedures depend on the selected regional or room rules.' },
    ],
    sources: [{ label: 'Sichuan Mahjong rules overview', href: 'https://zh.wikipedia.org/wiki/%E5%9B%9B%E5%B7%9D%E9%BA%BB%E5%B0%87' }],
  },
  'taiwan-mahjong-16-tile-html5': {
    summary: 'Taiwanese Mahjong uses 16-tile hands and typically completes a standard win with five groups and a pair. This browser edition should be checked for its exact tai scoring and table options.',
    description: [
      'The larger hand is the clearest difference from common 13-tile variants. A player normally holds 16 tiles between turns and reaches 17 for a standard completed hand, aside from replacement draws.',
      'Taiwanese scoring is measured in tai, but regional and household tables differ. Dealer bonuses, flowers, special hands and minimum requirements must be read from the current implementation rather than imported from Hong Kong or Japanese mahjong.',
    ],
    howToPlay: [
      'Draw and discard while arranging five groups and one pair. Keep the extra group in mind when judging whether a tile is truly isolated.',
      'Claim chows, pungs or kongs only when the move improves the hand enough to justify revealing information. Check the game’s claim buttons and timing prompts before acting.',
      'Before declaring a win, confirm that the 17-tile structure and any configured tai requirement are satisfied. Review flower and dealer scoring at the start of the session.',
    ],
    tips: ['Do not use a 13-tile hand guide without adapting it for the fifth group.', 'Treat the loaded tai table as authoritative for this browser game.'],
    faq: [
      { question: 'Why is Taiwanese Mahjong called 16-tile mahjong?', answer: 'Players normally keep 16 tiles between turns, rather than the 13 used by many other mahjong variants.' },
      { question: 'How many groups make a standard winning hand?', answer: 'A standard Taiwanese 17-tile win normally contains five groups and a pair.' },
      { question: 'Is tai the same as Japanese han or Hong Kong fan?', answer: 'No. They are scoring units from different rule families, and their pattern values and payment tables should not be substituted for one another.' },
    ],
    sources: [
      { label: 'University of Chicago Taiwanese 16-tile rules', href: 'https://mahjong.uchicago.edu/rules.shtml' },
      { label: 'Four Winds Taiwanese rule collection', href: 'https://www.4windsmj.com/kb/rules/taiwanese/rules02.htm' },
    ],
  },
  'chinese-mahjong-html5': {
    summary: 'Chinese Mahjong is a four-player tile game built around drawing, discarding and completing a legal hand. Check this HTML5 build’s scoring screen before treating it as Mahjong Competition Rules.',
    description: [
      'A common hand structure is four groups and a pair, with groups formed from sequences, triplets or quads. Flowers, special hands and the points needed to win depend on the selected rules.',
      'The previous English name, “Chinese Standard Mahjong,” implied a verified implementation of the formal competition rules. That was not supported by the catalog record, so the name is now the more accurate “Chinese Mahjong.” Full Mahjong Competition Rules use 81 scoring elements and an eight-point minimum; only apply those details if the loaded game explicitly identifies that ruleset.',
    ],
    howToPlay: [
      'Read the rules or scoring panel before the first hand. Confirm whether the game uses competition rules, a regional Chinese variant or a simplified house system.',
      'Draw one tile and discard one while building four groups and a pair. Claim a discard only when the rules allow it and when exposing the group helps more than keeping the hand concealed.',
      'Before declaring a win, check both the tile structure and any minimum-score requirement. Do not assume patterns learned from Hong Kong, Sichuan, Taiwanese or Japanese mahjong have the same value here.',
    ],
    tips: ['Identify the scoring system before planning a high-value hand.', 'Use the in-game pattern list because similarly named Chinese variants score differently.'],
    faq: [
      { question: 'Is this Chinese Official Mahjong?', answer: 'That is not established by the catalog data. Use the loaded rules screen to confirm whether it implements Mahjong Competition Rules.' },
      { question: 'What does Mahjong Competition Rules require?', answer: 'The formal competition system uses 81 scoring elements and requires at least eight points for a legal win.' },
      { question: 'Why was “Standard” removed from the English title?', answer: 'The generic HTML5 catalog entry did not prove compliance with the formal competition rules, so the broader title avoids a misleading promise.' },
    ],
    sources: [
      { label: 'Mahjong Competition Rules text', href: 'https://zh.wikisource.org/zh/%E4%B8%AD%E5%9B%BD%E9%BA%BB%E5%B0%86%E7%AB%9E%E8%B5%9B%E8%A7%84%E5%88%99' },
      { label: 'European Mahjong Association MCR rulebook', href: 'https://mahjong-europe.org/portal/images/docs/mcr_ENa5.pdf' },
    ],
  },
  'ra2web-html5-2026': {
    summary: 'RA2WEB is an unofficial browser project inspired by Command & Conquer: Red Alert 2. It should not be presented as an EA release, and some deployments require users to import their own game files.',
    description: [
      'Public projects using the RA2Web name aim to reproduce Red Alert 2-style real-time strategy in a modern browser. Players build a base, manage power and resources, produce units and attack enemy forces.',
      'The catalog does not identify the exact deployed fork or a verified release date. One public OpenRA2 repository says its client is an unofficial reconstruction related to ChronoDivide and instructs users to import original game files. Features such as campaigns, multiplayer, mods and mobile controls must therefore be confirmed in the loaded build.',
    ],
    howToPlay: [
      'Open the player and follow its setup screen. If it requests original Red Alert 2 files, import only files you are entitled to use; the browser project does not grant rights to EA game assets.',
      'In a match, deploy the construction yard, establish power and resource income, then expand production without leaving the base undefended. Scout before committing the main force.',
      'Check the build’s save, multiplayer and control menus directly. A feature listed by another RA2Web or ChronoDivide deployment may not exist in this version.',
    ],
    tips: ['Keep power generation ahead of new structures.', 'Do not assume the browser client includes licensed Red Alert 2 assets or every original campaign.'],
    faq: [
      { question: 'Is RA2WEB an official EA version of Red Alert 2?', answer: 'No. The available public projects describe themselves as unofficial browser efforts and are separate from EA’s original release.' },
      { question: 'Do I need original game files?', answer: 'Some RA2Web deployments require users to import their own Red Alert 2 files. Follow the loaded setup screen and use only files you have the right to use.' },
      { question: 'Does this page guarantee multiplayer or campaign support?', answer: 'No. The exact deployed fork is not established by the catalog record, so available modes must be checked inside the player.' },
    ],
    sources: [
      { label: 'OpenRA2 RA2Web project and disclaimer', href: 'https://github.com/OpenRA2/RA2Web' },
      { label: 'RA2WEB public legal statement', href: 'https://www.ra2web.com/' },
    ],
  },
  'bfcm-2026-skate-html5-2026': {
    reviewedAt: '2026-12-18',
    summary: 'BFCM 2026 Skate is the browser skateboarding game Shopify built for Black Friday Cyber Monday 2026. You steer a cel-shaded robot skater around a seaside skatepark, chain tricks for points and work through eight quests and eight challenges.',
    description: [
      'The official build is a three-dimensional cel-shaded skatepark on a seaside course, made with three.js, react-three-fiber, a WebGPU renderer and Rapier physics. It runs in the browser with a download under 20 MB, so the game starts without an install.',
      'The controls stay simple on purpose: WASD moves the skater and Space jumps. While you are in the air the game draws the landing trajectory, lands the trick for you and keeps the score running, so the skill sits in the approach rather than in a button combo.',
      'Black Friday live data surrounds the course. Billboards show the event globe with orders, items sold, unique shoppers and the distance covered by players, and players from more than 170 countries shared the same park over the event weekend.',
      'Progression runs through eight quests and eight challenges, including collecting the B-F-C-M letters and delivering a package, with a private-room option that relays player positions over WebTransport. The catalog copy for this entry describes a simplified side-scrolling variant instead, so check the build that loads here before expecting the full feature set.',
    ],
    howToPlay: [
      'Open the player, click inside the game so the keyboard goes to the canvas, then roll with WASD and jump with Space.',
      'Watch the trajectory line that appears during a jump: it shows the landing spot, and the game completes the landing and the trick once you release the controls.',
      'Ride the course to pick up the B-F-C-M letters and to find the package delivery quest, then open the objective list to see which challenges are still open.',
      'If you want to skate with friends, use the private-room option in the menus of the build you loaded. Feature lists from other BFCM skate builds may not match this one.',
    ],
    tips: [
      'Click inside the game once it loads, otherwise the keyboard input stays with the page and the skater does not move.',
      'Line up ramps and rails before the jump. The game lands and performs the trick for you, so a clean approach is worth more than a late button press.',
      'Reset the skater when it ends up against a wall. The physics runs continuously, and a stuck position is easier to clear than to push out of.',
    ],
    faq: [
      { question: 'Is BFCM 2026 Skate free to play?', answer: 'Yes. The official build runs in the browser and needs no install or download, and you can start it from this page or from the official BFCM skate link.' },
      { question: 'What are the controls in BFCM 2026 Skate?', answer: 'WASD moves the skater and Space jumps. The official build has no separate trick button: it draws the landing trajectory and plays the trick when you land.' },
      { question: 'Does BFCM 2026 Skate have quests and challenges?', answer: 'The official build carries eight quests and eight challenges, among them collecting the B-F-C-M letters and delivering a package. Tricks earn the points that fill the objective list.' },
      { question: 'Can I play BFCM 2026 Skate with other people?', answer: 'The official build offers a private room so you can skate with friends, with positions relayed over WebTransport. Availability depends on the build that loads here, so check the menus of the version you opened.' },
      { question: 'Is this the same game as the one on bfcm.shop?', answer: 'It is the same event title, but the catalog copy for this entry describes a simplified side-scrolling variant with push and grab buttons. Treat the build that loads in the player as the source of truth for controls and modes.' },
    ],
    sources: [
      { label: 'Shopify Engineering: Inside Shopify’s 2026 BFCM skate game', href: 'https://shopify.engineering/bfcm-skate-game' },
      { label: 'Official BFCM 2026 skate game by Shopify', href: 'https://bfcm.shop/skate' },
    ],
  },
  'age-of-empires-ii-dos-1999': {
    reviewedAt: '2026-12-19',
    summary: 'Age of Empires II is Ensemble Studios’ 1999 real-time strategy game. Settle a village, gather food, wood, gold and stone, push your civilisation from the Dark Age to the Imperial Age, and decide who is still standing when the last enemy falls.',
    description: [
      'A real-time strategy game never waits for you. Your villagers keep working while you decide what to build, where to send them and which scout to leave the town for, and every order you give takes attention you do not have.',
      'Four resources decide every game. Food keeps the population fed, wood and stone cover the settlement, and gold pays for the advanced units and the technologies that open the next age. The Town Center is both the centre of the economy and the place where you research those technologies, so the building you ignore first is the one that slows everything else down.',
      'Every age widens the roster. Infantry holds the line, archers soften it from behind, cavalry trades hit points for speed, and siege engines break the walls that stop an early rush. Scouting early is worth more than an early army, because a player who knows where you are can raid the villagers you cannot afford to replace.',
      'The catalog entry behind this page lists the 1999 DOS release, while the build that plays here is the upstream DOS build of that release. The entry is marked as a single-player title, so treat the network play of the retail game as something to confirm in the current player rather than something to plan around. The Definitive Edition, the modern release of the same game, is where to look for the current feature set: more than forty civilizations, three official expansions, a scenario editor and online multiplayer.',
    ],
    howToPlay: [
      'Open the player and click inside the game so the mouse reaches the window. A real-time strategy game is driven by the cursor, and the world keeps moving while you read the unit buttons.',
      'Start with the villagers you already have. Put them on food first, then on wood, and pull them onto the Town Center as soon as you can afford it, because every technology you research opens the next age.',
      'Send one scout to the map edges before you build a second military building. Finding the enemy gold and stone early decides the game, and finding them late usually costs you the game.',
      'Advance an age only when your economy can pay for what it unlocks. A fast age with an empty treasury loses to a slow age with a full one.',
    ],
    tips: [
      'Keep the Town Center and the villagers working under it out of harm’s way early. A raid that kills three villagers costs more than the army that won the fight.',
      'Do not build every house you can afford. Population support is a running cost, and the gold spent on houses is gold missing from the army.',
      'Treat the age-up as a decision rather than a schedule. The units an age gives you are worth little if the resources to pay for them are already spent.',
    ],
    faq: [
      { question: 'How do I play Age of Empires II in the browser?', answer: 'Open the player above and click inside the game so the mouse is captured. The build in this page is the upstream DOS build, so read the on-screen buttons for the exact controls instead of assuming they match the retail release.' },
      { question: 'What are the resources in Age of Empires II?', answer: 'Four: food, wood, gold and stone. Food feeds the villagers, wood and stone build the settlement, and gold buys the advanced units and the technologies that advance your civilisation.' },
      { question: 'How many ages are there in Age of Empires II?', answer: 'Four. The game runs from the Dark Age to the Imperial Age, and your Town Center researches the upgrades that carry you between them.' },
      { question: 'Can I play against other people?', answer: 'This catalog entry is marked as a single-player title, so the browser build is not advertised with multiplayer. The retail game supported network play and the Definitive Edition supports online multiplayer, so check the current player menu before you plan a multiplayer session.' },
      { question: 'Is this the Definitive Edition?', answer: 'No. The entry behind this page is the 1999 DOS release by Ensemble Studios. The Definitive Edition is the modern release of the same game, with more than forty civilizations, three official expansions, a scenario editor and online multiplayer.' },
    ],
    sources: [
      { label: 'Steam: Age of Empires II: Definitive Edition', href: 'https://store.steampowered.com/app/813780/Age_of_Empires_II_Definitive_Edition/' },
      { label: 'Microsoft: Age of Empires II: Definitive Edition expansions', href: 'https://www.ageofempires.com/age-of-empires-ii-de-expansions/' },
    ],
  },
  'plants-vs-zombies-hybrid-html5-2024': {
    reviewedAt: '2026-12-19',
    summary: 'Plants vs. Zombies Hybrid Edition is a fan-made browser mod of PopCap’s tower defence classic. Every hybrid plant fuses the abilities of two or more original plants, and the mod adds new zombie types, rebalanced levels and an HTML5 build you open without an install.',
    description: [
      'The original is easy to place: PopCap’s Plants vs. Zombies arrived in 2009 and put peashooters, cherry bombs and a lawn between you and the zombies. You collect sun, plant your defenders on a grid of squares and stop each wave before it reaches your house. The official listing of that release, Plants vs. Zombies GOTY Edition, is a single-player strategy game from PopCap Games and Electronic Arts.',
      'The mod keeps that loop and changes the roster. A hybrid plant combines two or more original plants into one card, so a single seed packet can attack and support at the same time. The catalog entry also lists new zombie types and levels whose balance was readjusted, which means the waves no longer follow the difficulty curve of the 2009 original.',
      'The catalog lists this entry as a 2024 HTML5 title by 潜艇伟伟迷, in the strategy and casual categories, and marks it as a single-player game. The upstream description calls it a fan-made mod, and that is what it is: it is not a PopCap or Electronic Arts release, and the Steam and EA listings of the original do not cover it.',
      'The catalog also lists the game language as 简体中文 only. The interface of the game stays in Simplified Chinese whatever language the page around it uses, and the browser player is what decides how it starts. Treat the plant names and the on-screen buttons in the player as the source of truth for this build.',
    ],
    howToPlay: [
      'Collect sun. It falls from the sky and the sun plants produce it, and every hybrid card is paid for with it.',
      'Pick a seed packet, then click the tile of the lawn grid where the plant goes. Some hybrids are used instantly, and the shovel clears a tile you want to reuse.',
      'Spend the early sun on hybrid sunflowers and cheap defensive hybrids. The economy of the mod depends on the hybrids you plant first.',
      'In the middle waves, mix the hybrids that hit a whole lane with the ones that slow the zombies down, and use the wall-like hybrids to hold the lanes that the rest of your plants cover.',
      'Keep the instant-kill and area-control hybrids for the boss lanes, and use plant food when a wave turns into a race.',
    ],
    tips: [
      'Sun decides the game. A hybrid that costs more than you can pay for is a card you cannot use.',
      'Do not spend everything in the first minutes. The early hybrids are what pays for the middle ones.',
      'Save the instant-kill hybrids for the boss lane. Using them early changes nothing except your options later.',
    ],
    faq: [
      { question: 'Is this the original Plants vs. Zombies?', answer: 'No. The original is PopCap and EA’s Plants vs. Zombies from 2009, sold today as the Plants vs. Zombies GOTY Edition. This page is the fan-made hybrid mod that adds hybrid plants, new zombie types and rebalanced levels.' },
      { question: 'What is a hybrid plant?', answer: 'A plant that combines the abilities of two or more original plants in a single card. That is the main change of the mod: one card can attack and support at the same time.' },
      { question: 'Do I have to download anything?', answer: 'The catalog lists this entry as an HTML5 browser build, so the game is played from the player on this page. Open it and start the game there.' },
      { question: 'Which language is the game in?', answer: 'The catalog lists 简体中文 only, so the game interface stays in Simplified Chinese even on the English or Traditional Chinese pages of this site.' },
      { question: 'Can I play with other people?', answer: 'The catalog entry is marked as a single-player game with one player, so the browser build is not advertised with multiplayer. Check the current player menu before you plan a session with friends.' },
    ],
    sources: [
      { label: 'Steam: Plants vs. Zombies GOTY Edition', href: 'https://store.steampowered.com/app/3590/' },
      { label: 'EA: Plants vs. Zombies official page', href: 'https://www.ea.com/games/plants-vs-zombies' },
      { label: 'Upstream catalog: 植物大战僵尸杂交版', href: 'https://ggemu.com/en/game/6b2146d5c7fb0ec5f6155c8f' },
    ],
  },
  'mario-in-the-multiverse-n64-2024': {
    reviewedAt: '2026-12-20',
    summary: 'Mario in the Multiverse is a 2024 Super Mario 64 hack for the Nintendo 64, with fifteen worlds and sixteen new abilities.',
    description: [
      'The catalog lists this entry as a 2024 Nintendo 64 platformer by an unnamed developer, which is a thin way to describe it. The game is a ROM hack of Super Mario 64, built by the community under the name Rovertronic and released in December 2024. It is a patch that needs the original cartridge, so the browser player here emulates the hack rather than a Nintendo 64 release.',
      'The story gives the hub a reason to exist. Professor E. Gadd built a machine that looks into other dimensions, it malfunctions, and Mario is pulled through fifteen worlds on his way to the Centrum Omnium, where the god Atreus waits, while Bowser goes looking for a universe where Princess Peach is fond of him.',
      'The fifteen worlds borrow from other games: a Kirby stage, a SpongeBob stage, stages built on Rayman, Crash Bandicoot, Pokémon, Doom and Borderlands sit next to the Metaxy Isles hub. The hack keeps 123 Power Stars, 16 abilities and 16 paintings, and the abilities gate the stages the way a metroidvania gates a map.',
      'The rules of Super Mario 64 are changed in small ways. There is no life counter, a death costs five coins, the water stages get their own oxygen meter, and checkpoints, star pieces, star switches and a shop currency replace part of the original collecting.',
    ],
    howToPlay: [
      'Open the player controls and test the stick, the jump button, the punch button and the camera buttons before you move Mario out of the hub.',
      'Look for the paintings. Each one opens a world, and the stars of a world are the reason to come back to it after you have the abilities of the other worlds.',
      'Treat the new abilities as keys. The Bubble Hat glides, the Shock Rocket fires coins, and the Hammer and the Katana open routes that stay closed without them.',
      'Watch the oxygen meter in the water stages, and pick up the star pieces and the red and blue coins, because the shop spends the coins of the stage on the things that make the later stars easier.',
      'Collect the star pieces of a world before you chase its last star, because the pieces open the doors that the later stages need.',
    ],
    tips: [
      'The abilities come from the worlds you have already cleared, so a stage that looks closed is usually waiting for one of them.',
      'There is no life counter to protect, so a fall costs coins rather than the run. That makes the difficult stars worth attempting early.',
      'The camera buttons are the ones of the original game, so keep the jump button and the punch button on the same fingers as before.',
    ],
    faq: [
      { question: 'Is Mario in the Multiverse an official Nintendo game?', answer: 'No. It is a community ROM hack of Super Mario 64, released in December 2024, and it is a patch that has to be applied to the original Nintendo 64 cartridge.' },
      { question: 'How many worlds does the hack have?', answer: 'Fifteen, each built on another game, next to the Metaxy Isles hub, with 123 Power Stars, 16 abilities and 16 paintings.' },
      { question: 'Can I play it with other people?', answer: 'The hack was made as a single-player game. A separate community port adapts it for SM64CoopDX with online play, and that port is not the build this page runs.' },
      { question: 'Does the Mario in the Multiverse hack need the original cartridge?', answer: 'The hack itself is distributed as a patch that needs the original Super Mario 64 cartridge. The player on this page runs the hack in the browser, so no console and no cartridge are needed here.' },
      { question: 'Is it the same as Super Mario 64?', answer: 'No. It is built on the engine of Super Mario 64 and keeps its movement and its camera, but it changes the worlds, the story, the abilities and the rules about coins and lives.' },
    ],
    sources: [
      { label: 'ROM Hacking: Mario in the Multiverse', href: 'https://romhacking.com/hack/mario-in-the-multiverse' },
      { label: 'GitHub: Rovertronic Mario-in-the-Multiverse', href: 'https://github.com/rovertronic/Mario-in-the-Multiverse' },
      { label: 'Upstream catalog: Mario in The Multiverse', href: 'https://ggemu.com/en/game/6a09f856974f6926e45304c1' },
    ],
  },
  'super-mario-bros-4-the-undiscovered-zones-v2-nes-2017': {
    reviewedAt: '2026-12-20',
    summary: 'Super Mario Bros. 4: The Undiscovered Zones V2 is a 2017 Super Mario Bros. hack for the NES, with seven new worlds.',
    description: [
      'The catalog lists this entry as a 2017 Famicom platformer with an unnamed developer. What it is: Szemigi released Super Mario Bros. 4: The Undiscovered Zones in September 2017 as a complete hack of the original Super Mario Bros., and this build is the V2 update that Jeansowaty made with the permission of the original author, edited with the GreatEd editor of ALXR.',
      'A complete hack means the whole game is new material on the engine of the 1985 original. The familiar goombas, pipes and flagpoles are there, but the stages, the world structure and the hidden routes are the work of the hack. The V2 patch adds seven worlds, and the last one stays locked until the earlier ones are finished.',
      'The V2 patch changes the look of the game as much as the level design. It makes the backgrounds of the worlds more uniform and closer to Super Mario Bros. and Super Mario Bros. 2, turns the underwater stages that reminded players of World 9 into stages with other settings, and adds a custom stage 5-3 by Jeansowaty.',
      'The later revisions of the patch, which the catalog record does not name, restore the coin rooms of the original hack, replace some of the green Spinies with the Shy Guys of Super Mario Bros. 2, and correct the spacing between the castles, the flagpoles and the staircases. The player on this page runs the build that the catalog record points at.',
    ],
    howToPlay: [
      'Test the controls first. The D-pad moves, the A button jumps, the B button runs and throws a fireball, and SELECT and START open the status line and the pause screen.',
      'Work one world at a time and note the pipes and the hidden blocks on the way, because a complete hack hides much of its material in the same places the original does.',
      'Expect the water stages to be the hard part of a world. In V2 many of them were rebuilt into other settings, so a stage you remember from the original hack may not exist in this order any more.',
      'Collect the coins of a stage instead of rushing for the flag, because the later revisions of the patch use the coin rooms of the earlier hack.',
      'Use the flagpole to finish a stage, and then look for the stage or the warp that a complete hack usually hides next to the exit.',
    ],
    tips: [
      'The stages of a world do not follow the difficulty of the original game, so a first stage can be harder than the last one.',
      'Keep a fire flower when you can, because the fireballs clear the enemies that the walking Mario only jumps over.',
      'Save a separate run for the hidden stages. A complete hack spends most of its secrets on the stages you do not meet on the first pass.',
    ],
    faq: [
      { question: 'Is this an official Nintendo game?', answer: 'No. It is a community ROM hack of the 1985 Super Mario Bros. made for the NES, and the browser player needs the patch rather than a cartridge.' },
      { question: 'Who made it?', answer: 'Szemigi made the original hack in September 2017, and Jeansowaty made the V2 update with his permission, using the GreatEd editor of ALXR.' },
      { question: 'How many worlds does the patch have?', answer: 'Seven, and the last world only opens when the earlier ones are finished.' },
      { question: 'What does the V2 update change?', answer: 'It makes the backgrounds of the worlds more uniform, moves the underwater stages into other settings, and adds a custom stage 5-3. Later revisions also restored the coin rooms and corrected the spacing between the castles and the flagpoles.' },
      { question: 'Is this the same as a Nintendo game called Super Mario Bros. 4?', answer: 'There was no Nintendo release with that name. The title belongs to the hack, which reuses the engine and the characters of the 1985 original.' },
    ],
    sources: [
      { label: 'ROM Hacking: Super Mario Bros. 4 The Undiscovered Zones V2', href: 'https://www.romhacking.net/hacks/5068' },
      { label: 'ROM Hacking: Super Mario Bros. 4 The Undiscovered Zones', href: 'https://www.romhacking.net/hacks/3658/' },
      { label: 'Upstream catalog: Super Mario Bros. 4 The Undiscovered Zones V2', href: 'https://ggemu.com/en/game/6a09fb7c974f6926e453057f' },
    ],
  },
  'yu-gi-oh-duel-monsters-gb-1998': {
    reviewedAt: '2026-12-20',
    summary: 'Yu-Gi-Oh! Duel Monsters is a 1998 Konami card game for the Game Boy, with a top-down world and turn-based duels.',
    description: [
      'The catalog describes this entry as an action game with platforming stages and card battles. The documented game is different: Yu-Gi-Oh! Duel Monsters is a card duel game. You move from screen to screen through a top-down world, walk up to a rival, and the game switches to a turn-based duel.',
      'Konami released the game in Japan on 16 December 1998, in Japanese only, and it was one of the last titles made for the original Game Boy. It sold about a million copies in its first week, and Konami included it in the Yu-Gi-Oh! Early Days Collection of 2025, which brought the first English translation of it.',
      'The rules are those of the Duelist Kingdom and not of the trading card game as it is played today. A deck holds forty cards, the hand holds five, the field holds five monsters, and the life points start at eight thousand. There are no traps, no levels, no attributes and no monster effects; a Magic Card resolves the moment you select it, so there is no back row, and no monster needs a tribute.',
      'The campaign runs in five turns, and the gate is repetition rather than difficulty: every rival has to be beaten five times before the next turn opens. Turn one is the boat to the Duelist Kingdom, turn two holds the duelists of the kingdom, and turns three to five take place at the wall of Egypt against Shimon Muran, Pegasus and finally Yami Yugi. A victory drops a card, and every tenth win against the same rival drops a bonus card.',
      'Two players can link the Game Boys. The link cable carries a duel with decks you may edit before the match, a trade where the cards you win change hands, and a record of the link battles. The cartridge also runs with extra colour and sound on a Super Game Boy.',
    ],
    howToPlay: [
      'Turn the console so that the screen sits in front of you, use the D-pad to walk from one screen to the next, and walk into a rival to start the duel.',
      'Build the field first. Summon a monster every turn, and remember that you may play one card per turn and that the turn ends by itself once every monster has acted.',
      'Compare the attack and the defence of the two monsters before you declare a battle, because the loser of a battle leaves the field and the points it gave follow its attack.',
      'Fuse two monsters when the field gives you a better one, and read the field card of the stage first, because the ground changes what a duel is worth.',
      'Keep the Magic Cards for a turn when the field is thin, and use the password of a rival only once you have beaten it the number of times the game asks for.',
    ],
    tips: [
      'The CPU rarely plays a Magic Card and never fuses, so it is easier to outbuild it than to outspell it.',
      'There is no back row in this game, so a Magic Card resolves the moment you select it. Select it when you mean it.',
      'The initial deck is thirty-three random monsters and seven fixed Magic Cards, so two runs of the same save start with different monsters. Trade over the link cable to fill the gaps.',
    ],
    faq: [
      { question: 'Is this a platform game?', answer: 'No. The upstream record of this catalog describes side-scrolling platforming, but the documented 1998 game is a card duel game with a top-down world, and its duels are turn-based.' },
      { question: 'Is it the same as the Yu-Gi-Oh! trading card game?', answer: 'It uses the characters and the monsters of the franchise, but it follows the early Duel Monsters rules: no traps, no levels, no attributes, no monster effects and no tributes.' },
      { question: 'Can I play against another person?', answer: 'Yes, with a second Game Boy and a link cable. The link mode carries duels with editable decks, card trades and a record of the matches.' },
      { question: 'Was this game released outside Japan?', answer: 'Not at the time. Konami released it in Japan in December 1998 and included it in the Yu-Gi-Oh! Early Days Collection of 2025, which was the first release with an English translation.' },
      { question: 'How do I move on to the next turn?', answer: 'Every rival has to be defeated five times. The next turn opens when the counter of the last rival you beat reaches five.' },
    ],
    sources: [
      { label: 'Yugipedia: Yu-Gi-Oh! Duel Monsters (video game)', href: 'https://yugipedia.com/wiki/Yu-Gi-Oh!_Duel_Monsters_(video_game)' },
      { label: 'Wikipedia: List of Yu-Gi-Oh! video games', href: 'https://en.wikipedia.org/wiki/List_of_Yu-Gi-Oh!_video_games' },
      { label: 'Upstream catalog: Yu-Gi-Oh! Duel Monsters', href: 'https://ggemu.com/en/game/69d19947eb21396d61959c03' },
    ],
  },
  'yu-gi-oh-duel-monsters-iii-tri-holy-god-advent-gb-2000': {
    reviewedAt: '2026-12-20',
    summary: 'Yu-Gi-Oh! Duel Monsters III is a 2000 Game Boy Color card game, released in English as Yu-Gi-Oh! Dark Duel Stories.',
    description: [
      'The upstream record calls this entry a real-time action game. The documented game is a turn-based duel game: you move through a world of screens, challenge the duelists on the route, and fight card duels with a deck of forty cards, five in the hand and five monsters on the field.',
      'Konami released the game in Japan on 13 July 2000 for the Game Boy Color, and it was the first Yu-Gi-Oh! game ever to be released in English, as Yu-Gi-Oh! Dark Duel Stories in North America in March 2002, in Europe in November 2002 and in Australia in May 2003. It sold 726,518 copies in Japan, the fourth best selling Game Boy Color game there, and it is part of the Yu-Gi-Oh! Early Days Collection of 2025.',
      'The deck follows the rules of the Duel Masters of the manga rather than the trading card game of today. Magic Cards resolve the moment you select them, there is no back row, and no monster needs a tribute, so the decisions of a duel are about what you put on the field and when you commit to an attack.',
      'The Monster Card Part system is what makes the collection of this game its own. Cards carry parts, and two parts can be combined into a monster card that belongs to you alone, which is where the roster of the game gets far larger than the number of cards in the set. The game also takes password entries for the cards of the trading card game.',
      'Two Game Boys can be linked for a duel and for a trade. The trade moves the cards you win between the two consoles, and it is the only way to complete a collection that spans several copies of the game.',
    ],
    howToPlay: [
      'Walk the world with the D-pad and step into a rival to start the duel. The link cable is used from the same menu, so check it before you leave the world.',
      'Summon one monster each turn, and read the attack and the defence of both sides before you declare the battle, because the loser of a battle leaves the field.',
      'Resolve a Magic Card the moment you select it. Decide the turn first and open the hand afterwards, because there is no back row to fall back on.',
      'Combine two card parts to build a monster of your own, and name it before it goes into the deck.',
      'Enter a password only when you have the card it belongs to. The password unlocks the card in the collection, not in a duel.',
    ],
    tips: [
      'The card you win in a duel is the card you need for the collection, so the road and the duel are the same progress.',
      'Save before you trade over the link cable. A trade moves real cards between the two consoles.',
      'The monsters of this game carry the older rules, so an effect that does nothing in the trading card game is not broken here. Read the text of the card.',
    ],
    faq: [
      { question: 'Is this a real-time action game?', answer: 'No. The upstream record of this catalog describes a real-time format, but the documented 2000 game is turn-based, and its duels follow the rules of the Duel Masters of the manga.' },
      { question: 'What is Yu-Gi-Oh! Dark Duel Stories?', answer: 'It is the English release of this game. It was the first Yu-Gi-Oh! game released outside Japan, in March 2002 in North America.' },
      { question: 'What does the Monster Card Part system do?', answer: 'It lets you combine two card parts into a monster card of your own, which is where the large number of monsters in this game comes from.' },
      { question: 'Can I trade cards with another player?', answer: 'Yes, the trade needs a second Game Boy and a link cable. The trade moves the cards between the two consoles.' },
      { question: 'Does the game follow the rules of the trading card game?', answer: 'No. It uses the rules of the Duel Masters, with Magic Cards resolved on the spot, no back row and no tributes.' },
    ],
    sources: [
      { label: 'MobyGames: Yu-Gi-Oh! Dark Duel Stories', href: 'https://www.mobygames.com/game/11946' },
      { label: 'Wikipedia: List of Yu-Gi-Oh! video games', href: 'https://en.wikipedia.org/wiki/List_of_Yu-Gi-Oh!_video_games' },
      { label: 'Upstream catalog: Yu-Gi-Oh! Duel Monsters III', href: 'https://ggemu.com/en/game/69d19955eb21396d61959c4b' },
    ],
  },
  'yu-gi-oh-monster-capsule-gb-gb-1998': {
    reviewedAt: '2026-12-20',
    summary: 'Yu-Gi-Oh! Monster Capsule GB is a 2000 Konami strategy RPG for the Game Boy Color, fought with two ten-sided dice.',
    description: [
      'The catalog describes this entry as an action game in which you move a monster around a top-down field, and it gives the wrong year as well. The documented game is a turn-based strategy role-playing game that uses the Capsule Monster Chess of the manga, and Konami released it in Japan on 13 April 2000, not in 1998.',
      'The battles are fought on a grid with two ten-sided dice. Every action rolls the dice and adds the terrain and the elemental advantage of the monster you send, so the numbers decide the fight rather than the reflexes. A monster that loses a battle can be destroyed for good, which makes every roll a real decision.',
      'The story follows the manga after the arc in which the Millennium Ring takes Seto Kaiba. Kaiba has sealed Yugi’s friends into figurines and calls Yugi to his Duel Tower for a Monster World tournament, and the game is the climb through five floors, each led by a Dark Master: Mokuba Kaiba, Weevil Underwood, Rex Raptor, Mai Valentine and finally Kaiba himself.',
      'Capsules can be bred, and a bred monster evolves into a stronger one, so the collection of the game grows by choice as well as by victory. The monsters carry their own stats and their own reach, and a fight is often decided by whether you send the one that can reach the other at all.',
      'The game came out in Japan only, and it also appeared as a download for the Nintendo Power service on 1 February 2001. Konami gave it its first release outside Japan in the Yu-Gi-Oh! Early Days Collection of 2025, and the catalog record points at the Game Boy build, which also runs on a Game Boy Color.',
    ],
    howToPlay: [
      'Move with the D-pad through the floors of the tower and take on the Dark Masters in order, because each floor opens the next one.',
      'Send a monster that can reach the enemy. The range of a monster decides what it can hit, and the terrain of the square changes the roll.',
      'Read the dice before you commit. The two ten-sided dice, the terrain and the element of the monster decide the outcome, and a good roll against a weak monster can save a risky one.',
      'Keep a second monster ready. A monster that loses a battle can be destroyed for good, and a floor with a Dark Master is not the place to find that out.',
      'Breed the capsules when you have the parents for it, because a bred monster is stronger than the two that made it.',
    ],
    tips: [
      'The reach of a monster matters more than its attack. A strong monster that cannot reach the enemy is a liability.',
      'Two monsters of the same element do not help each other. The terrain and the element decide the roll, so send the one that fits the ground.',
      'The Dark Master of a floor is the hardest fight of the game. Arrive with a full team and with the team you trust.',
    ],
    faq: [
      { question: 'Is the year in the catalog record right?', answer: 'No. Konami released Yu-Gi-Oh! Monster Capsule GB in Japan on 13 April 2000. The 1998 date of the record belongs to the Game Boy game that came out first.' },
      { question: 'Do you control a monster directly in battle?', answer: 'No. The battles are turn-based and are decided by two ten-sided dice, the terrain of the grid and the element of the monster you send.' },
      { question: 'Can you lose a monster for good?', answer: 'Yes. A monster that is destroyed in a battle is gone, so the order in which you fight matters.' },
      { question: 'Was the game released outside Japan?', answer: 'Not at first. It came out in Japan in April 2000 and as a Nintendo Power download in February 2001, and Konami released it in English for the first time in the Yu-Gi-Oh! Early Days Collection of 2025.' },
      { question: 'Is this a card game?', answer: 'Not in the way the other Yu-Gi-Oh! games are. It uses the Capsule Monster Chess of the manga, so a battle is a grid fight with dice rather than a duel with a deck.' },
    ],
    sources: [
      { label: 'GameFAQs: Yu-Gi-Oh! Monster Capsule GB', href: 'https://gamefaqs.gamespot.com/gbc/577105-yu-gi-oh-monster-capsule-gb' },
      { label: 'Wikipedia: List of Yu-Gi-Oh! video games', href: 'https://en.wikipedia.org/wiki/List_of_Yu-Gi-Oh!_video_games' },
      { label: 'Upstream catalog: Yu-Gi-Oh! Monster Capsule GB', href: 'https://ggemu.com/en/game/69d19959eb21396d61959c63' },
    ],
  },
  'yu-gi-oh-duel-monsters-4-battle-of-great-duelist-kaiba-deck-gb-2000': {
    reviewedAt: '2026-12-20',
    summary: 'Yu-Gi-Oh! Duel Monsters 4 Kaiba Deck is a 2000 Game Boy Color card game, the only version that can play Obelisk the Tormentor.',
    description: [
      'Konami released Duel Monsters 4 in Japan on 7 December 2000 in three versions at the same time: the Yugi Deck, the Kaiba Deck and the Jounouchi Deck. Each version carries its own set of about nine hundred cards and its own roster of duelists, so the three games share a rulebook and nothing else.',
      'The Kaiba Deck is the machine and dragon version. Its card pool is built around Seto Kaiba, and Obelisk the Tormentor, one of the three God Cards, is the card that this version alone can play.',
      'The God Cards are the reason the three versions are separate games. Slifer the Sky Dragon can only be used in the Yugi Deck, Obelisk the Tormentor only in the Kaiba Deck, and The Winged Dragon of Ra only in the Jounouchi Deck. Each of them has to be won in another version and traded over, and Obelisk is won by defeating Yami Bakura in the Jounouchi Deck version, so a player with only this cartridge cannot get it alone.',
      'The duels follow the early Duel Masters rules of the manga. A deck holds forty cards, the field holds five monsters, the life points start at eight thousand, a Magic Card resolves the moment you choose it, and no monster needs a tribute.',
      'The catalog record lists the game as a Game Boy title from 2000, which matches the Japanese release of the Game Boy Color cartridge. The English translation of the three versions came with the Yu-Gi-Oh! Early Days Collection of 2025.',
    ],
    howToPlay: [
      'Walk the world of this version and pick a duel. Each duel is fought on the field of a turn-based battle with your own deck of forty cards.',
      'Summon a low monster early to hold the field, and keep it there. A tribute costs you a monster, so the monsters you keep are the ones that pay for the large ones.',
      'Read the card your opponent sets face down, and decide whether to bait it out before you commit to your strongest monster.',
      'Check the attack and the defence of the two monsters before you declare the battle, and watch the life points of both sides, because a duel here is often decided by a single point.',
      'Use the password of a rival to unlock the card it gives, and use the link cable to trade the God Card you win in another version into this one.',
    ],
    tips: [
      'The machine and dragon monsters of this version are slow but they hit hard, so build the field before you attack.',
      'A Dark Stage rival has to be beaten several times before the next stage opens. The passwords of these opponents are worth writing down.',
      'Save before a trade. The cards move between the two cartridges, and a trade cannot be taken back.',
    ],
    faq: [
      { question: 'What separates the three versions?', answer: 'Each of them holds its own set of about nine hundred cards, its own duelists and its own God Card. The Kaiba Deck plays Obelisk the Tormentor and is built around machines and dragons.' },
      { question: 'How do I get Obelisk the Tormentor?', answer: 'Not from this version alone. It has to be won by defeating Yami Bakura in the Jounouchi Deck version and traded to a Kaiba Deck cartridge over the link cable.' },
      { question: 'Are the rules the same as in the trading card game?', answer: 'No. This is the Duel Masters of the manga: no traps, no levels, no attributes, no monster effects and no tributes.' },
      { question: 'Can I play with another person?', answer: 'Yes, with a second Game Boy Color and a link cable, for a duel and for a trade.' },
      { question: 'Is this the English release?', answer: 'The catalog record points at the Japanese release of 2000. Konami published an English translation of the three versions in the Yu-Gi-Oh! Early Days Collection of 2025.' },
    ],
    sources: [
      { label: 'Konami Fandom: Yu-Gi-Oh! Duel Monsters 4', href: 'https://konami.fandom.com/wiki/Yu-Gi-Oh!_Duel_Monsters_4' },
      { label: 'Wikipedia: List of Yu-Gi-Oh! video games', href: 'https://en.wikipedia.org/wiki/List_of_Yu-Gi-Oh!_video_games' },
      { label: 'Upstream catalog: Yu-Gi-Oh! Duel Monsters 4 Kaiba Deck', href: 'https://ggemu.com/en/game/69d19957eb21396d61959c57' },
    ],
  },
  'yu-gi-oh-duel-monsters-4-battle-of-great-duelist-yugi-deck-gb-2000': {
    reviewedAt: '2026-12-20',
    summary: 'Yu-Gi-Oh! Duel Monsters 4 Yugi Deck is a 2000 Game Boy Color card game, the only version that can play Slifer the Sky Dragon.',
    description: [
      'Konami released Duel Monsters 4 in Japan on 7 December 2000 in three versions: the Yugi Deck, the Kaiba Deck and the Jounouchi Deck. The three share the rules and the engine and nothing else, because each version carries its own set of about nine hundred cards and its own duelists.',
      'The Yugi Deck is the version of Yami Yugi. Its card pool leans on the monsters of the manga and on the Magic Cards that come with them, and Slifer the Sky Dragon, one of the three God Cards, is the card that only this version can play.',
      'The three God Cards are bound to the three versions: Slifer the Sky Dragon to the Yugi Deck, Obelisk the Tormentor to the Kaiba Deck, and The Winged Dragon of Ra to the Jounouchi Deck. Slifer is won by defeating Yami Yugi in the Kaiba Deck version, so a player with this cartridge has to trade to complete it.',
      'The duels are turn-based and follow the Duel Masters of the manga rather than the trading card game of today. A deck holds forty cards, the field holds five monsters, the life points start at eight thousand, a Magic Card resolves as soon as you choose it, and no monster needs a tribute.',
      'The Dark Stage opponents are the hard part of this version. Yami Yugi can only be fought on the Kaiba Deck cartridge, and the password that unlocks his card works in this version, so the two carts are meant to be used together.',
    ],
    howToPlay: [
      'Pick a duel from the world of this version, and read the field card of the stage before the duel starts, because the ground changes what a duel is worth.',
      'Summon a monster every turn and keep one on the field. Without tributes in these rules, the monsters you keep are the hand you play the rest of the duel with.',
      'Play a Magic Card on a turn when the field is thin, and remember that choosing the card resolves it at once.',
      'Compare the attack and the defence before you declare the battle, and watch both life point counters, because one point decides a duel here.',
      'Link the two Game Boy Colors to trade, and use the password of a rival when you have the card it belongs to.',
    ],
    tips: [
      'A field with two monsters is better than a field with one big monster, because the big one costs a tribute.',
      'The opponents of the Dark Stage come back five times before the road opens. Write the passwords down; they are worth more than the coins.',
      'Do not save in the middle of a trade. The cards move between the cartridges, and the trade cannot be undone.',
    ],
    faq: [
      { question: 'Which of the three decks is this one?', answer: 'The Yugi Deck, the version built around Yami Yugi. It is the version in which Slifer the Sky Dragon can be used.' },
      { question: 'How do I get Slifer the Sky Dragon?', answer: 'You have to win it in another version. Slifer is won by defeating Yami Yugi in the Kaiba Deck version and traded over the link cable to a Yugi Deck cartridge.' },
      { question: 'Can I trade cards with a player who owns the Kaiba Deck?', answer: 'Yes, and that is the point of the three versions. The link cable trade is how the God Cards move from one version to another.' },
      { question: 'Does the game use the modern card rules?', answer: 'No. There are no traps, no levels, no attributes, no monster effects and no tributes, and a Magic Card is resolved the moment you select it.' },
      { question: 'Is this the English release of the game?', answer: 'The catalog record points at the Japanese release of 2000, and Konami published an English translation of the three versions in the Yu-Gi-Oh! Early Days Collection of 2025.' },
    ],
    sources: [
      { label: 'LaunchBox Games DB: Duel Monsters 4 Yuugi Deck', href: 'https://gamesdb.launchbox-app.com/games/details/130668' },
      { label: 'Wikipedia: List of Yu-Gi-Oh! video games', href: 'https://en.wikipedia.org/wiki/List_of_Yu-Gi-Oh!_video_games' },
      { label: 'Upstream catalog: Yu-Gi-Oh! Duel Monsters 4 Yugi Deck', href: 'https://ggemu.com/en/game/69d1994eeb21396d61959c27' },
    ],
  },
  'yu-gi-oh-duel-monsters-4-battle-of-great-duelist-jounouchi-deck-gb-2000': {
    reviewedAt: '2026-12-20',
    summary: 'Yu-Gi-Oh! Duel Monsters 4 Jounouchi Deck is a 2000 Game Boy Color card game, the only version that can play The Winged Dragon of Ra.',
    description: [
      'Duel Monsters 4 came out in Japan on 7 December 2000 in three versions, and the Jounouchi Deck is the one built around Joey Wheeler. Each version carries its own set of about nine hundred cards and its own duelists, so the three games are separate cartridges with one rulebook between them.',
      'Joey’s deck is the plain fighting deck of the group: warriors, small monsters that cost nothing to summon, and the luck effects that come with them. The card that only this version can play is The Winged Dragon of Ra, one of the three God Cards.',
      'The God Cards belong to the three versions one by one: Slifer the Sky Dragon to the Yugi Deck, Obelisk the Tormentor to the Kaiba Deck, and The Winged Dragon of Ra to the Jounouchi Deck. Ra has to be won in another version, by defeating Marik on the Yugi Deck cartridge, and then traded over to this one.',
      'The duels are turn-based and use the Duel Masters rules of the manga. A deck holds forty cards, the field holds five monsters, the life points start at eight thousand, a Magic Card resolves the moment you choose it, and no monster needs a tribute, so a deck of small monsters can take a duel against a deck of large ones.',
      'The catalog record lists the game as a Game Boy title of 2000, the Japanese release of the Game Boy Color cartridge, and Konami published the English translation of the three versions in the Yu-Gi-Oh! Early Days Collection of 2025.',
    ],
    howToPlay: [
      'Choose a duel on the world map, and check the field of the stage before the duel starts.',
      'Put a small monster on the field in the first turns. The monsters of this deck are cheap, and a duel is won by having the higher attack when the battle is declared.',
      'Use the luck cards late, when a duel turns, because a card that changes nothing early changes the last turn.',
      'Watch the life points of both sides before you attack, and remember that the loser of a battle leaves the field and takes its points with it.',
      'Link the Game Boy Colors with a friend to trade, and use the password of a rival when you own the card it belongs to.',
    ],
    tips: [
      'Small monsters are the point of this deck. Summon them early and use them as the tribute for the larger ones.',
      'The trap of the opponent is worth more than the monster you keep. Read what is set face down before you commit.',
      'Keep the card of a rival for the last of the five victories. The passwords of the Dark Stage opponents are worth more than the cards you win in an ordinary duel.',
    ],
    faq: [
      { question: 'Which of the three decks is this?', answer: 'The Jounouchi Deck, the version built around Joey Wheeler and his warriors, and the version in which The Winged Dragon of Ra can be used.' },
      { question: 'How do I get The Winged Dragon of Ra?', answer: 'You cannot win it in this version. It has to be won by defeating Marik in the Yugi Deck version and traded over the link cable to this cartridge.' },
      { question: 'Is a deck of small monsters any good?', answer: 'Yes. These rules have no tributes, so a monster of low attack costs nothing to put on the field, and that is how the deck of Joey fights a deck of dragons.' },
      { question: 'Are the card rules the same as in the trading card game?', answer: 'No. The game follows the Duel Masters of the manga: a Magic Card is resolved as soon as you select it, there is no back row, and no monster needs a tribute.' },
      { question: 'Can two players trade cards?', answer: 'Yes, with a second Game Boy Color and a link cable. The trade is how the God Cards move between the three versions.' },
    ],
    sources: [
      { label: 'LaunchBox Games DB: Duel Monsters 4 Jounouchi Deck', href: 'https://gamesdb.launchbox-app.com/games/details/130667' },
      { label: 'Wikipedia: List of Yu-Gi-Oh! video games', href: 'https://en.wikipedia.org/wiki/List_of_Yu-Gi-Oh!_video_games' },
      { label: 'Upstream catalog: Yu-Gi-Oh! Duel Monsters 4 Jounouchi Deck', href: 'https://ggemu.com/en/game/69d19956eb21396d61959c54' },
    ],
  },
  'yu-gi-oh-world-championship-2008-nds-2008': {
    reviewedAt: '2026-12-20',
    summary: 'Yu-Gi-Oh! World Championship 2008 is the official 2008 tournament game for the Nintendo DS, with the Duel World mode.',
    description: [
      'The catalog lists this entry as a 2008 Nintendo DS card game. Konami released it in Japan on 29 November 2007 and in North America in December 2007, so it is the software of the 2008 world tournament, published a little before the tournament itself.',
      'The game has two modes. The World Championship mode follows the official tournament with its rounds and its standings, and the Duel World mode adds events, a card shop and duel spirits, so the parts of the tournament that are not duels have something to play in.',
      'A duel is turn-based and follows the rules of the trading card game as it was played then, with the card pool of the sets of that time. You build a deck from hundreds of cards, balance monsters, spells and traps, and you win by taking the life points of the opponent to zero.',
      'The card pool of the game included the newest sets and three exclusive trading cards. The online parts of the game ran on Nintendo Wi-Fi Connection, the service that was closed in May 2014, so the duels over the network no longer work and the game is played offline.',
      'Two to four players can meet over a local wireless link, which is what remains of the multiplayer of this build. The catalog record marks the game as a single-player title, so check the current player menu before you plan a session with friends.',
    ],
    howToPlay: [
      'Build the deck before the first duel. The card game rewards a deck that does one thing well, so test a small list rather than a wide one.',
      'Keep the monsters on the field and the cards in the back row in a balance that survives a bad turn. A trap that costs you nothing is worth more than a monster that does.',
      'Read the cards your opponent sets face down before you attack. The battle is decided by the attack and the defence, and the trap behind them decides the turn after.',
      'Use the events and the duel spirits of the Duel World mode to test a deck before you take it into the tournament brackets.',
      'Play offline. The online service of the Nintendo DS was closed in 2014, so the network options of this build do nothing.',
    ],
    tips: [
      'Card advantage is the score that matters. Draw less than you spend and the duel turns against you.',
      'Read the graveyard of your opponent in the longer duels. A deck that has already spent its strongest spell is a deck you can push.',
      'Take the life points seriously. A duel that reaches the last thousand points is decided by one card, not by the whole deck.',
    ],
    faq: [
      { question: 'Is this the same as the trading card game?', answer: 'It is a digital version of the tournament, with the card pool and the rules of the trading card game as they were played in 2007 and 2008.' },
      { question: 'Can I still play online?', answer: 'No. The online parts of the game ran on Nintendo Wi-Fi Connection, and that service was closed in May 2014.' },
      { question: 'What is the Duel World mode?', answer: 'The second mode of the game, with events, a card shop and duel spirits around the duels, so the tournament has more to it than the matches.' },
      { question: 'How many players can play together?', answer: 'Up to four over a local wireless link. The catalog record marks the entry as a single-player game, so check the menu of the current player before you plan a session.' },
      { question: 'Does the game use the cards of the sets of the time?', answer: 'Yes, including the newest sets of that year and three exclusive trading cards that came with the game.' },
    ],
    sources: [
      { label: 'MobyGames: Yu-Gi-Oh! World Championship 2008', href: 'https://www.mobygames.com/game/yu-gi-oh-world-championship-2008' },
      { label: 'Wikipedia: List of Yu-Gi-Oh! video games', href: 'https://en.wikipedia.org/wiki/List_of_Yu-Gi-Oh!_video_games' },
      { label: 'Upstream catalog: Yu-Gi-Oh! World Championship 2008', href: 'https://ggemu.com/en/game/69d19a77eb21396d6195a129' },
    ],
  },
  'yu-gi-oh-5d-s-world-championship-2011-over-the-nexus-nds-2011': {
    reviewedAt: '2026-12-20',
    summary: 'Yu-Gi-Oh! 5D’s World Championship 2011 is a 2011 Nintendo DS card game with 4,200 cards and the Turbo Duels of the anime.',
    description: [
      'Konami released the game in Japan on 24 February 2011 and in North America and Europe in March 2011, as the official software of the 2011 world tournament. It follows the 5D’s anime rather than the manga, and it is the last of the Nintendo DS duelling games.',
      'The card pool is the largest of the series: more than four thousand cards, including the Storm of Ragnarok booster and the Lost Sanctuary structure deck. The size of that pool is also why the beginner aids are there, because a pool that size is not something a new player can read in a day.',
      'The game helps a new player in three ways. A deck building introduction walks through the first deck, the deck diagnostics look at a deck you have built, and the one-touch battle assistance plays the simple choices of a turn for you.',
      'The duels add the Turbo Duels of the anime: the Speed Counter of each player runs down as the duel goes on, and the Speed Spells get stronger the lower the counter is. Synchro Summoning is the usual way to bring out a monster that is too large to summon in one go, and the Extra Deck holds the monsters for it.',
      'There is a story mode around it, with Toru and Misaki, the WRGP and the team duels of the anime, and a Duel Puzzle Editor that lets you build a puzzle of your own and share it. The online parts ran on Nintendo Wi-Fi Connection and stopped working when that service was closed in May 2014.',
    ],
    howToPlay: [
      'Build a deck first. The deck building introduction is the fastest way to learn which cards the game expects you to use, and the diagnostics tell you what a finished deck is missing.',
      'Keep a small monster on the field in the opening turns and set a trap behind it, because the Speed Counter gives the strongest spells to the player who is behind.',
      'Sum the levels of two monsters to bring out a Synchro monster from the Extra Deck. The levels have to add up exactly, so keep the pair in mind while you summon.',
      'Let the one-touch battle assistance handle a turn you do not understand. It is there for the early rounds, and it steps aside once you take over the turn.',
      'Play the story mode when the duels stop being the interesting part. The puzzles of the editor are worth an afternoon of their own.',
    ],
    tips: [
      'The Speed Counter is the clock of the duel. The lower it is, the stronger the Speed Spells, so a duel that starts badly can still be won with them.',
      'Synchro Summoning needs two monsters of the right levels. Summoning one of them is a plan for the next turn as much as for this one.',
      'Leave the Wi-Fi options alone. The service behind them was closed in 2014, and the offline duels are the same game.',
    ],
    faq: [
      { question: 'Is this the same game as Yu-Gi-Oh! World Championship 2008?', answer: 'No. That one covered the 2008 tournament on the manga, and this one is built on the 5D’s anime with a larger card pool, the Turbo Duels and the puzzle editor.' },
      { question: 'How many cards are in the game?', answer: 'More than four thousand, including the Storm of Ragnarok booster and the Lost Sanctuary structure deck.' },
      { question: 'What are the Turbo Duels?', answer: 'A format in which the Speed Counter of each player runs down during the duel, and the Speed Spells get stronger as it falls.' },
      { question: 'Can I play against other people over the internet?', answer: 'Not any more. The online parts of the game ran on Nintendo Wi-Fi Connection, and that service was closed in May 2014, so the duels are played offline.' },
      { question: 'Is there a puzzle editor?', answer: 'Yes. The Duel Puzzle Editor builds a puzzle of your own and shares it, and the story mode around it follows Toru and Misaki of the anime.' },
    ],
    sources: [
      { label: 'MobyGames: Yu-Gi-Oh! 5D’s World Championship 2011 Over the Nexus', href: 'https://www.mobygames.com/game/85726/yu-gi-oh-5ds-world-championship-2011-over-the-nexus' },
      { label: 'GamesIndustry.biz: Yu-Gi-Oh! 5D’s World Championship 2011 announced', href: 'https://www.gamesindustry.biz/yu-gi-oh-5d-rsquo-s-world-championship-2011-over-the-nexus-dual-screen-duelling-with-a-new-puzzle-editor' },
      { label: 'Upstream catalog: Yu-Gi-Oh! 5D’s World Championship 2011', href: 'https://ggemu.com/en/game/69d19a63eb21396d6195a0c6' },
    ],
  },

// The catalog record for these entries is one generic line that describes a
// wolf character and a side-scrolling platformer, which is not what the game
// is. Every episode of the series that the index carries gets its own
// reviewed copy here, so that no two pages of the series read the same.
  'steppenwolf-chapter-1-episode-1-flash-2008': {
    reviewedAt: '2026-12-20',
    summary: 'Steppenwolf: Chapter 1 Episode 1 is the 2001 Flash opener, where Meg Crimson fights her way off a burning ship on the Congo river.',
    description: [
      'Steppenwolf: Chapter 1 Episode 1 opens the 2001 Flash series that Warner Bros and Sarbakan built for the browser, and it is the only episode of the first chapter that belongs to Meg Crimson alone. The setting is a working river vessel on the Congo, and the episode starts with the boat under attack and on fire.',
      'The catalog record for this entry is a single generic line about a wolf-like creature and a side-scrolling platformer, and neither half of it is true of the game. There is no wolf anywhere in Steppenwolf: the name belongs to Alan Kane, the cryptozoologist who joins the reporter later in the chapter. What plays here is a point-and-click escape with a few short action passages.',
      'Most of the episode takes place inside the ship. Meg needs a rope to get out of the room she is trapped in, then the keys to the basement, and the fire has to be out before the captain will talk to her. The basement holds a battery, a hammer and a harpoon, and the harpoon is what reaches the hook that is too high for her to touch. The route to the lifeboat is not open either: the boat has to be knocked loose with the hammer before she can climb down into it.',
      'Meg is travelling with the photographer Derek Murphy, and Derek is not what he seems. A whiskey bottle rolls out of reach during the escape, and the antidote the captain gave Meg has to be mixed with it in the inventory before it can be used on Derek. The episode closes with the two of them off the boat, and the ambush that follows explains why the next one opens with Meg waking up somewhere else entirely.',
    ],
    howToPlay: [
      'Search every screen for the small object the puzzle needs, because the escape is built around a rope, a set of keys, a dumbbell and a harpoon, and each of them is standing in plain sight.',
      'Break the glass of the fire extinguisher box with the dumbbell, put the fire out, and then talk to the captain, who trades an antidote for the help.',
      'Open the PDA with I and drag one object onto another to combine the two, since the mixed antidote exists only after you do that.',
      'Pick the item you mean to use in the slot at the bottom left before pressing Space next to the thing it works on.',
      'Walk with the arrow keys, hold Shift to run and jump with Ctrl, and remember that this episode has no save point, so a missed jump costs the whole room.',
    ],
    tips: [
      'Read the room before you touch anything. Several of the puzzles here are solved by using an object on a fixture that has no other purpose.',
      'The deck, the captain and the lifeboat each hide an action of their own, and the hook above the deck only comes into reach with the harpoon.',
      'Keep the antidote until the mixing is done. It only works on Derek once the alcohol has been added to it.',
    ],
    faq: [
      { question: 'Who is Meg Crimson?', answer: 'A magazine reporter, and the character you control in this episode. Alan Kane, the cryptozoologist nicknamed Steppenwolf, arrives later in the chapter, so the opening episode belongs to her alone.' },
      { question: 'What has to be put out first?', answer: 'The fire on the ship. Meg breaks the glass of the extinguisher box with a dumbbell, uses the extinguisher, and the captain talks to her only after that.' },
      { question: 'How does she reach the hook on the deck?', answer: 'With the harpoon. Meg pulls the hook down with it, hooks the grate with it, switches the machine on and climbs out through the opening.' },
      { question: 'Why does the whiskey bottle matter?', answer: 'It rolls away from Meg when she first reaches it, and the antidote the captain gave her has to be mixed with the alcohol in the inventory before it will work on Derek.' },
      { question: 'Is the wolf in the catalog description real?', answer: 'No. That line about a wolf-like creature in a side-scrolling platformer is repeated across the catalog entries of this series and describes none of them. This is a browser adventure of puzzles, exploration and short action passages.' },
    ],
    sources: [
      { label: 'Steppenwolf: Chapter 1 Episode 1 in the GGEMU catalog', href: 'https://ggemu.com/en/game/69c91c426737370e58db3a42' },
      { label: 'X-Creatures Project series overview on IGDB', href: 'https://www.igdb.com/games/steppenwolf-the-x-creatures-project' },
      { label: 'Mokele-mbembe on the Steppenwolf wiki', href: 'https://steppenwolfgame.fandom.com/wiki/Mokele-mbembe' },
    ],
  },
  'steppenwolf-chapter-1-episode-2-flash-2006': {
    reviewedAt: '2026-12-20',
    summary: 'Steppenwolf: Chapter 1 Episode 2 is the 2001 Flash episode set in a Congolese village, where Meg wakes up a prisoner and has to get out alone.',
    description: [
      'Steppenwolf: Chapter 1 Episode 2 continues the 2001 browser adventure from Sarbakan and Warner Bros, and it takes place in a village on the Congo river after the ambush that closed the first episode. Meg has been taken with her travelling party and wakes up in a hut with a guard at the door.',
      'The village belongs to a tribe that worships the Mokele-mbembe and keeps outsiders for sacrifice. Its leader, the Congolese Queen, has Derek Murphy blindfolded and cuffed to a wall disc, and she cuts his chest so that the smell of his blood will draw the creature. Meg is held as the second offering.',
      'The episode is a chain of stealth escapes built around the village machinery: heavy wooden frames that have to be pushed into place, idols that topple when they are knocked off their plinths, and a hut that Meg leaves by way of the roof. A machete and sacks of sleeping powder lie about the place, and the powder is the tribe\'s own tool for taking people, so the village can be turned back on itself with it.',
      'Nothing on the screen tells you where to go. There is no map in this episode, and there is no way to save, so every puzzle has to be solved on the spot and a mistake sends Meg back to the start of the room rather than to a checkpoint.',
    ],
    howToPlay: [
      'Watch the guard before you move, because Meg is only safe while he is looking the other way and most of the village rooms are built around that one line of sight.',
      'Go over the roof of the hut and knock the wooden idol off its plinth, which is the way Meg breaks out of the hut she starts in.',
      'Push the wooden frames into position to open the paths that the heavy doors and the gates of the village block.',
      'Combine the powder with other objects in the PDA, because a sack of sleeping powder puts a guard down without a fight.',
      'Use the arrow keys to walk, Shift to run and Ctrl to jump, and keep in mind that a fall costs the whole episode in these early chapters.',
    ],
    tips: [
      'Climbing is often safer than walking, because several routes through the village exist only above the path the guards patrol.',
      'Look for the idols and the wooden frames. Almost every puzzle in the village is solved by making one heavy thing fall or slide.',
      'The sleeping powder works on people, so a sack of it is cheaper than fighting the guards of the village.',
    ],
    faq: [
      { question: 'Who is Meg dealing with in this episode?', answer: 'The guards and the villagers of a Congolese tribe that worships the Mokele-mbembe, and their leader, the Congolese Queen, who runs the sacrifice of the people Meg and Derek were travelling with.' },
      { question: 'What happened to Derek Murphy?', answer: 'The tribe took him separately. He is blindfolded and cuffed to a wall that can be turned, and the Queen means to cut his chest and let his blood draw the creature out.' },
      { question: 'How does Meg get out of the hut?', answer: 'Through the roof. She climbs up and knocks the wooden idol off its plinth, and it comes down on the guard posted at the door.' },
      { question: 'What is the sleeping powder for?', answer: 'It is what the tribe uses to knock out its captives, and Meg picks up sacks of it in the village so that she can use it herself.' },
      { question: 'Does this episode have a save point?', answer: 'No. The save system arrives with the fourth chapter, so a fall in the village means starting the episode again.' },
    ],
    sources: [
      { label: 'Steppenwolf: Chapter 1 Episode 2 in the GGEMU catalog', href: 'https://ggemu.com/en/game/69da46d1eba13a33b9960cbd' },
      { label: 'X-Creatures Project series overview on IGDB', href: 'https://www.igdb.com/games/steppenwolf-the-x-creatures-project' },
      { label: 'Congolese Queen on the Steppenwolf wiki', href: 'https://steppenwolfgame.fandom.com/wiki/Congolese_Queen' },
    ],
  },
  'steppenwolf-chapter-1-episode-3-flash-2008': {
    reviewedAt: '2026-12-20',
    summary: 'Steppenwolf: Chapter 1 Episode 3 is the 2001 Flash episode in the Congo swamps, where a canoe, a rope and a torch open the way forward.',
    description: [
      'Steppenwolf: Chapter 1 Episode 3 is the exploration episode of the first chapter of the 2001 Flash series by Sarbakan and Warner Bros, and it moves the story out of the village and into the swamp and forest around it. The chapter follows the cryptid of the Congo, the Mokele-mbembe, and this episode is about the ground that has to be crossed before anyone reaches it.',
      'The episode opens on the water, and the canoe is worked with a paddle. A totem at the top of the screen can be knocked down to open the mouth of a cave, and a fork shaped stick dropped on a snake yields the knife that cuts the rope and the fence which close the path. Rope and stick together make a longer reach, and the loop of the rope is what pulls the totem over.',
      'Beyond the island the route leads into the dark, so a torch is needed before anything in the caves can be found at all. A wreck of an aircraft sits in a clearing further on, with a signal gun in its cockpit and fuel in the cave beside it. Fuel and flame together deal with the swarm of bees that blocks the way, and the flare gun clears the bats out of the last cave, which has to be entered with the gun already in hand.',
      'The episode ends with a swim rather than a walk. Rocks have to be levered out of the mouths of the caves with the paddle, and the two openings in the rock that let the water through have to be cleared before Meg can get out through the flooded part of the cave.',
    ],
    howToPlay: [
      'Take the paddle first and knock the totem down from the top of the screen, because the hole it opens is the only way into the cave system.',
      'Drop the fork shaped stick on the snake to get the knife, and then use the knife on the rope and the fence that close the path.',
      'Tie the stick to the rope to make a longer reach, and use the loop of the rope to pull the totem over.',
      'Press the space bar below the bag on the island to pick up the torch, since the pickup sits underneath it and is easy to miss.',
      'Carry the flare gun into the cave before going in, because the bats have to be shot off on the way through.',
    ],
    tips: [
      'Light comes before anything else in the caves, since the torch and the flame are what make the rest of the objects reachable.',
      'The fuel and the flame are a pair, and neither of them clears the bees on its own.',
      'There is no save point here, so work out the rope and the stick before you cross the water.',
    ],
    faq: [
      { question: 'What is the episode mainly about?', answer: 'The swamp and the forest between the village and the creature. Meg moves through the jungle by canoe, through caves and across the water, collecting the tools that the later episodes of the chapter need.' },
      { question: 'How do you get the knife?', answer: 'A fork shaped stick is dropped on a snake in the open, and the knife is what the snake leaves behind.' },
      { question: 'Where is the torch?', answer: 'On the island in the middle of the water, in a bag that sits above it. The space bar has to be pressed below the bag to take it.' },
      { question: 'What gets rid of the bees?', answer: 'Fuel from the cave near the aircraft wreck and a flame. The two of them together burn the swarm out of the way.' },
      { question: 'Does the last cave have to be entered with a weapon?', answer: 'It does. Bats fill it, and the flare gun from the aircraft cockpit is what clears them, so it has to be in hand before Meg goes in.' },
    ],
    sources: [
      { label: 'Steppenwolf: Chapter 1 Episode 3 in the GGEMU catalog', href: 'https://ggemu.com/en/game/69da4762eba13a33b996f37' },
      { label: 'X-Creatures Project series overview on IGDB', href: 'https://www.igdb.com/games/steppenwolf-the-x-creatures-project' },
      { label: 'X-Creatures Project story overview on NamuWiki', href: 'https://en.namu.wiki/w/Steppenwolf:%20The_X-Creatures_Project/Story' },
    ],
  },
  'steppenwolf-chapter-2-episode-2-flash-2009': {
    reviewedAt: '2026-12-20',
    summary: 'Steppenwolf: Chapter 2 Episode 2 is the 2001 Flash episode in a Himalayan monastery, where Alan Kane faces the mercenaries on his own.',
    description: [
      'Steppenwolf: Chapter 2 Episode 2 moves the series to the Himalayas and gives the player Alan Kane, the cryptozoologist the series is named after, for the first time. The chapter is about the Yeti, and this episode takes place in and around the Tibetan monastery that shelters the road to its mountain.',
      'The monks hide Meg Crimson and send her away while Alan goes on alone to find out where the creature lives. The mercenaries hired by Reggie Donovan, a Tibetan group led by Derek Murphy, come to the monastery to take the Yeti\'s blood for Donovan, and the monks are killed rather than give up the location. Derek catches Meg later and holds her at gunpoint until Alan agrees to lead them to the cave.',
      'The monastery itself is a long series of rooms, and the puzzles are the building work of the place. Tiles on the floor have to be stepped on in a fixed order, the four pillars around the Buddha have to carry the right symbols, and the small pieces of Tibetan medicine beside the statue are worth picking up on the way past. A hole can be pushed through a wall, a banner serves as a ladder, and the bridge over the gate comes down when the eye on the dome is pressed.',
      'The fighting is part of it as well. Fireworks set off near a vent pull two soldiers into the doorway where a heavy bell can be dropped on them, and later Alan has to deal with a helicopter and the men who come out of it on the mountainside. The chapter still has no save system, and the physics of the Flash build make the jumps over the roofs unforgiving.',
    ],
    howToPlay: [
      'Step on the floor tiles in the order the mandala in the room suggests, because the wrong order puts a swinging bag in your way.',
      'Set the four pillars to the right symbols, with diamonds and flowers on the right and bells and handcuffs on the left, and the statue opens into a passage.',
      'Combine the fireworks with the small objects found in the temple, and use the noise near the vent to draw the soldiers into the doorway where the bell hangs.',
      'Push the heavy object through the floor to break the wall, climb the building with the banner, and press the eye on the dome to bring the bridge down.',
      'Walk with the arrow keys, hold Shift to run, and use Ctrl for the short jump and Ctrl with Shift for the long one that clears the gaps on the roofs.',
    ],
    tips: [
      'The floor tiles and the pillars are the two puzzles that gate the rest of the monastery, so take them in that order and the route opens up.',
      'The Tibetan medicine beside the Buddha is easy to walk past and is not decoration, because it belongs in the inventory.',
      'Fireworks earn their place twice, first as a distraction for the guards and later as the fire that blows open the gate.',
    ],
    faq: [
      { question: 'Who is the player in this episode?', answer: 'Alan Kane, the cryptozoologist the series is named after. Meg Crimson is in the monastery but hidden by the monks, and the playable parts of the episode belong to Alan.' },
      { question: 'What is the order of the floor tiles?', answer: 'Flower, then handcuffs, then diamond, then wheel. The mandala in the room gives the same order.' },
      { question: 'What do the four pillars need?', answer: 'Diamonds at the top right, flowers at the bottom right, bells at the top left and handcuffs at the lower left. With all four right, the Buddha splits and opens a secret way.' },
      { question: 'Who are the mercenaries?', answer: 'A Tibetan group hired by Reggie Donovan and led by Derek Murphy, the photographer who was travelling with Meg. They kill the monks rather than let the location of the Yeti out.' },
      { question: 'Is there a save point in this episode?', answer: 'No. The save system only arrives with the fourth chapter, so a death here sends the episode back to the beginning.' },
    ],
    sources: [
      { label: 'Steppenwolf: Chapter 2 Episode 2 in the GGEMU catalog', href: 'https://ggemu.com/en/game/69da48e8eba13a33b99616d0' },
      { label: 'Himalayan Guards on the Steppenwolf wiki', href: 'https://steppenwolfgame.fandom.com/wiki/Himalayan_Guards' },
      { label: 'Tibetan monks on the Steppenwolf wiki', href: 'https://steppenwolfgame.fandom.com/wiki/Tibetan_monks' },
    ],
  },
  'steppenwolf-chapter-3-episode-2-flash-2008': {
    reviewedAt: '2026-12-20',
    summary: 'Steppenwolf: Chapter 3 Episode 2 is the Antarctic instalment of the 2001 Flash series, where Alan Kane breaks into a Donovan base and finds the tape that explains the project.',
    description: [
      'Chapter 3 moves the series to a research base on the Antarctic coast that belongs to Reggie Donovan. Reporter Meg Crimson has already worked out that her magazine assignments were arranged by Donovan, and she is looking for a way in while cryptozoologist Alan Kane, nicknamed Steppenwolf, travels to the base to reach the creature kept there.',
      'The episode is built as a chain of physical tasks rather than a fight. Alan secures a parachute rope between two towers, uses the taut line to knock out the driver of a snowmobile, then rides it across the ice while steering around rock. Later he hauls a solar panel down with a truck, uses the panel to cut into the geodesic dome, drops into the base on a ladder and works a console with three coloured wires. The console order matters: red goes to the bottom, yellow to the top, green to the middle.',
      'The mutated monkey called Eruka is the chapter\'s first Heruka. Alan lures it into a container and takes a videotape marked 8/05, and the tape shows his own wife Shelley Thompson presenting a process called OSIRIS, short for Osmosis of Irregular Inner Systems, which blends five isolated primal genes into human blood. It is the clearest evidence yet that the X-Creatures Project is about people rather than about capturing animals.',
      'The catalog line for this entry is a generic description that invents a wolf character and a side-scrolling platformer. Neither exists here. The copy follows the second episode of the episode 3 arc of Steppenwolf: The X-Creatures Project, the free browser game that Warner Bros. published on April 17, 2001. There is still no save point in this chapter, so a death sends the player back to the start of the episode rather than to the last room.',
    ],
    howToPlay: [
      'Move with the arrow keys and hold Shift to run; use Ctrl for a short hop and Ctrl with Shift for the long jump that the outdoor stretches ask for.',
      'Tie the rope between the two towers, then pull it tight so the snowmobile driver is stopped from his seat; take his helmet before taking the machine.',
      'Ride the snowmobile holding to the right-hand side of the track and hop over the rock outcrops instead of trying to steer around them.',
      'Open the PDA with I, select an item and drag a second item onto it to build the combined tool, then press Space with the result in the selected slot to use it on the environment.',
      'Wire the console red to the bottom, yellow to the top and green to the middle, ride the elevator down with a full oxygen tank, and cut through the blockage with the blowtorch before the air runs out.',
    ],
    tips: [
      'Hold the solar panel overhead so that the red laser cuts the dome. The panel is dropped down from the truck, and the hole it opens is the way into the base.',
      'Empty the oxygen tank and the blowtorch together at the blocked passage; the resulting blast is what opens it, but it leaves no time to linger on the way back.',
      'Press T to cycle the item in the selected-object slot and I to open the PDA. The GTS tracking map in the bottom right of the HUD, available while playing as Alan, is a better guide than the story emails Meg receives.',
    ],
    faq: [
      { question: 'Is Steppenwolf a wolf in this game?', answer: 'No. Steppenwolf is the nickname of the cryptozoologist Alan Kane. The catalog description for this entry mentions a wolf-like character and a side-scrolling platformer, and that description does not match the game.' },
      { question: 'Where does Chapter 3 Episode 2 take place?', answer: 'At a Donovan research base in Antarctica, where Alan Kane and Meg Crimson are looking into the X-Creatures Project.' },
      { question: 'What is the videotape 8/05?', answer: 'A tape Alan takes after he has trapped the mutated ape Eruka in a container. It shows Shelley Thompson explaining OSIRIS, the process that mixes five isolated primal genes into human serum.' },
      { question: 'Can I save my progress in this episode?', answer: 'Not here. Chapter 4 is the first part of the series with a save system, so a death in Chapter 3 Episode 2 means starting the episode again from the beginning.' },
      { question: 'How do I combine items?', answer: 'Open the PDA with I, click the first item, then drag the second item on top of it. The result goes into the inventory, and Space applies the selected item to whatever is in front of Alan.' },
    ],
    sources: [
      { label: 'Steppenwolf: Chapter 3 Episode 2 in the GGEMU catalog', href: 'https://ggemu.com/en/game/69da4d35eba13a33b9962cda' },
      { label: 'X-Creatures Project series overview on IGDB', href: 'https://www.igdb.com/games/steppenwolf-the-x-creatures-project' },
      { label: 'Heruka on the Steppenwolf fan wiki', href: 'https://steppenwolfgame.fandom.com/wiki/Heruka' },
      { label: 'Walkthrough of the Heruka chapter, second episode', href: 'http://gamewalkthrough.blogspot.com/2007/02/steppenwolf-heruka-episode-2.html' },
    ],
  },
  'steppenwolf-chapter-3-episode-3-flash-2009': {
    reviewedAt: '2026-12-20',
    summary: 'Steppenwolf: Chapter 3 Episode 3 is the 2001 Flash episode in which Alan Kane traps the white creature that emptied the Donovan base, and Meg is captured.',
    description: [
      'By the time this episode opens, the scientists at the Antarctic base are dead and a white beast has been found in a laboratory of genetically altered plants. The creature moves around the lab and lands wherever it likes. A flashlight keeps it at a distance, and a loaded tranquilizer gun is the only thing that can put it down for good.',
      'Alan decides on a trap instead of a chase. He spills a pack of human blood in a small room, waits for the beast to bend over it, and then switches on the overhead lights. The animal screams and covers itself in the sudden brightness, which is the window he needs to fire the tranquilizer.',
      'Reggie Donovan and his men arrive while the pair are still in the base and take Meg Crimson hostage. He explains what has actually happened: the creature is Shelley Thompson, Alan\'s wife, who injected herself with the serum, lost her mind and wrecked the blood samples on the way. A wedding ring still on one hand of the beast is what gives her away.',
      'The catalog entry for this episode repeats the same generic description used across the series, describing a wolf character and a side-scrolling platform game. This page instead follows Episode 3 of Chapter 3 of Steppenwolf: The X-Creatures Project, the episodic Flash game that went live on the Warner Bros. website on April 17, 2001. The chapter still offers no save point, so the trap has to be planned before the first attempt, because a failure restarts the episode rather than the room.',
    ],
    howToPlay: [
      'Work out where the beast is before moving, since it can jump to any spot of the laboratory and a wasted run costs the whole episode.',
      'Aim the flashlight at it to hold it back while you look for a place to set up the trap.',
      'Select the pack of human blood, drop it in the small room and wait without approaching while the creature drinks.',
      'Hit the light switch above the room the moment the animal is bent over the blood, then fire the tranquilizer gun before it recovers.',
      'Carry the tranquilizer and the blood pack in the same run; the PDA combination slot and the selected-object slot let you swap them without walking back to the lab.',
    ],
    tips: [
      'Do not try to corner the beast with the flashlight alone. The light only buys time, and it screeches and covers its eyes when the overhead lights come on.',
      'Plan the trap from the doorway first. There is no checkpoint in this chapter, so the run that gets interrupted is the run you have to redo from the start.',
      'Watch the GTS map while you are playing as Alan. Meg\'s PDA emails mostly carry story, while the tracking map at the bottom right actually points somewhere useful.',
    ],
    faq: [
      { question: 'What is the white creature in Chapter 3 Episode 3?', answer: 'It is Shelley Thompson, Alan Kane\'s wife, after she injected herself with the X-Creatures serum and mutated. The wedding ring she still wears is what identifies her.' },
      { question: 'How do you catch the white beast?', answer: 'Spill a pack of human blood in the small room, let the creature drink it, then switch on the overhead lights so it screeches and covers itself, and fire the tranquilizer gun.' },
      { question: 'Does Meg Crimson get captured here?', answer: 'Yes. Reggie Donovan arrives with his men and holds Meg as hostage, and he is the one who explains what happened to Shelley Thompson and the blood samples.' },
      { question: 'Why does the catalog text talk about a wolf?', answer: 'That text is a generic label that the catalog repeats for these entries. Steppenwolf is Alan Kane\'s nickname and there is no wolf character and no side-scrolling platformer anywhere in the series.' },
      { question: 'Is there a save point in Chapter 3 Episode 3?', answer: 'No. Saving arrives with Chapter 4, so dying here sends the player back to the beginning of the episode.' },
    ],
    sources: [
      { label: 'Steppenwolf: Chapter 3 Episode 3 in the GGEMU catalog', href: 'https://ggemu.com/en/game/69da4d67eba13a33b9962db2' },
      { label: 'X-Creatures Project series overview on IGDB', href: 'https://www.igdb.com/games/steppenwolf-the-x-creatures-project' },
      { label: 'Shelley Thompson on the Steppenwolf fan wiki', href: 'https://steppenwolfgame.fandom.com/wiki/Shelley_Thompson' },
    ],
  },
  'steppenwolf-chapter-4-episode-1-flash-2008': {
    reviewedAt: '2026-12-20',
    summary: 'Steppenwolf: Chapter 4 Episode 1 opens the Kraken chapter of the 2001 Flash series, with Meg Crimson taking down a spy captain and disarming a bomb.',
    description: [
      'Chapter 4 leaves Antarctica for the North Sea and Norway, where Donovan has put a captain named Lockman near the pair to watch what they do. The Dagger League, the group that fights for the secrets of nature, works out of a mine that belongs to Donovan himself, so the opposition on this chapter comes from both sides at once.',
      'Meg handles Lockman aboard the ship by putting him out with a heap of dead fish, which is quicker than a fight and keeps the search for the Kraken\'s blood sample on schedule. The chapter is built around an explosive rather than a monster hunt: a bomb has been rigged at Hangar 12 on the Deep Blue, the submersible that will carry the pair down to the Kraken\'s lair.',
      'Disarming it takes a wiring sequence rather than a reaction. The sheet found on the bomb gives one order, and the walkthrough records that the correct reading from left to right is 3, 4, 5, 1, 2, 6. Once the wires are right, the bomb can be picked up and put on the lifeboat, and a hook combined with a rope reaches the switch that opens the way out.',
      'The catalog calls this a Flash title, which is accurate for the delivery format of the original game and for the browser build that plays here. The generic catalog line that also mentions a wolf and a platformer is not what the episode contains. This is Episode 1 of Chapter 4 of Steppenwolf: The X-Creatures Project, and it is the first episode of the series where progress can be saved.',
    ],
    howToPlay: [
      'Learn the room before touching the bomb. Every object needed for the escape can be picked up in the same loop, so nothing forces a trip across the hangar.',
      'Find the winch, the rope, the hook and the sheet of wiring instructions, then open the PDA with I and drag the hook onto the rope to make a reach.',
      'Read the code from the sheet and enter it on the bomb panel from left to right as 3, 4, 5, 1, 2, 6; a wrong side gives the wrong sequence and the timer does not stop.',
      'With the wires right, pick the bomb up, place it on the lifeboat and throw the switch so the way out opens.',
      'Save as soon as the game offers it. This is the first chapter where a death costs a checkpoint instead of the whole episode.',
    ],
    tips: [
      'The bomb on the lifeboat is part of the escape, not a separate puzzle. Moving it is what allows the exit.',
      'Combining the hook with the rope before the wiring step keeps the sequence short; the combined tool stays in the inventory for the whole hangar.',
      'Use Shift with the arrow keys to run. The Hangar 12 stretch is short but the Flash physics make the jumps unforgiving, and a miss near the exit costs a walk back.',
    ],
    faq: [
      { question: 'What is the challenge in Chapter 4 Episode 1?', answer: 'A bomb rigged at Hangar 12 on the Deep Blue submersible. The player has to read the wiring code from the sheet found on the bomb, disarm it and get out through the lifeboat.' },
      { question: 'What is the correct wire order?', answer: 'From left to right the sequence is 3, 4, 5, 1, 2, 6. Reading the sheet the wrong way round produces a different order and the timer keeps running.' },
      { question: 'Who is Captain Lockman?', answer: 'A captain Donovan placed to spy on Meg Crimson and Alan Kane. Meg puts him out with a pile of dead fish early in the episode.' },
      { question: 'Does this episode have saving?', answer: 'Yes. Chapter 4 is the first chapter of the series with a save system, so deaths from this point on cost a restart from the last checkpoint instead of the start of the episode.' },
      { question: 'Is the catalog description of a wolf character accurate?', answer: 'No. That generic line is repeated across the catalog entries for this series; the real game is an episodic point-and-click adventure with action segments and no wolf anywhere in it.' },
    ],
    sources: [
      { label: 'Steppenwolf: Chapter 4 Episode 1 in the GGEMU catalog', href: 'https://ggemu.com/en/game/6a43ff4b5d8b9d8a7f6c1af0' },
      { label: 'X-Creatures Project series overview on IGDB', href: 'https://www.igdb.com/games/steppenwolf-the-x-creatures-project' },
      { label: 'Dagger League on the Steppenwolf fan wiki', href: 'https://steppenwolfgame.fandom.com/wiki/Dagger_league' },
      { label: 'Walkthrough of the Kraken chapter, first episode', href: 'http://gamewalkthrough.blogspot.com/2007/02/steppenwolf-kraken-episode-1.html' },
    ],
  },
  'steppenwolf-chapter-4-episode-2-flash': {
    reviewedAt: '2026-12-20',
    summary: 'Steppenwolf: Chapter 4 Episode 2 is the 2001 Flash episode set at Olaff Hargvor\'s house, where Alan Kane is tied up and has to fight his way out alone.',
    description: [
      'Olaff Hargvor is the scientist who built the Deep Blue, and his house is where the second episode of the Kraken chapter takes place. Alan arrives looking for information about the submersible and about what has happened to the blood samples, and he is taken down by the Dagger League before he gets what he came for.',
      'The episode starts with Alan tied to a chair. He cannot reach his hands, so the fight has to be improvised: he catches a dagger with his legs, uses it on the League members in the room and works his way across the house that way. Part of the route runs through a swinging chandelier, and the prosthesis on Olaff\'s bed has to come with it.',
      'The escape is upward rather than outward. The lift in the house is broken, so Alan cuts the wires with a mallet, uses the damage to bridge a gap in the path and pulls the skylift lever to get clear of the Dagger League and out over the water. The chapter keeps its own secret with the ship: the Deep Blue is not going to dive on its own, and someone has made sure of that.',
      'The catalog entry here is one of the generic records for this series, the one that talks about a wolf character and a side-scrolling platformer. Neither belongs to the game. This page describes Episode 2 of Chapter 4 of Steppenwolf: The X-Creatures Project, the Warner Bros. Flash series of 2001, and unlike the earlier chapters this one can be saved.',
    ],
    howToPlay: [
      'Read the room while still free to move. The route through the house depends on which objects are within reach of the chair.',
      'Work the chair sequence with the legs rather than the hands, catching the dagger and using it before the League members close in.',
      'Take the chandelier swing and reach the prosthesis on Olaff\'s bed, because the route out of the house depends on what the swing makes reachable.',
      'Break the lift with the mallet, bridge the damaged section of the path and pull the skylift lever to leave the building.',
      'Save during the escape. This chapter allows saves, so a fall in the later part of the route does not mean repeating the whole episode.',
    ],
    tips: [
      'The dagger is the key early item. Grab it as soon as the hands are free enough, since everything after the chair depends on having a weapon and a way to swing it.',
      'Chandelier and bed belong to the same puzzle. The swing gets Alan to the prosthesis, and the prosthesis opens the way further.',
      'The broken lift is not a dead end. The gap it creates is also the bridge needed to reach the skylift lever.',
    ],
    faq: [
      { question: 'Who is Olaff Hargvor?', answer: 'The scientist who built the Deep Blue submersible. His house is the location of this episode, and Alan finds his prosthetic leg there during the escape.' },
      { question: 'How does Alan Kane escape when he starts tied to a chair?', answer: 'He catches a dagger with his legs, uses it against the Dagger League members in the house, swings from a chandelier to reach the prosthesis on the bed, breaks the lift with a mallet and pulls the skylift lever.' },
      { question: 'Who are the opponents in this episode?', answer: 'Members of the Dagger League, the group that runs out of Donovan\'s own mine and opposes the use of the sea creatures the project depends on.' },
      { question: 'What does the Deep Blue have to do with the story?', answer: 'The submersible is meant to carry the pair down to the Kraken\'s lair to take a blood sample, but its ascent system has been sabotaged and the chapter builds towards that problem.' },
      { question: 'Is there a save system in Chapter 4 Episode 2?', answer: 'Yes. Chapter 4 introduced saving, so progress is kept at checkpoints and a death costs a restart from the last one rather than from the first room.' },
    ],
    sources: [
      { label: 'Steppenwolf: Chapter 4 Episode 2 in the GGEMU catalog', href: 'https://ggemu.com/en/game/6a43ffc05d8b9d8a7f6c1c15' },
      { label: 'X-Creatures Project series overview on IGDB', href: 'https://www.igdb.com/games/steppenwolf-the-x-creatures-project' },
      { label: 'Dagger League on the Steppenwolf fan wiki', href: 'https://steppenwolfgame.fandom.com/wiki/Dagger_league' },
    ],
  },
  'steppenwolf-chapter-4-episode-3-flash-2008': {
    reviewedAt: '2026-12-20',
    summary: 'Steppenwolf: Chapter 4 Episode 3 is the 2001 Flash episode in which Meg Crimson fights the Dagger League at an oil works and captures their leader.',
    description: [
      'The oil works on the North Sea coast is where Meg Crimson takes on the Dagger League for this episode. The fight is a series of improvised accidents as much as a fight: one member slips on a spill of oil and goes into the sea, one is struck by the big hook while smoke from a ruptured pipe covers the view, one is shut inside a building by a thrown wrench, and one is crushed by falling oil drums.',
      'The tools of the works are the weapons. A crane is hooked onto a plank of drums so that the load swings down and knocks a guard out, and a cutting torch opens a way past an iron post. The last League member standing is dealt with quietly rather than loudly: Meg walks up behind him instead of running, and puts a chloroform-soaked rag over him.',
      'The leader of the League is unmasked as the episode ends. She admits what she has done, which is that she sabotaged the ascent system of the Deep Blue so the submersible cannot make its dive. Meg ties her up and leaves her for the authorities, and the sabotaged submersible becomes the obstacle that the next part of the chapter has to work around.',
      'The catalog record for this entry is the same shared one used across the series, describing a wolf and a side-scrolling platformer. That is not the game. This page follows Episode 3 of Chapter 4 of Steppenwolf: The X-Creatures Project, released as a free Adobe Flash game by Warner Bros. on April 17, 2001, and it is played in the browser here in the build that the catalog links to.',
    ],
    howToPlay: [
      'Use the terrain. Oil, pipe smoke, the hook, the crane and the drums are all in the environment, and each one removes a guard without a straight fight.',
      'Hook the crane onto the plank of drums behind the guard, cut the iron post with the torch and climb over it before activating the crane.',
      'Approach the last guard on foot rather than at a run, so that the chloroform rag can be put on him before he reacts.',
      'Open the PDA with I to check what has been collected so far, then use Space with the right item in the selected slot to apply it to the guard or the machinery.',
      'Save before the last guard. Saving arrived with this chapter, and a restart from the last checkpoint is much cheaper than a full replay of the oil works.',
    ],
    tips: [
      'The oil spill on the floor is a weapon as much as a hazard. One of the League members goes into the sea because of it, so let it do its work.',
      'Wait for the pipe smoke before using the big hook; the burst of smoke is what hides the swing.',
      'The GTS map in the bottom right of the HUD, usable while playing as Alan, still guides the search for the Kraken at this point in the series, and it is more useful than the story emails Meg receives.',
    ],
    faq: [
      { question: 'What happens in Chapter 4 Episode 3?', answer: 'Meg Crimson fights four Dagger League members at an oil works, uses the machinery of the place against them, chloroform-rags the last one standing and captures the leader, Ula.' },
      { question: 'Who leads the Dagger League?', answer: 'Ula Hargvor, the daughter of Dr. Olaff Hargvor who built the Deep Blue submersible. She is the one Meg unmasks at the end of the episode.' },
      { question: 'What did the Dagger League do to the Deep Blue?', answer: 'Ula admits that she sabotaged the ascent system of the Deep Blue submersible, so the sub cannot dive to the Kraken\'s lair the way it was meant to.' },
      { question: 'Does the player fight with weapons in this episode?', answer: 'Not really. The oil, the smoke, the crane, the hook and the chloroform rag do the work, and the Dagger League members are removed one by one.' },
      { question: 'Is the platform label on this page correct?', answer: 'The Flash label is right, since the original was a free browser game published on the Warner Bros. site in 2001 and the browser build is what plays here. The catalog description of a wolf and a platformer is not right.' },
    ],
    sources: [
      { label: 'Steppenwolf: Chapter 4 Episode 3 in the GGEMU catalog', href: 'https://ggemu.com/en/game/6a4400495d8b9d8a7f6c1e28' },
      { label: 'X-Creatures Project series overview on IGDB', href: 'https://www.igdb.com/games/steppenwolf-the-x-creatures-project' },
      { label: 'Dagger League on the Steppenwolf fan wiki', href: 'https://steppenwolfgame.fandom.com/wiki/Dagger_league' },
    ],
  },
  'steppenwolf-flash-2006': {
    reviewedAt: '2026-12-20',
    summary: 'Steppenwolf: Chapter 5 Episode 1 opens the Chupacabra chapter in San Juan, where Alan finds Octavio stabbed in a bloodied hotel room.',
    description: [
      'Steppenwolf: Chapter 5 Episode 1 is the first episode of the Chupacabra chapter in the 2001 Flash series that Sarbakan Game Studio built for Warner Bros, and it plays in the browser. The chapter relocates the two leads from the North Sea to the Caribbean, and this opening instalment puts Alan Kane on his own in San Juan, Puerto Rico, while Meg Crimson is still finding her feet in the city.',
      'The catalog record for this entry is a single generic line about a wolf-like creature and a side-scrolling platformer, and it describes nothing that happens in the episode. There is no wolf in the series: Steppenwolf is the nickname of the cryptozoologist Alan Kane. The account below follows the first episode of chapter five of the 2001 game as it was actually built, the same San Juan story that the later episodes of the chapter continue.',
      'Alan goes to the inn where Octavio Sanchez is waiting to meet a local contact, and finds the room ransacked and his colleague bleeding from a wound. The innkeeper Raoul Rodriguez has been carrying out an order from the cult that rules this part of the city for years: he laid a line of goat\'s blood from the hotel door to the room so that the Chupacabra would follow it in, and he pulled the creature away and opened a window to let it escape once it had done its work. Then he wiped the blood up, and the cult left a threatening note for the visitors who came asking questions. In the kitchen of the hotel, a man in yellow clothes comes after Alan with a knife, and Alan has to drive him off with whatever the tables and the bins hold.',
      'Most of the episode is movement rather than conversation, and the route runs across the flat roofs of San Juan, down into the hotel, and under the city. Alan takes an electrical cord from the first roof, uses it to swing to the next one, and picks up a green bottle that eats through an iron window so he can get inside without using the stairs. He ends the run below the streets, where an oil lamp keeps the rats back, and finishes at the sea wall, where a knife opens a hidden door in the brick. The chapter has a save system by now, so a mistake costs a short stretch rather than the whole episode.',
    ],
    howToPlay: [
      'Walk with the arrow keys, hold Shift with a direction to run, and use Ctrl for a short hop or Ctrl with Shift for the longer jump that clears the gaps between the roofs of San Juan.',
      'Collect the electrical cord and the green bottle before you go looking for a way into the inn, since the bottle is what opens the iron window you will need later.',
      'Press Space to pick up, drop or use whatever object is nearest, and press T to change the item sitting in the slot at the bottom left of the screen.',
      'Open the PDA with I, click one object and drag a second onto it to combine the pair into the tool the next room requires.',
      'Fight the man in yellow with the furniture around you. Plates from the table and the lid of the bin are enough to make him give ground, and the blood he leaves behind is a clue worth following.',
    ],
    tips: [
      'Read the threatening note on the bed and the message on the PDA. Both point at the goat\'s blood trail that the innkeeper used to bring the creature to Octavio.',
      'Count the objects you pick up on the way through the hotel. The knife and the oil lamp both belong to a route you will need again further down, under the city.',
      'Save often in the sewer and the sea wall stretch. The old Flash physics turn a missed jump into a long climb back through the level.',
    ],
    faq: [
      { question: 'What happens in this first episode of the Chupacabra chapter?', answer: 'Alan Kane reaches the San Juan inn where Octavio Sanchez was waiting and finds him stabbed. The innkeeper has been used by the cult to lay a trail of goat\'s blood so the Chupacabra would come to the room, and a man in yellow clothes works for the same people.' },
      { question: 'Who is Raoul Rodriguez?', answer: 'The innkeeper in San Juan. The cult has blackmailed him for years, and in this episode he follows their order and trails goat\'s blood to Octavio\'s door before pulling the creature away from the wounded man.' },
      { question: 'Does Meg Crimson appear in this episode?', answer: 'Only lightly. Alan takes the lead in San Juan while Meg is still settling into the city, and the two of them work separately through the early part of the chapter.' },
      { question: 'Is the game a side-scrolling platformer about a wolf?', answer: 'No. The catalog line says that, but the real game is a point-and-click adventure with action passages, and Steppenwolf is a nickname for the human cryptozoologist Alan Kane. There is no wolf character.' },
      { question: 'Can this episode be saved?', answer: 'Yes. The series gained a save system in chapter four, so the San Juan episodes are the first ones in the Caribbean where a death does not send you back to the beginning of the chapter.' },
    ],
    sources: [
      { label: 'Steppenwolf: Chapter 5 Episode 1 in the GGEMU catalog', href: 'https://ggemu.com/en/game/6a5abda3d4e38fc2834b7be6' },
      { label: 'X-Creatures Project series overview on IGDB', href: 'https://www.igdb.com/games/steppenwolf-the-x-creatures-project' },
      { label: 'The Brotherhood on the Steppenwolf wiki', href: 'https://steppenwolfgame.fandom.com/wiki/Puerto_Rico_Cult' },
    ],
  },
  'steppenwolf-chapter-5-episode-2-flash-2006': {
    reviewedAt: '2026-12-20',
    summary: 'Steppenwolf: Chapter 5 Episode 2 follows Meg Crimson in San Juan, where she meets the boy Pedro and the farm the Brotherhood is squeezing.',
    description: [
      'Steppenwolf: Chapter 5 Episode 2 belongs to the Chupacabra chapter of the 2001 browser game from Sarbakan and Warner Bros, and this time the camera stays with Meg Crimson. Alan is out of contact, and the episode follows the reporter through the streets of San Juan, into a farm outside the city and through a rum distillery built on the sugar-cane fields of the Dominican Republic.',
      'As with the rest of this series, the catalog entry carries one generic sentence about a wolf-like creature and a side-scrolling platformer that does not describe the episode at all. The copy here describes the second episode of chapter five of the 2001 game. Steppenwolf is the nickname the cryptozoologist Alan Kane carries, and he is not in this stretch of the story at all, which is exactly why the episode feels different from the one before it.',
      'On the street Meg runs into Pedro, a boy whose father knew Octavio Sanchez, and Pedro claims the goat blood on his family\'s animals comes from the Chupacabra. He walks her out to a farm whose owner will not let them in and who is plainly frightened. Pedro throws stones to draw the farmer away so Meg can slip inside, and what she finds there is the truth of the cult: the Brotherhood has been blackmailing the farmer for years, taking a share of what the land produces and leaving threatening notes when he tried to refuse. The chapter\'s cult calls the creature the stomach of Kali and counts 311 victims over ten years.',
      'The rest of the episode is a working farm and a working distillery, which is where the trial and error lives. There is a dog that has to be shut in the farmer\'s car before it can be passed, a key on an upper floor that has to be hooked down with a fishing line, a crowbar that opens doors the group cannot reach, and a factory floor where a saw blade rides a conveyor belt and the pipework runs in every direction. Meg has to be quick and quiet at the same time, and the inventory is the only guide the game offers: two objects are merged by dragging one onto the other on the PDA screen.',
    ],
    howToPlay: [
      'Move with the arrow keys and add Shift to run, because the farm and the distillery both punish a slow approach when a guard or a dog is nearby.',
      'Throw objects, doors and switches with Space once they are in the selected-object slot, and press T to change which item you are carrying.',
      'Open the PDA with I and drag one item onto another to make a combined tool, which is how the crowbar, the rope and the key end up in the right hands.',
      'Check the farm buildings and the yard for anything that can be used as a distraction, since the people there react to noise long before they react to you.',
      'Take the high route through the distillery when the floor is busy. The platforms above the conveyor belts are slower but far safer than the machinery below.',
    ],
    tips: [
      'The dog is a problem before it is an enemy. Shut it in the car or in a box first, and the rest of the farm becomes ordinary puzzle work.',
      'Walk the perimeter of a scene before you enter it. Several rooms here can be solved from the far side, and the front route is the one the patrols watch.',
      'There is no hint button anywhere in this episode, so write down which objects you have already combined. The PDA screen is the only map of what the game expects of you.',
    ],
    faq: [
      { question: 'Who is Pedro?', answer: 'A boy in San Juan whose father knew Octavio Sanchez. He meets Meg Crimson on the street, tells her that the Chupacabra has been taking the goats on his family\'s land, and leads her out to a farm that the Brotherhood has been extorting.' },
      { question: 'What does Meg find out at the farm?', answer: 'That the cult behind the Chupacabra attacks runs on blackmail. The farmer has been handing over a share of what he produces for years and living with threatening notes, and he is far too frightened to say so openly.' },
      { question: 'Why is this episode mostly Meg?', answer: 'Alan is separated from her during the San Juan business, so the episode hands over to the reporter. That makes the puzzles more deliberate and the danger quieter than the fighting scenes of the previous episode.' },
      { question: 'Does the Chupacabra appear in this episode?', answer: 'Not as a creature you fight. Its presence is felt through the slaughtered goats and the fear it puts into the people of the island, and the sample itself is still several episodes away.' },
      { question: 'Is the sugar mill part of the episode?', answer: 'Yes. The Dominican Republic sugar-cane fields and a rum distillery form the second half of the episode, with conveyor belts, a saw blade and pipework that need to be crossed before Meg gets out.' },
    ],
    sources: [
      { label: 'Steppenwolf: Chapter 5 Episode 2 in the GGEMU catalog', href: 'https://ggemu.com/en/game/6a5abdedd4e38fc2834b7c0b' },
      { label: 'X-Creatures Project series overview on IGDB', href: 'https://www.igdb.com/games/steppenwolf-the-x-creatures-project' },
      { label: 'Pedro on the Steppenwolf wiki', href: 'https://steppenwolfgame.fandom.com/wiki/Pedro' },
    ],
  },
  'steppenwolf-chapter-5-episode-3-flash-2006': {
    reviewedAt: '2026-12-20',
    summary: 'Steppenwolf: Chapter 5 Episode 3 is the rescue in the Chupacabra chapter, as Meg follows a dog to the docks and frees Alan from a cage.',
    description: [
      'Steppenwolf: Chapter 5 Episode 3 is the middle stretch of the Chupacabra chapter in the 2001 Flash series that Sarbakan made for Warner Bros, and it is the episode where the search for the cult and the search for Alan meet. Meg Crimson works from one end of it, a boy and his dog work from the other, and Alan Kane spends most of the episode as the prisoner the pair are trying to reach.',
      'The catalog text attached to this entry is the same generic paragraph used across the series, describing a wolf-like creature and a side-scrolling platformer, and it describes nothing real. There is no wolf in this game and no such platformer: Steppenwolf is the nickname of the human cryptozoologist Alan Kane. What follows is the third episode of chapter five of the 2001 series, following on directly from the farm and distillery of the previous episode.',
      'While Meg is inside the distillery, the Brotherhood take Pedro. A white van pulls him off the road and away, and the cult intends to pour goat\'s blood over him and hand him to the Chupacabra as a sacrifice, the way they have done with 311 people over ten years. What they leave behind is the boy\'s dog, and Meg sets the animal to work: she finds the hat Pedro had dropped and holds it to the dog\'s nose so the trail can be picked up, and the dog leads her across the harbour towards the cult\'s sanctuary at the docks. Getting there is its own puzzle, with a belt used to slide down a rope, a plank broken down into something that floats, and a second plank turned into a paddle for the crossing.',
      'Inside the sanctuary Alan is in a cage, and the way out is a machine puzzle rather than a fight. Gears have to be turned by hand, the crank has to be worked from the right side, and a key has to be found and carried across the upper floor. A charge of gunpowder opens the lock in the cage door, and once it swings, the chains that held Alan come off with bolt cutters. The chapter ends with Pedro behind bars in the cult\'s hands and Meg throwing herself in front of him while the cult prepares to call the creature down on him.',
    ],
    howToPlay: [
      'Give the dog the hat before you follow it. The animal tracks by scent, and the hat is the only link between Pedro and the direction the trail runs.',
      'Combine items on the PDA with I and a drag, then put the finished object in the selected-object slot and press Space near whatever it is meant to open.',
      'Work the cage from the top down. The crank, the gear, the key and the gunpowder each live on a different level of the sanctuary, and Alan has to end up on the lowest layer before the door will open.',
      'Switch between Alan and Meg when the screen offers it, since each of them can reach places the other cannot and the escape only works if both halves are done.',
      'Keep the goat\'s blood in mind in the final room. The cult plans to cover Pedro with it, and the creature goes after whoever wears it.',
    ],
    tips: [
      'The belt, the planks and the rope are the whole crossing, so pick up every loose object on the rooftops rather than only the one that looks useful.',
      'The gunpowder is guarded. Watch where the stranger is looking before you climb down to the ladder and take it.',
      'Do the gear puzzle slowly. Alan ends up in the wrong cage layer more often than not, and each mistake means walking the whole sanctuary again.',
    ],
    faq: [
      { question: 'What happens to Pedro in this episode?', answer: 'The Brotherhood kidnap him on the road while Meg is elsewhere, and the cult covers him with goat\'s blood so the Chupacabra will take him. Meg tracks him down with the help of his dog and reaches the sanctuary at the docks before the sacrifice goes ahead.' },
      { question: 'How does the dog help Meg?', answer: 'The cult leaves the dog behind when they take Pedro. Meg finds the hat Pedro had lost and lets the animal smell it, and the dog follows that scent to the cult\'s sanctuary at the docks.' },
      { question: 'How is Alan freed?', answer: 'From a cage in the sanctuary. The door is opened by working the gears and the crank, finding a key and blowing a charge of gunpowder into the lock, and the chains themselves are cut with bolt cutters afterwards.' },
      { question: 'Is there a hint system for these puzzles?', answer: 'No. The game expects trial and error, and the PDA inventory screen is the only help available. The emails Meg receives on it carry more story than instruction.' },
      { question: 'Where does the GTS map stand at this point in the series?', answer: 'The tracking map Alan carries is out of order in this stretch of the series and does not come back until the very end. In this episode the dog and Pedro\'s hat do the guiding instead.' },
    ],
    sources: [
      { label: 'Steppenwolf: Chapter 5 Episode 3 in the GGEMU catalog', href: 'https://ggemu.com/en/game/6a5abe5dd4e38fc2834b7c3c' },
      { label: 'X-Creatures Project series overview on IGDB', href: 'https://www.igdb.com/games/steppenwolf-the-x-creatures-project' },
      { label: 'Pedro on the Steppenwolf wiki', href: 'https://steppenwolfgame.fandom.com/wiki/Pedro' },
    ],
  },
  'steppenwolf-chapter-5-episode-4-flash-2006': {
    reviewedAt: '2026-12-20',
    summary: 'Steppenwolf: Chapter 5 Episode 4 closes the Chupacabra chapter, with the goat\'s blood decoy, the net and a vial of blood taken from the creature.',
    description: [
      'Steppenwolf: Chapter 5 Episode 4 is the last episode of the Chupacabra chapter in the 2001 Flash series from Sarbakan and Warner Bros, and it plays in the browser like the rest of the series. This is where the strand the pair have followed since the Congo comes to an end: a creature that was being used as a weapon gets taken away from the people using it, and the sample that Reggie Donovan wants goes into a syringe.',
      'The catalog record for this entry repeats the generic paragraph used across the series, describing a wolf-like creature and a side-scrolling platformer, and it does not describe the episode. The game has no wolf in it and no such platformer: Steppenwolf is the nickname of the cryptozoologist Alan Kane, who is the one who walks into the cult\'s trap at the end of this episode on his own.',
      'The cult has Pedro ready for the sacrifice and means to call the Chupacabra down on him. Alan takes a container of goat\'s blood and smears it over himself instead, so that when the creature arrives it goes for the wrong person, and he uses the confusion to kill the members of the Brotherhood and their priest. What the cult used to keep the animal under control was a whistle shaped like an ocarina, and Alan turns that instrument around: he plays it to draw the Chupacabra into a net spread on the deck of the ship at the harbour, draws the blood with a syringe, and then breaks the whistle so that nobody can call the creature again. He opens the net and lets the Chupacabra go back into the wild rather than hand it to Donovan, which is the one thing the whole project needed him not to do.',
      'The episode is built out of short sharp sequences: hiding in the brush, ducking when the creature sweeps past, swimming down to a flooded room to get the scissors, and a boat run to the lighthouse where one of the cult\'s men is lured off by the blood and taken instead. Pedro is cut free and goes home to his mother, and he tells her that he saw the Chupacabra. The chapter ends with the pair in the Caribbean with the sample they were sent for, and Octavio Sanchez, who had been a member of the cult once, waiting for them further along the road.',
    ],
    howToPlay: [
      'Apply the goat\'s blood to yourself with Space before the Chupacabra arrives, because the creature goes after whatever is covered in it and will pass a stained man by.',
      'Hold Shift to run and press Space to duck as the creature passes, since its attacks come in pairs with a long pause between them.',
      'Find the scissors in the flooded room below the harbour and use them on the ropes that hold Pedro, because the bolt cutters are for chains and the shears are for rope.',
      'Play the ocarina once the net is spread across the deck of the ship, then use the syringe on the creature while it is caught.',
      'Break the ocarina when the sample is in the syringe. The last thing the chapter wants is for the cult to be able to call the animal again.',
    ],
    tips: [
      'The creature ignores anyone without blood on them, so a stained coat is worth more than any weapon in this episode.',
      'Save before the run to the lighthouse. The boat ride and the fight on the platform are the part of the chapter where a restart costs the most.',
      'Talk to the cult members before you fight them. Their talk names the camp and tells you where the priest and the whistle are kept.',
    ],
    faq: [
      { question: 'How does Alan stop the Chupacabra from taking Pedro?', answer: 'He covers himself in the goat\'s blood that the cult meant for Pedro, so the creature goes after him instead, and he kills the cult members and their priest while it does.' },
      { question: 'What is the ocarina used for?', answer: 'The cult used a whistle shaped like an ocarina to call and control the Chupacabra. Alan takes it, plays it to draw the creature into the net on the ship, and smashes it afterwards so the cult can never direct the animal again.' },
      { question: 'Does the Chupacabra survive the episode?', answer: 'Yes. Alan opens the net and releases it rather than delivering it to Donovan, and Pedro goes home to his mother saying that he saw it for himself.' },
      { question: 'What happens to the blood sample?', answer: 'Alan draws it with a syringe once the creature is caught in the net. The sample is what the pair were sent to Puerto Rico for, and holding on to it puts them on the road to Donovan\'s compound for the final chapter.' },
      { question: 'How does the Brotherhood fit into the story?', answer: 'They are a cult in San Juan that worships Kali, calls the Chupacabra the stomach of Kali, and sacrifices people to it. Their own count is 311 victims over ten years, and Octavio Sanchez was a member before he left.' },
    ],
    sources: [
      { label: 'Steppenwolf: Chapter 5 Episode 4 in the GGEMU catalog', href: 'https://ggemu.com/en/game/6a5abeb6d4e38fc2834b7c61' },
      { label: 'X-Creatures Project series overview on IGDB', href: 'https://www.igdb.com/games/steppenwolf-the-x-creatures-project' },
      { label: 'The Brotherhood on the Steppenwolf wiki', href: 'https://steppenwolfgame.fandom.com/wiki/Puerto_Rico_Cult' },
    ],
  },
  'steppenwolf-chapter-6-episode-1-flash-2006': {
    reviewedAt: '2026-12-20',
    summary: 'Steppenwolf: Chapter 6 Episode 1 opens the finale of the 2001 Flash adventure, as Alan Kane strikes Reggie Donovan and Meg Crimson is taken prisoner.',
    description: [
      'Steppenwolf: Chapter 6 Episode 1 is the opening instalment of the closing chapter of the 2001 browser adventure built by Sarbakan and published by Warner Bros. It runs in the browser as a Flash title, and the action happens inside the Donovan compound that the pair have been hunting since the first episode.',
      'The catalog record attached to this page holds a single generic sentence about a wolf-like creature and a side-scrolling platformer, and it does not describe the episode. There is no wolf in this game: Steppenwolf is the nickname that the cryptozoologist Alan Kane carries, and he shares the screen with Meg Crimson, a magazine reporter. What follows here is episode one of chapter six of the 2001 series as it was actually made.',
      'Reggie Donovan confronts the pair in his own headquarters and tells them that from the creature emerges the creator. Alan answers with his fist, and Reggie\'s cracked cosmetic mask comes away to show a deeply wrinkled face blotched with brown spots. Reggie orders his guards to kill them both, and the conversation turns into a running escape through the compound, with the Albino, the hired assassin who has already murdered the base scientists, in the way. The two get clear of the compound, but Meg is caught and locked up as bait for Alan, and Reggie is left holding a syringe of serum mixed from Mokele-mbembe, Yeti, Kraken and Chupacabra blood.',
      'The episode alternates between click-through rooms and action passages, so a puzzle often sits one screen away from a fight. The arrow keys walk, holding Shift while pressing them runs, Ctrl hops and Ctrl with Shift jumps further, Space acts on whatever is nearest, T swaps the item in the selected slot and I opens the PDA. Nothing in the interface explains a solution, so combinations are found by trying items on each other, and an object only reacts once it is selected in the slot at the bottom left.',
    ],
    howToPlay: [
      'Open the PDA with I and drag one item onto another to fuse the pair into a third object whenever a room needs a tool that no single item provides.',
      'Drop the finished object into the selected-item slot at the bottom left, then press Space while standing next to the thing in the room that should react to it.',
      'Travel with the arrow keys, add Shift for speed, and use Ctrl for a low hop or Ctrl with Shift for the longer jump that clears the wider gaps in the compound.',
      'Press Space next to doors, crates and panels so that Alan uses them rather than walking past, and check each room for an object before you move on.',
      'When the episode turns into a fight, use the pillars and corridors to break the attacker\'s line of sight, circle around and come back at him from another side.',
    ],
    tips: [
      'Save whenever a room is cleared. The series gained a save system in chapter four, so a fatal mistake inside the compound no longer costs a whole episode.',
      'Look for the ordinary objects first. The rooms of the compound are cluttered, and the pieces that matter are usually the small ones sitting on a desk or a shelf.',
      'Leave the inventory open for a moment before you walk away from a puzzle bench. Two pieces that look useless on their own often merge into the missing tool.',
    ],
    faq: [
      { question: 'Who do you control in this episode?', answer: 'Alan Kane for most of it, the cryptozoologist whose nickname Steppenwolf comes from the title, with Meg Crimson covering the parts where she takes over. The episode follows the two of them straight after Alan punches Reggie Donovan in the compound.' },
      { question: 'Does the episode end with both of them free?', answer: 'No. Meg is caught by the Donovan Corporation and locked up as bait to draw Alan out. The rescue comes later in the chapter.' },
      { question: 'What is in the syringe Reggie holds at the end?', answer: 'The X-Creature serum, blended from the blood of the Mokele-mbembe, the Yeti, the Kraken and the Chupacabra, the four cryptids whose samples the pair collected over the earlier chapters.' },
      { question: 'Is there really a wolf in this game?', answer: 'No. The catalog blurb mentions a wolf-like creature, but the series has none. Steppenwolf is only a nickname, and the creatures on screen are cryptids and the mutated humans called Heruka.' },
      { question: 'Can the puzzles be bypassed?', answer: 'No. The rooms are click-through puzzles that have to be solved with the inventory before the action sections open, and the game offers no hints while you are stuck.' },
    ],
    sources: [
      { label: 'Steppenwolf: Chapter 6 Episode 1 in the GGEMU catalog', href: 'https://ggemu.com/en/game/6a5e50c03d77857fb734eff3' },
      { label: 'X-Creatures Project series overview on IGDB', href: 'https://www.igdb.com/games/steppenwolf-the-x-creatures-project' },
      { label: 'Reggie Donovan on the Steppenwolf wiki', href: 'https://steppenwolfgame.fandom.com/wiki/Reggie_Donovan' },
    ],
  },
  'steppenwolf-chapter-6-episode-2-flash-2006': {
    reviewedAt: '2026-12-20',
    summary: 'Steppenwolf: Chapter 6 Episode 2 covers the helicopter shot down over the compound, the death of Shelley Thompson and the taser rifle mercenaries.',
    description: [
      'Steppenwolf: Chapter 6 Episode 2 continues the closing chapter of the 2001 Flash adventure from Sarbakan and Warner Bros, and it is played in the browser. This is the stretch where the pair stop being hunted and start hunting, and it carries the two heaviest scenes of the finale.',
      'The catalog text for this entry repeats the same broad blurb used across the series, describing a wolf creature and a side-scrolling platformer, so it should not be trusted. The game follows Alan Kane, the cryptozoologist nicknamed Steppenwolf, and the reporter Meg Crimson, and the events described on this page belong to the second episode of chapter six of the 2001 series.',
      'A helicopter flight out of the compound does not last. It is shot down and Meg injures her leg in the crash, and Alan has to finish the Albino, the hired killer who took the base scientists, in a close and desperate fight at the dam before he can get away. Octavio Sanchez then helps Alan reach his wife Shelley, who is still held on the island and fading. Alan lies to her and says the experiment worked. She dies in pain anyway, and the episode ends with a new kind of enemy: Donovan Corporation mercenaries in yellow clothes and red sunglasses, posted along the corridors with rifles.',
      'That last detail changes how the combat plays. The rooms of the compound are small and the guards are posted in the doorways, so a fight starts before you can see it coming, and a doorway is the only cover most of them offer. Movement and corners matter more here than in the earlier chapters. The keys stay the same as elsewhere in the series: arrows to move, Shift added to the arrows for a run, Ctrl for a jump, Ctrl with Shift for a long jump, Space to pick things up and to use them, T to change the chosen item and I for the PDA screen, where two objects are combined by dragging one onto the other.',
    ],
    howToPlay: [
      'Move out of the line of fire as soon as a rifle starts up, because the guards fire down the corridor and a doorway is the only cover most of them offer.',
      'Use doorways and corners to cut the angle to a mercenary, then move to the side of the corridor he is not pointing at, since the rooms here are narrow.',
      'Combine items in the PDA with I and a drag before you enter a hard section, because a puzzle object is often the only thing that opens the route onward.',
      'Select the tool you want in the bottom-left slot with T and press Space near the fixture it belongs to, rather than trying to carry it while running.',
      'Read the story scenes rather than skipping them: the conversation with Shelley and the order of the final confrontation are the reason the last two episodes turn out the way they do.',
    ],
    tips: [
      'The guards have the corridor and you have the doorway, so the safe answer is a corner rather than a long straight run across an open floor.',
      'Keep an eye on the small map in the bottom right of the screen while playing Alan, since it still points out rooms and exits in this part of the compound.',
      'Expect the fights here to be short and lethal, so save before every corridor encounter instead of after it.',
    ],
    faq: [
      { question: 'What happens to Shelley Thompson in this episode?', answer: 'Octavio helps Alan find her at the secondary compound. She is dying from the damage the transformation did inside her body, Alan tells her the project succeeded, and she dies in pain. Her fate is the reason Alan goes after Reggie with no plan left to negotiate.' },
      { question: 'Who are the yellow figures with red sunglasses?', answer: 'They are mercenaries of the Donovan Corporation, and they appear for the rest of the chapter. The rifles they carry in this episode are replaced by the electric-shot guns that the guards hold in the next one.' },
      { question: 'Why are the guards in this episode different from the ones earlier in the series?', answer: 'Because the fight inside the compound is the turning point of the series. The base is defended by Donovan\'s own men, and the escape routes are narrow corridors where a single rifle covers the whole length.' },
      { question: 'Does Meg play in this episode?', answer: 'Only in part. Her leg is injured in the helicopter crash, and the playable sections lean towards Alan while the pair are separated.' },
      { question: 'Is the episode hard because of the story or the play?', answer: 'Both. The fights against the Albino at the dam and against the mercenary patrols are quick, and there is no hint button, so the item combinations have to be worked out on your own.' },
    ],
    sources: [
      { label: 'Steppenwolf: Chapter 6 Episode 2 in the GGEMU catalog', href: 'https://ggemu.com/en/game/6a5e510b3d77857fb734f010' },
      { label: 'X-Creatures Project series overview on IGDB', href: 'https://www.igdb.com/games/steppenwolf-the-x-creatures-project' },
      { label: 'Shelley Thompson on the Steppenwolf wiki', href: 'https://steppenwolfgame.fandom.com/wiki/Shelley_Thompson' },
    ],
  },
  'steppenwolf-chapter-6-episode-3-flash-2006': {
    reviewedAt: '2026-12-20',
    summary: 'Steppenwolf: Chapter 6 Episode 3 covers Meg\'s escape and the missiles, and ends with Reggie Donovan injecting the serum and turning into a green Heruka.',
    description: [
      'Steppenwolf: Chapter 6 Episode 3 is the turn of the finale of the 2001 Flash adventure by Sarbakan and Warner Bros, played in the browser. It is the episode that splits the two leads apart, sends one of them off with the weapons that will end the compound, and turns the man who paid for the whole project into the thing he was chasing.',
      'As with the rest of this series, the catalog record carries a single generic line about a wolf-like creature and a side-scrolling platformer that does not match the episode in any way. The real game stars Alan Kane, the cryptozoologist whose nickname is Steppenwolf, and Meg Crimson, and this page follows the third episode of chapter six of the 2001 series.',
      'Octavio Sanchez quietly gets Meg\'s PDA back to her and passes on what she needs to get out on her own. She works her way through the lab, reaches the arsenal and arms the warheads and missiles that will destroy the Donovan Corporation. In the other half of the story Reggie Donovan, who has been sitting in the lab for hours with a face that looks far too old for him, injects the mixed serum into himself. He loses his hair, grows green spikes down his back and becomes a green Heruka, and he kills his own guards before he goes looking for Alan. The mercenaries guarding the lab carry electric-shot guns, and they keep firing at the place where they last saw Meg, so standing still in a doorway is what gets her hit.',
      'The episode plays differently from the one before it. Much of it is a careful, room by room escape rather than a fight, so the challenge is reading the room rather than reflexes. Alan\'s tracking map is still out of order here and comes back only at the very end of the series, so the map on the screen cannot be relied on in these rooms.',
    ],
    howToPlay: [
      'Read the PDA as Meg early and often, since Octavio\'s messages carry the route through the lab and the order in which the guards have to be dealt with.',
      'Take cover behind the benches of the lab while you cross between the rooms, because the electric-shot guns of the guards fire down the length of the corridors.',
      'Move through the lab in short runs rather than long ones, since a gun that is still aimed at the spot where it last saw Meg will empty itself into the empty room.',
      'Work through the inventory combinations as you go, because the route to the warheads depends on tools that have to be merged before they can be applied.',
      'When the timer is running, decide quickly and keep moving; the fight with the mutated Reggie is easier to survive when it is taken head on than when it is fought from a corner.',
    ],
    tips: [
      'Read every screen before you press anything. The lab is full of panels and switches, and the wrong one costs a restart.',
      'Use the fight itself as the way out: the green creature kills the mercenaries around him, and clearing them first removes the shots coming at you.',
      'Save at the arsenal. What happens after the warheads are armed is a different kind of scene, and there is no way back to the quiet part of the lab.',
    ],
    faq: [
      { question: 'Who does the player control in this episode?', answer: 'Meg Crimson takes the lead for the escape through the lab, while the story also follows Alan as Reggie mutates. The two halves of the episode interlock rather than repeating the same room twice.' },
      { question: 'What does Meg arm in the arsenal?', answer: 'Warheads and missiles in the arsenal of the compound, set so that the Donovan Corporation site is destroyed. The launch itself is the business of the final episode.' },
      { question: 'What exactly happens to Reggie Donovan?', answer: 'He injects the serum mixed from the four cryptids into himself and mutates into a green Heruka, losing his hair and growing spikes along his back. He kills his own guards and then hunts Alan across the compound.' },
      { question: 'What are the guards armed with in this episode?', answer: 'The Donovan Corporation mercenaries carry electric-shot guns. They replace the rifles used in the previous episode, and they keep firing at the last position they registered, which is what makes a slow crossing of the lab dangerous.' },
      { question: 'Can I use the tracking map here?', answer: 'No. Alan\'s Global Tracking System is broken through this part of the series and only returns for the last episode. The PDA, meanwhile, is Meg\'s and carries the email trail instead of a map.' },
    ],
    sources: [
      { label: 'Steppenwolf: Chapter 6 Episode 3 in the GGEMU catalog', href: 'https://ggemu.com/en/game/6a5e51483d77857fb734f02d' },
      { label: 'Heruka on the Steppenwolf wiki', href: 'https://steppenwolfgame.fandom.com/wiki/Heruka' },
      { label: 'X-Creatures Project story overview on NamuWiki', href: 'https://en.namu.wiki/w/Steppenwolf:%20The_X-Creatures_Project/Story' },
    ],
  },
  'steppenwolf-chapter-6-episode-4-flash-2006': {
    reviewedAt: '2026-12-20',
    summary: 'Steppenwolf: Chapter 6 Episode 4 is the last instalment of the 2001 Flash series, where Alan fights the green Heruka and watches the compound burn.',
    description: [
      'Steppenwolf: Chapter 6 Episode 4 closes the 2001 Flash series by Sarbakan and Warner Bros, and it plays in the browser like the rest of the episodes. This is the last of the twenty-four, the one where the compound on the island is finally taken apart and the survivors get away.',
      'The catalog listing for this page is the same generic one-line description used across the series, naming a wolf-like creature and a side-scrolling platformer, so it describes nothing that happens on screen. The game follows Alan Kane, the cryptozoologist called Steppenwolf, and Meg Crimson, and what is written here follows the fourth episode of chapter six of the 2001 series.',
      'The fight is against the green Heruka that Reggie Donovan became when he injected his own serum. The monster cannot be put down by ordinary weapons, so the episode turns the environment into the weapon: cannon turrets on the platforms, concrete pylons to pin it under, a steam trap that scalds it and bare electrical wires that shock it. The Heruka keeps vanishing and coming back, and the compound is coming apart around the two of them. Meanwhile the missiles that Meg and Octavio set up go live, and the Donovan Corporation burns. In the last scene Meg and Octavio sail away while Alan survives on the island and watches their boat leave.',
      'Structurally this is the longest and busiest action episode of the series, and the tracking map is back on the screen for the first time since the middle chapters, which makes finding the cannon positions and the wires far easier than in earlier fights. The controls remain the familiar set of the whole game: arrows to walk, Shift with the arrows to sprint, Ctrl to jump, Ctrl with Shift for the long jump, Space for using the nearest object, T to change the held item and I for the PDA, where a second item is dragged onto the first to build a new one.',
    ],
    howToPlay: [
      'Take the cannon turrets first and use them from a distance, since the green creature shrugs off the ordinary weapons that the mercenaries carry.',
      'Trap the Heruka under a pylon when you can, because the pinned target cannot swing back and that is the moment to fire or to hit the exposed wires.',
      'Work out where the steam vents come from before you lure the creature across that stretch of the platform.',
      'Keep away from the bare electrical cables. They are the one hazard in the arena that hurts Alan as easily as it hurts the monster.',
      'Hold on through the last stand once the missiles are away, and save before the final push so a bad jump does not cost the ending.',
    ],
    tips: [
      'The tracking map is live in this episode for the first time since the middle of the series, so use it to find the turrets instead of searching the platforms by eye.',
      'The Heruka drops out of sight and reappears somewhere else, so position yourself for where it is going rather than for where it was.',
      'Cannon rounds travel slowly compared with the creature, so lead the target instead of firing where it stands.',
    ],
    faq: [
      { question: 'How does the green Heruka finally die?', answer: 'It takes a long series of hits. It is pinned under pylons, hit by the cannon turrets, caught in a blast of steam and shocked through the exposed wiring, and the weapons of the compound itself are what finish it.' },
      { question: 'Why is the environment so important in this fight?', answer: 'Because the creature cannot be hurt by the weapons the guards carry. The cannons, the pylons, the steam trap and the loose wiring are the only things that work on it.' },
      { question: 'What happens to Meg and Octavio at the end?', answer: 'They sail away from the island while the compound is being destroyed by the missiles that Meg armed, believing Alan has gone down with it. Alan is alive and watches their boat leave in the sunset.' },
      { question: 'Is there a save point before the final battle?', answer: 'Yes. The series gained saving in chapter four, so this episode can be resumed, though the last stand is hard enough that many players retry the final stretch several times.' },
      { question: 'Does anything from earlier in the series come back?', answer: 'The map on Alan\'s PDA returns here, broken through the middle chapters. The serum that made the monster is the same mixture of cryptid blood collected in the earlier chapters, which is why the man who made it ends up wearing it.' },
    ],
    sources: [
      { label: 'Steppenwolf: Chapter 6 Episode 4 in the GGEMU catalog', href: 'https://ggemu.com/en/game/6a5e517f3d77857fb734f04a' },
      { label: 'X-Creatures Project series overview on IGDB', href: 'https://www.igdb.com/games/steppenwolf-the-x-creatures-project' },
      { label: 'X-Creatures Project story overview on NamuWiki', href: 'https://en.namu.wiki/w/Steppenwolf:%20The_X-Creatures_Project/Story' },
    ],
  },
  'warriors-of-fate-ii-arcade-1992': {
    reviewedAt: '2026-12-20',
    summary: 'Warriors of Fate II is Capcom\'s 1992 arcade beat \'em up, where five Three Kingdoms generals fight through nine stages of soldiers, weapons and Wei commanders.',
    description: [
      'The board ran on Capcom\'s CPS-1 hardware and the game reached Japanese arcades on October 31, 1992 under the title Tenchi wo Kurau II: Sekiheki no Tatakai. In Chinese arcades it was sold as Sangokushi II, and the overseas release dropped the Three Kingdoms framing entirely: Cao Cao became the overlord Akkila Orkhan, and the five warriors were renamed Portor, Kassar, Subutai, Kadan and Abaka.',
      'Five warriors are playable from the first credit. Guan Yu carries the Green Dragon crescent blade and is the balanced all-rounder, Zhang Fei fights with the Serpent Spear and has the strongest throw, Zhao Yun uses a sword and a long spear and is the quickest of the five but also the one with the least staying power, Huang Zhong shoots with a bow, and Wei Yan handles a polearm. Four of the five have their own wrestling throw, and every one of them has a private special move.',
      'The stages cover the stand at Bowang, the long march after Changban and the battle at the Red Cliffs. The commanders along the way are Li Dian, Xiahou Dun, Xu Chu, Cao Ren, Zhang Liao and Xu Huang, and the run ends with Lü Bu as the last opponent and Cao Cao waiting after him. Two bonus stages sit in between and ask for fast button mashing rather than for a fight.',
      'Barrels and jars hide food that refills the health bar, and the enemies drop swords, axes, maces, daggers and polearms that the attack button throws as soon as you carry them. A gong bell summons a warhorse that gives the character a longer reach and a mounted charge, while the desperation attack, made with both buttons together, only takes health when it actually connects with something.',
      'This catalog lists the original board under the name it was sold with in China, so the 1992 release, its later console ports and the unlicensed Chinese modifications built on the same program can all arrive under similar titles. Check the title screen and the credits inside the game before you compare this entry with the Sanjiansheng version that the catalog also carries.',
    ],
    howToPlay: [
      'Open the player, click the game screen and find the two inputs the arcade board offers, attack and jump. Everything else in the game, including the throws, the mounted moves and the desperation attack, is built from those two buttons and the eight-way stick.',
      'Pick the warrior whose weapon suits the stage ahead. Zhao Yun moves fastest and is the safest of the five when a street fills up, Huang Zhong can shoot from the back of the crowd, and Zhang Fei clears the most ground on foot.',
      'Collect the food from the jars early instead of fighting on half a health bar, and pick up a weapon whenever one drops. A thrown weapon clears a group faster than a punch, and the warhorse from a gong bell makes the rest of the stage noticeably shorter.',
      'Save the desperation attack for the moment you are surrounded. It hits every enemy within reach, but it only costs health when it connects, so an early panic press can empty the bar in front of a boss.',
      'Watch where the stage ends rather than where the enemies stand. The walk to the boss is where the health bar drains, and the two bonus stages reward a fast rhythm on the attack button instead of any particular weapon.',
    ],
    tips: [
      'Learn one warrior well instead of half of all five. Each has a private special move and a private throw, and switching mid-stage gives up the position you already built.',
      'Only hit an enemy again while it is still on the ground. Attacking after it gets up breaks the combination and lets the rest of the screen close in.',
      'Ride the horse through the archers and dismount for the boss. The mounted attack has more reach, but the last fights are short enough that the horse rarely decides them.',
    ],
    faq: [
      { question: 'Is Warriors of Fate II the same game as Warriors of Fate?', answer: 'Yes. Warriors of Fate is the overseas title of Capcom\'s 1992 arcade beat \'em up, whose Japanese name is Tenchi wo Kurau II: Sekiheki no Tatakai and whose Chinese arcade name is Sangokushi II. This catalog entry keeps the name the board was sold under in China.' },
      { question: 'Who made Warriors of Fate II?', answer: 'Capcom. It was developed as the follow-up to Dynasty Wars and it ran on the Capcom Play System 1 board, which is also why the catalog lists Capcom as the developer.' },
      { question: 'How many players can play at once?', answer: 'Up to three players share the screen at the same time. The board itself has two controls, attack and jump, and every other move is a combination of those two buttons with the joystick.' },
      { question: 'Is the story about rescuing a princess?', answer: 'No. The plot follows the stand at Bowang, the march after Changban and the battle at the Red Cliffs, and it ends with Lü Bu and Cao Cao. A rescue story belongs to other games in the catalog, not to this one.' },
      { question: 'How is this different from the Sanjiansheng entry?', answer: 'The other entry in this catalog is an unlicensed Chinese modification of this game, with different items and a much easier difficulty. This page describes the original 1992 release.' },
    ],
    sources: [
      { label: 'Warriors of Fate on Wikipedia', href: 'https://en.wikipedia.org/wiki/Warriors_of_Fate' },
      { label: 'Warriors of Fate II in the GGEMU catalog', href: 'https://ggemu.com/en/game/warriors-of-fate-ii-arcade-1992' },
      { label: 'Warriors of Fate in the Arcade Museum database', href: 'https://adb.arcadeitalia.net/dettaglio_mame.php?back_games=wofr1;&game_name=wof' },
    ],
  },
  'warriors-of-fate-ii-sanjiansheng-arcade-1993': {
    reviewedAt: '2026-12-20',
    summary: 'Warriors of Fate II - Sanjiansheng is an unlicensed Chinese modification of Capcom\'s 1992 arcade beat \'em up, sold in Chinese arcades with far easier rules.',
    description: [
      'The game is Capcom\'s own 1992 board game with the program changed, and it was sold in Chinese arcades under the name Sanjiansheng, which refers to the three swords it hands out. The catalog lists Capcom as the developer because the underlying program is theirs, but the release itself is an unofficial modification and not a game Capcom published.',
      'The rules are easier and the rewards are bigger. The crates and jars that the original fills with food and the occasional plain weapon now hold upgraded blades such as the holy sword and the Kusanagi sword, and most of them are drawn with a red glow. A normal attack also comes with a sword aura, so an ordinary punch reaches further than the original did.',
      'The stage layout did not change. The same five warriors are available, the same commanders stand in the way, the same boss chain ends with Lü Bu and Cao Cao, and the board still answers to two buttons. What changed is the pace: the warriors can be swapped at any time, the fire items can be used several times in a stage, and the fights that used to empty a health bar are now short.',
      'That is why the modification became a favourite of Chinese arcades. The original board is famously hard, and clearing this version on a single credit was an achievement players used to talk about. Anyone comparing the two entries in this catalog should expect a much shorter and much safer run here.',
      'The simplest way to tell the two apart is the end of the game: the modified board shows the Sanjiansheng subtitle where the original ends on the Capcom credits. Before that, the red glow on the items and the aura on a normal attack give the version away, and the on-screen text of the modification is simplified Chinese.',
    ],
    howToPlay: [
      'Open the player, click the game screen and set the two buttons the board uses, attack and jump. The modification keeps the original controls, so a guide written for the arcade game works unchanged.',
      'Open the crates as soon as you reach them. The upgraded blades in this version are the whole point of the board, and a warrior holding the holy sword ends most of a stage before the boss arrives.',
      'Swap warriors instead of playing a whole stage with one. The modification lets you change character freely, so you can keep the quickest one for the streets and take the archer for the archers.',
      'Use the fire items early. The modification allows several uses per stage where the original allows one, and an early fire clears a group that would otherwise cost half the health bar.',
      'Do not expect the original difficulty. The fights that stop most players on the original board are short here, and the run can be finished on one credit if you keep collecting the items.',
    ],
    tips: [
      'Check an item before you walk away from it. The glow on the blade tells you whether this is a holy sword or a plain weapon, and the difference decides how fast the stage goes.',
      'Keep a second character ready. Switching is free here, so a specialist for the enemy type in front of you costs nothing.',
      'Watch the red aura on a normal attack. It is the clearest sign that the board is the modified one, and it also explains why the early stages feel much shorter than on the original.',
    ],
    faq: [
      { question: 'Is Sanjiansheng an official Capcom game?', answer: 'No. It is an unlicensed Chinese modification of Capcom\'s 1992 arcade game, built on the same program and sold in Chinese arcades. The catalog names Capcom as the developer because that is whose game was modified.' },
      { question: 'What is the difference between this and the original Warriors of Fate II?', answer: 'The stages and the five warriors are the same, but the crates hold upgraded glowing swords, a normal attack carries a sword aura, characters can be swapped freely and the difficulty is much lower.' },
      { question: 'Is this the same game as the IGS strategy title about the Three Kingdoms?', answer: 'No. The IGS game that is often listed next to this one in Chinese arcades is a turn-based strategy title, while this one is the side-scrolling action game of Capcom. The two are different products.' },
      { question: 'Why is it easier than the original?', answer: 'Because the modification raises the drop rate of the best weapons, gives the normal attack a longer reach and keeps the health bar from emptying as fast. The original board is a well known hard arcade game, and this version was made to be finished on one credit.' },
      { question: 'How can I tell which version is running?', answer: 'The modified board ends with a Sanjiansheng subtitle instead of the Capcom credits, the items it drops are drawn with a red glow, and a normal attack comes with a sword aura. The on-screen text is simplified Chinese as well.' },
    ],
    sources: [
      { label: '三国志2 三圣剑 on Baidu Baike', href: 'https://baike.baidu.com/item/%E4%B8%89%E5%9B%BD%E5%8F%B972%E4%B8%89%E5%9C%A3%E5%89%91' },
      { label: '吞食天地II 赤壁之战 on Chinese Wikipedia', href: 'https://zh.wikipedia.org/wiki/%E5%90%9E%E9%A3%9F%E5%A4%A9%E5%9C%B0II_%E8%B5%A4%E5%A3%81%E4%B9%8B%E6%88%B0' },
      { label: 'Warriors of Fate II - Sanjiansheng in the GGEMU catalog', href: 'https://ggemu.com/en/game/warriors-of-fate-ii-sanjiansheng-arcade-1993' },
    ],
  },
  'arabian-fight-arcade-1992': {
    reviewedAt: '2026-12-20',
    summary: 'Arabian Fight is a 1992 SEGA arcade beat ’em up that sends up to four players through seven Arabian-night stages of thieves, genies and monsters, with each of the four fighters carrying its own punches, kicks and a special attack.',
    description: [
      'SEGA built Arabian Fight around a single-screen side-scrolling brawl rather than a wide stage, and the screen fills quickly as thieves, knife fighters and summoned monsters close in from both edges. Four characters are selectable, each with its own reach, its own kicks and a special move that spends health to clear everything weaker nearby. The arcade board seats up to four players, so a team can hold one side of the screen while another pair works the other.',
      'Between the seven stages sit short daylight interludes that preview the boss waiting ahead, and the scenery changes with every chapter as the party moves through rooftops, courtyards and lamplit interiors. Weapons drop from certain enemies, and the health burned by a special attack can be replaced with food scattered along the floor. Nothing about the fighting is decided by chance; a hit lands because you pressed the right button at the right moment.',
      'The browser build plays the original arcade board through an emulator, so the number of players, the input mapping and the options for continuing a session come from that player rather than from the 1992 cabinet. The arcade original stays the reference for what the game is, and this page describes that cabinet version in all its details.',
    ],
    howToPlay: [
      'Pick a fighter whose reach suits your style, then walk into the crowd and learn how that character’s punches, kicks and jump behave before the stage fills up with enemies from both sides of the screen.',
      'Clear the wave in front of you first, then close the gap to the boss so that you are not surrounded when its attack pattern starts repeating and the daylight scene has already shown you what to expect.',
      'Spend health on the special attack only when a screen of minor enemies is bunched together, and pick up the food that drops so that the health you burned can be replaced before the next chapter.',
    ],
    tips: [
      'Jumping into a crowd keeps enemies from swinging at your back, but it also puts you where their blades land.',
      'Weapons lying on the floor beat the health cost of a special attack when you only face two or three foes.',
      'The daylight scenes before a boss show its silhouette, so note the shape before the stage starts.',
    ],
    faq: [
      { question: 'How many players can Arabian Fight take at once?', answer: 'The arcade board supports four players simultaneously, with each fighter sharing one side of the screen and attacking the same crowd of enemies. Whether your browser build offers the same number of simultaneous players depends on the player you are using.' },
      { question: 'What does the special move cost?', answer: 'Each fighter has one special attack that burns a slice of health to clear every weaker enemy nearby. It is a panic button for a packed screen rather than a move to spam, since the health you spend does not return on its own.' },
      { question: 'Is Arabian Fight a game of skill?', answer: 'Yes. Nothing in Arabian Fight is decided by a random number; damage, reach and enemy behaviour are all fixed, so learning the patterns of the seven stages is what carries you through.' },
    ],
    sources: [
      { label: 'Upstream catalog: Arabian Fight', href: 'https://ggemu.com/en/game/69f7c7d08639a964960f40e9' },
      { label: 'Wikipedia: Arabian Fight', href: 'https://en.wikipedia.org/wiki/Arabian_Fight' },
    ],
  },
  'bomberman-64-n64-1997': {
    reviewedAt: '2026-12-20',
    summary: 'Bomberman 64 is Hudson Soft’s 1997 Nintendo 64 entry, the first fully three-dimensional Bomberman, where bombs blast outward in every direction, four players can share a battle mode, and a small white robot defends five themed worlds from Altair.',
    description: [
      'Instead of the flat grid mazes of earlier Bomberman games, Bomberman 64 puts you in three-dimensional arenas of ramps, bridges and slopes spread over five themed worlds, from a green garden to a black fortress. Bombs detonate as a sphere rather than the old cross shape, so a single placement clears everything within a radius no matter which way the robot faces. Bomberman cannot jump at all, and reaches higher ledges by bouncing off a bomb he has just thrown.',
      'Enemies are scattered through each area rather than marching in a line, and defeating all of them opens the way to the next section. Bombs can be picked up, carried and thrown, while power-ups widen the blast, add remote-controlled bombs and grant extra armour. Twenty-four stages run across six chapters, and the last area, the Rainbow Palace, opens only for a player who has gathered a hundred gold cards.',
      'The N64 cartridge is what this build runs, so the game appears inside a browser player that supplies the controls and the saving options rather than inheriting them from the 1997 box. Four-player battles, costume parts and the controller pak all belong to the original hardware, and how many of those the browser build keeps is a setting of the player.',
    ],
    howToPlay: [
      'Walk the arenas and pick up everything on the floor before you set off a blast, because a wider radius changes how you can reach the far platforms of each section without needing a second bomb.',
      'Throw a bomb at the wall you want to land on and use it as a springboard, since Bomberman has no jump of his own and the bounce is the only way up to a higher ledge.',
      'Sweep each section until every enemy is gone, then walk through the door that opens for the next chapter and note how the new area introduces a different hazard or a different group of attackers.',
    ],
    tips: [
      'A remote-control bomb lets you detonate a charge from a safe distance, which matters when enemies throw things.',
      'Gold cards scattered through the worlds unlock the Rainbow Palace, the hardest area in the game.',
      'Carry a bomb instead of lighting it when you need to cross a gap that a single blast cannot reach.',
    ],
    faq: [
      { question: 'Can Bomberman jump?', answer: 'No, and that is the twist of the three-dimensional Bomberman. The white Bomberman has no jump button, and climbs to ledges by bouncing off bombs he throws, with the remote-control bomb making that timing much easier to manage.' },
      { question: 'How does the blast differ from the older games?', answer: 'It is a sphere instead of the four-arm cross used in the grid mazes. Everything within the radius goes up regardless of the direction Bomberman faces, which changes how corridors and open ground have to be cleared.' },
      { question: 'Does the browser version keep four-player battles?', answer: 'The original cartridge had a battle mode for four players along with arenas and team modes, and the browser build draws on the same code. How many people can join at once is a setting of the player, not of the 1997 cartridge.' },
    ],
    sources: [
      { label: 'Upstream catalog: Bomberman 64', href: 'https://ggemu.com/en/game/69d19280eb21396d61959745' },
      { label: 'Wikipedia: Bomberman 64', href: 'https://en.wikipedia.org/wiki/Bomberman_64' },
    ],
  },
  'castlevania-dracula-x-snes-1995': {
    reviewedAt: '2026-12-20',
    summary: 'Castlevania: Dracula X is Konami’s 1995 Super Famicom action platformer in which Richter Belmont hunts Countess Annette through six gothic stages, swinging a whip that drops sub-weapons like the holy water and the axe and collecting hearts from every candle he breaks.',
    description: [
      'Konami’s Castlevania: Dracula X stars Richter Belmont, sent to rescue Annette from Dracula’s castle, and the route runs through six stages of stone corridors, ruined villages and a bone-filled keep. He jumps with one button and swings the Vampire Killer whip with another, and the whip can be aimed straight ahead, slightly up or slightly down. Sub-weapons such as the cross boomerang, the throwing axe and the holy water are chosen by holding the attack button together with a direction.',
      'Hearts are the currency of the game. They drop from candles and from defeated enemies, and every sub-weapon costs a share of them, which makes breaking the candles in each room a habit worth keeping. Three difficulty levels change how much damage Richter takes and how long the stages run, so the hunt can be played as a careful grind or as a fast dash to the ending.',
      'The Japanese release is titled Akumajō Dracula X and arrived on the Super Famicom, while the western release renamed it Castlevania: Dracula X for the Super Nintendo. The browser build therefore runs the console original, and the number of continues, the input mapping and the save behaviour belong to the player rather than to the cartridge.',
    ],
    howToPlay: [
      'Break the candles in a room as you cross it, since the hearts they leave are what pay for the sub-weapon you will want in the next chamber and you cannot buy hearts anywhere else.',
      'Aim the whip by holding a direction while you attack, and switch to the holy water when a ground enemy crowds you at close range and the ordinary swing cannot reach it.',
      'Learn the jump arc on each stage before running for the exit, since the platforms in the later rooms are narrow, the drops are long and a mistimed landing costs a life.',
    ],
    tips: [
      'The holy water leaves a puddle that keeps damaging whatever stands in it, which makes it the safest answer to a shielded foe.',
      'The axe arcs over your head and hits enemies you would otherwise miss from below.',
      'Save your hearts for the boss at the end of a stage rather than spending them on the first group of zombies.',
    ],
    faq: [
      { question: 'Which sub-weapon is best against groups?', answer: 'The holy water, because it creates a burning patch on the ground rather than hitting a single target. It costs a steady stream of hearts, so it suits a room where several enemies arrive one after another.' },
      { question: 'How do hearts work?', answer: 'Richter collects hearts from candles and from the enemies he defeats, and hearts pay for every sub-weapon. Holding back on them in the early stages leaves you short of the magic you want later, which is why the candles are worth the detour.' },
      { question: 'Is this the same as Symphony of the Night?', answer: 'No. Castlevania: Dracula X stars Richter Belmont hunting for Annette, and it is a linear action platformer of stages rather than the free-roaming castle of the later Symphony of the Night, though Richter appears there too.' },
    ],
    sources: [
      { label: 'Upstream catalog: Castlevania Dracula X', href: 'https://ggemu.com/en/game/69ce963c82fc0d493a9f6c8a' },
      { label: 'Wikipedia: Castlevania: Dracula X', href: 'https://en.wikipedia.org/wiki/Castlevania:_Dracula_X' },
    ],
  },
  'contra-iii-the-alien-wars-snes-1992': {
    reviewedAt: '2026-12-20',
    summary: 'Contra III: The Alien Wars is Konami’s 1992 run-and-gun for the Super Famicom, where Bill Rizer and Lance Bean push through six stages of alien invaders, switch between two weapons at once and aim their rifles in eight directions.',
    description: [
      'The Red Falcon has left the sky and alien armies have taken over the planet, so Contra III opens with a squad on foot and never lets the player settle. Bill Rizer and Lance Bean both run, crouch, jump and fire in eight directions, and the stages mix side-scrolling corridors with top-down sections where you can aim freely behind you. The stage list includes a flight in the Red Falcon aircraft and a stretch where you ride a vehicle.',
      'Weapons arrive in capsules and in the hands of specific enemies, and the famous Spread Shot fires a fan of pellets that covers a whole screen of enemies at once. A second slot in the weapon bar holds a different weapon, so you can carry two guns together and swap with a single press when a situation calls for it. Bombs sit on the shoulder button and clear a crowded area outright.',
      'The game shipped in Japan on the Super Famicom and in the west on the Super Nintendo under the same Contra III name. This build streams the console original through a browser player, so continues, control mappings and the two-player option are provided by that player rather than by the 1992 cartridge.',
    ],
    howToPlay: [
      'Fire in the direction you are holding, because aiming eight ways is the whole trick when a soldier appears behind you or a turret slides into the corridor behind your back.',
      'Take the Spread Shot from the early capsules and keep a second weapon in the other slot, so that you never fight bare-handed when the corridor fills with the small enemies that a wide fan clears.',
      'Watch the top-down stages for the spawn points along the edges and clear them before they fill the screen, since a crowd arriving from two sides at once is much harder than a single file.',
    ],
    tips: [
      'Keep the Spread Shot when you can, because its wide fan covers more of the screen than any other weapon in the game.',
      'Swap to the Homing Missiles against a flying boss that a straight shot cannot reach.',
      'Bombs are the answer to a crowd that has surrounded you, but they cost you the rifle for a moment.',
    ],
    faq: [
      { question: 'Can two players play Contra III together?', answer: 'The original cartridge supported two players on the same screen, with Bill Rizer and Lance Bean as the two characters. Whether your browser build lets both players join at once depends on the player, which supplies the input handling the cartridge did not have.' },
      { question: 'What does the Spread Shot do?', answer: 'It fires a fan of pellets instead of a single bullet, which covers a wide arc and clears the groups of small enemies that crowd the corridors. It is the reason most players spend the whole game chasing that one capsule.' },
      { question: 'How many stages are there?', answer: 'Six, counting the Red Falcon flight and the vehicle stage, with a boss closing each of them. The last stages take place inside the alien base, where the soldiers grapple up to higher platforms rather than walking.' },
    ],
    sources: [
      { label: 'Upstream catalog: Contra III - The Alien Wars', href: 'https://ggemu.com/en/game/69ce91eb82fc0d493a9f6b15' },
      { label: 'Wikipedia: Contra III: The Alien Wars', href: 'https://en.wikipedia.org/wiki/Contra_III:_The_Alien_Wars' },
    ],
  },
  'double-dragon-iii-the-sacred-stones-nes-1991': {
    reviewedAt: '2026-12-20',
    summary: 'Double Dragon III: The Sacred Stones is Technōs Japan’s 1991 Famicom beat ’em up, a two-player globe-trotting quest across six stages in which the Lee brothers collect three sacred stones and face a champion waiting at the end of each route.',
    description: [
      'Double Dragon III on the Famicom sends Jimmy and Billy Lee away from their home town and around the world, and the journey is laid out on a map screen between stages. Six routes lead to six opponents, and each of them guards one of three sacred stones that the pair must gather before the final confrontation. Unlike the arcade originals, the action stays on one screen, so positioning matters more than chasing a target across a scrolling floor.',
      'Fighting is built around punches, kicks and a special attack for each character, with the two players able to work the same crowd from different sides. Enemies arrive in numbers and occasionally carry a weapon that can be taken from them, and the belt throws one enemy into another to set up a two-on-one. The hits and the damage never depend on a dice roll, so a stage is lost through positioning and not through luck.',
      'The game was made for the Japanese Famicom and reached western players on the NES under the Double Dragon name on the box. Here it runs inside a browser player, so the controls, the continues and the second player’s input come from that player software rather than from the original hardware.',
    ],
    howToPlay: [
      'Walk the map between stages and pick the route that ends at the holder of a sacred stone you still need, because the three stones decide which confrontation comes at the end of the journey.',
      'Fight with your back to a wall, since enemies in Double Dragon III approach from both sides of the single screen and a fighter caught in the middle of the crowd cannot reach either flank.',
      'Throw an enemy into another with the belt before you commit to a one-on-one, and take any weapon that drops, since a stolen blade turns a losing exchange into a quick win.',
    ],
    tips: [
      'Two players working opposite sides of the screen clear a wave far faster than one player in the centre.',
      'Saved weapons are worth more than bare fists once the later stages start throwing knives.',
      'A downed fighter can be revived by the other player standing over them, so keep a partner close rather than splitting up.',
    ],
    faq: [
      { question: 'What are the sacred stones?', answer: 'Three objects the two fighters must collect across the six stages, each held by one of the bosses. The map between stages shows where the remaining ones are, so the route of the game is chosen rather than stumbled into.' },
      { question: 'Is Double Dragon III a two-player game?', answer: 'Yes. The original cartridge let two players share the screen and fight the same waves, and this build inherits that code. How the second controller is handled comes from the browser player rather than from the 1991 Famicom.' },
      { question: 'What makes it different from the arcade Double Dragon?', answer: 'The Famicom entry replaces the long scrolling stages with single-screen arenas and adds a map, a treasure hunt and a roster of named opponents. It plays more like a journey than the running battles of the arcade cabinets.' },
    ],
    sources: [
      { label: 'Upstream catalog: Double Dragon III - The Sacred Stones', href: 'https://ggemu.com/en/game/69e03f9ab3f31da225de31de' },
      { label: 'Wikipedia: Double Dragon III: The Sacred Stones', href: 'https://en.wikipedia.org/wiki/Double_Dragon_III:_The_Sacred_Stones' },
    ],
  },
  'dr-stanley-s-home-2-flash-2011': {
    reviewedAt: '2026-12-20',
    summary: 'Stanley 博士の家 2 is the 2011 browser sequel from James Li, set in a hospital and a laboratory where the detective has to gather six coloured stones, untangle a time loop and find out which version of the doctor he can trust.',
    description: [
      'Stanley 博士の家 2 moves the action out of the house and into a hospital and its laboratories, and the puzzle goals change shape: instead of one door at a time, the player collects coloured stones that open the next stage. The detective from the first game returns, and the doctor he is chasing turns out to exist in two versions, one young and one who travelled forward in time, which makes the order of the puzzles matter more.',
      'The sequel also introduces the green door that stands between rooms, and it is not always a door: it is a device for moving through time, and using it at the wrong moment leaves the player in a loop they have to undo. The solutions mix physical, medical and optical reasoning, and each solved section opens a branch of the story with more than one ending depending on the order in which the rooms were finished.',
      'The upstream listing again records the platform as FLASH, which is accurate for a title distributed as a browser game in 2011 and later ported to phones. The browser build plays that original, so input and saving follow the player’s own settings rather than any cartridge or disc.',
    ],
    howToPlay: [
      'Collect the coloured stones first, because the next area of the hospital stays shut until you have them in hand, and the order of the stones decides which branch of the story opens.',
      'Try the green door in more than one order, since it moves you between points in time rather than between rooms, and a door used at the wrong moment traps you in a loop you must undo.',
      'Note which version of the doctor explains each puzzle before you commit to an order of rooms, since the young doctor and the traveller from the future disagree about what should happen.',
    ],
    tips: [
      'The stones themselves are clues; where one is found often tells you where it belongs.',
      'Finishing a room in a different order can produce a different branch of the ending.',
      'Save the wrong turns in mind, because the time door punishes a jump taken too early.',
    ],
    faq: [
      { question: 'What is the point of the coloured stones?', answer: 'They are the collection that gates progress in the sequel, one for each stage of the hospital sequence, and they are also evidence in the story about what the doctor was working on. They replace the single locked door of the first game.' },
      { question: 'Is the story connected to the first game?', answer: 'Yes, it continues the same investigation, with the same detective and the same missing doctor, and it also answers a question the first game left open about the green door. The sequel is where the research and the time travel meet.' },
      { question: 'Does it have multiple endings?', answer: 'The sequel is built around branching order, and finishing the sections in different sequences leads to different outcomes. A player who replays after one ending will find that a different sequence of rooms opens new scenes.' },
    ],
    sources: [
      { label: 'Upstream catalog: Stanley 博士の家 2', href: 'https://ggemu.com/en/game/69cab1ddbf343f26bf93c196' },
      { label: 'Wikipedia: 密室逃脱', href: 'https://zh.wikipedia.org/wiki/%E5%AF%86%E5%AE%A4%E9%80%83%E8%84%B1' },
    ],
  },
  'dr-stanley-s-home-flash-2009': {
    reviewedAt: '2026-12-20',
    summary: 'Stanley 博士の家 is a browser Flash escape-room puzzle by James Li in which a small robot and a detective search a scientist’s empty house room by room, opening locks and combining items to find the missing doctor.',
    description: [
      'Stanley 博士の家 belongs to a doctor who has vanished, and the player guides a small robot through its rooms, clicking on objects to open locks, take what is useful and try one thing on another. Nothing moves in real time and there is no combat; the whole game is a chain of small locks solved by noticing what a room contains. The puzzles lean on items that look ordinary until a different pairing makes them obvious.',
      'The rooms are the puzzle, so clicking a surface early is how the later solutions get found: a key that opens a drawer, a drawer that holds a bottle, a bottle that goes somewhere specific. Notes and clues sit in plain sight and reward a second look, and a puzzle solved in one room often supplies the item the next one needs. The Chinese original came first, with an English interface added in a later edition of the game.',
      'The upstream listing gives the platform as FLASH, and that is what it was: a browser game rather than a console release, distributed as a Flash file opened inside a page. The browser build plays that original through a player, so the saving options and the input handling come from the player and not from any retail version.',
    ],
    howToPlay: [
      'Click every visible object in a room before you leave it, since a key you ignored on the way in is often the very item that the next door asks for and the next room hides.',
      'Read the notes and pictures in the house, because the order of two actions is usually written down somewhere and the clue is often a small detail rather than an obvious instruction.',
      'Carry the useful item to the place it was clearly meant for, and try the obvious pairings before searching for a hidden one, since the room rewards the simple answer most of the time.',
    ],
    tips: [
      'Solving one puzzle often opens the door the next room needs, so finish a room before running ahead.',
      'Items that look like decoration are usually the tools of the puzzle rather than filler.',
      'A locked door tells you what is missing more often than the objects lying around it do.',
    ],
    faq: [
      { question: 'Who is Stanley?', answer: 'The doctor whose house you are searching, and the reason the story starts: an investigator arrives at the invitation of a scientist who cannot be found. His disappearance and the research he left behind are the thread the puzzles hang on.' },
      { question: 'Do I control the robot or the detective?', answer: 'The robot is the figure you click around with, moving from object to object to try items and open routes. Story beats are carried by the detective, and the scenes between rooms fill in what the robot cannot see.' },
      { question: 'Was Stanley 博士の家 released on a console?', answer: 'No. It is a Flash browser puzzle, and the upstream listing marks it as FLASH for that reason. Later entries in the series were also browser titles before the author moved to mobile releases.' },
    ],
    sources: [
      { label: 'Upstream catalog: Stanley 博士の家', href: 'https://ggemu.com/en/game/69c15f20ae50a5875bfc25be' },
      { label: 'Wikipedia: Point-and-click adventure', href: 'https://en.wikipedia.org/wiki/Point-and-click_adventure' },
    ],
  },
  'dragon-fighter-nes-1991': {
    reviewedAt: '2026-12-20',
    summary: 'Dragon Fighter is a 1991 Famicom platformer from Culture Brain in which a lone hero crosses six fantasy stages of monsters and traps to rescue a kidnapped princess, collecting power-ups that add projectiles and a stretch of invincibility.',
    description: [
      'A dragon warrior is the player character in this Culture Brain title, and Dragon Fighter gives that warrior the familiar quest: six stages, a kidnapped princess at the end of them, and a sword between the hero and whoever took her. Movement is simple, a D-pad, a jump button and an attack button, but the stages are stacked with the usual hazards, spikes, pits and enemies that move in fixed patterns rather than chasing the player freely.',
      'The power-ups spread the hero’s options out over the run. One adds a projectile that flies across the screen, another grants temporary invincibility that is worth spending on a hard stretch of platforming, and a health item restores what the previous stage took. Each stage ends with a boss, and the later ones demand more precision on the jumps than the opening screens ask for.',
      'The game was made for the Japanese Famicom and is listed upstream under that label, so it is a home console title rather than a western console release. Here it runs inside a browser player, where the input mapping, the continues and the saving options come from the player and not from the original cartridge.',
    ],
    howToPlay: [
      'Collect the health and the invincibility items before you reach a difficult stretch, since the stages rarely offer a second chance and a missed jump usually costs a life outright.',
      'Learn where the fixed enemy patterns start, because the hazards in the later stages leave little room to improvise and a soldier who walks in a set rhythm can be avoided easily.',
      'Use the projectile power-up on the groups of enemies that sit above the gaps you have to cross, since a flying attack clears a ledge without exposing the hero to the edge itself.',
    ],
    tips: [
      'Invincibility earned in an easy stage is worth saving for the boss that follows.',
      'The jumping is predictable, so watch one enemy’s jump and copy its timing.',
      'A sword swing covers the space in front of the hero, so turn before you swing at a ledge.',
    ],
    faq: [
      { question: 'How many stages does Dragon Fighter have?', answer: 'Six, each ending in a boss, with the princess waiting behind the last one. The early stages are wide and forgiving, while the later ones narrow down and fill the floor with hazards.' },
      { question: 'What do the power-ups do?', answer: 'One adds a projectile that travels across the screen, another grants temporary invincibility, and a third restores health. Taken together they let you cross the harder stage layouts without losing a life at every gap.' },
      { question: 'Is it an arcade game?', answer: 'No, it is a Famicom cartridge title from Culture Brain, released for the Japanese home console in 1991 and listed upstream under that platform. The arcade-style labelling of its scrolling combat comes from the era, not from its format.' },
    ],
    sources: [
      { label: 'Upstream catalog: Dragon Fighter', href: 'https://ggemu.com/en/game/6a12c41ed101760466e09ef1' },
      { label: 'Wikipedia: Dragon Fighter', href: 'https://en.wikipedia.org/wiki/Dragon_Fighter' },
    ],
  },
  'fifa-2000-major-league-soccer-ps1-1999': {
    reviewedAt: '2026-12-20',
    summary: 'FIFA 2000: Major League Soccer is EA Canada’s 1999 PlayStation football simulation, sold under the Major League Soccer licence with the North American clubs instead of the usual European rosters and built around passing play and one controlled player at a time.',
    description: [
      'This edition of FIFA 2000 carries the Major League Soccer name, and the difference from the European release is the licence: American and Canadian clubs replace the usual teams, and the mode built around them sits alongside the international and European competitions. The playing model is the EA one of that period, with a single player under your control at any moment and the direction pad used to run, turn and close down.',
      'Attacking is a matter of working the ball around rather than driving forward alone: passing opens the space that a shot needs, and the timing of the shot decides whether it goes in. On defence you switch between players to apply pressure, tackle to win the ball and put the keeper in front of the net when the move breaks down. Match length, difficulty and the rules are all set in the menus before kick-off.',
      'The upstream listing names PlayStation 1 as the platform, which matches the 1999 console release rather than any later edition, and the game also appeared on PC in the same period. Here the console version runs through a browser player, so the controller mapping and the saving options come from that player rather than from the disc.',
    ],
    howToPlay: [
      'Pass the ball to a teammate who is free, because the shot you can take alone is rarely the shot you can score from, and one pass sideways opens the lane that a run does not.',
      'Hold the sprint button in bursts rather than for the whole match, so your player still has legs left in the closing minutes when the other side starts to press the whole team.',
      'Switch to the nearest defender when the other team gets through, and clear the ball toward safety rather than trying to win it back at once, because a bad challenge costs two players.',
    ],
    tips: [
      'Timing the shot with the direction pad gives more power and placement than pressing it at full stretch.',
      'The Major League Soccer squads are smaller and less familiar, so learn the positions of the teams you actually pick.',
      'Crossing from wide areas pays off against defences that sit deep and clear the middle.',
    ],
    faq: [
      { question: 'What is different about the Major League Soccer edition?', answer: 'It is FIFA 2000 sold with the North American league licence, so the club teams are the American ones rather than the European sides of the standard release, and the mode around them is built for those clubs.' },
      { question: 'Is the match a game of skill?', answer: 'Yes, and the outcome is decided by what you do with the ball. Passing, positioning and the timing of a shot all change the result, and no dice or random number is involved in scoring a goal.' },
      { question: 'How many players are on the pitch?', answer: 'The full eleven per side, with EA controlling everyone except the footballer under your command. You switch between them, which is why the player you are holding decides what the rest of the team can do around the ball.' },
    ],
    sources: [
      { label: 'Upstream catalog: FIFA 2000: Major League Soccer', href: 'https://ggemu.com/en/game/69d19028eb21396d61959419' },
      { label: 'Wikipedia: FIFA 2000', href: 'https://en.wikipedia.org/wiki/FIFA_2000' },
    ],
  },
  'final-fantasy-adventure-gb-1991': {
    reviewedAt: '2026-12-20',
    summary: 'Final Fantasy Adventure is Square’s 1991 Game Boy action role-playing game, the first of the Mana series, in which a young hero escapes from a dungeon, pushes back the darkness around the Mana Tree and grows stronger with every weapon he finds.',
    description: [
      'Square opened the Mana line with Final Fantasy Adventure, an action role-playing game on the Game Boy, and the difference from the usual menu-driven RPG is that combat happens in real time: walk into an enemy and the hero swings whatever is in his hand. Four characters are available, each with a different attack and a different secondary item, so the choice at the start shapes the run. The hero begins as a prisoner, breaking out before the quest starts.',
      'The goal is the Mana Tree, which carries the power of the world and is under threat from the darkness that has crept into the land. Dungeons hold the tricks the series is known for, blocks that have to be pushed into place, switches that open secret rooms, and chests that hide the better swords. Experience comes from fighting, and levels raise health and damage, but the equipment a hero picks up often matters more than the level number.',
      'The upstream listing gives the platform as Game Boy, and the game was a Game Boy title in 1991, built for a screen of 160 by 144 pixels in four shades of green. This build plays that cartridge in a browser player, so the button mapping, the saving options and any extra conveniences belong to the player and not to Square.',
    ],
    howToPlay: [
      'Push blocks and check the walls of a dungeon as you go, since the switch that opens the next area is often hidden behind one and the room you cannot enter is the room with the better sword.',
      'Swing your weapon while walking into an enemy, because the combat here is real time and a mistimed step leaves the hero open while the blow you were going to make never lands.',
      'Swap to a different weapon once you find a better one, since the sword you start with is outgrown quickly and the enemies later in the game shrug off the old blade entirely.',
    ],
    tips: [
      'A secret room usually holds the best weapon in the dungeon, so open every wall you can.',
      'The attack button works on its own while you walk, which keeps the fights flowing.',
      'Healing items are scarce, so finishing a fight quickly saves more than the fight itself.',
    ],
    faq: [
      { question: 'Is this the first Mana game?', answer: 'Yes. Final Fantasy Adventure for the Game Boy in 1991 opened the Mana series, and the later entries such as Secret of Mana and Trials of Mana grew out of it. The Game Boy original mixes real-time fighting with the exploration of a traditional RPG.' },
      { question: 'Can you choose a character?', answer: 'There are four characters to pick from, each with its own starting weapon and its own secondary item, and the choice is made at the beginning of the game. It changes how the early fights feel, since the character you take sets the pace.' },
      { question: 'What do the levels do?', answer: 'Experience from battles raises a hero’s level, which increases health and attack power. Because equipment also improves through the run, the levels matter less than the sword and the armour you have found by the time you reach a boss.' },
    ],
    sources: [
      { label: 'Upstream catalog: Final Fantasy Adventure', href: 'https://ggemu.com/en/game/69d1995eeb21396d61959c7e' },
      { label: 'Wikipedia: Final Fantasy Adventure', href: 'https://en.wikipedia.org/wiki/Final_Fantasy_Adventure' },
    ],
  },
  'final-fantasy-ii-wsc-2001': {
    reviewedAt: '2026-12-20',
    summary: 'Final Fantasy II on WonderSwan Color is Square’s 2001 remake of the 1988 Famicom sequel, a turn-based role-playing game in which the party of four heroes fights the Palamecian Empire while the proficiency system raises the skills the player actually uses.',
    description: [
      'Final Fantasy II on WonderSwan Color keeps the story of the original: a small party of rebels taking on the Palamecian Empire after a peace treaty turns sour. What Square changed is the setting and the pace. The battles stay menu-based on the handheld, with Attack, Magic and Item commands chosen for each hero in turn, while the world map, the towns and the equipment all remain from the Famicom design.',
      'The notable system is proficiency. Every character tracks the weapons and spells they use, and the more often a particular skill is chosen, the better that hero becomes at it, so a party built around a small set of reliable actions grows strong in those actions and weak everywhere else. Experience points still arrive after battles, but the shape of the party matters more than any single level.',
      'This is a handheld release rather than a console one, and the upstream listing marks it as WonderSwan Color accordingly. The browser build runs that handheld original through a player, so the controls, the number of quick saves and any multiplayer options come from the player software rather than from the cartridge.',
    ],
    howToPlay: [
      'Choose the same two or three actions for a hero on every battle, so the proficiency system raises the skills your party actually relies on instead of spreading thin over everything.',
      'Walk the world map between towns and dungeons, since new equipment and new spells are found in the smaller towns and a dungeon run without them ends badly for the party.',
      'Use a spell that exploits an enemy’s weakness when a boss fight starts, rather than repeating the attacks that already work and letting the enemy heal itself back to full.',
    ],
    tips: [
      'A hero kept on one weapon becomes good at it fast, but stays weak everywhere else.',
      'Town shops restock with better stock as the story moves on, so re-buy before the late dungeons.',
      'Healing magic early keeps a party that has been walking all day.',
    ],
    faq: [
      { question: 'What does proficiency do?', answer: 'Each character remembers which weapons and spells you use most and grows better at them, so the party can be steered into specialists. The cost is that anything you rarely touch stays weak, which makes early choices hard to undo.' },
      { question: 'Is the WonderSwan Color version different in content?', answer: 'The remake keeps the same plot and characters as the Famicom original and updates the presentation for the colour screen, with faster menus and the battle flow reworked around the smaller display. It is the same adventure, not a new chapter.' },
      { question: 'How does combat work?', answer: 'Turn by turn, with a command menu for each hero: Attack, Magic or Item, and the enemy acting afterwards. Nothing is timed, so a fight is won by preparation and by the spells you have learned, not by reflexes.' },
    ],
    sources: [
      { label: 'Upstream catalog: Final Fantasy II', href: 'https://ggemu.com/en/game/69d18ce2eb21396d6195939d' },
      { label: 'Wikipedia: Final Fantasy II', href: 'https://en.wikipedia.org/wiki/Final_Fantasy_II' },
    ],
  },
  'final-fantasy-legend-iii-gb-1991': {
    reviewedAt: '2026-12-20',
    summary: 'Final Fantasy Legend III is Square’s 1991 Game Boy role-playing game, a prequel that sends a party of heroes back through time to stop the Pureland catastrophe and lets them eat monster meat to change their own stats permanently.',
    description: [
      'The heroes of Final Fantasy Legend III come from the far future and travel backwards through time to a world that has not yet suffered the Pureland, and the game follows them across eras as they try to change what is coming. Towns, dungeons and a world map make up the route, and ordinary encounters stand between the party and the next key item the plot needs.',
      'The Mutant system is the odd one out. Any character can eat the flesh of a defeated monster and take on some of its traits permanently, which changes the hero’s statistics and abilities for good, and the meat carried by a party is limited by what the enemies drop. A hero who has been fed the right meat becomes a different fighter, and there is no undo once the meal is taken.',
      'The Game Boy cartridge is what this build runs, and the upstream listing names Game Boy for that reason. The browser player supplies the controls and the save options, and the handheld had no battery backup of its own, so where a save lands is a property of the player and not of the cartridge.',
    ],
    howToPlay: [
      'Explore a town and its dungeon completely before moving on, because the key item for the story is often left in a side room that a quick pass through the centre of the map skips.',
      'Feed the meat of a defeated monster to a character whose weakness is holding it back, and accept that the change is permanent, since a hero who eats the wrong flesh keeps it for the rest of the run.',
      'Travel between the eras deliberately, since each one holds a puzzle that the others cannot solve and the era you visit first decides which of them can be opened at all.',
    ],
    tips: [
      'Meat from an ordinary monster is worth little, so save the strange drops for the character that needs them.',
      'Airship travel opens once you have it, and whole eras of the story sit behind that single unlock.',
      'Magic points refill slowly, so a boss that casts is better met with a weapon than with spells.',
    ],
    faq: [
      { question: 'What is the Mutant system?', answer: 'It lets a character eat the meat of a monster they defeated and keep some of its traits, altering their statistics and abilities for good. It makes the party something you build across the whole adventure rather than something that levels up evenly.' },
      { question: 'How does time travel work?', answer: 'The party arrives in the past and moves between eras by airship as the story advances, and events in one era change what is possible in another. A puzzle that blocks the way in one period is often solved by visiting a different one first.' },
      { question: 'Is it turn-based?', answer: 'Yes. Battles are menu-driven, with Attack, Magic and Item chosen for each character in turn, and the focus is on preparation and resource management rather than quick reactions. The Game Boy original had no timer to beat.' },
    ],
    sources: [
      { label: 'Upstream catalog: Final Fantasy Legend III', href: 'https://ggemu.com/en/game/69d1995deb21396d61959c78' },
      { label: 'Wikipedia: Final Fantasy Legend III', href: 'https://en.wikipedia.org/wiki/Final_Fantasy_Legend_III' },
    ],
  },
  'final-fantasy-wsc-2000': {
    reviewedAt: '2026-12-20',
    summary: 'Final Fantasy on WonderSwan Color is Square’s 2000 remake of the 1987 Famicom classic, an action-leaning role-playing game in which the Warrior of Light crosses side-scrolling stages, collects the four elemental crystals and fights with a sword and mapped-out magic.',
    description: [
      'The remake takes the first Final Fantasy and turns its battles into something faster and more physical, with the Warrior of Light moving through side-scrolling stages, jumping between platforms and meeting enemies in real-time sword attacks rather than a menu of commands. Magic is the second half of the fight, with spells assigned to quick-select buttons so they can be called up mid-battle instead of through a slow menu.',
      'The quest is the one from 1987: gather the four elemental crystals and defeat Chaos, and the stages carry the same enemies as the Famicom original while adding the movement and the damage that the colour screen makes possible. A password system saves the adventure, which fits a handheld where a battery-backed memory card was never part of the deal.',
      'The upstream listing marks the platform as WonderSwan Color, and that is where the remake appeared, released in Japan at the end of 2000 and bundled with the colour console. The browser build runs that handheld original, so the controls, the saves and the options come from the player rather than from the cartridge.',
    ],
    howToPlay: [
      'Move through the side-scrolling stages and cut down the enemies that come at you, since the fight here is real time rather than a menu, and hesitation in a corridor is what gets the Warrior of Light hit.',
      'Bind the spells you use most to the quick-select buttons, so casting costs a second of attention instead of a menu trip, and keep one healing spell on a button you can reach while you run.',
      'Collect the elemental crystals as you go, since the boss at the end of the quest wants all four of them and the later caves hide the last of them behind a long detour.',
    ],
    tips: [
      'A warrior who never fires magic can still finish, but the late stages punish slow reactions badly.',
      'The password is worth writing down, because the handheld version cannot hold a save between sessions.',
      'Losing health in the caves is cheaper than losing it in the final dungeon.',
    ],
    faq: [
      { question: 'How is this different from the original Famicom game?', answer: 'The remake keeps the crystals, the enemies and the story of the 1987 Famicom version, and rebuilds the battles around faster action and side-scrolling stages. It is the same adventure with the fight reworked for a colour handheld.' },
      { question: 'Does it have magic?', answer: 'Yes, and the magic is bound to quick buttons on the WonderSwan Color so a spell can be cast without leaving the action. Healing and elemental attacks are worth keeping on those buttons, and one of them will save your life in a pinch.' },
      { question: 'Can you save?', answer: 'The handheld original used a password written down and typed back in, rather than a battery-backed save. What the browser build offers for saving is set by the player and may go beyond what the cartridge ever did.' },
    ],
    sources: [
      { label: 'Upstream catalog: Final Fantasy', href: 'https://ggemu.com/en/game/69d18cdfeb21396d6195938b' },
      { label: 'Wikipedia: Final Fantasy', href: 'https://en.wikipedia.org/wiki/Final_Fantasy' },
    ],
  },
  'hot-wheels-turbo-racing-n64-1999': {
    reviewedAt: '2026-12-20',
    summary: 'Hot Wheels: Turbo Racing is Stormfront’s 1999 Nintendo 64 racer, built around forty die-cast style cars and courses stacked with loops, jumps and hidden shortcuts. Winning races opens secret tracks, and finding a mystery car bonus in each course adds another vehicle to the garage.',
    description: [
      'Hot Wheels: Turbo Racing puts forty vehicles drawn from the toy range on the track, including the Twin Mill and the Cat-A-Pult, and six of them line up in any single race. Every course is themed after a stretch of fantasy landscape, and the loops and mid-air jumps form part of the racing line rather than serving as decoration.',
      'Two rewards sit behind the races. Secret tracks appear once you have won enough of the visible ones, and each course hides a mystery car bonus that unlocks another vehicle. A stunts move, performed by holding a direction while your car is in the air, fills the turbo meter that gives the extra speed.',
      'This page runs the Nintendo 64 version through a browser player, so the steering, the turbo button and the boost pads all come from the player’s own mapping rather than from the retail box. Electronic Arts published the same title for PlayStation in the same year, and the two releases carry their own course lists.',
    ],
    howToPlay: [
      'Read the browser control mapping and confirm the accelerator, the brake, the turbo button and the camera behaviour before you start a cup, since the arcade-style handling punishes an unfamiliar layout.',
      'Hold a direction on the analog stick while the car is airborne to load the turbo meter, then spend that charge on the long straights between the jumps and loops.',
      'Collect every mystery car bonus you can find on a course, because the garage fills slowly and the faster vehicles make the later cups much easier to hold a clean line on.',
    ],
    tips: [
      'Land jumps with the car pointing where you want to go; a sloppy landing costs more speed than the jump gains.',
      'Spend turbo on straights, not on corners, where the extra grip and the extra speed fight each other.',
      'Racing wide and clean early beats rubbing walls, because contact with barriers slows you down far more than a tight line.',
    ],
    faq: [
      { question: 'How many cars are in Hot Wheels: Turbo Racing?', answer: 'Forty, taken from the Hot Wheels toy line and including the Twin Mill, the Cat-A-Pult and Kyle Petty’s 1999 NASCAR car. Six cars take part in a single race.' },
      { question: 'Do the tracks change as you progress?', answer: 'Winning races unlocks secret tracks that are not part of the starting course list, and each course hides a mystery car bonus. Progress therefore comes from both the calendar and the exploration.' },
      { question: 'Is this the PlayStation or the Nintendo 64 release?', answer: 'This catalogue entry labels the build as Nintendo 64, and the browser player runs that version. The same game was also published for PlayStation in 1999, and the two versions differ in some details.' },
    ],
    sources: [
      { label: 'Upstream catalog: Hot Wheels: Turbo Racing', href: 'https://ggemu.com/en/game/69d1928ceb21396d61959781' },
      { label: 'Wikipedia: Hot Wheels Turbo Racing', href: 'https://en.wikipedia.org/wiki/Hot_Wheels_Turbo_Racing' },
    ],
  },
  'initial-d-another-stage-gba-2003': {
    reviewedAt: '2026-12-20',
    summary: 'Initial D: Another Stage is MTO’s Japan-only Game Boy Advance entry in the Initial D series, a story-driven mountain-pass racer where you pick techniques corner by corner instead of steering directly. The catalogue lists it as 2003, though the original Japanese release is documented as April 2002.',
    description: [
      'The driving in Initial D: Another Stage is decided with timed commands rather than a stick. At each corner you choose how to brake and how to slide, and the game resolves the choice for you, so a mistimed command ends in a crash or a run that quietly costs seconds.',
      'Between races you work part time at a petrol station to fund one of eight cars, and the story follows a newcomer from Gunma who joins the Akina SpeedStars and aims at Project D. Characters such as Takumi, Ryosuke and Keisuke appear, and the ending depends on how far you get into the group.',
      'The listing describes a direct downhill drifter where you tap the brake while turning. That is a loose summary: the handheld original resolves corners through your choices of braking, drift and gutter-running technique, so expect menus and dialogue between the battles rather than continuous steering.',
    ],
    howToPlay: [
      'Open the player control panel and learn the command menu, then read the situation text shown before each corner so you know which technique is being asked for at that point.',
      'Choose braking, drift or gutter-running commands for every corner of a pass, and remember that a mistimed choice crashes the car and costs you valuable time rather than a life.',
      'Spend the money you earn at the petrol station on one car at a time, and keep practising the hairpins until the corner commands land in the order you expect.',
    ],
    tips: [
      'Pick a car and learn its cornering behaviour before you change anything; the eight cars handle differently.',
      'Read the corner description first, because the game tells you what kind of bend is coming and the command differs.',
      'Save before story scenes, because dialogue choices can shift which battles you are allowed to attempt.',
    ],
    faq: [
      { question: 'Is Initial D: Another Stage the same as Sega’s Initial D Arcade Stage?', answer: 'No. Another Stage is a Japan-only Game Boy Advance release by MTO with story scenes and command-based corner choices. Sega’s Initial D games are the separate arcade and console racing series built around direct steering.' },
      { question: 'When was Another Stage released?', answer: 'The catalogue entry dates this build to 2003, but the Japanese original was released on April 26, 2002, so the year in the listing appears to be off by a little.' },
      { question: 'Do you steer the car yourself during a race?', answer: 'Not directly. You choose timed commands for each corner, and the game performs the braking and the drift for you. The continuous steering belongs to Sega’s Initial D titles.' },
    ],
    sources: [
      { label: 'Upstream catalog: Initial D - Another Stage', href: 'https://ggemu.com/en/game/69ee5263112713db8b333b6b' },
      { label: 'Wikipedia: List of video games based on anime or manga', href: 'https://en.wikipedia.org/wiki/List_of_video_games_based_on_anime_or_manga' },
    ],
  },
  'international-superstar-soccer-64-n64-1997': {
    reviewedAt: '2026-12-20',
    summary: 'International Superstar Soccer 64 is Konami’s 1997 Nintendo 64 football game, released first in Japan as Jikkyō J.League Perfect Striker. It brought the Super Nintendo series forward with animated players, near-authentic national kits and a World League mode covering every other side in the game.',
    description: [
      'The action in International Superstar Soccer 64 is the familiar ten-a-side loop of dribbling, passing and shooting, with the difference lying in presentation: the players run on the pitch with lifelike animation rather than sliding sprites, and the kits of each national team are close to the ones worn in 1997.',
      'Six modes are on offer, including a single match, a league battle, a penalty shoot-out, an International Cup round robin and a World League of seventy matches against every other team. You can also assign one of your players to man-mark a specific opponent, which shapes how a tight match is handled.',
      'Reviewers of the period singled out the control of the analog stick and the multiplayer as the strongest parts, and the game took the console sports game of the year award at the time. The Japanese release carried a different selection of national sides, adding Bolivia, Yugoslavia, Iran, Australia, Canada and Saudi Arabia to the western list.',
    ],
    howToPlay: [
      'Set the player controls to the analog stick and check the pass, shoot and sprint buttons before kickoff, because the game rewards short passes and quick release over long balls.',
      'Build possession with short passes in your own half, then look for the through pass that releases a striker behind the defence once the opponent starts to drop back deep.',
      'Assign one of your outfield players to man-mark the opponent’s danger man when a match is level, and set your goalkeeper to face the shot when a corner or a free kick arrives.',
    ],
    tips: [
      'Short passes beat long balls early on, because the artificial intelligence closes the space in front of your forwards.',
      'Keep one forward making runs while the rest of your side hold the width, so the through ball has somewhere to go.',
      'Shoot with the weaker foot when a defender is closing you down; placement beats power in this engine.',
    ],
    faq: [
      { question: 'What is the difference between ISS 64 and the PlayStation version?', answer: 'The Nintendo 64 game shares the player data and the feel of the PlayStation release, but it upgraded the presentation with three-dimensional animation and gave the teams near-authentic kits. It also introduced South Africa in place of Morocco.' },
      { question: 'Which national teams can you pick in the Japanese version?', answer: 'Besides the western selection, the Japanese release adds Bolivia, Yugoslavia, Iran, Australia, Canada and Saudi Arabia, and it also counts Turkey as an Asian side, which the later Japanese version corrected.' },
      { question: 'Does International Superstar Soccer 64 support multiplayer?', answer: 'Yes. Local multiplayer was one of the aspects reviewers praised most, and the game is remembered as one of the strongest multiplayer experiences on the Nintendo 64.' },
    ],
    sources: [
      { label: 'Upstream catalog: International Superstar Soccer 64', href: 'https://ggemu.com/en/game/69d1928beb21396d6195977b' },
      { label: 'Wikipedia: International Superstar Soccer 64', href: 'https://en.wikipedia.org/wiki/International_Superstar_Soccer_64' },
    ],
  },
  'international-superstar-soccer-pro-ps1-1997': {
    reviewedAt: '2026-12-20',
    summary: 'International Superstar Soccer Pro is Konami’s 1997 PlayStation football game, sold in Japan as World Soccer: Winning Eleven ’97 and in North America as Goal Storm ’97. It carried thirty-two international sides, real kits and four stadiums into the series’ most crowded release window.',
    description: [
      'The squads in International Superstar Soccer Pro are fictional, with sixteen invented players in each of the thirty-two national teams, but the kits are the real thing, complete with manufacturer logos and national emblems. Thirteen formations and eight tactical strategies sit behind the team sheet, so the shape of the side is your call before kickoff.',
      'Four stadiums are included and the modes range from an exhibition to an international cup, a league competition and a penalty shoot-out. The game supports one or two players, and the PlayStation build was the first in the series to arrive in North America under a Western name.',
      'Reviewers noticed that the presentation and the animation carried over from the Japanese entries that preceded it, and the European release drew a full five out of five from Computer and Video Games. The same engine later surfaced as the Winning Eleven series in Japan.',
    ],
    howToPlay: [
      'Configure the player controls and check the directional pad against the shoot, pass and sprint buttons, then set a formation before you start a match in the first squad selection.',
      'Use the sprint button to carry the ball into space, and release it into a short pass rather than a hopeful through ball, so the move survives the first defender.',
      'Change the formation and the tactical strategy between matches when your opponent is winning the middle of the pitch, and set the goalkeeper to cover the angle you keep conceding from.',
    ],
    tips: [
      'A drawn midfielder often beats a full attacker, because the run draws two defenders away from your striker.',
      'Learn the shortcut to the through ball from the manual before you need it in a cup match.',
      'The penalty shoot-out mode is a good place to practise your placement before a match that ends in one.',
    ],
    faq: [
      { question: 'Is International Superstar Soccer Pro the same game as Goal Storm ’97?', answer: 'Yes. Goal Storm ’97 is the North American name for this game, and Winning Eleven ’97 is its Japanese name. It is the PlayStation entry in Konami’s International Superstar Soccer line of 1997.' },
      { question: 'How many teams are in the game?', answer: 'Thirty-two international sides based on the 1996-97 season, each with sixteen fictional players and accurate home, away and goalkeeper kits carrying manufacturer logos and national emblems.' },
      { question: 'Which platforms does this entry cover?', answer: 'This catalogue entry labels the build as PlayStation, and the browser player runs that version. The series was also released on Nintendo 64 and other systems, with different squads and modes.' },
    ],
    sources: [
      { label: 'Upstream catalog: International Superstar Soccer Pro', href: 'https://ggemu.com/en/game/69d19067eb21396d61959558' },
      { label: 'Wikipedia: International Superstar Soccer Pro', href: 'https://en.wikipedia.org/wiki/International_Superstar_Soccer_Pro' },
    ],
  },
  'mario-kart-64-n64-1996': {
    reviewedAt: '2026-12-20',
    summary: 'Mario Kart 64 is Nintendo’s 1996 Nintendo 64 kart racer, the second entry in the series and the one that introduced the blue shell. Eight characters split into three weight classes race over sixteen tracks arranged into four cups, with items drawn from question-mark boxes on the course.',
    description: [
      'A Grand Prix in Mario Kart 64 runs four tracks with seven computer rivals, and points of nine, six, three and one are awarded for the first four places. Finishing fourth or better in every race is needed to keep racing for the trophy, and the engine classes of 50cc, 100cc and 150cc set the top speed and the handling difficulty.',
      'The characters carry different weights: Peach, Toad and Yoshi are light, Mario and Luigi sit in the middle, and Bowser, Donkey Kong and Wario are heavy. Heavier karts hold a line better and slide wider, while the light ones turn sharply and lose speed on the straights.',
      'Items come from the boxes on the track, and the blue shell that hunts the racer in first place appears in this game for the first time. There are three multiplayer modes as well, with Versus for two to four racers and Battle, an arena where each player starts with three balloons and tries to pop everyone else’s.',
    ],
    howToPlay: [
      'Check the steering, the accelerate button and the drift button in the player panel, then run a single Time Trial lap to feel how the kart handles before entering a cup.',
      'Drift through a corner by holding the drift button while turning, then release it at the right moment to earn the mini-turbo that carries the speed out of the bend.',
      'Collect items on the straight sections and hold them for the final lap, because a shell spent on the first lap is worth far less than one held back for the finish.',
    ],
    tips: [
      'Take the corner from the outside, because a wide entry keeps the drift long and the boost bigger.',
      'Learn which item box gives which item, since the box contents change from lap to lap.',
      'In 150cc mode the field is quick and rubber-banded, so a clean lap matters more than a lucky box.',
    ],
    faq: [
      { question: 'Which characters can you race in Mario Kart 64?', answer: 'Eight of them, divided into three weight classes. Peach, Toad and Yoshi are light, Mario and Luigi are middleweights, and Bowser, Donkey Kong and Wario are heavy, each with its own speed and handling.' },
      { question: 'How does the Grand Prix mode work?', answer: 'You race four tracks in a cup against seven computer opponents and collect points for your finishing position. You need at least fourth place in each race to continue, and the cup trophy goes to the best total.' },
      { question: 'What is new in this Mario Kart?', answer: 'The three-dimensional courses, the item boxes and the local multiplayer were the changes from Super Mario Kart. The blue shell, which targets whoever is in front, also arrives here for the first time.' },
    ],
    sources: [
      { label: 'Upstream catalog: Mario Kart 64', href: 'https://ggemu.com/en/game/69d19266eb21396d619596c7' },
      { label: 'Wikipedia: Mario Kart 64', href: 'https://en.wikipedia.org/wiki/Mario_Kart_64' },
    ],
  },
  'mega-bomberman-genesis-1994': {
    reviewedAt: '2026-12-20',
    summary: 'Mega Bomberman is the Sega Genesis version of Bomberman ’94, Hudson Soft’s maze game rebuilt by Westone for the Mega Drive and released in Europe in 1994. Six themed stages of blocks, enemies and hidden power-ups wait behind each round of bombs.',
    description: [
      'The single-player game in Mega Bomberman is a set of mazes that you clear with bombs, and Bomberman ’94 adds stages built around creatures that are harder to kill than the walking ones, with a different set of bosses depending on the area you are in, and a stage built around Bagular’s artificial comet that closes the run.',
      'The Genesis conversion is not a straight copy of the PC Engine original, and the differences are the point. There is different music, including the Jammin’ Jungle theme that was reused later, and the Mega Drive has a fifth controller port where PC Engine had none, so multiplayer here tops out at four players instead of five.',
      'It was meant to be Sega’s own Bomberman on their own console, and Factor 5 first demonstrated a version that supported eight players at once through two Sega adapters, which impressed Hudson but did not become the shipping game. What shipped was Westone’s conversion of the PC Engine release.',
    ],
    howToPlay: [
      'Set the player controls and confirm the bomb button, the remote bomb and the movement keys, since the Genesis port changes some of the multi-player arrangement and the number of players on screen.',
      'Place a bomb beside a block of bricks and retreat along a clear lane before it detonates, because the blast takes the brick and anything standing next to it, yourself included.',
      'Collect the power-ups that appear inside the broken bricks, and use the extra blast range and the extra bombs to clear the larger chambers in the later stages of the game.',
    ],
    tips: [
      'Always leave yourself a way out of your own blast, even when the wall in front looks tempting.',
      'Remote bombs help in tight rooms, where a timed blast would catch you before it clears the bricks.',
      'Check the stage list before you start, because the six areas each bring their own enemies and their own puzzle.',
    ],
    faq: [
      { question: 'Is Mega Bomberman the same as Bomberman ’94?', answer: 'It is the Genesis release of that game. Bomberman ’94 came out first on PC Engine in Japan in 1993, and Sega had Westone rebuild it for the Mega Drive as Mega Bomberman, with its own music and other differences.' },
      { question: 'How many players can share one Mega Bomberman screen?', answer: 'Four on the Genesis, one fewer than the PC Engine version could manage, because the Mega Drive had only four controller ports while the PC Engine had five.' },
      { question: 'What is the goal of the single-player game?', answer: 'You clear each maze with bombs, destroy the enemies that hide among the blocks, collect the power-ups hidden in them and take on the boss that guards the area.' },
    ],
    sources: [
      { label: 'Upstream catalog: Mega BomberMan', href: 'https://ggemu.com/en/game/69cf7b9582fc0d493a9f8d25' },
      { label: 'Wikipedia: Bomberman ’94', href: 'https://en.wikipedia.org/wiki/Bomberman_%2794' },
    ],
  },
  'mega-man-v-gb-1994': {
    reviewedAt: '2026-12-20',
    summary: 'Mega Man V is Capcom’s 1994 Game Boy platformer, developed by Minakuchi Engineering. It is the one Mega Man game with entirely new Robot Masters, the Stardroids, whose names follow the planets, and it pairs that new cast with the series habit of lending you a boss’s weapon.',
    description: [
      'Mega Man’s arm cannon now detaches when you charge it and flies out to strike a target before returning, and the stages are chosen in a non-linear order so you can take on the boss you already hold a weapon for. Defeating one of the Stardroids hands you that Robot Master’s weapon for the rest of the run.',
      'The eight bosses are named Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune and Pluto, with Terra standing over them as the leader who is immune to the buster, and Pluto still counted as a planet in 1994. Two robot pets help in the stages, Rush in his Coil and Jet forms, and Tango, the cat that turns into a buzzsaw.',
      'Dr. Light’s laboratory sits between stages and spends the Power Chips you find scattered around the game. Reviewers of the period found the handheld game competent but brief, with Nintendo Power calling it too short once played on a Super Game Boy, so a short session suits it better than a long one.',
    ],
    howToPlay: [
      'Check the jump and shoot buttons and get used to the arm cannon charging on the Game Boy, because the detachable Mega Arm replaces the charge shot of the earlier Mega Man games.',
      'Pick the stages in an order that matches the weapons you already hold, since each Stardroid boss is weak to a specific weapon taken from another one of them in the set.',
      'Return to Dr. Light between stages and spend the Power Chips on the upgrades there, and use Rush and Tango to cut through the parts of a stage that slow you down.',
    ],
    tips: [
      'Charge the Mega Arm only when a target sits still, since the shot leaves your arm behind for a moment.',
      'Rush in Coil mode climbs the walls that stop your jumps, and Jet mode covers the gaps.',
      'Pick up the Power Chips as you go, because they are spent in one shop and cannot be bought back later.',
    ],
    faq: [
      { question: 'Why is this Mega Man V different from the others?', answer: 'It is the only one whose bosses are all new. Earlier handheld games recycled Robot Masters from the NES titles, while this one introduces the Stardroids and their planets as a fresh set of enemies.' },
      { question: 'Who made the Game Boy Mega Man V?', answer: 'Minakuchi Engineering developed it and Capcom published it in 1994. The catalogue credits Capcom as the developer, which is the publisher rather than the studio that built the game.' },
      { question: 'Do you get weapons in this game?', answer: 'Yes. Each Robot Master grants a special weapon once defeated, and those weapons are the weakness of other bosses, so the order you take the stages in changes how hard they are.' },
    ],
    sources: [
      { label: 'Upstream catalog: Mega Man V', href: 'https://ggemu.com/en/game/69d1995feb21396d61959c81' },
      { label: 'Wikipedia: Mega Man V (1994 video game)', href: 'https://en.wikipedia.org/wiki/Mega_Man_V_%281994_video_game%29' },
    ],
  },
  'mega-men-2-nes-1988': {
    reviewedAt: '2026-12-20',
    summary: 'Mega Man 2, listed in this catalogue under the variant spelling Mega Men 2, is Capcom’s 1988 action-platformer for the Famicom and later the NES. Eight Robot Masters guard Dr. Wily’s castle, and each of them hands you the weapon that beats another.',
    description: [
      'The eight bosses of Mega Man 2 are chosen from a set of themed stages, and the fights that follow are the heart of the game, since the weapon you take from one Robot Master is usually the answer to another. Choosing an order, starting with Metal Man or Flash Man, makes the early game far easier than fighting the list in sequence.',
      'Movement is a run, a jump and a buster shot that can be charged, and the stages mix pits, spikes and crumbling floors with the enemies that hold them. The Japanese release arrived on the Famicom in December 1988, and the Nintendo Entertainment System version followed in North America in 1989.',
      'The catalogue lists this game under the name Mega Men 2, and the platform as Famicom, which matches the Japanese release but not the western one. The browser player runs an emulated cartridge, so the controls and the save options come from the player rather than from the boxed original.',
    ],
    howToPlay: [
      'Map the run, jump and shoot controls in the player panel, and check whether the emulated cartridge offers save states before you invest time in a long run of the eight stages.',
      'Start with Metal Man or Flash Man, because their weapons answer the barriers that block several of the other stages, and the order you beat them in decides how the castle feels.',
      'Learn the attack patterns of each Robot Master before you fight, since most of them punish a jump made on instinct rather than on the timing you saw in the stage before the fight.',
    ],
    tips: [
      'Charge the buster only when a target sits still, because a full shot holds you in place.',
      'Stand at the edge of a pit before you jump; Mega Man’s jump arc is short and unforgiving.',
      'The weapon you collect can also be fired in every later stage, so swap to it when a barrier blocks you.',
    ],
    faq: [
      { question: 'Is this game called Mega Men 2 or Mega Man 2?', answer: 'The catalogue entry uses the spelling Mega Men 2, but the game is Capcom’s Mega Man 2, the second Mega Man title and the one with eight Robot Masters to defeat.' },
      { question: 'Which platform did the original release on?', answer: 'The catalogue labels it Famicom, which matches the Japanese release in December 1988. North America received the Nintendo Entertainment System version in 1989, so the same game is known by both names.' },
      { question: 'Why does the order of the stages matter?', answer: 'Because each Robot Master is weak to a weapon taken from another. Beating Metal Man or Flash Man first gives you tools that open barriers and defeat bosses later, which is why the castle is far less punishing in a good order.' },
    ],
    sources: [
      { label: 'Upstream catalog: Mega Men 2', href: 'https://ggemu.com/en/game/69cb931c9330942a192cf993' },
      { label: 'Wikipedia: Mega Man 2', href: 'https://en.wikipedia.org/wiki/Mega_Man_2' },
    ],
  },
  'metal-slug-5-arcade-2003': {
    reviewedAt: '2026-12-20',
    summary: 'Metal Slug 5 is SNK Playmore’s 2003 Neo Geo arcade run-and-gun, developed with Noise Factory and the last of the series to run on that hardware. Four soldiers, five missions and a transforming robot tank define it, along with dual-wielding weapons and a slide that shoots.',
    description: [
      'Marco and Tarma of the Peregrine Falcon Strike Force are joined by Eri and Fio of SPARROWS as they chase a disc of secrets stolen by the Ptolemaic Army, a group of archaeologists turned spies, and the chase in Metal Slug 5 ends with a giant demon pulled out of the ground as the final boss.',
      'The vehicles are the new feature here: the Slug Mariner submarine, the Slug Flyer aircraft and the Slug Gunner, a robot that walks on two legs and folds into a tank. The soldiers also gained a second weapon they can fire alongside the first, and a sliding move that keeps them firing while they move.',
      'Two players can share the game, and each one takes a soldier, so a stage cleared together moves faster than one cleared alone. Missions can be replayed once finished, which is how the harder versions of a stage get unlocked without having to start the game again.',
    ],
    howToPlay: [
      'Set the controls and check the grenade button and the jump button before you start, since throwing a grenade clears a crowd faster than the pistol ever will at close range.',
      'Pick up the heavy machine gun and the rocket launcher when you find them and save them for armoured vehicles and bosses instead of spending them carelessly on foot soldiers.',
      'Keep moving during a boss fight, use the slide to reposition while still firing, and rescue the prisoners of war you meet for the bonus items they leave behind on the stage.',
    ],
    tips: [
      'The pistol is for close range; everything tougher wants the machine gun or the rocket launcher.',
      'Slide when you need to move and shoot at the same time, since the slide keeps the gun firing.',
      'Rescuing prisoners takes a second and pays out weapons, so do it even when the fight is going badly.',
    ],
    faq: [
      { question: 'Is Metal Slug 5 the last Metal Slug on Neo Geo?', answer: 'Yes. It came out in 2003 as the fifth game and the last one built for Neo Geo hardware, with the later sequels moving to the Atomiswave board and then to home consoles.' },
      { question: 'What is new in Metal Slug 5?', answer: 'Dual-wielding weapons, a slide that shoots while it moves, and the Slug Gunner, a robot that walks like a machine and folds into a tank. The four playable soldiers are Marco, Tarma, Eri and Fio.' },
      { question: 'Can two people play it together?', answer: 'Yes, two-player cooperative play is supported. Each player takes one of the four soldiers, and a stage moves faster with a second player clearing the enemies ahead of you.' },
    ],
    sources: [
      { label: 'Upstream catalog: Metal Slug 5', href: 'https://ggemu.com/en/game/69c8a2d05060110bbb3d836a' },
      { label: 'Wikipedia: Metal Slug 5', href: 'https://en.wikipedia.org/wiki/Metal_Slug_5' },
    ],
  },
  'metal-slug-arcade-1996': {
    reviewedAt: '2026-12-20',
    summary: 'Metal Slug is Nazca’s 1996 arcade run-and-gun on Neo Geo hardware, the game that started the series and made its two soldiers famous. Marco and Tarma of the Peregrine Falcon Strike Force fight a rebel army across six missions, rescuing prisoners and destroying vehicles.',
    description: [
      'The action in Metal Slug runs sideways through a chain of stages where infantry, machine-gunners, armoured cars and a rebel tank all need dealing with, and each mission ends with a boss that takes a whole screen to fight. Players can grab a machine gun, shotgun, rocket launcher or flame gun from the supply crates along the way.',
      'The soldiers have a metal slug tank of their own, a heavy vehicle that fires shells and survives longer than a man on foot, and it is worth using it against armour rather than saving it for the boss. POWs are scattered through the stages, and carrying one to the end of a mission pays out bonus items.',
      'The whole game was built for the arcade board, and it runs in a browser through an emulator, so the number of players, the control mapping and any save option come from the player rather than from the cabinet. One or two soldiers can play, which is how the series established its cooperative habit from the start.',
    ],
    howToPlay: [
      'Check the run, jump, crouch and grenade controls in the player panel, because crouching lets you fire low underneath a hail of bullets and flying grenade fragments thrown from the ridge above.',
      'Take the metal slug tank when a stage offers it, and use its heavy shells on the armour and the big vehicles before you dismount and go back on foot again.',
      'Rescue the prisoners of war that you find along the way, because they pay out bonus items and extra lives at the end of the mission you are currently playing.',
    ],
    tips: [
      'Grenades are for crowds; save the rocket launcher for tanks and bosses.',
      'Crouching keeps your head below the fire of enemies on a ledge above you.',
      'Carry the POW to the end of the stage rather than abandoning them mid-mission.',
    ],
    faq: [
      { question: 'Who is in Metal Slug and who do they fight?', answer: 'Marco Rossi and Tarma Roving of the Peregrine Falcon Strike Force, against a rebel army led by Donald Morden. The story of the original game is set in the year 2028.' },
      { question: 'What does the metal slug tank do?', answer: 'It is the vehicle of the same name, a heavy tank that fires shells, survives more punishment than a soldier and is best used against armoured vehicles and bosses.' },
      { question: 'Does the arcade version support two players?', answer: 'Yes, one or two players can play. The second soldier joins you on the stage, which is where the series’ cooperative style began.' },
    ],
    sources: [
      { label: 'Upstream catalog: Metal Slug', href: 'https://ggemu.com/en/game/69c88e665060110bbb3d7ed1' },
      { label: 'Wikipedia: Metal Slug (1996 video game)', href: 'https://en.wikipedia.org/wiki/Metal_Slug_%281996_video_game%29' },
    ],
  },
  'metal-slug-x-arcade-1999': {
    reviewedAt: '2026-12-20',
    summary: 'Metal Slug X is SNK’s 1999 arcade remake of Metal Slug 2, released on the Neo Geo MVS board and credited with the series’ best-looking stage art. The stages are rebuilt rather than copied, with new weapons, new music and a new first mission.',
    description: [
      'Everything about the presentation was remixed: the background music was re-recorded, the voice lines were re-done, and the stage colour schemes were altered, with the first mission now set at night with small flying discs visible in the sky. The enemy placements were rebuilt too, and the bosses moved around the order.',
      'The weapon boxes brought upgrades of the second game’s set, with flashing letters on the crates to mark the improved versions, and the game added the C-Enemy Chaser missile that homes in on a target, the Iron Lizard that rolls along the ground, and the Drop Shot, a bouncing bomb.',
      'The board itself was upgraded, because Metal Slug X ran on the GIGA POWER MVS hardware and the screen slowdown that came when a crowd of enemies filled the screen in Metal Slug 2 was largely gone. It is also the first game in the series to put two vehicles on screen at once during normal play.',
    ],
    howToPlay: [
      'Set the controls and check the grenade and the weapon-switch buttons, because the improved weapon crates only hand you the stronger gun if you swap to it in time before the shot.',
      'Use the C-Enemy Chaser against a single tough target and the Iron Lizard or the Drop Shot against a group, since the three of them behave very differently on screen.',
      'Watch for the vehicles that appear in the middle of a stage, because the game now shows two of them at once and both of them have to be dealt with.',
    ],
    tips: [
      'Take the new weapons early in a stage, since the later missions leave fewer crates behind.',
      'Fat versions of the weapons carry more shots but move slower, so pick a side before a boss.',
      'The remake changed the music and the voice lines, so do not expect Metal Slug 2 audio.',
    ],
    faq: [
      { question: 'Is Metal Slug X just Metal Slug 2?', answer: 'It is an enhanced remake of Metal Slug 2 from 1999, released on the Neo Geo MVS board. The stage design, enemies, music and voice work were rebuilt, so it plays differently despite sharing the plot.' },
      { question: 'What weapons are new in this version?', answer: 'Upgraded versions of the earlier weapons, marked by flashing letters on the crates, plus the C-Enemy Chaser missile, the Iron Lizard that travels on the ground, and the bouncing Drop Shot.' },
      { question: 'What did the hardware change buy the players?', answer: 'Metal Slug X ran on the GIGA POWER MVS board, which cut the slowdown that happened when many enemies filled the screen. It also allowed two vehicles to appear together during ordinary play.' },
    ],
    sources: [
      { label: 'Upstream catalog: Metal Slug X', href: 'https://ggemu.com/en/game/69954084b38fb17d15b2ea8e' },
      { label: 'Wikipedia: 合金弹头X', href: 'https://zh.wikipedia.org/wiki/%E5%90%88%E9%87%91%E5%BC%B9%E5%A4%B4X' },
    ],
  },
  'mickey-s-speedway-usa-n64-2000': {
    reviewedAt: '2026-12-20',
    summary: 'Mickey’s Speedway USA is Rare’s Disney kart racer, with Mickey, Donald, Goofy and the rest racing over twenty tracks built around American landmarks such as the Grand Canyon and Indianapolis. Turbo starts, drift charges and thrown junk decide each Grand Prix cup, and the browser build plays the Nintendo 64 cartridge through an emulator.',
    description: [
      'The race in Mickey’s Speedway USA rests on a simple arrangement: land on item boxes, take whatever they hold, and use it on the racers ahead. Baseballs and paint cans are the practical weapons, while boost items shave time off a lap. A good start means accelerating hard as the lights go out, and a good corner means letting the kart slide so the turbo meter fills.',
      'Character choice sets the ceiling on how you drive. Mickey and Donald sit in the middle of the roster with balanced handling, Minnie and Daisy lean toward acceleration, and Goofy and Pete carry more speed at the cost of weight. Goofy is the one to reach for when you want a kart that holds its momentum through the fast straights of the Grand Canyon circuit.',
      'Rare built the mode set on top of Diddy Kong Racing, adding an arena battle mode that turns racing into a scrap, and a Game Boy Color release that traded the arenas for driving school lessons. The Nintendo 64 version also hides a bonus track behind a cheat code, which is the sort of secret a browser player will never stumble on by accident.',
    ],
    howToPlay: [
      'Select a driver from the roster and check the three stat bars, because a heavy kart such as Pete or Goofy slides wide on tight corners while Minnie and Daisy accelerate out of them faster than the rest of the field.',
      'Hold the drift button through every corner so the turbo meter builds, and release it on the exit line rather than at the apex, since a boost fired too early carries you into the scenery instead of past the leader.',
      'Grab an item box early in each race and hold the item rather than firing it instantly, because a thrown baseball only helps if somebody is close enough to catch it, and a paint can is wasted on an empty stretch of road.',
    ],
    tips: [
      'Brake for corners in Mickey’s Speedway USA, because drifting without a brake point just slides you into the wall.',
      'Unlock the bonus track with the cheat code before you complain that the cup repeats itself.',
      'Keep the item button untouched during the opening lap, when every rival is bunched together and one throw takes out a queue.',
    ],
    faq: [
      { question: 'Does Mickey’s Speedway USA support more than one player in the browser build?', answer: 'The original Nintendo 64 game has an arena battle mode and a multiplayer Grand Prix, but the browser player is an emulator, so the number of controllers and any online play depend on the emulator and your input devices rather than on the cartridge.' },
      { question: 'How do I unlock the hidden track?', answer: 'The Nintendo 64 release hides an extra circuit behind a cheat code entered on the title screen. Without that code you cycle through the five Grand Prix cups and the twenty standard tracks, and the bonus course simply never appears.' },
      { question: 'Which character suits a first-time player best?', answer: 'Minnie and Daisy give a new driver the quickest recovery from a mistake, because their acceleration carries the kart back up to speed after a collision, while Goofy and Pete punish every slip with a wide turn.' },
    ],
    sources: [
      { label: 'Upstream catalog: Mickey’s Speedway USA', href: 'https://ggemu.com/en/game/69d19294eb21396d619597ab' },
      { label: 'Mickey’s Speedway USA on Wikipedia', href: 'https://en.wikipedia.org/wiki/Mickey%27s_Speedway_USA' },
    ],
  },
  'minnesota-fats-pool-legend-genesis-1995': {
    reviewedAt: '2026-12-20',
    summary: 'Minnesota Fats Pool Legend puts a cue in your hands in a Data East billiards simulation for the Genesis, with eight-ball, nine-ball, one-pocket and rotation modes and a spin control that lets you draw, follow and jump the cue ball. The browser build plays the cartridge through an emulator, and the table rewards practice rather than luck.',
    description: [
      'This is the sequel to Data East’s Side Pocket, and the table is viewed from above at an angle so you can read the whole layout while lining up a shot. Aim with the guide line, set the amount of English with the spin control, then hold the power button and release at the strength you want. Eight-ball and nine-ball are the standard modes, with one-pocket, rotation and straight pool also on offer.',
      'What separates the good players from the bad ones is position. Rolling the cue ball into a cluster of your own solids may look like a tidy shot, but it leaves nothing for the next turn, and a deliberate safety often wins frames that a straight attempt would lose. The trick gauges and trick-shot challenges give you somewhere to practise both.',
      'The Genesis story mode in Minnesota Fats Pool Legend sends an unnamed rookie after Minnesota Fats himself, while the Saturn retelling of the same game casts you as the hustler travelling the United States against Big G and adds filmed cutscenes. The Genesis cartridge in this page keeps the pixel-art story scenes instead, and carries no video clips at all.',
    ],
    howToPlay: [
      'Aim with the guide line and pick your contact point on the cue ball, because where the tip strikes decides whether the ball draws back, runs forward or comes off at an angle, and the Genesis spin control is what lets you choose.',
      'Charge the power meter and release it rather than holding for the maximum, since a soft roll is often the right weight for a long position shot and a hard swing just breaks your cue ball off the object ball.',
      'Plan two shots ahead from the start of a frame, and when you are ahead on points look for a deliberate safety to leave your opponent a blocked table instead of another easy pot.',
    ],
    tips: [
      'In Minnesota Fats Pool Legend, break with just enough pace to open the table without scattering it.',
      'The trick-shot modes in this pool game are the cheapest way to learn spin control.',
      'Counting balls before a break settles arguments the Genesis rule set never bothers to settle.',
    ],
    faq: [
      { question: 'Is Minnesota Fats Pool Legend a game of skill or luck?', answer: 'It is a game of skill, with the caveat that a pool table rewards practice and punishes guesswork. The only randomness is where the balls end up after a break, and everything after that is aim, pace and position.' },
      { question: 'Which game modes does the Genesis version include?', answer: 'The Genesis release carries eight-ball, nine-ball, one-pocket, rotation and straight pool, along with story, tournament, versus and trick-shot modes, and it supports a two-player table in the original release.' },
      { question: 'Is this the same game as Side Pocket?', answer: 'It is the follow-up rather than the same release. Japanese shops knew it as Side Pocket 2: Densetsu no Hustler, and Data East later turned the concept into the Saturn version with filmed story scenes.' },
    ],
    sources: [
      { label: 'Upstream catalog: Minnesota Fats Pool Legend', href: 'https://ggemu.com/en/game/69cf7cdb82fc0d493a9f8d82' },
      { label: 'Minnesota Fats: Pool Legend on Wikipedia', href: 'https://en.wikipedia.org/wiki/Minnesota_Fats:_Pool_Legend' },
    ],
  },
  'monopoly-ds-nds-2010': {
    reviewedAt: '2026-12-20',
    summary: 'Monopoly DS is a handheld board game adaptation built around the touch screen, with computer opponents, property trading on the stylus and several rule variations to keep a round short. You still chase the same goal as the cardboard original, which is to be the last player left solvent. The browser build plays the Nintendo DS cartridge through an emulator.',
    description: [
      'The board in Monopoly DS is the same thirty-two spaces as the physical game, but the fiddly parts are gone. Cash is tallied on screen, property deeds are bought from a menu rather than handed across a table, and a tap of the stylus sends a rent demand to your opponent. Rounds can be cut short with a rule set that ends the game after a set number of turns.',
      'The strategic core has not changed. A single orange property is nearly worthless until the set is complete, at which point houses and hotels turn every landing into a serious threat, and the colour groups closest to the start are the ones you fight over hardest. Mortgaging a property is how you buy time when the cash flow dries up, though it freezes the buildings on it.',
      'Trading is where the touch screen earns its keep. You can propose a swap of properties to a computer opponent and either accept or refuse the deal, which turns a Monopoly round into a negotiation rather than a dice roll. Whether the DS opponent takes a sensible offer depends on how its AI was tuned, and that tuning differs between the rule variations included here.',
    ],
    howToPlay: [
      'Roll the dice and move, then open the touch menu whenever you land on an unowned street to decide whether to buy it, because buying every space you touch drains cash into properties nobody will land on.',
      'Group properties by colour and work out which sets you can realistically complete, then bank the houses on those sets instead of scattering buildings across groups that will never pay rent.',
      'Open the trade screen and offer a swap when an opponent is blocking your colour set, and remember that a completed set is worth more than the cash you would get for selling it.',
    ],
    tips: [
      'Do not sink money into hotels until the set behind them is finished.',
      'On Nintendo DS, mortgaging a property is cheaper than letting bankruptcy take it.',
      'Watch which colour sets your rivals own before you decide where the houses go.',
    ],
    faq: [
      { question: 'Can you trade properties in Monopoly DS?', answer: 'Yes, the trade function is built around the touch screen, so you can propose an exchange of deeds to a computer opponent and take or reject the offer before play continues, which is the fastest way to unblock a colour group.' },
      { question: 'Does Monopoly DS keep the full thirty-two space board?', answer: 'Yes, the standard board is intact, with the railroads, the utilities and the Jail and Free Parking corners in their familiar places. What changes between rule sets is how long a round runs and which extra rules apply, not the layout.' },
      { question: 'Is the Nintendo DS version the same as the 2008 console release?', answer: 'Not exactly. The console editions from that period were developed by EA Bright Light for PlayStation and Xbox, while the handheld build here was developed separately and leans on the stylus for deeds, rent and trades, so the two feel different.' },
    ],
    sources: [
      { label: 'Upstream catalog: Monopoly DS', href: 'https://ggemu.com/en/game/69d19a70eb21396d6195a105' },
      { label: 'Monopoly video games on Wikipedia', href: 'https://en.wikipedia.org/wiki/Monopoly_video_games' },
    ],
  },
  'monopoly-genesis-1992': {
    reviewedAt: '2026-12-20',
    summary: 'Monopoly on the Genesis is an early digital take on the classic property game, with computer opponents, dice-driven movement and the familiar business of buying streets, building houses and trading. It compresses a long board game into a session that fits an afternoon, and the browser build plays the Sega cartridge through an emulator.',
    description: [
      'The Genesis release of Monopoly is part of a wave of conversions from the late eighties and early nineties, several of which were built for several machines at once. This one handles the standard rules: you circle the board after a throw, you buy or decline the property you land on, and you pay rent to whoever owns it, scaled by the number of houses standing on it.',
      'Against computer players the tension comes from the trade screen rather than the dice. Offers can be proposed and accepted, so a strong board can be broken up before it reaches three houses, and the AI opponents are quick to accept a deal that leaves them better off. Bankrupt players drop out, and the last one still solvent takes the pot.',
      'One thing the conversion cannot do is recreate the table. There are no plastic houses to pass around, no arguments about a reversed mortgage, and no hour spent setting the game up before the first throw. What it does offer is a quick way to finish a Monopoly round with opponents who never get bored, which is exactly why the game kept returning on each new console.',
    ],
    howToPlay: [
      'Throw the dice and move your token around the board, then choose to buy or decline the property you land on, keeping enough cash in reserve to cover the rent on streets you have not yet developed.',
      'Build up complete colour groups before adding houses, since a house on an unfinished set only raises what your rivals pay on the rare occasions they reach it, while a finished set taxes every lane.',
      'Open the trading option whenever an opponent is close to a complete set, and consider a straight swap of two mid-value streets for one of their weak links before the houses start going up.',
    ],
    tips: [
      'Keep a cash buffer, because the rent on a developed set arrives without warning.',
      'Trading early in this Genesis Monopoly is usually worth more than buying another street.',
      'Watch what the computer opponents hold, because their AI will happily swap for a favour.',
    ],
    faq: [
      { question: 'How many players can play Monopoly on the Genesis?', answer: 'The Genesis release is primarily a solo game against computer-controlled opponents, with a choice of AI rivals rather than local multiplayer for several people. Online play is not something the original cartridge supports, so any network feature would come from the emulator.' },
      { question: 'Does this Genesis Monopoly match the 1991 Sculptured Software version?', answer: 'The 1991 version was built by Sculptured Software for the NES, SNES, Game Boy and Genesis together, and this catalogue entry is the Sega Genesis release of that family of conversions. The other versions share the rules but not the hardware limits.' },
      { question: 'What happens when you run out of money?', answer: 'You are bankrupted and leave the round, and the remaining players continue until one of them wins. Because the computer opponents keep playing without emotion, a bust early on simply shortens the game rather than ending it.' },
    ],
    sources: [
      { label: 'Upstream catalog: Monopoly', href: 'https://ggemu.com/en/game/69cf7d7182fc0d493a9f8db5' },
      { label: 'Monopoly (1991 video game) on Wikipedia', href: 'https://en.wikipedia.org/wiki/Monopoly_(1991_video_game)' },
    ],
  },
  'ninja-gaiden-3-nes-1991': {
    reviewedAt: '2026-12-20',
    summary: 'NINJA GAIDEN 3 is the Famicom and NES version of the third Ninja Gaiden game, in which Ryu Hayabusa climbs aboard an ancient warship to fight the Black Spider clan. It is a hard, fast side-scroller with shops between stages, sub-weapons bought with spiritual energy and a difficulty that shows no mercy in the opening rooms.',
    description: [
      'The stage design is the reason NINJA GAIDEN 3 is remembered: rooms packed with enemy soldiers, moving platforms over pits, and traps that need a jump timed to the pixel. Ryu swings the Dragon Sword in an arc that hits everything in front of him, and enemies die in a few strikes, so the real difficulty is the space around them rather than their health.',
      'Between stages you visit a shop and spend the spiritual energy collected from defeated enemies on sub-weapons such as shurikens and fire wheels, and on items that restore health. Spending everything on one screen leaves you empty when a boss appears, so the sensible player keeps a reserve and buys power-ups rather than another projectile.',
      'Where the third Ninja Gaiden differs from its predecessors is in how much of the story it tells through screens and dialogue, and in the size of the stages, which run longer than the earlier games. The Famicom cartridge in this page plays the same levels as the NES release, so the differences you notice come from the hardware and the emulator rather than from the design.',
    ],
    howToPlay: [
      'Enter each room slowly and read the screen before committing, because the safe-looking floor in Ninja Gaiden III is often the one that drops you into a pit the moment you step on it.',
      'Buy sub-weapons and health items at the stage shop, and keep spiritual energy in reserve so a boss encounter does not leave you with an empty meter and a steel blade.',
      'Practise the jump arc on the moving platforms early on, since a mistimed landing in Ninja Gaiden costs you a life as often as a plain mistake costs you a heart.',
    ],
    tips: [
      'Always keep one sub-weapon purchase in reserve for the boss rooms of a stage.',
      'Ryu’s sword swing reaches further than you expect at the edge of the screen.',
      'Rooms with a low ceiling are usually ambush rooms, so check upward before entering.',
    ],
    faq: [
      { question: 'Is NINJA GAIDEN 3 the arcade Ninja Gaiden 3?', answer: 'No. The arcade Ninja Gaiden 3 from 1989 is a different and much harder game, while this cartridge is the NES and Famicom entry in the home series, following Ninja Gaiden II with a story set aboard an ancient warship.' },
      { question: 'Why does this game seem harder than its predecessors?', answer: 'The third NES Ninja Gaiden is famous for its punishing opening stages and its habit of killing Ryu with a single mistake, a difficulty that made it the series’ reputation on the console before the arcade and the later Game Boy Advance remakes softened it.' },
      { question: 'Can the browser build save my progress?', answer: 'The original cartridge has no save system, so progress is not stored in the game itself. Whether the emulator supports save states is a feature of the player you are using rather than something the Famicom release provides.' },
    ],
    sources: [
      { label: 'Upstream catalog: NINJA GAIDEN 3', href: 'https://ggemu.com/en/game/69c7db4bab69e4d8296ca432' },
      { label: 'Ninja Gaiden III: The Ancient Ship of Doom on Wikipedia', href: 'https://en.wikipedia.org/wiki/Ninja_Gaiden_III:_The_Ancient_Ship_of_Doom' },
    ],
  },
  'ninja-gaiden-gg-1991': {
    reviewedAt: '2026-12-20',
    summary: 'Ninja Gaiden on the Game Gear is Sega’s compressed version of the 1988 NES action game, following Ryu Hayabusa through stages of sword work, wall climbing and shadow magic on a handheld with a screen a fraction of the television’s size. The browser build plays the Game Gear cartridge through an emulator.',
    description: [
      'Everything about this port is shaped by the screen. The Game Gear’s display holds a small window of the action, so the camera scrolls tightly and enemies appear from the edges with little warning, and the graphics are simplified versions of what the NES original showed. The Dragon Sword still swings in a wide arc, and Ryu’s jump still has that heavy, deliberate arc that clears gaps.',
      'Magic scrolls appear along the way and grant temporary powers such as invincibility, and the enemies range from ninja foot soldiers to larger figures that need a different tactic. The stages are shorter than the NES version, with the challenge concentrated into a handful of rooms, so the difficulty feels sharper rather than longer.',
      'Sega handled the Game Gear port themselves, and the Game Gear version of Ninja Gaiden is often remembered as a harder, tighter reading of the NES original rather than a straight copy. The cartridge here is the handheld release, so what you get is its cut-down stages and its own handling, not the full console game running in a smaller window.',
    ],
    howToPlay: [
      'Watch the edges of the Game Gear screen as you move, because enemies step in from the sides of a narrow view and a swing of the Dragon Sword will not always reach what is off to the left.',
      'Collect the ninja magic scrolls when they appear along the way, since the invincibility they grant is often the only way to cross a room packed with shooters without taking damage at all.',
      'Climb the walls to reach the upper routes and hidden items, then use the ceiling hang to wait out a patrol instead of charging into it in a narrow corridor.',
    ],
    tips: [
      'The tight Game Gear screen punishes any blind charge through a room.',
      'Hang from the ceiling and let an enemy patrol pass underneath you.',
      'Ryu’s jump arc is generous, so hold the button a little longer than feels right.',
    ],
    faq: [
      { question: 'Is the Game Gear Ninja Gaiden the same as the NES game?', answer: 'It is a port with its own stage arrangements. Sega rebuilt the game for the handheld, shortening the levels and reworking the screens, so it plays faster and punishes harder than the 1988 NES original.' },
      { question: 'Can the Game Gear version be played with two players?', answer: 'The original Game Gear cartridge is a single-player release with no two-player mode in the game itself. Any second controller or link play would have to come from the emulator you use rather than from Sega’s release.' },
      { question: 'What do the magic scrolls do?', answer: 'They are pickups that grant a short-lived power such as invincibility or a burst of special energy, and they appear in the later rooms where the enemies are dense enough that a short window of safety makes the difference.' },
    ],
    sources: [
      { label: 'Upstream catalog: Ninja Gaiden', href: 'https://ggemu.com/en/game/69cf416382fc0d493a9f8a01' },
      { label: 'Ninja Gaiden (Game Gear) on Wikipedia', href: 'https://en.wikipedia.org/wiki/Ninja_Gaiden_(Game_Gear)' },
    ],
  },
  'operation-c-gb-1991': {
    reviewedAt: '2026-12-20',
    summary: 'Operation C is Konami’s Game Boy entry in the Contra line, a run-and-gun scramble through five stages of an island base staffed by soldiers and alien creatures. The rifle upgrades into a spread gun, a laser or a homing missile, and the action is fast and unforgiving, since the Game Boy screen shows very little of what is coming.',
    description: [
      'In Operation C the structure follows the overhead sections of the earlier console games rather than the side-scrolling rooms of the arcade titles, so odd numbered stages scroll sideways and even numbered stages look down from above. Bill Rizer, called Lance in the North American release, fights his way through an island installation and finishes by taking on a set of lieutenants in a fortress.',
      'Weapons are picked up from supply crates and from enemies that drop them, and the spread gun is the one worth finding early, since it fires in several directions and covers the screen’s blind spots. The laser and the homing gun follow, and each one changes how the stage plays rather than simply raising the damage number.',
      'The Game Boy build differs from the arcade and NES Contra games in ways players noticed immediately. The rifle fires continuously while you hold the button rather than needing a separate machine gun upgrade, the music reuses the melodies of the original arcade game arranged for the smaller sound chip, and there is no two-player option in this cartridge.',
    ],
    howToPlay: [
      'Collect the weapon crates as you advance, because the spread gun is the difference between clearing a corridor of soldiers and taking hits from several directions at once in Operation C.',
      'Move in short bursts between shots, since the Game Boy screen hides what waits above and below, and a short hop out of the firing line is often cheaper than standing your ground.',
      'Save the homing missile for the fortress stages, where the named lieutenants patrol narrow corridors and a straight shot will not reach them at all in Operation C anyway, sadly.',
    ],
    tips: [
      'In Operation C the spread gun turns a crowd of soldiers into one solvable problem.',
      'Jump before you shoot, because standing still invites fire from off screen.',
      'The overhead stages of Operation C need different tactics from the side-scrolling ones.',
    ],
    faq: [
      { question: 'Does Operation C support a two-player mode?', answer: 'No, and reviewers singled this out as one of its weaknesses. The Game Boy release is a strictly single-player cartridge with no link cable option, so any second player would have to come from the emulator you run it in.' },
      { question: 'What is the difference between the Game Boy Operation C and the arcade Contra?', answer: 'The Game Boy game reuses the stage ideas of the arcade and NES Contra games but rebuilds them for the handheld, with overhead sections, a different weapon set and much tighter scrolling. The North American release also renamed the hero Lance instead of Bill Rizer.' },
      { question: 'Is the rifle automatic?', answer: 'Yes, unlike the arcade and NES games where a separate machine gun power-up had to be found, the rifle in Operation C fires on its own while you hold the button. That removes a weapon hunt but makes the aiming and positioning carry more weight.' },
    ],
    sources: [
      { label: 'Upstream catalog: Operation C', href: 'https://ggemu.com/en/game/69d19963eb21396d61959c96' },
      { label: 'Operation C (video game) on Wikipedia', href: 'https://en.wikipedia.org/wiki/Operation_C_(video_game)' },
    ],
  },
  'pok-mon-blue-version-gb-1996': {
    reviewedAt: '2026-12-20',
    summary: 'Pokémon Blue Version is the Kanto adventure that started the handheld monster-collecting genre, in which a young trainer walks routes and caves catching wild Pokémon, levels them through turn-based battles and tries to win the eight badges that lead to the Pokémon League. The browser build plays the Game Boy cartridge through an emulator.',
    description: [
      'The structure of Pokémon Blue Version is a series of small towns and short routes, and the freedom is real but narrow. Route 1 already lets you find Pokémon before you have a badge, and each town has a trainer with one Pokémon who will battle you once, which is how a beginner earns enough experience to take on a Gym Leader. The map grows outward from the town you start in rather than opening all at once.',
      'Catching is the part that decides how the game plays. A wild Pokémon has a level and a set of stats, and the numbers it shows are not the numbers it has, so a low level wild capture is often a useful one to keep. A Pokémon that faints cannot be caught, which makes the first throw of the ball on a weakened target the one worth caring about.',
      'Blue Version is one of two editions released together, and the difference between them is a small number of wild encounters and a single late-game rival. The Game Boy cartridge held the Kanto region in a compact form, and the browser player runs that cartridge, so the pacing is the handheld’s own: short encounters, frequent stops, and a save that needs no memory card.',
    ],
    howToPlay: [
      'Catch a couple of wild Pokémon in each new route and train them against the trainers you meet, because the levels in the first towns are low enough that one good type advantage wins the fight.',
      'Check the type of every wild Pokémon before you throw a ball, and remember that the number under its health bar is a guess rather than a fact about its stats.',
      'Buy Potions and Repels from the shops in town, and use a Repel on the long routes so the wild encounters do not eat the whole afternoon of your play time.',
    ],
    tips: [
      'Weak wild Pokémon are worth keeping, since their numbers understate their real stats.',
      'One type advantage shortens most of the early-route battles in Pokémon Blue.',
      'Repels save more time in Pokémon Blue than any other item in the bag.',
    ],
    faq: [
      { question: 'Which Pokémon should you pick as your starter?', answer: 'Bulbasaur, Charmander and Squirtle each cover a different early weakness, and Bulbasaur tends to be the easiest in the first routes because its Grass typing resists the early Gym Leaders. None of the three makes the later game easy.' },
      { question: 'Is Pokémon Blue the same game as Pokémon Red?', answer: 'Yes and no. The two cartridges were sold together and share every route, town and character, with the differences confined to a handful of wild encounters and the identity of the rival you face at the end, so buying both is mostly for collecting.' },
      { question: 'Can you trade Pokémon between cartridges?', answer: 'Not from the browser build. The Game Boy cartridge has a link port for trading with another copy of Blue or Red, but whether that link works depends on the emulator and its support for the hardware, rather than on the game itself.' },
    ],
    sources: [
      { label: 'Upstream catalog: Pokémon Blue Version', href: 'https://ggemu.com/en/game/69d19938eb21396d61959bbb' },
      { label: 'Pokémon Red and Blue on Wikipedia', href: 'https://en.wikipedia.org/wiki/Pok%C3%A9mon_Red_and_Blue' },
    ],
  },
  'pok-mon-gold-version-gb-1999': {
    reviewedAt: '2026-12-20',
    summary: 'Pokémon Gold Version opens a second region, Johto, with a hundred and thirty-six new Pokémon, a day-and-night clock that changes which creatures roam and a larger set of moves than the Kanto games had. It is the second generation entry in the series, and the browser build plays the Game Boy cartridge through an emulator.',
    description: [
      'Johto is built as a ring around the older region rather than a replacement for it, so a player who has already worked through Kanto finds new towns, new ruins and a different set of wild encounters to grind through. The starter choice, Chikorita, Cyndaquil or Totodile, is made in Johto, and the new types that come with the region give the type chart a fresh edge.',
      'The clock is the feature people remember, because it turns the roads into a schedule. Creatures come out at different hours, so the route you can fish or battle safely changes between morning, day and night, and the puzzle towns are built around that rotation. Held items like the berries and the metal coat make a smaller but real difference to how a fight turns out.',
      'Gold and Silver were released as a pair for the Game Boy, and both versions lead back into Kanto with the badges you earned there, so the second region ends where the first began. The cartridge also carried a radio feature with a trainer who called in to battle, though that depended on a second console and a link cable in the original hardware.',
    ],
    howToPlay: [
      'Use the clock and plan your route around it, since the wild Pokémon available in Johto change with the hour, and knowing which appear at night saves walking the same grass all evening.',
      'Pick the starter whose typing you understand, because the new types in Johto punish a team built only on the Kanto chart, and a single specialist can carry you further than a mixed team with no plan.',
      'Catch the same species in both regions, since the version differences in Gold and Silver are small but the encounter tables are not identical, and the Pokédex ticks as you go.',
    ],
    tips: [
      'A held item can turn a close loss in Johto into a comfortable win.',
      'Night routes hold different, and often rarer, creatures than the day routes.',
      'Gold’s Pokédex counts Johto first and Kanto second, so keep updating it.',
    ],
    faq: [
      { question: 'Can you start Pokémon Gold without playing the Kanto games?', answer: 'Yes. Johto comes first in the story and the game never requires you to have played Red or Blue. If you have the older cartridges, you can later travel back into Kanto, but the two regions can also be completed on their own.' },
      { question: 'What is different between Gold and Silver?', answer: 'The two versions differ in a small number of wild encounters and in the identity of the rival in each gym, exactly the way Red and Blue differed before them. Everything else, from the Johto map to the radio battles, is shared between the pair.' },
      { question: 'Why is the clock worth knowing in Gold?', answer: 'Because it gates content. Wild encounters change with the hour, some routes only host certain creatures at night, and the town puzzles are solved by timing your visit rather than by finding a hidden item.' },
    ],
    sources: [
      { label: 'Upstream catalog: Pokémon Gold Version', href: 'https://ggemu.com/en/game/69d1993beb21396d61959bca' },
      { label: 'Pokémon Gold and Silver on Wikipedia', href: 'https://en.wikipedia.org/wiki/Pok%C3%A9mon_Gold_and_Silver' },
    ],
  },
  'real-bout-fata-fury-special-arcade-1997': {
    reviewedAt: '2026-12-20',
    summary: 'Real Bout - Fata Fury Special is SNK’s Neo Geo update of the 1996 fighter, adding new characters, new moves and a ring-out system that lets you win by throwing your opponent out of the arena instead of emptying their health bar. It is a competitive two-player game where spacing and whiff punishes matter more than mashing.',
    description: [
      'The fight in Real Bout - Fata Fury Special is two-dimensional and the arena is finite, which is the whole point. Damage still exists and the round still has a timer, but a life bar is not the only way to win: knock your opponent past the edge of the stage and the round ends there, so a fighter with a strong throw gains as much from a grab as a fighter with a fast combo.',
      'The roster mixes returning characters with additions, and the new moves tend to be faster and less obvious than the ones the series already had. Learning them is part of the learning curve, because a special move that whiffs leaves you wide open in front of a trained opponent, and the neutral game on this hardware is quick enough that recovery does not come for free.',
      'The two-plane system is what separates this release from the original. Fighters can step from the foreground to the background and back, which changes how corner pressure works and how you escape a cross-up, and it makes the space around the opponent worth more than in a single-plane fighter. The arcade board here plays the original release, so the frame rate and the input lag belong to the emulator.',
    ],
    howToPlay: [
      'Learn three specials and one throw before you worry about combos, because in Real Bout the win condition is often a ring-out and a throw is worth more than a long string of hits.',
      'Control the space between you and your opponent rather than attacking constantly, and use the step between the two planes to slip past a cross-up when you are being cornered.',
      'Watch for the whiff, since in this series a special move that misses often leaves the fighter open long enough for the opponent to throw them out of the ring.',
    ],
    tips: [
      'A ring-out counts as a win even when very little damage was dealt.',
      'Blocking in Real Bout is safer than guessing which special the opponent will use.',
      'Push your opponent towards the edge of the stage rather than towards a corner.',
    ],
    faq: [
      { question: 'How do you win a round in Real Bout Fatal Fury Special?', answer: 'By reducing the opponent’s health to zero, by timing out with more health than they have, or by knocking them out of the ring entirely. The third option is the one the special edition is built around and the fastest win in the game.' },
      { question: 'Is this the same game as Real Bout Fatal Fury?', answer: 'It is the revised version of that 1996 Neo Geo release. The new edition expanded the roster, added moves, adjusted the balance and introduced the ring-out finish that the original did not have.' },
      { question: 'Does the arcade version support two players in the browser build?', answer: 'The Neo Geo arcade board is a two-player cabinet, and this release supports a two-player match against another person. In a browser build that second player depends on the emulator and on the inputs you connect to it.' },
    ],
    sources: [
      { label: 'Upstream catalog: Real Bout - Fata Fury Special', href: 'https://ggemu.com/en/game/69dc4ae5ea0771ac98f16a10' },
      { label: 'Real Bout Fatal Fury Special on Wikipedia', href: 'https://en.wikipedia.org/wiki/Real_Bout_Fatal_Fury_Special' },
    ],
  },
  'side-pocket-snes-1993': {
    reviewedAt: '2026-12-20',
    summary: 'Side Pocket turns billiards into a set of skill tests, mixing straight pool, nine-ball and trick shot challenges on tables that grow harder as you move between pool halls. The browser build plays the Super Famicom conversion Data East released in Japan in 1994, with English and massé shots to shape the cue ball.',
    description: [
      'Side Pocket arrived as a Data East arcade billiards game and was rebuilt for the Super Famicom, which is the version this browser build runs. The Super Famicom release landed in Japan in March 1994 and in Europe the same year, so the catalogue year of 1994 lines up with the port rather than the original cabinet title.',
      'Three modes carry the game: a straight-pool style Pocket Game, a nine-ball contest and trick shot challenges that pay out in points and extra lives. The cue stick is aimed with the D-pad, power is dialled in on a meter, and the shot is struck with a button press.',
      'What separates a good run from a bad one is position. English, massé and jump shots all change where the cue ball ends up, and a table that has been left with no clear line will punish you long before the rules ever get involved. Reading the table and planning two shots ahead is what turns a casual player into a regular.',
    ],
    howToPlay: [
      'Aim with the D-pad, set the power with the meter, then fire, and remember that the cue ball travels further than the object ball, so leave yourself a path to the next shot rather than a convenient one.',
      'Work on your position after every pot by adding spin, because a ball that drops but leaves the cue ball in a corner costs you as much as a missed pot.',
      'Take the trick shot challenges whenever they appear, since clearing them in one visit adds the bonus points and extra lives that let you push deeper into the career tables.',
    ],
    tips: [
      'Play the power meter low for shots near the cushion; a firm stroke into a tight gap usually sends the cue ball out of play.',
      'Nine-ball rewards the player who plans two shots ahead, since the win depends on the table order you leave behind.',
      'A scratched cue ball costs a life in both main modes, so treat a thin cut as a miss rather than a gamble.',
    ],
    faq: [
      { question: 'Which version of Side Pocket am I playing?', answer: 'You are playing the Super Famicom conversion of Data East’s arcade original, which added career play across pool halls alongside the pocket and nine-ball modes. The cabinet game from 1986 had none of that structure.' },
      { question: 'Is Side Pocket a game of skill or luck?', answer: 'It is a skill game throughout. Every shot is a deliberate aiming and power decision you make yourself, and the outcome follows from how well you read the table.' },
      { question: 'Can Side Pocket be played against another person?', answer: 'Two-player Pocket and nine-ball modes exist in the console version, though what the browser build supports for a second player depends on the emulator front end rather than on the cartridge.' },
    ],
    sources: [
      { label: 'Upstream catalog: Side Pocket', href: 'https://ggemu.com/en/game/69cecb2882fc0d493a9f7754' },
      { label: 'Wikipedia: Side Pocket', href: 'https://en.wikipedia.org/wiki/Side_Pocket' },
    ],
  },
  'sim-city-snes-1991': {
    reviewedAt: '2026-12-20',
    summary: 'Sim City on Super Famicom gives you a mayor’s chair and a blank map, asking you to zone land, wire up power and keep a growing town solvent while disasters arrive unannounced. The catalogue credits Nintendo, and that is right, because the console conversion was built in-house under licence from Maxis.',
    description: [
      'The catalogue calls this Sim City and credits Nintendo with the Super Famicom version, which appeared in Japan in 1991 with its own scenarios, its own adviser and its own art. The Maxis originals ran on home computers, so what the browser build runs is the console reworking rather than the first release.',
      'You start with empty ground and fill it with zones: residential strips that house the citizens, commercial frontage that supplies shops and industry that keeps jobs and goods moving. Roads carry the traffic, power lines carry the electricity, and a grid that does not reach a neighbourhood is a neighbourhood that will not grow.',
      'Money is the other half of the job. Tax rates have to be set high enough to pay for police, fire cover and parks, but every point above the comfortable level starts pushing residents out. Floods, fires and the occasional rampaging monster can undo an afternoon of careful zoning in seconds.',
    ],
    howToPlay: [
      'Lay a road grid first and connect a small residential area to it, because zoned land that no road touches stays empty no matter how many services you decide to fund there.',
      'Raise taxes only as far as your budget demands and watch the population response, since every extra point you add pushes a slice of your citizens toward the outer suburbs.',
      'Keep a power plant and its lines ahead of your housing, because unpowered blocks stall, and that stall is what turns a healthy town into an unhappy and bankrupt one.',
    ],
    tips: [
      'Do not zone industry next to housing; pollution and traffic will cost you more in tax revenue than the factories ever earn.',
      'Fire cover is cheap insurance. One fire that spreads through wooden blocks can erase a district you spent an hour building.',
      'The green-haired adviser on this version is worth consulting, since she flags problems your own eyes miss on a crowded map.',
    ],
    faq: [
      { question: 'Is Sim City a simulation or a strategy game?', answer: 'It is a simulation in form and a strategy game in practice. Nothing is rolled against you, so every fire and every tax revolt follows from the layout and the rates you chose.' },
      { question: 'How is this different from the original computer Sim City?', answer: 'The console version adds its own scenario set, an adviser character who comments on your plans, seasonal graphics and different building art, and it replaces the generic monster disaster with a very recognisable one.' },
      { question: 'What happens when the budget runs out?', answer: 'Emergency spending takes over and your services degrade until money returns, and residents start leaving in numbers. Recovering usually means raising taxes temporarily and cutting back on projects you cannot afford.' },
    ],
    sources: [
      { label: 'Upstream catalog: Sim City', href: 'https://ggemu.com/en/game/69ce944082fc0d493a9f6bcf' },
      { label: 'Wikipedia: SimCity (1989 video game)', href: 'https://en.wikipedia.org/wiki/SimCity_(1989_video_game)' },
    ],
  },
  'simcity-2000-dos-1993': {
    reviewedAt: '2026-12-20',
    summary: '模拟城市 2000 rewrites the city builder with an isometric view, buried service layers and a query tool, and the pressure still comes from taxes, transport and unpaid bills. The build here runs the 1993 Maxis release for DOS, so the interface matches what desktop players first saw.',
    description: [
      '模拟城市 2000 arrived from Maxis in 1993 and moved the series into a dimetric view that shows your city in three dimensions instead of the flat overhead map used before. The DOS release is the one running in the browser here, and the buried water, power and sewage layers make it the first entry where the map itself tells you where problems are.',
      'Zoning still decides the shape of the city. Residential land needs a road and a route to power, commercial land needs shoppers, and industry needs both workers and somewhere to send its output. The query tool lets you click a tile and read back every demand and every service covering it.',
      'Between the buildings and the balance sheet sit the newspapers and the disasters. Residents complain when services fail, fires start in industrial zones, floods arrive where drainage is thin, and the rampaging monsters of the first game return as one of several hazards that can wreck a district faster than you can rebuild it.',
    ],
    howToPlay: [
      'Zone in small blocks rather than one long strip, and connect every block to a road, because scattered housing costs more in services than it earns back in tax revenue.',
      'Watch the query panel before you build, because it lists the unmet demands of any tile you click and points straight at the missing piece of infrastructure on that patch of map.',
      'Keep the operating budget flat before you expand, since a city that cannot pay its power bills in month one will never reach the size that would have fixed them anyway.',
    ],
    tips: [
      'Read the query tool before zoning more land; it names the exact service a block is missing.',
      'Order the landfill and the water tower early, because retrofitting them later means bulldozing a district that is already paying tax.',
      'Raise rates only in steps; a sudden jump empties the residential zones faster than you can adjust the budget.',
    ],
    faq: [
      { question: 'Can I play 模拟城市 2000 outside DOS?', answer: 'The catalogued build is the 1993 DOS release, and that is what plays in the browser. Later ports to Windows, the consoles and handhelds were separate conversions with their own balance changes.' },
      { question: 'What is different from the first Sim City?', answer: 'The dimetric camera, the underground service layers, the query tool and the newspaper headlines reporting your city’s condition, plus a much larger set of buildings unlocked as your population grows.' },
      { question: 'Is the outcome random?', answer: 'The outcome is never random. Every fire, flood and monster attack follows from what you built and where, and the game will happily tell you through the query tool which tile caused a problem you could have prevented.' },
    ],
    sources: [
      { label: 'Upstream catalog: 模拟城市 2000', href: 'https://ggemu.com/en/game/69bc11b9f8bfc155e8aec2eb' },
      { label: 'Wikipedia: SimCity 2000', href: 'https://en.wikipedia.org/wiki/SimCity_2000' },
    ],
  },
  'spawn-gb-1997': {
    reviewedAt: '2026-12-20',
    summary: 'Spawn on Game Boy is a compact side-scrolling action game from Ukiyotei, the same studio behind the 1995 Super Nintendo Spawn. You swing the hero’s chain through six stages, spend a limited number of hellfire blasts on the toughest enemies, and chase different endings by how well you score.',
    description: [
      'The catalogue lists Spawn with Ukiyotei as developer and 1995 as the year, while the Game Boy release is usually dated 1997 and published by Acclaim. The studio is right, since Ukiyotei built both the Super Nintendo Spawn and this handheld entry, and the browser build runs the Game Boy original.',
      'Levels scroll sideways through six stages of comic-book nastiness, with the chain as the hero’s main weapon and hellfire blasts held in reserve as a limited-use panic button. Enemies come in waves, some of them lifted straight from the Spawn panels, and the stage structure leaves little room to hesitate.',
      'Performance is tracked rather than merely survived. A password save keeps your place between sessions, and the number of endings you unlock depends on how you handled each stage, which turns a short Game Boy game into a reason to replay the fights that went badly.',
    ],
    howToPlay: [
      'Learn the chain swing first and use it constantly, because on this Game Boy screen enemies reach you fast and a single hit costs more than you can spare easily.',
      'Save hellfire blasts for groups rather than single foes, as the attack is limited and a wasted blast leaves you defenceless for the rest of that whole stage of the level.',
      'Take the password from the ending screen and write it down, since the Game Boy version stores progress that way and a lost password means replaying the opening stages again.',
    ],
    tips: [
      'Do not stand still to aim. Moving while you attack keeps most of the small-screen enemies from reaching you.',
      'Hellfire blasts clear crowds, so save them for the packed rooms rather than the odd lone guard.',
      'The European release of this Game Boy game was censored, so expect milder sprite violence than the comic art.',
    ],
    faq: [
      { question: 'Which Spawn game is this?', answer: 'It is the handheld Spawn built by Ukiyotei, not the 1999 Game Boy Color game Konami made or the PlayStation title Spawn: The Eternal. Wikipedia documents those separately, and the Ukiyotei article covers the studio behind this one.' },
      { question: 'How long does the game take to finish?', answer: 'Six stages make it a short title, and the multiple endings push you back through stages you have already cleared once you know what the game rewards.' },
      { question: 'Is Spawn decided by luck?', answer: 'Luck plays no part in it. Damage comes from where you swing the chain and when, and the only randomness is where the enemy patterns put themselves relative to you.' },
    ],
    sources: [
      { label: 'Upstream catalog: Spawn', href: 'https://ggemu.com/en/game/69d19969eb21396d61959cb0' },
      { label: 'Wikipedia: Ukiyotei', href: 'https://en.wikipedia.org/wiki/Ukiyotei' },
    ],
  },
  'street-fighter-alpha-2-arcade-1996': {
    reviewedAt: '2026-12-20',
    summary: 'Street Fighter Alpha 2 is Capcom’s 1996 arcade fighter, and the second entry tightens the template with the Custom Combo system, a second Alpha Counter for every fighter and a roster that reaches eighteen characters. The browser build plays the arcade release, so matches behave as they did in the cabinet.',
    description: [
      'Street Fighter Alpha 2 arrived in Japanese arcades in March 1996 under the name Street Fighter Zero 2, and Capcom’s arcade hardware, the CP System II, gave the game the sprite detail its fans still compare against later titles. It is the second entry in the Alpha series rather than a numbered Street Fighter chapter.',
      'The headline change is the Custom Combo, which replaced the chain combo of the first game with a meter you fill by landing successive hits and then cash out with a finishing move. Alpha Counters remain, and every fighter now has one for a punch and one for a kick, rewarding patient defence with immediate retaliation.',
      'The roster is the other big change, expanding to eighteen fighters including Dhalsim, Zangief, Gen and Rolento, with Sakura debuting and a Shin Akuma hidden challenger for players who know where to look. Region and release differences matter here, since some home versions carry different balance and unlock rules.',
    ],
    howToPlay: [
      'Block low and high as the openings appear, then punish with an Alpha Counter, since catching a whiffed special in that window is the cheapest damage available in Street Fighter Alpha 2.',
      'Build the Custom Combo meter with short confirm hits instead of throwing everything into one heavy special, so a mistake costs you a single hit rather than the entire gauge.',
      'Spend the Super Combo gauge when your opponent is cornered and airborne, because those are the only openings that let a full cinematic land without being blocked or fouled cleanly.',
    ],
    tips: [
      'Throw a blocked heavy punch on purpose; the resulting pushback is a cheap way to create the space a combo needs.',
      'Alpha Counter is a wireframe parry, and it costs nothing but timing, so make it your first habit in this game.',
      'The arcade build here has the full eighteen fighter roster, so practise the characters you like rather than the ones you expect to face.',
    ],
    faq: [
      { question: 'How is Street Fighter Alpha 2 different from Street Fighter Alpha?', answer: 'The Custom Combo system is the headline change, joining the retained Alpha Counters, air blocking and fall breaking. The roster grew to eighteen and the artwork was rebuilt for the CP System II arcade board.' },
      { question: 'Is there a difference between the arcade and home versions?', answer: 'There is. Some regional arcade and console releases alter the roster, the balance and the unlock rules, and one regional set includes an evil variation of Ryu, so the arcade release on this page is not the only cut of the game.' },
      { question: 'Do I need a light controller to play?', answer: 'You need a fight stick or a gamepad with face buttons, because the game reads simultaneous punch, kick and direction inputs for nearly every special move. A keyboard is workable but slower to learn.' },
    ],
    sources: [
      { label: 'Upstream catalog: Street Fighter Alpha 2', href: 'https://ggemu.com/en/game/69ce48c482fc0d493a9f655d' },
      { label: 'Wikipedia: Street Fighter Alpha 2', href: 'https://en.wikipedia.org/wiki/Street_Fighter_Alpha_2' },
    ],
  },
  'streets-of-rage-3-genesis-1994': {
    reviewedAt: '2026-12-20',
    summary: 'Streets of Rage 3 closes Sega’s original trilogy on the Genesis, and it is the most open of the three, with branching routes, unlockable fighters, a dodge roll and a special attack that stops costing health once the power meter is charged, plus endings that change with the clock.',
    description: [
      'Streets of Rage 3 is the third and final entry of Sega’s original Genesis trilogy, released in Japan in March 1994 and in Europe that July. It was the first of the three to let two players work together on the same stage, and the last time the city of Wood Oak stood in for a whole corrupt municipality.',
      'Four fighters start the game: Axel, Blaze, Skate and the robot Dr. Zan, and two more unlock as you play, with a Japanese-only extra joining them in that version. Everyone can now sprint and dodge roll, and Blitz attacks level up through use, which gives the brawling a progression the earlier games never had.',
      'Level design is the real change. Stages split into alternative routes with their own hazards, weapons have a limited number of uses before they break, and the ending you receive changes with the difficulty and the clock. Enemies also think, blocking, using their own weapons and swiping food off the counter beside you.',
    ],
    howToPlay: [
      'Move and strike as one rhythm, since Streets of Rage 3 punishes standing still with a crowd behind you, and the dodge roll is the cleanest way out of a surrounded position on screen.',
      'Grab an enemy and throw him into the others, because the special attack costs health on this entry unless the power meter is charged, and a crowd is best handled by the crowd.',
      'Pick up the pipes and knives the enemies drop, because weapons clear a group quickly and then break, so you need a fresh plan for the room after they do.',
    ],
    tips: [
      'Learn the dodge roll early. It is the cheapest escape in the game and it carries a usable attack animation.',
      'Blitz attacks improve as you land them, so attacking with the same move repeatedly beats switching constantly.',
      'Take the unlockable fighters rather than replaying with Axel; Dr. Zan turns every weapon into an energy shot.',
    ],
    faq: [
      { question: 'Can two players play Streets of Rage 3 together?', answer: 'Yes, and co-op support is one of the highlights of this entry. Two players can share a stage, though the second player cannot carry weapons and some of the unlockable characters stay single-player.' },
      { question: 'How do the endings differ?', answer: 'Four endings are in the game, and which one you get depends on the difficulty you chose and how much time you used on the stage. The best ending reveals a twist that sets up the later revival of the series.' },
      { question: 'Does Streets of Rage 3 have health-costing specials?', answer: 'It does, but only until the power meter is filled by landing hits. Once charged, your special moves come out for free, which is the main reason to keep attacking instead of turtling.' },
    ],
    sources: [
      { label: 'Upstream catalog: Streets of Rage 3', href: 'https://ggemu.com/en/game/6a585841150992256cd03af4' },
      { label: 'Wikipedia: Streets of Rage 3', href: 'https://en.wikipedia.org/wiki/Streets_of_Rage_3' },
    ],
  },
  'super-bomberman-2-snes-1994': {
    reviewedAt: '2026-12-20',
    summary: 'Super Bomberman 2 returns Bomberman to the Super Famicom with a maze of destructible soft blocks and the Five Dastardly Bombers to hunt down. It is the first entry without a two-player story, so the emphasis sits on battle arenas where up to four players settle a match.',
    description: [
      'Super Bomberman 2 arrived on the Super Famicom in April 1994, developed by Produce! and published by Hudson Soft, and it is the second of the five console Bomberman games. The story runs through five outlaws called the Five Dastardly Bombers, but this entry is remembered for dropping the two-player story altogether.',
      'The single-player run is a set of mazes filled with soft blocks and a set of hazards, and clearing a stage means leaving nothing alive standing in it. Bombs are the only real verb: they cut a cross through soft blocks and damage whatever is caught in the blast, and a short fuse makes every placement a timing decision.',
      'What sits under the blocks matters more than the blocks themselves. Bombs, punch-through items, remote detonation and wider blast radii change how a room can be solved, and in the battle mode those same items turn the arena into a game of trapping one another with walls of fire.',
    ],
    howToPlay: [
      'Clear soft blocks in a path that leaves yourself an exit, because a Super Bomberman 2 blast kills you as surely as it kills the enemies around you, and a cornered bomber has no answers.',
      'Dig into the blocks early and collect the power-ups before you need them, since the bomb count and blast radius you start with set the ceiling on what you can safely clear.',
      'Place bombs in battle mode to cut off routes rather than to chase damage, because the last Bomberman standing wins the round and a trapped opponent has nowhere left to run.',
    ],
    tips: [
      'Bomb at your feet only when you know the way out; a corner blast has no escape route in Super Bomberman 2.',
      'Remote detonation turns every wall into a trap you can set and trigger later, once the room is clear.',
      'Four-player matches work best when each player claims a quadrant of the arena instead of wandering through it.',
    ],
    faq: [
      { question: 'Is Super Bomberman 2 good for two players?', answer: 'It is better than the entry before it, because battle mode supports two players and four with a multitap. The two-player story that the first game had, however, is gone from this entry.' },
      { question: 'Does Super Bomberman 2 have anything to do with luck?', answer: 'Very little. Bomb timing, blast radius and route planning decide the outcome, and the only variation comes from where the power-ups sit, which is fixed in each stage.' },
      { question: 'What is the fastest way to clear a stage?', answer: 'Work outward from a corner in a pattern that keeps your escape route open while the fuse burns, and do not place a second bomb until the first has already exploded.' },
    ],
    sources: [
      { label: 'Upstream catalog: Super Bomberman 2', href: 'https://ggemu.com/en/game/69ce86f882fc0d493a9f6963' },
      { label: 'Wikipedia: Super Bomberman 2', href: 'https://en.wikipedia.org/wiki/Super_Bomberman_2' },
    ],
  },
  'super-bomberman-5-snes-1997': {
    reviewedAt: '2026-12-20',
    summary: 'Super Bomberman 5 is the last Super Famicom Bomberman, and it runs on a non-linear single-player map with branching routes, two endings and a harder mode for players who want one. Multiplayer battle stages take four at once, and a gold cartridge added extra maps.',
    description: [
      'Super Bomberman 5 came out in Japan in February 1997 and was the final Bomberman released on the Super Famicom, closing a run that began four years earlier. It was developed by Hudson Soft with help from ADS, and it arrived in two versions, a standard cartridge and a gold one sold with a CoroCoro Comic that added extra battle maps.',
      'Where Super Bomberman 2 ran as a run of separate stages, this entry links its rooms into a single map that branches, and progress follows the route you take. Completing the map gives one ending, a harder mode gives another, and the difference between them shows up in what you meet on the way.',
      'Bombs still work as they always did, cutting a cross through soft blocks after a short fuse, but the power-ups matter more in a branching map, since a wider blast radius or an extra bomb in the pack changes which corridor you can safely open. Battles take four players, and the last one standing takes the arena.',
    ],
    howToPlay: [
      'Read the map before you bomb, because the routes in Super Bomberman 5 loop back on themselves and an early blast can seal the branch you needed later for the rest of the stage.',
      'Take the harder mode only after a clean first run, since the enemies there hit harder and the corridors are tighter, and the second ending is worth the trouble in the end.',
      'Save the wider blast and the extra bombs for the crowded sections, since in the tight corridors of this map a big blast will catch you as easily as the enemy.',
    ],
    tips: [
      'Super Bomberman 5 rewards walking before you bomb; the map is small enough to read in one look if you take the time.',
      'Branch routes hide power-ups that a straight run misses, and those pickups are what make the later rooms survivable.',
      'The gold cartridge version carries extra battle maps, so the four-player arenas in it are not the same set as the standard release.',
    ],
    faq: [
      { question: 'Why is Super Bomberman 5 a notable entry?', answer: 'It is the last Bomberman on the Super Famicom and the only one whose single-player map is a connected, branching network rather than a row of separate stages. That structure is what gives it a different feel from the entries before it.' },
      { question: 'Does the ending change between difficulties?', answer: 'Yes, completing the map on the harder route gives a different ending from the standard run, and the gold cartridge adds material of its own rather than altering the story.' },
      { question: 'How many players can battle at once?', answer: 'Up to four players share a battle stage, and the extra maps on the gold cartridge give that mode more room to work with. Multiplayer support in the browser build depends on the player rather than on the cartridge.' },
    ],
    sources: [
      { label: 'Upstream catalog: Super Bomberman 5', href: 'https://ggemu.com/en/game/69ce877482fc0d493a9f69a7' },
      { label: 'Wikipedia: Super Bomberman 5', href: 'https://en.wikipedia.org/wiki/Super_Bomberman_5' },
    ],
  },
  'super-side-kick-3-the-next-glory-arcade-1992': {
    reviewedAt: '2026-12-20',
    summary: 'Super Side Kick 3: The Next Glory is an arcade football game with exaggerated scoring and power shots, and the catalogue here credits Sega in 1994. The documented game of that name is SNK’s 1995 Neo Geo title, known in Japan as 得点王3, so the browser build follows the MVS release.',
    description: [
      'The catalogue lists Super Side Kick 3: The Next Glory under Sega with a 1994 arcade date, while the game carrying that title is an SNK release for the Neo Geo MVS board from 1995, the third of the Super Sidekicks line and the Japanese 得点王3 栄光への道. The differences matter for a reader, because a Neo Geo title and a Sega cabinet are not the same machine.',
      'The match is a fast arcade football contest where you move a team up the pitch, pass between players and try to score more than the opposition inside the clock. Sixty-four national teams are split across eight regions, and every stage of the tournament is played to the same rules.',
      'Power shots are the headline, charged by keeping possession and released when you are close enough to goal for the keeper to have no answer. Penalty shootouts, changing weather and the close-up camera angles that cut to a player during key moments give the arcade version a broadcast feel the earlier entries lacked.',
    ],
    howToPlay: [
      'Keep the ball with short passes while the shot meter fills, because Super Side Kick 3 charges its strongest kicks from possession rather than from a fixed button press on the way.',
      'Release the power shot from close range, since the goalkeeper in Super Side Kick 3 saves nearly anything struck from distance and a long-range blast simply gives the ball back.',
      'Spread your players across the pitch before a counter, because the AI defenders close passing lanes quickly and a team bunched in one area loses the ball on the first turnover every time.',
    ],
    tips: [
      'Never shoot from range; the keeper is unbeaten from distance and the turnover costs you possession you were counting on.',
      'Rotate your players on defense. Holding one selected defender leaves a lane open behind you.',
      'Take the shootout mode if you draw level late; the sudden death rules reward nerve rather than possession.',
    ],
    faq: [
      { question: 'Who made Super Side Kick 3?', answer: 'SNK did, for its Neo Geo MVS arcade board in 1995, and the series is the Super Sidekicks line whose first game was known in Japan as 得点王. The catalogue listing gives Sega and 1994, which does not match the documented release.' },
      { question: 'Is this played with a motion control?', answer: 'Nothing here needs a motion sensor. The Neo Geo board uses a joystick and three buttons, and the browser build reproduces that layout, so you need a directional pad and a handful of action buttons rather than anything motion based.' },
      { question: 'How long is a match?', answer: 'Tournament matches run on a short arcade clock, and the mode structure is what gives the game its length rather than any single fixture. Extra time and shootouts decide the ones that finish level.' },
    ],
    sources: [
      { label: 'Upstream catalog: Super Side Kick 3: The Next Glory', href: 'https://ggemu.com/en/game/69c8c4635060110bbb3d8aa1' },
      { label: 'Wikipedia: Super Sidekicks', href: 'https://en.wikipedia.org/wiki/Super_Sidekicks' },
    ],
  },
  'super-soccer-snes-1991': {
    reviewedAt: '2026-12-20',
    summary: 'Super Soccer is Human Entertainment’s 1991 Super Famicom football game, sold in Japan as Super Formation Soccer. Sixteen national teams face off in exhibition and tournament fixtures on a Mode 7 pitch, with bent shots, sliding tackles and the deliberately unhurried rhythm that defined the series.',
    description: [
      'Super Soccer reached Japanese shelves in December 1991 and Europe in April 1992, and it is the Super Famicom member of Human Entertainment’s Formation Soccer series. It is remembered less for pace than for its restraint, since the match tempo is slow enough that the ball spends much of its time travelling toward a stationary defender.',
      'Sixteen national squads are joined by an all-star team for the final, and the fixtures come in exhibition and tournament forms, the latter keeping a password so a cup run can be resumed later. The pitch scrolls in Mode 7, and the camera tracks the ball rather than any one player.',
      'The controls are famously plain: pass, shoot and a sliding tackle that dispossesses but can concede a foul. Shots can be bent, crosses can be curled and the goalkeeper’s reach is limited, so a strike placed in the corner is worth more than a screamer from distance.',
    ],
    howToPlay: [
      'Learn the passing rhythm first, because Super Soccer rewards short exchanges that pull a defender out of position rather than the long ball you might expect from a football game.',
      'Bend your shots toward the corners, since the keeper in Super Soccer cannot reach a placed ball across the goal and a straight drive from distance is easy to save.',
      'Switch the selected player often when defending, because the AI looks for the passing lane you have just left open whenever you leave one single defender planted in one place.',
    ],
    tips: [
      'Charge the shot only when you are inside the box; a charged strike from range sails over the crossbar in Super Soccer.',
      'Slide tackles are your only way to win the ball back, so use them sparingly and accept the occasional foul.',
      'Use the through pass. Defenders in Super Soccer mark the man in front of them rather than the space behind.',
    ],
    faq: [
      { question: 'How does Super Soccer differ from Sensible Soccer?', answer: 'Sensible Soccer is the far more famous British game from the same period, and the two are unrelated in design. Super Soccer is Human’s title, built around a slow Mode 7 match with bent shots and a plain three-button control set.' },
      { question: 'Is Super Soccer decided by skill?', answer: 'Yes, with no dice or random results anywhere in the match. The goalkeeper is predictable, the defenders mark consistently, and every goal comes from a decision you made.' },
      { question: 'Can I resume a tournament?', answer: 'The tournament mode issues a password at the end of each fixture, and entering it at the start of the next session restores your run. This browser build handles the password inside the player, so check the on-screen prompts.' },
    ],
    sources: [
      { label: 'Upstream catalog: Super Soccer', href: 'https://ggemu.com/en/game/69ec4c49e508be268f9da4eb' },
      { label: 'Wikipedia: Super Soccer', href: 'https://en.wikipedia.org/wiki/Super_Soccer' },
    ],
  },
  'teenage-mutant-ninja-turles-2-nes-1991': {
    reviewedAt: '2026-12-20',
    summary: 'TEENAGE MUTANT NINJA TURLES 2 is Konami’s 1991 Famicom belt-scroll brawler, the Japanese release known overseas as The Manhattan Project. One turtle at a time, eight stages, a special attack that costs health, and a Super Shredder waiting at the end.',
    description: [
      'The catalogue spells this Konami release TEENAGE MUTANT NINJA TURLES 2, and the Famicom cartridge went on sale in Japan in December 1991 before the same game reached North America as Teenage Mutant Ninja Turtles III: The Manhattan Project. It is a pure belt-scrolling brawler: the camera never scrolls back, the screen never scrolls up, and every fight happens on one horizontal plane.',
      'You choose Leonardo, Donatello, Michelangelo or Raphael, and each turtle carries a different weapon with its own reach and speed, so the four styles feel more than cosmetic. Throwing a grabbed enemy costs nothing, but the character special triggered by A and B together drains a slice of health, which makes it a last resort rather than a signature move. Health comes back from pizza pickups dropped along the route.',
      'The run takes you from Florida beaches to a floating Manhattan, then into Krang’s spaceship and the Technodrome, ending with a Super Shredder that needs more than an ordinary combo. Gravity pulls harder than in Konami’s earlier arcade brawler, so jumps arc slowly and the momentum of a rush has to be planned ahead. The browser build here plays that original Konami cartridge, and the Famicom label in the catalogue is accurate for this release.',
    ],
    howToPlay: [
      'Pick a turtle before the first stage and learn the reach of its weapon, because the same Foot Clan grunt has to be closed down differently by a katana than by a bo staff. Remember that Down and B throws a grabbed enemy, which clears the space behind you without exposing your back.',
      'Watch the ground for incoming bodies rather than the enemy you are hitting, since Foot Soldiers and their stronger cousins arrive from off-screen edges. Use the A and B special only when a crowd closes in, and treat the pizza slices on the floor as the resource that decides whether you reach the second half of the stage.',
      'Take the boss fights one opening at a time, backing away after every landed hit so that Super Shredder swings into empty air. If the run ends, the Famicom build carries a continue password, so note the stage and the remaining lives before you restart and type them back in at the title screen.',
    ],
    tips: [
      'Raphael’s sai reach is short, so keep him close to the enemy and punish with rapid strikes rather than trying to trade hits.',
      'Hoarding pizza for the Technodrome leaves you defenceless through the Florida beach stage, where bodies pile up quickly.',
      'A thrown enemy keeps travelling, so aim the throw along the floor instead of straight up.',
    ],
    faq: [
      {
        question: 'Which turtle is the easiest to start with in TEENAGE MUTANT NINJA TURLES 2?',
        answer: 'Donatello, because the bo staff reaches further than the other weapons and lets you hit Foot Clan soldiers before they close the gap. Long reach means fewer hits taken while the health bar is still full.',
      },
      {
        question: 'How do I reach the extra stages in the Famicom version?',
        answer: 'The Japanese cartridge hides a stage select behind the Konami Code on the title screen, so entering up, up, down, down, left, right, left, right, B, A lets you jump straight to any of the eight levels.',
      },
      {
        question: 'Is this the same game as the NES release called The Manhattan Project?',
        answer: 'Yes, the same Konami game carries a different title in each region. The Famicom cartridge shipped in Japan in 1991, and North America received it as Teenage Mutant Ninja Turtles III a few months later.',
      },
    ],
    sources: [
      { label: 'Upstream catalog: TEENAGE MUTANT NINJA TURLES 2', href: 'https://ggemu.com/en/game/69c7d9c2ab69e4d8296ca380' },
      { label: 'Wikipedia: Teenage Mutant Ninja Turtles III: The Manhattan Project', href: 'https://en.wikipedia.org/wiki/Teenage_Mutant_Ninja_Turtles_III%3A_The_Manhattan_Project' },
    ],
  },
  'teenage-mutant-ninja-turles-3-nes-1992': {
    reviewedAt: '2026-12-20',
    summary: 'TEENAGE MUTANT NINJA TURLES 3 is the Konami entry the catalogue files under Famicom for 1993, a stage-based belt-scroll brawler built around the four turtles and the Foot Clan. The browser build runs the original cartridge, so the action stays as Konami drew it in the early nineties.',
    description: [
      'Konami kept putting turtles on Nintendo hardware through 1993, and the catalogue records this entry as TEENAGE MUTANT NINJA TURLES 3, released for Famicom in 1993 under a title that misspells Turtles. The upstream material describes a side-scrolling run through Foot Clan territory with bosses at the end of each stretch, health that empties rather than ending the run instantly, and pizza that puts it back.',
      'The four brothers remain interchangeable at the start of a stage, each one reaching a little further than the last with his own weapon, and the bosses guard the routes rather than a single arena. Pizza is the only reliable way to recover, so a careless run in the first half of a level can leave nothing for the boss encounter waiting at the end of it.',
      'One thing is worth knowing before you start. The Konami release carrying the number three in 1993 is a Game Boy adventure with per-turtle abilities rather than the stage-based brawler this catalogue entry describes, so the Famicom label on this page follows the upstream record instead of a retail box, and the page sticks to what the catalogue documents rather than tying the build to any particular release.',
    ],
    howToPlay: [
      'Choose the turtle whose reach suits your comfort and learn its attack range before you meet the Foot Clan, since enemies arriving in pairs punish a narrow weapon much faster than a long one. Attack with B and jump with A, exactly as the Famicom layout sets them.',
      'Collect pizza as you walk forward rather than doubling back for it, because a stage that ends with a boss often takes more than one health bar to survive. Treat a low bar as a reason to wait for the crowd to thin instead of charging in.',
      'Learn one reliable special move and save the rest for the boss, then use the Famicom continue password to carry progress into a fresh run. The password takes the stage number and the remaining lives, so write both down before the reset screen appears.',
    ],
    tips: [
      'Standing still lets Foot Clan soldiers surround you, so keep moving along the line even when no enemy is in reach.',
      'A turtle with a short weapon still wins if you jump over an attack instead of trading with it.',
      'Boss patterns repeat, so the second attempt is usually cleaner than the first.',
    ],
    faq: [
      {
        question: 'Is this the same game as TMNT III: Radical Rescue?',
        answer: 'Not exactly. Radical Rescue is the 1993 Game Boy entry, an adventure in which each turtle gains a distinct ability, while this catalogue entry describes a stage-based Famicom brawler with pizza pickups and a boss at the end of every stretch.',
      },
      {
        question: 'How does the password continue work?',
        answer: 'After a game over the Famicom build shows a password made of a stage number and the lives you had left. Entering it at the title screen returns you to that point, so note both numbers down before you reset.',
      },
      {
        question: 'Can I play this with a second player?',
        answer: 'The catalogue lists two players for this entry and the build supports a second controller, but drop-in play depends on the browser player mapping a second gamepad. A single controller always works.',
      },
    ],
    sources: [
      { label: 'Upstream catalog: TEENAGE MUTANT NINJA TURLES 3', href: 'https://ggemu.com/en/game/69c7da3cab69e4d8296ca3b1' },
      { label: 'Wikipedia: list of Teenage Mutant Ninja Turtles video games', href: 'https://en.wikipedia.org/wiki/List_of_Teenage_Mutant_Ninja_Turtles_video_games' },
    ],
  },
  'teenage-mutant-ninja-turtles-fall-of-the-foot-clan-gb-1990': {
    reviewedAt: '2026-12-20',
    summary: 'Teenage Mutant Ninja Turtles: Fall of the Foot Clan is Konami’s 1990 Game Boy brawler, five stages of Foot Clan soldiers ending with Bebop, Rocksteady and Shredder. You play one turtle at a time, and running out of health gets that turtle captured.',
    description: [
      'Konami brought the turtles to the Game Boy in 1990 with Teenage Mutant Ninja Turtles: Fall of the Foot Clan, and the small screen forced a rhythm of its own away from the console games. Five stages run left to right, each one closing with a boss drawn from the cartoon’s own roster, and the whole adventure fits in a cartridge a few dozen kilobytes wide.',
      'Raphael is missing from this Game Boy adventure, so the choice runs between Leonardo, Donatello and Michelangelo, and each turtle’s reach changes how comfortably you clear a wave of Foot Clan soldiers. When a turtle runs out of health it is captured rather than killed, and recovering it becomes part of the stage instead of something the game waves away.',
      'Pizza slices appear where defeated enemies drop them, and they are the only way to push back toward full health before a boss. The catalogue notes a password system for carrying a run further, and the Game Boy original is what the browser build emulates, so the tension and the small sprite work are exactly as Konami shipped them.',
    ],
    howToPlay: [
      'Pick Leonardo, Donatello or Michelangelo at the start and learn how far each one reaches, since Foot Clan grunts crowd the screen faster on a handheld display than on a television. Use a turtle with long reach when the corridor ahead is narrow.',
      'Collect pizza drops and bank them for the boss rather than for the small soldiers, because a captured turtle costs more time than a low health bar does. Press on only while the screen ahead stays clear.',
      'Read the boss patterns before you attack, since the Game Boy build leaves very little room to recover from a hit. Note the password the game offers after a loss so the next attempt starts closer to the end.',
    ],
    tips: [
      'Long weapons make the Game Boy screen feel wider, so choose Donatello if the corridors frustrate you.',
      'A captured turtle can be freed inside the stage, so do not abandon a run after the first capture.',
      'Save the pizza for the boss, because the small soldiers rarely finish a turtle on their own.',
    ],
    faq: [
      {
        question: 'Why is Raphael missing from the Game Boy version?',
        answer: 'Konami left him out of this particular adventure and used Leonardo, Donatello and Michelangelo instead, giving each of them a different weapon reach. Later handheld entries in the series brought all four brothers back into the line-up.',
      },
      {
        question: 'How do I get a captured turtle back?',
        answer: 'Each stage hides a way to free the turtle that was taken, usually through a short bonus room or a hidden item. Find it during the stage and you carry that brother back into the fight with his health restored.',
      },
      {
        question: 'Does the password really work in the browser build?',
        answer: 'The password system belongs to the original Game Boy cartridge, and the browser player runs that original, so a password entered at the title screen should resume the run. Save states in the player are a separate, extra convenience.',
      },
    ],
    sources: [
      { label: 'Upstream catalog: Teenage Mutant Ninja Turtles: Fall of the Foot Clan', href: 'https://ggemu.com/en/game/69d1994beb21396d61959c1b' },
      { label: 'Wikipedia: Teenage Mutant Ninja Turtles: Fall of the Foot Clan', href: 'https://en.wikipedia.org/wiki/Teenage_Mutant_Ninja_Turtles%3A_Fall_of_the_Foot_Clan' },
    ],
  },
  'teenage-mutant-ninja-turtles-nes-1990': {
    reviewedAt: '2026-12-20',
    summary: 'TEENAGE MUTANT NINJA TURTLES is the 1989 Famicom original, released in Japan as Gekikame Ninja Den and sold worldwide as one of the biggest third-party NES titles. It mixes overhead exploration with side-scrolling fights and lets you swap between the four turtles.',
    description: [
      'Konami’s first turtle game for Nintendo hardware arrived on the Famicom in May 1989 under the Japanese name Gekikame Ninja Den, and this catalogue entry lists it simply as TEENAGE MUTANT NINJA TURTLES with the Famicom platform tag. It became one of the biggest third-party NES cartridges of its era, and much of what the franchise turned into grew out of its mixture of overhead and side-on play.',
      'The four brothers can be changed at will from a status screen rather than played one after another, and their weapons trade speed against reach and power, so the same corridors ask different questions of different characters. Shredder’s Life Transformer Gun is the reason for the journey, and the stages move from the streets of New York to the Technodrome in the South Bronx.',
      'A turtle that loses all its health is captured by the Foot Clan instead of being dropped, and the game ends only when all four brothers are in captivity, which turns a bad stage into a reason to try one more hit rather than a reason to stop. The browser build here plays that 1989 Konami cartridge, so the two-part screen and the short, sharp sound effects are the original ones.',
    ],
    howToPlay: [
      'Start with the turtle whose weapon suits your speed, then open the info screen between stages to switch brothers whenever a corridor turns out to need more reach than the current one offers. Each swap resets that character’s position, so plan the change.',
      'Clear the overhead maps before committing to the side-scrolling sections, because Foot Clan patrols and thrown objects punish a careless entry. Search the bushes and burn the marked trees, since hidden items and hearts are rarely where the path points.',
      'Work through the New York stages in order, since the jetsam and sewer sections unlock the airport and the Technodrome, and keep at least one turtle free of capture at all times. The last stage against Shredder cannot be reached with an empty roster.',
    ],
    tips: [
      'Attack with A and jump with B on this cartridge, the opposite of Konami’s later turtle games.',
      'Capture is recoverable early on, so a lost health bar is rarely the end of a run.',
      'Hidden hearts in the bushes keep a captured turtle from returning on a sliver of health.',
    ],
    faq: [
      {
        question: 'Why do the turtles change so often in this 1989 game?',
        answer: 'The brothers are separately powered and can be swapped from the info screen at any time, so you can send the fast, weak weapon forward into crowds and the slow, long one down corridors. The game keeps playing as long as one brother is free.',
      },
      {
        question: 'What happens when all four turtles are captured?',
        answer: 'The run ends there, because capture is treated as the loss of that character rather than a life. Losing every brother to the Foot Clan in one pass is a genuine game over rather than a temporary setback.',
      },
      {
        question: 'Is the Famicom release the same as the arcade game?',
        answer: 'No. This cartridge is Konami’s own original design with overhead exploration and a captured-turtle mechanic, while the arcade beat-’em-up from the same year is a separate game that was later ported to the Famicom under a different title.',
      },
    ],
    sources: [
      { label: 'Upstream catalog: TEENAGE MUTANT NINJA TURTLES', href: 'https://ggemu.com/en/game/69c7d920ab69e4d8296ca359' },
      { label: 'Wikipedia: Teenage Mutant Ninja Turtles (NES video game)', href: 'https://en.wikipedia.org/wiki/Teenage_Mutant_Ninja_Turtles_(NES_video_game)' },
    ],
  },
  'the-king-of-fighters-2000-arcade-2000': {
    reviewedAt: '2026-12-20',
    summary: 'The King of Fighters 2000 is SNK’s seventh team-based arcade fighter, and its headline feature is the Striker: a fourth teammate who dashes in for a single quick attack. Three characters per side, one at a time, with a power gauge that feeds Desperation Moves.',
    description: [
      'SNK built The King of Fighters 2000 for the Neo Geo Multi Video System as the seventh main entry of its tournament series, and the structure is the familiar one: three fighters on a team, meeting the other team’s fighters one at a time until one side is out. The roster mixes returning grapplers with newcomers, and the balance leans harder on the ground than on long-range fire.',
      'The Striker system is what separates this edition from its predecessors. Each fighter carries one Striker who can be summoned with a button to land a single fast hit, which is enough to interrupt a combo or to extend one, and choosing the right partner for the situation is often worth more than a perfect combo.',
      'The power gauge fills as you attack and as you take damage, and a full gauge unlocks both the super moves and the Max Mode that temporarily boosts your abilities. The browser build here runs the Neo Geo arcade original, so the cabinet’s timing and the character roster are exactly as SNK released them.',
    ],
    howToPlay: [
      'Learn one reliable special move for each of the three fighters on your team, because a Striker needs a set-up to be worth the button press. Practise the quarter-circle motions on a character you will actually open with.',
      'Fill the power gauge by trading hits rather than by turtling, because a full gauge gives you both a Desperation Move and Max Mode, and Max Mode is the safer of the two when a round is already lost.',
      'Use the Striker to break a cornered opponent out of a blockstring instead of to extend a combo, since the extra damage usually matters less than the space it buys. Save one Striker for the last character on your team.',
    ],
    tips: [
      'Striking with the wrong partner can hand the opponent a free combo, so pick the caller to suit the situation.',
      'Desperation Moves only activate at low health, so do not spend your last life learning them.',
      'Max Mode at the start of a round is wasted, so wait until the opponent commits.',
    ],
    faq: [
      {
        question: 'What is the Striker system in The King of Fighters 2000?',
        answer: 'Each character can summon a fourth teammate for one fast attack. Call that teammate in during an opponent’s offence to interrupt them, or land it during a combo to lengthen it, and a good choice of partner can decide a round.',
      },
      {
        question: 'How do I unlock the power gauge?',
        answer: 'You do not unlock it. It fills as you land attacks and as you absorb damage, and once full it gives access to super moves, Desperation Moves when you are low, and Max Mode, which temporarily raises your abilities.',
      },
      {
        question: 'Do I fight the whole team myself?',
        answer: 'Yes, each team runs three fighters in turn, and you take over as the next one when the current fighter is beaten. Losing one character does not end the match unless the other side also has a fighter standing.',
      },
    ],
    sources: [
      { label: 'Upstream catalog: The King of Fighters 2000', href: 'https://ggemu.com/en/game/69ce1fe682fc0d493a9f6094' },
      { label: 'Wikipedia: The King of Fighters 2000', href: 'https://en.wikipedia.org/wiki/The_King_of_Fighters_2000' },
    ],
  },
  'the-king-of-fighters-2003-arcade-2003': {
    reviewedAt: '2026-12-20',
    summary: 'The King of Fighters 2003 is the tenth main fighter in SNK’s tournament series and the last one built for the Neo Geo. Three-on-three team battles run with mid-fight character swaps, and the tale behind it is a hunt for the Yamata no Orochi.',
    description: [
      'SNK released The King of Fighters 2003 in December 2003 for the Neo Geo Multi Video System, and it is the tenth numbered entry and, as a rule of thumb, the last of them to arrive on SNK’s own arcade board. The tournament structure survives with three fighters a side, but the rules around switching characters are rewritten.',
      'Shifting, the quick tag performed by pressing two attack buttons together, lets you bring in a teammate while the opponent is still swinging. That single change turns the match into a chain of short engagements, where the best teams are the ones that swap at the moment an opponent starts a sequence rather than the moment it ends.',
      'The story follows Ash Crimson and the organisation known as Those from the Past, who want the power of the Yamata no Orochi, and the roster runs to thirty-six fighters grouped into themed teams. The catalogue credits SNK Playmore, the company SNK became after its financial troubles, and the browser build here runs the arcade original.',
    ],
    howToPlay: [
      'Pick a team rather than three individuals, because the new features reward a spread of characters who cover each other’s weaknesses. Test the Shift button early so you know how much of a combo you can keep after a swap.',
      'Use the Shift to escape an opponent’s pressure instead of blocking through it, then rebuild from the character you bring in rather than the one you left. The gauge you have already built stays with the team.',
      'Save the Super Special Move for the character who can actually land it, and use the leader of the team for the finishing blow when the gauge is full enough. A wasted Multi-Shift costs the whole team its momentum.',
    ],
    tips: [
      'Swapping into a character with no meter costs you the super moves you had earned.',
      'The story fights have to be played to reach the rest of the roster.',
      'Ash Crimson is not a beginner character, even though the story introduces him first.',
    ],
    faq: [
      {
        question: 'What is a Shift in The King of Fighters 2003?',
        answer: 'It is a quick character swap performed by pressing two punch or two kick buttons together. You can trigger it during the opponent’s attack, which lets a team escape pressure and continue a combo with a different fighter instead of losing the exchange.',
      },
      {
        question: 'Is this the last King of Fighters on the Neo Geo?',
        answer: 'Effectively, yes. The 2003 entry was the last numbered installment to arrive on SNK’s arcade hardware, and the series moved to the Xbox and the PlayStation 2 for the release that followed.',
      },
      {
        question: 'Who is Ash Crimson?',
        answer: 'He is the character whose story drives this installment, a young man drawn to the power of the Yamata no Orochi. Whether he is a hero or a threat is deliberately left open, and he heads one of the selectable teams.',
      },
    ],
    sources: [
      { label: 'Upstream catalog: The King of Fighters 2003', href: 'https://ggemu.com/en/game/69ce1d4882fc0d493a9f6005' },
      { label: 'Wikipedia: The King of Fighters 2003', href: 'https://en.wikipedia.org/wiki/The_King_of_Fighters_2003' },
    ],
  },
  'the-king-of-fighters-96-arcade-1996': {
    reviewedAt: '2026-12-20',
    summary: 'The King of Fighters ’96 is SNK’s third Neo Geo tournament fighter, and its headline change is the Emergency Evasion roll that replaces a plain dodge. Heavier hits, faster rushes and adjustable jump heights make it a quicker game than the two before it.',
    description: [
      'The King of Fighters ’96 arrived on the Neo Geo in 1996 as the third entry of SNK’s tournament line, and the story hands the whole series to Chizuru Kagura, who wants the Kusanagi and Yagami heirs sealed together against the Orochi demon. Goenitz waits at the end as the final boss.',
      'Where earlier entries let a character slip backwards, the Emergency Evasion rolls a full somersault when you tap forward or back twice, and the difference is felt in every exchange. Because the roll carries distance, a mistimed one can leave a fighter away from the pressure, so the move rewards players who already know when the opponent is committed.',
      'Combat itself is tighter than the previous games, with less emphasis on projectiles, a rush that is quicker to cancel, and a counter technique that turns a block into an instant hit. The browser build here runs the arcade original, so the timer, the extra characters and the Neo Geo balance are the ones SNK shipped in the cabinet.',
    ],
    howToPlay: [
      'Tap forward or back twice to roll instead of walking away from pressure, then punish the opponent’s recovery frames with a quick jab. Practise the double tap on every character, because the roll answers almost every mix-up in this game.',
      'Use the counter technique the moment a block connects, since it converts defence into damage and keeps the advantage on your side of the screen. Save the Desperation Move for the round where your health is genuinely low.',
      'Work the jump height to your advantage by choosing between the short hop and the full leap deliberately, since an adjustable arc lets you land behind a defending opponent instead of in front of them.',
    ],
    tips: [
      'A well-timed Emergency Evasion roll is often safer than blocking, because it changes position as well as tempo.',
      'Desperation Moves become available at low health, so the fight you were winning can still be lost.',
      'KOF ’96 favours close-range pressure over long-range chip damage, so learn your fastest normals.',
    ],
    faq: [
      {
        question: 'What does Emergency Evasion do in The King of Fighters ’96?',
        answer: 'It replaces the ordinary dodge with a forward or backward roll, performed by tapping the direction twice. The roll travels far enough to matter, which makes it a tool for escaping and for repositioning, but also easy to mistime.',
      },
      {
        question: 'Is The King of Fighters ’96 the hardest entry in the series?',
        answer: 'It was praised for its graphics and its new characters and criticised for its balance at the same time. Later entries in the series kept its systems and refined them, so it reads as a turning point rather than a final word.',
      },
      {
        question: 'Who are the new characters?',
        answer: 'Kasumi Todoh, Leona, Mature and Vice arrive in this entry, and a boss team of Geese Howard, Wolfgang Krauser and Mr. Big is available too. Chizuru Kagura and Goenitz can be unlocked in the arcade version.',
      },
    ],
    sources: [
      { label: 'Upstream catalog: The King of Fighters ’96', href: 'https://ggemu.com/en/game/69ce21e682fc0d493a9f60be' },
      { label: 'Wikipedia: The King of Fighters ’96', href: 'https://en.wikipedia.org/wiki/The_King_of_Fighters_%2796' },
    ],
  },
  'the-legend-of-zelda-nes-1986': {
    reviewedAt: '2026-12-20',
    summary: 'The Legend of Zelda is the 1986 Nintendo adventure that started the series, released first on the Famicom Disk System and later as a cartridge. Link gathers the eight pieces of the Triforce of Wisdom, solves nine dungeons and frees Zelda from Ganon.',
    description: [
      'Nintendo released The Legend of Zelda in 1986, first as a Famicom Disk System title and then as a cartridge in 1987, and the top-down room-by-room design became the template for every action-adventure that followed. Link walks into Hyrule with nothing but a sword, and the whole game is about turning a map of blocked passages into a route to Ganon.',
      'Nine dungeons guard the Triforce fragments, and each one is a small locked maze with its own trick: a key hidden behind a wall, a torch that must be carried, a puzzle of blocks or a boss that only appears once the room is lit. The dungeon map and the compass are what turn a confusing series of rooms into something you can navigate on a second visit.',
      'Getting stuck is normal, because the rule the game teaches is that a wall you cannot pass is a wall you have not yet found the item for. The browser build here runs the original Nintendo release, and the sword, the bomb and the boomerang behave exactly as they did on the cartridge that shaped what came after it.',
    ],
    howToPlay: [
      'Enter the first dungeon and search every screen before you try to leave it, since the map, the compass and the first Triforce fragment all wait inside. Rumble the bushes and burn the cracked trees, because that is where hearts and rupees hide.',
      'Push blocks and lift pots to find the staircase down, and carry the torch before you open a locked door in a dark room. A dungeon is a chain of small puzzles rather than a corridor, and each solved puzzle reveals the next.',
      'Take the Triforce fragment to the princess in the castle, then decide which of the two remaining dungeons to tackle next, because the map is non-linear once the first fragment is yours. Sword upgrades and the second fragment make the later dungeons survivable.',
    ],
    tips: [
      'Rupees buy better arrows and shields from the shop, so collect early instead of hoarding them for decoration.',
      'Hold A to draw your sword and keep it out when enemies are close, because swinging at range rarely lands.',
      'The second quest changes the map, so a game that ended badly can still be worth replaying.',
    ],
    faq: [
      {
        question: 'Is The Legend of Zelda the same game as the original Famicom release?',
        answer: 'Yes, it is Nintendo’s first entry in the series, released on the Famicom Disk System in Japan in 1986 and on cartridge in 1987. The version here is that original and not a remake, so the early dungeons are as unforgiving as they always were.',
      },
      {
        question: 'How many dungeons are there?',
        answer: 'Nine. Each holds a Triforce fragment and a boss, and each boss has to be defeated before the fragment can be carried out, so the count of fragments is also the count of bosses you need to beat.',
      },
      {
        question: 'Why does the screen scroll in blocks?',
        answer: 'The game shows one screen at a time and moves a room at a time when Link crosses a boundary, which is how the hardware handled larger maps. It also means an enemy on the next screen stays unseen until you walk in.',
      },
    ],
    sources: [
      { label: 'Upstream catalog: The Legend of Zelda', href: 'https://ggemu.com/en/game/69cbffda0d582d1c431ff4c2' },
      { label: 'Wikipedia: The Legend of Zelda (1986 video game)', href: 'https://en.wikipedia.org/wiki/The_Legend_of_Zelda_(1986_video_game)' },
    ],
  },
  'the-need-for-speed-dos-1995': {
    reviewedAt: '2026-12-20',
    summary: 'The Need for Speed is Electronic Arts’ 1995 debut in the franchise, a 3D road racer built with advice from Road & Track magazine. Exotic sports cars, visible traffic and police pursuits make speed a problem to manage rather than simply accumulate.',
    description: [
      'Electronic Arts published The Need for Speed in 1995 for MS-DOS, developed by EA Canada, after the game first appeared on the 3DO the previous year. The magazine Road & Track helped with the handling model, and the result was a racer that felt like a magazine test drive rather than an arcade chase.',
      'Eight licensed cars are available, from an RX-7 and a Porsche 911 to a Viper and a Diablo, and each one handles differently enough that a driver learned on one will need to rethink on another. Tracks are a mix of point-to-point routes through a city, along a coast and over an alpine pass, and closed circuits where the racing is cleaner.',
      'Traffic drives in your lane, which is the source of most of the difficulty, and the police pursue you, ticket you and eventually arrest you, so a clean lap is a lap you finish without a car stopping you. The browser build here runs the DOS original, so the models are the low-polygon ones and the soundtrack is the DOS one.',
    ],
    howToPlay: [
      'Pick one of the slower, more stable cars for the first circuit and learn the braking points before chasing lap times, since the handling rewards smooth inputs and punishes sudden corrections.',
      'Watch the mirror for police cars as well as for traffic, and use drafting behind a rival to build speed on the straights before you pull out for the pass.',
      'Take the point-to-point routes early on, because they give you long straights to learn the car’s grip on, and keep the police risk low until you know the roads well enough.',
    ],
    tips: [
      'A clean race beats a fast one whenever a police car decides to pull you over.',
      'Brake before the corner rather than in it, because the handbrake turns a corner into a spin.',
      'The unlocked cars are not faster for their price, they are simply different to drive.',
    ],
    faq: [
      {
        question: 'What makes this different from other arcade racers?',
        answer: 'The handling model was built with help from Road & Track magazine, so the cars feel heavy and the roads behave predictably. The police and the traffic belong to that simulation rather than being obstacles thrown on top of a track.',
      },
      {
        question: 'Can I race against other people?',
        answer: 'The original is built around time trials against the clock and against recorded runs, with no live multiplayer. The browser player may add its own net play, but that belongs to the player rather than to the 1995 build.',
      },
      {
        question: 'How do I avoid the police?',
        answer: 'Keep an eye on the mirror and break line of sight where the route allows, since the police build up a heat level while they can see you. A ticket costs speed and an arrest ends the run, so the calm approach is faster.',
      },
    ],
    sources: [
      { label: 'Upstream catalog: The Need For Speed', href: 'https://ggemu.com/en/game/69dc8e4e0f0fa6c9503e8423' },
      { label: 'Wikipedia: The Need for Speed (video game)', href: 'https://en.wikipedia.org/wiki/The_Need_for_Speed_(video_game)' },
    ],
  },
  'tmnt-gba-2007': {
    reviewedAt: '2026-12-20',
    summary: 'TMNT is Ubisoft’s 2007 Game Boy Advance take on the 2007 film, and it is the only version of that game built as a side-scrolling brawler instead of a 3D arena fighter. Four turtles, familiar weapons, and stages that borrow the film’s own scenes.',
    description: [
      'Ubisoft Montreal released TMNT for the Game Boy Advance in March 2007, tied to the film released the same year, and the handheld version was deliberately built differently from the home console games. Where those are 3D arena brawlers, the GBA game is a 2.5D side-scroller in the style of the 1989 arcade original.',
      'Leonardo fights with katanas, Donatello with a bo staff, Michelangelo with nunchaku and Raphael with sai, and each has a special attack triggered by pressing the attack and jump buttons together. That special costs health, which makes it a deliberate choice rather than a button you mash whenever the screen fills.',
      'The stages mix fights with platforming, so gaps, ledges and swinging obstacles break up the brawling, and pizza slices restore health along the way. Each level ends with a boss from the film’s roster, and the browser build here runs the 2007 Ubisoft cartridge rather than any of the film-based console versions.',
    ],
    howToPlay: [
      'Start with the turtle whose weapon you understand and learn how far it reaches, because a crowd of Foot Clan grunts closes fast on a small handheld screen. Jump over the first attacker and attack on the way down.',
      'Treat the platforming sections as part of the fight rather than a break from it, since the enemies keep coming and falling costs a life as surely as being hit. Collect pizza on the way through a stage instead of fighting for it.',
      'Save the special attack for a boss or a tight group, because it takes health out of the same bar you will need later. A boss in this game is beaten by patience more often than by aggression.',
    ],
    tips: [
      'Donatello’s staff reaches furthest, which makes the early levels much easier on a small screen.',
      'Pizza in a side passage is often worth more than the health you would lose fighting for it.',
      'The Game Boy Advance build is a brawler, while the console versions of the same film are arena fighters.',
    ],
    faq: [
      {
        question: 'Is this the same as the console TMNT game from 2007?',
        answer: 'No, and the difference is more than graphics. The console versions are 3D arena fighters, while the Game Boy Advance release is a side-scrolling brawler closer to the 1989 arcade game, with jumping gaps and side rooms.',
      },
      {
        question: 'Do I have to play all four turtles?',
        answer: 'You pick one at the start of a stage and can change later, and each brother brings a different weapon with its own reach and speed. The special attack that costs health is also different for each of them.',
      },
      {
        question: 'Who made the Game Boy Advance version?',
        answer: 'Ubisoft Montreal developed it and Ubisoft published it in 2007, with the producers credited as Bertrand Helias and Mathieu Beaulieu. The game was written for the film and for a handheld screen that could not hold a 3D brawl.',
      },
    ],
    sources: [
      { label: 'Upstream catalog: TMNT', href: 'https://ggemu.com/en/game/6a4127d8994a41a9f732b96f' },
      { label: 'Wikipedia: TMNT (Game Boy Advance video game)', href: 'https://en.wikipedia.org/wiki/TMNT_(Game_Boy_Advance_video_game)' },
    ],
  },
  'tony-hawk-s-pro-skater-2-n64-2000': {
    reviewedAt: '2026-12-20',
    summary: 'Tony Hawk’s Pro Skater 2 arrived on the Nintendo 64 in 2000 as a port of Neversoft’s PlayStation hit, and it brought the manual to the series. Two minutes per run, five objectives per level, and a balance meter that punishes greed.',
    description: [
      'Activision released Tony Hawk’s Pro Skater 2 for the Nintendo 64 in 2000, with the N64 version handled by Edge of Reality while Neversoft built the original on PlayStation. It was one of the last significant releases on Nintendo’s cartridge machine, and it kept the two-minute run format and the five goals per level that defined the series.',
      'The addition that changed the game is the manual. Pressing up and down keeps the skater balancing on the nose or tail of the board while the timer runs, and linking tricks together during that balance builds a score multiplier that a single jump cannot match. Cash rewards also appear, and collecting enough opens new skaters and new levels.',
      'Each level asks for five things, such as collecting the letters that spell SKATE, finding a hidden tape, or reaching a target score, and a run ends when the two minutes are up. The browser build here runs the N64 cartridge, so the roster and the goals are the ones Activision shipped for Nintendo rather than the later PlayStation content.',
    ],
    howToPlay: [
      'Roll through a level once before you chase anything, because the objectives are scattered and a first pass with no tricking shows you where the letters and the tapes are. Learning the routes first makes the score targets far easier.',
      'Start a manual with a trick already rolling rather than standing still, and keep the balance meter in the middle of the bar with small corrections. The longer the manual holds, the higher the multiplier on everything that follows.',
      'Plan the combination order before you drop in, since a grind into a manual into a flip pays far more than three separate tricks. Save the bail for the ramp section where a fall costs the least.',
    ],
    tips: [
      'Holding up and down between tricks is what turns a good run into a high score.',
      'The five goals per level often need two runs, so spend the first one scouting.',
      'Bailing out of a combo is worse than the trick you were attempting, so keep it simple.',
    ],
    faq: [
      {
        question: 'What are the five goals in a Tony Hawk’s Pro Skater 2 level?',
        answer: 'They vary by level but typically include collecting the letters S, K, A, T and E, finding a hidden tape, and hitting a score target within one run. Completing all five opens the next level and usually a new skater.',
      },
      {
        question: 'Why is the Nintendo 64 version different from the PlayStation one?',
        answer: 'The N64 release came later and came from a different developer, Edge of Reality, so its roster and level content differ from Neversoft’s PlayStation original. The core loop of tricks, manuals and timed objectives is the same in both.',
      },
      {
        question: 'How do I keep the balance meter steady?',
        answer: 'Tap the up and down buttons to nudge the meter back toward the centre rather than holding one direction. The corrections are small and frequent, and a long manual at a steady angle is where the biggest multipliers are earned.',
      },
    ],
    sources: [
      { label: 'Upstream catalog: Tony Hawk’s Pro Skater 2', href: 'https://ggemu.com/en/game/69d1929beb21396d619597cf' },
      { label: 'Wikipedia: Tony Hawk’s Pro Skater 2', href: 'https://en.wikipedia.org/wiki/Tony_Hawk%27s_Pro_Skater_2' },
    ],
  },
  'tony-hawk-s-pro-skater-3-n64-2001': {
    reviewedAt: '2026-12-20',
    summary: 'Tony Hawk’s Pro Skater 3 reached the Nintendo 64 in 2002 as the final official release on the system, ported by Edge of Reality. The revert trick and hidden combinations are the headline additions, and the N64 roster differs from the PlayStation original.',
    description: [
      'Activision brought Tony Hawk’s Pro Skater 3 to the Nintendo 64 in 2002, and it is generally listed as the last official release for that console. Edge of Reality handled the conversion while Neversoft and Shaba Games built the PlayStation and PlayStation 2 versions, so the Nintendo cartridge is a distinct edition rather than a direct copy.',
      'The trick that defines this entry is the revert. Landing a trick, letting the board flip and catching it again counts as a single connected move that scores more than the two tricks would on their own, and combinations of reverts, grinds and manuals can run for a very long time on one pass through a park.',
      'Thirteen professional skaters are joined by licensed characters such as Darth Maul, Doomguy and Wolverine, and the levels still ask for the letters S-K-A-T-E, a hidden tape and a score target. The browser build here runs the N64 version, so the objectives, skaters and level list are those in the cartridge rather than the fuller PlayStation set.',
    ],
    howToPlay: [
      'Watch a short clip of the trick you want before you attempt it, because the revert needs an exact landing angle and the input window is short. Practise it on flat ground before trying it off a ramp.',
      'Fill the special meter through ordinary tricks, because the special move is the fastest route to the score targets on the harder levels and to the hidden combinations. Reserve it for the moment the combo is running cleanly.',
      'Clear the letters S-K-A-T-E and find the hidden tape before you chase the score goal, since those objectives are what unlock the next level and the next skater. Running out of time on a score hunt still counts as a failed objective.',
    ],
    tips: [
      'A revert landed cleanly is worth more than two ordinary tricks, so practise it deliberately.',
      'The special meter fills passively, so there is no excuse for arriving at a goal empty.',
      'Switching to a heavier skater changes how the trick buttons feel, so give it a few runs.',
    ],
    faq: [
      {
        question: 'How do you perform a revert?',
        answer: 'You land a trick with the board pointing one way, let it flip and land the trick pointing the other way, without touching the ground in between. The revert counts as a single move, which is why it beats two tricks.',
      },
      {
        question: 'How is the Nintendo 64 version different from the PlayStation release?',
        answer: 'The N64 version was converted by Edge of Reality and released in 2002 as one of the last official Nintendo 64 games, so it carries its own skater roster and its own level content. The revert and the timed runs match the PlayStation game.',
      },
      {
        question: 'What are the goals in each level?',
        answer: 'The standard set asks you to collect the letters S, K, A, T and E, to locate a hidden tape, and to reach a score in one run, with some levels substituting a high-scoring trick for the letters.',
      },
    ],
    sources: [
      { label: 'Upstream catalog: Tony Hawk’s Pro Skater 3', href: 'https://ggemu.com/en/game/69d19287eb21396d61959769' },
      { label: 'Wikipedia: Tony Hawk’s Pro Skater 3', href: 'https://en.wikipedia.org/wiki/Tony_Hawk%27s_Pro_Skater_3' },
    ],
  },
  'total-carnage-jaguar-1995': {
    reviewedAt: '2026-12-20',
    summary: 'Total Carnage is Midway’s run-and-gun shooter, an arcade game from 1992 built by the team behind Smash TV and given a late Jaguar cartridge in 2005. A commando fights through Kookistan’s wastes to shut down General Akhboob’s factory.',
    description: [
      'Midway released Total Carnage in the arcades in 1992, designed by Eugene Jarvis and Mark Turmell, the pair who had just built Smash TV for Williams. The Atari Jaguar version followed much later, when the console was already dead, and it shipped as a cartridge in 2005 through Songbird Productions, so the release date on the box does not match the age of the game.',
      'The commando moves in eight directions across a scrolling map of trenches, sandbags and ruined buildings, and the machine gun has to be aimed separately from the way you walk, which is the setup that made the game hard. Crowded moments arrive from every edge, and the screen fills faster than a single target can be cleared.',
      'Power-ups from crates widen the fire pattern, and super weapons clear a whole screen at once, which is the only realistic answer to the density of bodies in the later stages. The boss fights are short and furious, and the ending depends on how much treasure you collected rather than on how you fought.',
    ],
    howToPlay: [
      'Keep moving in circles around the centre of the screen instead of running to the edges, since enemies enter from the sides and the middle is the one ground that stays clear. Keep the aim in the direction you are retreating.',
      'Take the wider power-up crates early, because a spread shot makes the crowded early rooms survivable. Save the super weapons for the sections where the screen stops being readable at all.',
      'Shoot the enemy spawn points and the incoming vehicles before they reach the ground, since those arrivals are what turns a manageable room into an unwinnable one. Health pickups matter less than the space you keep.',
    ],
    tips: [
      'Standing still to line up a shot is how the early rooms kill you.',
      'A super weapon clears a screen that no amount of accurate shooting will.',
      'Treasure collected changes the ending, so grab what you can on the way out.',
    ],
    faq: [
      {
        question: 'When did the Jaguar version of Total Carnage actually come out?',
        answer: 'The arcade original appeared in 1992, and the Jaguar cartridge was finished by Hand Made Software but released only in 2005, long after Nintendo’s machine had been discontinued. A date printed on a Jaguar box can therefore be very misleading.',
      },
      {
        question: 'Why is Total Carnage so hard?',
        answer: 'Because enemies arrive faster than you can aim, the screen fills without warning, and aiming is separate from moving. Jarvis and Turmell built it for players who like pressure, and the power-ups exist to make that pressure survivable rather than to remove it.',
      },
      {
        question: 'Who is General Akhboob?',
        answer: 'He is the boss, voiced by Ed Boon, and he runs a factory in Kookistan where Captain Carnage goes to rescue prisoners. The character is widely read as a joke about Saddam Hussein, which made the game a minor talking point when it appeared.',
      },
    ],
    sources: [
      { label: 'Upstream catalog: Total Carnage', href: 'https://ggemu.com/en/game/69d18742eb21396d6195927f' },
      { label: 'Wikipedia: Total Carnage', href: 'https://en.wikipedia.org/wiki/Total_Carnage' },
    ],
  },
  'winning-eleven-4-ps1-1999': {
    reviewedAt: '2026-12-20',
    summary: 'Winning Eleven 4 is Konami Computer Entertainment Tokyo’s 1999 PlayStation football simulation, published in Europe and North America as ISS Pro Evolution. It brought unlicensed city-named club sides, the Master League transfer mode, ten fictional grounds and a much cleaner one-two passing game to the series.',
    description: [
      'Konami Computer Entertainment Tokyo built Winning Eleven 4 for the PlayStation and released it in Japan in September 1999, then shipped the same game overseas under the ISS Pro Evolution name. It is the third entry in the Japanese ISS series, and the first to use real club identities, replacing licensed teams with sixteen fictional sides named after cities such as London and Amsterdam.',
      'The Master League mode is the centrepiece: you take charge of a club across a season, negotiate transfers and pick a starting eleven from a squad budget, with results decided on the pitch by the simulation rather than by a random number. Match action is shown from a raised broadcast camera, with the direction pad steering the controlled defender or attacker and the face buttons handling passes, through balls, shots and the slide tackle.',
      'Set pieces, corner routines and a trick-shot option for curving a strike are the tools for breaking a packed defence, while the goalkeeper can be dragged out of position to leave the net exposed. The browser build here runs the original PlayStation disc through an emulator, so the control mapping, the save behaviour and any pause options come from that player rather than from the retail box.',
    ],
    howToPlay: [
      'Choose Master League if you want a career, start a single exhibition match to learn the passing system, and assign one club to your team before kick-off. Let your defenders hold a mid-block shape and resist the urge to slide in on every through ball, since a mistimed tackle leaves a gap for the counter.',
      'Build attacks with short passes and one-twos, then release a through ball into the space behind the last defender as soon as your runner starts the run. Shoot early and aim for the corners, because the goalkeeper reacts well to power but struggles with a placed finish travelling across him.',
      'Take your free kicks and corners from the rehearsed routines rather than crossing blindly, and hold the shape you are used to when the score is level late in the match. A counter-attack through the middle is often worth more than a speculative long shot from distance.',
    ],
    tips: [
      'Master the one-two pass before chasing individual skill, because the animation punishes players who dribble into closed shirts.',
      'Rotate your formation options between attack and defence instead of leaving one preset running for the whole season.',
      'Shoot with the cross-aimed button when the angle is tight, since a driven strike straight at the keeper wastes possession.',
    ],
    faq: [
      { question: 'Is Winning Eleven 4 the same game as ISS Pro Evolution?', answer: 'Yes. The Japanese release is titled World Soccer: Jikkyou Winning Eleven 4, while the European and North American boxes carry the name ISS Pro Evolution. The gameplay, the squads and the Master League structure are identical across the versions.' },
      { question: 'Does the Master League mode let you sign new players?', answer: 'It does. After each season you receive a transfer budget and can sign players within the strength limits of your club, and the squad you assemble decides how well the side performs in the following campaign.' },
      { question: 'Can you play this version of Winning Eleven 4 against a friend in the browser?', answer: 'Multiplayer in the browser depends entirely on the player you are using, since the original PlayStation release carried no online mode. If your player offers local or emulated two-controller support, you can test it there before committing to a match.' },
    ],
    sources: [
      { label: 'Upstream catalog: Winning Eleven 4', href: 'https://ggemu.com/en/game/69d1902eeb21396d6195943a' },
      { label: 'Wikipedia: ISS Pro Evolution', href: 'https://en.wikipedia.org/wiki/ISS_Pro_Evolution' },
    ],
  },
  'x-men-wolverine-s-rage-gb-2001': {
    reviewedAt: '2026-12-20',
    summary: 'X-Men: Wolverine’s Rage is Digital Eclipse’s 2001 side-scrolling action game, released for Game Boy Color as the follow-up to X-Men: Mutant Wars. Wolverine fights through twenty timed stages across four chapters while Sabretooth, Lady Deathstrike and Cyber chase him with a destabilizer ray.',
    description: [
      'Digital Eclipse developed X-Men: Wolverine’s Rage for Activision, and it arrived in North America and Europe in May and June 2001 on Game Boy Color hardware, even though this catalogue lists it as a Game Boy title. Twenty levels are split into four chapters of five, with a boss encounter closing each chapter, and most of those stages are played against a countdown timer.',
      'The story picks up from X-Men: Mutant Wars: Lady Deathstrike, Sabretooth and Cyber are assembling a destabilizer ray that would melt Wolverine’s adamantium skeleton, and the claws come out against the men and machines in their way. Health regenerates slowly between hits, so damage taken in a crowded room can be soaked up by backing away for a few seconds rather than by hunting for a health pack.',
      'A password system lets you carry progress past a game over, which matters given the timer pressure on the later chapters. The browser version runs the handheld cartridge through an emulator, so button assignments, save slots and any link options come from the player you load it in, not from the manual that shipped with the cartridge.',
    ],
    howToPlay: [
      'Move with the direction pad and swing Wolverine’s claws with the attack button, since every ordinary enemy dies in a small number of hits. Read the pattern of a group before committing to a rush, because crowds punish anyone who charges straight at the nearest target.',
      'Use the jump to clear projectiles and to reach ledges, and climb out of trouble instead of trading blows while your health recovers. Save the special moves for bosses whose armour deflects the plain claw slash.',
      'Collect health packs and power-ups along the route, and reach the end of a stage before the timer runs out. If you lose a life, take the password the game offers so the next attempt starts further along the chapter.',
    ],
    tips: [
      'Back away from a crowd of enemies while your health regenerates, then attack when the group thins out.',
      'Learn the boss patterns; several of them only take damage during a short recovery window.',
      'Sweep every corner of a level for capsules, because a stocked route makes a timed stage far less punishing.',
    ],
    faq: [
      { question: 'How long does X-Men: Wolverine’s Rage take to finish?', answer: 'Twenty levels across four chapters plus four boss fights is a short campaign for a handheld game, though the timers make individual stages demanding. The password system softens the frustration of a bad run considerably.' },
      { question: 'Does Wolverine’s Rage have more than one playable character?', answer: 'The cartridge centres on Wolverine alone, with no character roster to cycle through. The variety comes from the stage layouts and the range of enemies that occupy them.' },
      { question: 'Can I play X-Men: Wolverine’s Rage with a mouse in the browser?', answer: 'The original Game Boy Color pad has no pointer input, so control depends on how the player maps the virtual buttons. If the player you use exposes keyboard or mouse mappings, they will appear there rather than inside the game itself.' },
    ],
    sources: [
      { label: 'Upstream catalog: X-Men: Wolverine’s Rage', href: 'https://ggemu.com/en/game/69d19958eb21396d61959c5d' },
      { label: 'Wikipedia: X-Men: Wolverine’s Rage', href: 'https://en.wikipedia.org/wiki/X-Men:_Wolverine%27s_Rage' },
    ],
  },

  'super-bomberman-3-snes-1995': {
    reviewedAt: '2026-12-21',
    summary: 'Super Bomberman 3 is the Super Famicom entry of Hudson Soft’s maze bomber, a game in which the whole of the skill sits in where a bomb is placed and in the way out that is left behind.',
    description: [
      'The Super Famicom Bomberman games are short, bright and entirely about space. The screen is a grid of soft blocks that hide the rooms underneath, and Bomberman walks through the gaps while the enemies he has to clear come at him from the far side of the maze. A bomb goes down, the fuse burns, and the cross it opens is the only door that will ever be there, which makes every placement a decision about what you will still be able to do afterwards.',
      'The catalogue files Super Bomberman 3 as a 1994 Super Famicom release by Hudson Soft under action, with a single player, no online play and an English interface, and it recommends it from the age of seven. It is a fair age for a game whose hardest moment is the half second after you press the button and before you have to be somewhere else, and the age also fits the violence of the explosions, which are drawn as a puff of smoke rather than as anything worse.',
      'The stages are built to be read quickly. Every screen is small enough to hold in one look, the soft blocks are arranged so that the safe path is a shape rather than a corridor, and the power-ups under the blocks decide how much of the screen you can actually hold. A wider blast opens more of the maze but also catches you; a second bomb in the pack lets you cover two rooms at once and takes one of them away from you when you need to run.',
      'Enemies that are worth trapping rather than chasing are the part that turns the game from a scramble into a plan. The corners and the soft blocks are where the fight is decided, because an enemy that is caught between two walls cannot get out of the cross, and the exit of the stage opens only once the last of them is down. Nothing about that is random once the pattern of a room has been seen a second time.',
    ],
    howToPlay: [
      'Walk Bomberman through the gaps in the soft blocks and place a bomb with the button, then move away from the cross it will open before the fuse runs out.',
      'Break the soft blocks that hide the power-ups, since a wider blast, a faster Bomberman or a second bomb changes what a stage asks of you.',
      'Trap an enemy against a wall or a block so that the blast has nowhere to send it, and keep one clear route open for yourself while you do it.',
    ],
    tips: [
      'Bomb the corner of a room rather than the middle of it, because the corner catches an enemy that the middle would only push away.',
      'Leave yourself an escape route before the fuse is lit, because a Bomberman caught in his own blast loses a life whatever the stage is worth.',
      'Take the power-ups under the blocks on the way out of a room rather than on the way in, since the blast that opens the way also usually opens the floor under them.',
    ],
    faq: [
      { question: 'What does the catalogue say about Super Bomberman 3?', answer: 'It lists Super Bomberman 3 as a 1994 Super Famicom release by Hudson Soft, filed under action, with a single player, no online play and an English interface, and it recommends the game from the age of seven.' },
      { question: 'How do you finish a stage of Super Bomberman 3?', answer: 'Every enemy in the stage has to be cleared before the way out opens. The fight is won by trapping the enemies against the blocks so that a single blast takes them, not by chasing them down.' },
      { question: 'Can you carry anything in Super Bomberman 3?', answer: 'The block that Bomberman breaks may hold a power-up, and what he carries from one screen to the next is the width of his blast, the number of bombs he can set and how quickly he walks.' },
      { question: 'Does the Super Bomberman 3 page need a download?', answer: 'No. The site serves this build in the browser, so the game starts from the page and there is nothing to install on the machine.' },
      { question: 'Is there online play in Super Bomberman 3?', answer: 'Not in this entry. The catalogue lists it with a single player and no online play, so the stages are played alone.' },
    ],
    sources: [
      { label: 'Wikipedia: Super Bomberman 3', href: 'https://en.wikipedia.org/wiki/Super_Bomberman_3' },
      { label: 'Upstream catalog: Super Bomberman 3', href: 'https://ggemu.com/en/game/69ce872782fc0d493a9f697b' },
    ],
  },
  'super-bomberman-4-snes-1996': {
    reviewedAt: '2026-12-21',
    summary: 'Super Bomberman 4 is the 1996 Super Famicom Bomberman, an entry whose stages are cleared by trapping the enemies in a maze and whose power-ups add abilities that change how a bomb can be used.',
    description: [
      'Super Bomberman 4 keeps the shape of the series: a grid of soft blocks, a character who walks through the gaps, and enemies who have to be cleared before the exit appears. What this entry adds is in the abilities rather than in the layout. The catalogue for this game names a power-up that lets Bomberman kick a bomb along the floor and another that lets him walk through obstacles, and both of those turn the maze from a set of rooms into something that can be rearranged while the enemies are still in it.',
      'That is the whole difference between this entry and the one before it, and it is a large one. A bomb that can be kicked does not have to be placed where Bomberman is standing, which means a corridor can be closed from the far end of it, and a Bomberman who can walk through obstacles is not bound by the walls he has already blown open. The stage is no longer read as a fixed picture but as a set of pieces that can be moved once the fight has started.',
      'The catalogue files Super Bomberman 4 as a 1996 Super Famicom release by Hudson Soft under action, with a single player, no online play and an English interface, and it recommends it from the age of seven. It is a game about cutting off routes, which is a kind of thinking that children take to quickly, and the stages are short enough that a first attempt is usually also the first victory.',
      'The enemies are what make the trapping work, and they are placed so that they are only safe in a corner or behind a block. A bomber who runs at them will meet them in the open, where the fight is even and the blast hurts both sides, while a bomber who waits behind a wall decides the shape of the screen before the fight starts. The soft blocks are the tools for that, and the power-ups decide how many of them Bomberman can open at once.',
    ],
    howToPlay: [
      'Move through the maze with Bomberman, set a bomb with the button and clear the enemies before the exit of the stage appears.',
      'Open the soft blocks to find the power-ups, and take the ones that let you kick a bomb along the floor or walk through obstacles once they are offered.',
      'Cut the enemy off instead of running at it, by blowing the path behind it so that the blast has to catch it where it stands.',
    ],
    tips: [
      'Kick a bomb down a corridor rather than walking the length of it, because the corridor stays sealed after Bomberman has gone.',
      'Save the power-up that lets you walk through obstacles for the room where you are already trapped.',
      'Bomb the block an enemy is standing next to instead of the enemy, because the wall is what pins it in place.',
    ],
    faq: [
      { question: 'What makes Super Bomberman 4 different from the Bomberman before it?', answer: 'The abilities the power-ups give. This entry adds a bomb that can be kicked along the floor and a Bomberman who can walk through obstacles, so the maze can be rearranged during a fight instead of only before it.' },
      { question: 'How does the catalogue describe Super Bomberman 4?', answer: 'It lists the game as a 1996 Super Famicom release by Hudson Soft, filed under action, with a single player, no online play and an English interface, and it recommends it from the age of seven.' },
      { question: 'When does the exit of a stage open in Super Bomberman 4?', answer: 'Once every enemy in the stage has been cleared. Bomberman then has to reach the way out, which is why the last enemy of a room is often the one that decides whether the stage is safe at all.' },
      { question: 'Does the Super Bomberman 4 page need a download?', answer: 'No. The site serves this build in the browser, so there is no install step and the game starts from the page.' },
      { question: 'Is there online play in Super Bomberman 4?', answer: 'Not in this entry. The catalogue lists it with a single player and no online play, even though the series itself has a battle mode.' },
    ],
    sources: [
      { label: 'Wikipedia: Super Bomberman 4', href: 'https://en.wikipedia.org/wiki/Super_Bomberman_4' },
      { label: 'Upstream catalog: Super Bomberman 4', href: 'https://ggemu.com/en/game/69ce874d82fc0d493a9f6991' },
    ],
  },
  'balatro-html5-2024': {
    reviewedAt: '2026-12-21',
    summary: 'Balatro is the 2024 HTML5 release of LocalThunk’s poker roguelike, in which every hand of playing cards is a scoring puzzle and every blind you beat buys another joker that bends the way the score is counted.',
    description: [
      'Balatro starts with an ordinary deck of fifty-two cards and a ladder of blinds, and every round asks the same question: can you build a hand that scores more than the blind demands. The poker hands do the scoring, so a pair, two pair, a flush and a full house each pay out a number of chips multiplied by a number that grows as the run goes on. There is no clock and no opponent watching, so the only pressure in the game is the target on the screen.',
      'The rounds between the blinds are where the game is actually decided. That is when the shop opens and the money you earned is spent on jokers, tarot cards and enhancements, and those purchases shape everything that follows. A joker that pays out for every pair multiplies the value of the pairs you already make, and a joker that adds chips to a flush pays out on a different hand than the one that pays for a full house. The effects resolve from left to right, so the order of the row matters as much as what is in it.',
      'It is worth being plain about what the cards are and what the decisions are, because the catalogue files this game under card and casino titles. The deal is random: what you are scored on is the hand the shuffle gives you. What is not random is the deck you build from it, which joker you buy with the money you cannot spend on anything else, which cards you cut out of the deck and which you hold, and when a discard is worth spending. The site takes no money, there is no stake, no buy-in and no cash-out, and the only thing that is won or lost is a number on the screen.',
      'This entry lists Balatro for HTML5 as a 2024 release by LOCALTHUNK, filed under card and casino, with a single player, no online play and an interface in ten languages. The catalogue recommends it from the age of twelve, which is a fair age for a game that hides the maths of the scoring behind a picture of playing cards.',
    ],
    howToPlay: [
      'Take eight cards from the hand and keep up to five of them that make the poker hand you want to play, then play the hand and score it against the target of the blind.',
      'Spend the money you earn between rounds in the shop on jokers, tarot cards and enhancements, and put the jokers in an order you like, because their effects resolve from left to right.',
      'Discard up to five cards a round when the hand you are holding is not worth scoring, and cut the cards that will never be part of a scoring hand out of the deck as the run goes on.',
    ],
    tips: [
      'Read the boss blind before you build for it, because the restriction it puts on the hand changes which jokers are worth buying and which are dead weight.',
      'Keep one joker that pays out on the hand you actually make rather than the one that sounds strongest, since a joker that never triggers is worth nothing.',
      'Remove the cards that cannot make a hand as soon as the shop allows it, because every useless card in the deck is a card that can be drawn against you.',
    ],
    faq: [
      { question: 'Is there money or betting in the HTML5 Balatro?', answer: 'No. The site takes no money, the game has no stake and no buy-in, and the chips and multipliers are only numbers on the screen. The catalogue files it under card and casino titles, but there is nothing to gamble here.' },
      { question: 'Is Balatro a game of skill or of luck?', answer: 'Both, and the split is clear. The cards you are dealt are random, while the deck you build, the jokers you buy and the cards you discard are decisions that decide how well the random hands are scored.' },
      { question: 'Does the HTML5 Balatro page need a download?', answer: 'No. The site serves this build in the browser, so the page opens the game directly and nothing has to be installed on the machine.' },
      { question: 'How many languages does the HTML5 Balatro have?', answer: 'The catalogue lists ten languages for this entry, including Simplified Chinese, Traditional Chinese, Japanese and Korean as well as the European languages.' },
      { question: 'Is there online play in the HTML5 Balatro?', answer: 'No. The catalogue lists this entry with a single player and no online play, so a run is played alone.' },
    ],
    sources: [
      { label: 'Wikipedia: Balatro (video game)', href: 'https://en.wikipedia.org/wiki/Balatro_(video_game)' },
      { label: 'Upstream catalog: Balatro (HTML5)', href: 'https://ggemu.com/en/game/6b121dd03102acf7afa3b733' },
    ],
  },
  'balatro-gba-2025': {
    reviewedAt: '2026-12-21',
    summary: 'Balatro for the Game Boy Advance is a 2025 fan demake made by the GBALATRO project, a non-profit re-creation of LocalThunk’s poker roguelike for the handheld, built to look and play like the original rather than to replace it.',
    description: [
      'This is not the commercial Balatro that Playstack published. It is a fan demake made by the GBALATRO project, described by its own authors as a non-profit re-creation for the Game Boy Advance that is not affiliated with or endorsed by Playstack or by LocalThunk, and that is not to be sold. The authors also describe it as a minimal tech demo, meant for the players who already own and know the original game. It is worth knowing that before you start, because the page you are reading is about the port rather than about the game it copies.',
      'The port follows the original closely enough that the structure is recognisable. You still draw eight cards, keep up to five, play a poker hand and score it against the target of the blind in front of you, and you still spend the money you earn between rounds on jokers that change how the scoring works. What the demake adds is the presentation: the pixel art, the animations and the sound are drawn for the handheld rather than copied frame by frame from the original, and that re-creation of the look is the point of the project.',
      'The controls are the plain ones of the machine. The directional pad moves the cursor, the A button picks a card and confirms a selection, and holding A in the shop swaps the jokers or the playing cards you own. L plays the hand you have selected and R discards it, while B clears the selection. When the cursor is in the joker row, L sells the joker instead. That is the whole of the input scheme, and the game runs without a keyboard.',
      'This entry lists Balatro for the Game Boy Advance as a 2025 release by GBALATRO, filed under card, with a single player, no online play and an English interface. The catalogue recommends it from the age of twelve, and the original Balatro it is based on was written by LocalThunk.',
    ],
    howToPlay: [
      'Move the cursor with the directional pad, pick cards with the A button and select up to five of them that make the poker hand you want to score.',
      'Press L to play the selected hand and R to discard it, and press B when you want to clear the selection and start again.',
      'In the shop, hold A to swap the jokers or the playing cards you own, and press L on the joker row when you want to sell a joker.',
    ],
    tips: [
      'Play a short round first, because the demake is a tech demo and the shops and the joker effects take a moment to get used to.',
      'Hold A rather than pressing it when you mean to rearrange something, because a short press only picks a card and a held press opens the swap.',
      'Keep the joker row in one order once it works, since the order is what decides how the multipliers combine.',
    ],
    faq: [
      { question: 'Is this Balatro for the Game Boy Advance the official game?', answer: 'No. It is a fan demake made by the GBALATRO project, a non-profit re-creation that is not affiliated with or endorsed by Playstack or by LocalThunk, and it is not for sale.' },
      { question: 'How is the Game Boy Advance Balatro different from the original?', answer: 'The original game was written by LocalThunk and published by Playstack. This one is a minimal tech demo that recreates the original for the handheld, with its own pixel art and its own sound.' },
      { question: 'Does the Game Boy Advance Balatro need a download?', answer: 'No. The site serves this build in the browser, so the page opens the game and there is no install step.' },
      { question: 'Which keys do I use in the Game Boy Advance Balatro?', answer: 'The directional pad moves the cursor, A picks and confirms, L plays the hand or sells a joker, R discards the hand and B clears the selection. Holding A in the shop swaps the cards or the jokers you own.' },
      { question: 'Is there online play or any money involved in the Game Boy Advance Balatro?', answer: 'No. The catalogue lists this entry with a single player and no online play, and the site takes no money for it.' },
    ],
    sources: [
      { label: 'Wikipedia: Balatro, the roguelike deck builder by LocalThunk', href: 'https://en.wikipedia.org/wiki/Balatro_(video_game)' },
      { label: 'Wikipedia: Game Boy Advance', href: 'https://en.wikipedia.org/wiki/Game_Boy_Advance' },
      { label: 'Upstream catalog: Balatro (Game Boy Advance)', href: 'https://ggemu.com/en/game/69f7bff48639a964960f3ef4' },
    ],
  },
  'double-dragon-arcade': {
    reviewedAt: '2026-12-21',
    summary: 'Double Dragon is the 1987 Technōs Japan arcade beat ’em up in which two martial artists, Billy and Jimmy Lee, fight through the streets of a city to rescue Marian from the Black Warriors gang.',
    description: [
      'The arcade original put two players side by side in a belt-scroll brawler that most later beat ’em ups were measured against. Billy and Jimmy Lee walk left and right through a city that scrolls horizontally, and the fight is the whole of the game: there is no inventory to manage and no menu between stages. Every screen fills with opponents who arrive in a rhythm the player has to learn, and the tension comes from being surrounded rather than from a boss alone.',
      'The attacks are simple and the timing is not. A punch, a kick and a jump do most of the work, but the move that decides a fight is the grab: walk into an enemy and the brothers take hold of them, and from there the same button turns into an elbow strike, a knee or a throw that bounces the victim across the screen. Learning when to grab rather than to punch is the difference between clearing a street quickly and being flattened by it.',
      'The stages are short and the objects in them are not decoration. Oil drums, crates and lengths of pipe can be picked up and thrown, and an enemy can be knocked into them as well, so the street itself becomes a weapon. Weapon-carrying opponents have to be dealt with in the right order, because a swing of a heavy pipe leaves the holder standing still for a moment, which is usually long enough for the two brothers to be on the ground.',
      'This entry lists Double Dragon for arcade as a 1987 release by Technōs Japan, filed under beat ’em up, with two players, online play available and an English interface. The catalogue recommends it from the age of twelve upwards, which fits a game whose difficulty is in the timing of a grab rather than in the reflexes of a young child.',
    ],
    howToPlay: [
      'Use the joystick to move left and right along the street, and the attack buttons to punch, kick and jump at the opponents who come at you.',
      'Walk into an enemy to grab them, then press the attack button again to turn the grab into an elbow strike, a knee or a throw.',
      'Pick up the barrels, crates and pipes that lie in the stage and throw them, or shove an enemy into them, to open a path without taking the hit yourself.',
    ],
    tips: [
      'Fight near the edge of the screen so that the enemies that walk in from behind cannot reach you while you are busy with the one in front.',
      'Throw an enemy into a barrel or a crate instead of into your opponent, because a broken container leaves the ground clear for the next wave.',
      'Save the two-player game for the last stage, where the brothers fight each other and the player who wants Marian is the one who has to win the fight.',
    ],
    faq: [
      { question: 'How many players can play the arcade Double Dragon?', answer: 'Two. The cabinet takes two players at the same time, and the whole game is built for a second person to stand next to the first.' },
      { question: 'What is the most useful move in the arcade Double Dragon?', answer: 'The grab. Walking into an enemy and pressing the attack button turns the hit into an elbow strike, a knee or a throw, and a throw sends the opponent out of the way of the next one.' },
      { question: 'Does the arcade Double Dragon need a download?', answer: 'No. The site serves the arcade build as a browser game, so the page opens the player directly and nothing has to be installed.' },
      { question: 'Is there online play in the arcade Double Dragon?', answer: 'The catalogue lists this entry with two players and online play available, but the build served here is the arcade game, which is played at the same cabinet or from two browsers on the same machine.' },
      { question: 'Does this site charge money for the arcade Double Dragon?', answer: 'No. There is no coin, no credit and no wager on this page; it is a free browser build of the arcade game.' },
    ],
    sources: [
      { label: 'Wikipedia: Double Dragon', href: 'https://en.wikipedia.org/wiki/Double_Dragon' },
      { label: 'Upstream catalog: Double Dragon (arcade)', href: 'https://ggemu.com/en/game/6999558d918c0efd7fd060ee' },
    ],
  },
  'double-dragon-nes-1988': {
    reviewedAt: '2026-12-21',
    summary: 'Double Dragon is the 1988 Famicom version of Technōs Japan’s belt-scroll brawler, where Billy and Jimmy Lee fight to rescue Marian with fewer buttons than the arcade board and a story that turns against the brothers themselves.',
    description: [
      'The Famicom release keeps the arcade game’s bones and cuts most of the muscle. The brothers still move left and right through the same kind of city, still punch, kick, jump and grab, and still have to fight their way to Marian, but the extra buttons of the arcade cabinet are gone. A jump combined with a punch becomes a jumping kick, and that single combination is where most of the game’s offence comes from.',
      'What changes most is the fighting itself. The arcade version let a player grab an enemy and then choose between several finishing moves; here the grab leads into a throw or an elbow and the timing window is shorter. With fewer tools, the same streets are longer and the enemies come in faster, so the game is less about the damage of a single hit and more about not being caught between two of them.',
      'Weapons are the answer to the crowding. Defeated enemies leave whips and baseball bats on the ground, and picking one up changes the reach of the attack for as long as it lasts, which is often just long enough to clear the two or three opponents in front of you. A bat swings wide and clears a crowd, a whip reaches further than a punch, and both make the last enemy of a stage much less dangerous.',
      'The last part of the game is the part that separates this version from the arcade board. The two-player mode of the Famicom release stops being cooperative partway through and turns competitive, and the ending has Billy and Jimmy Lee fighting each other over Marian. The catalogue files this entry as a 1988 Famicom release by Technōs Japan, filed under beat ’em up, with two players, online play available and an interface in English and Japanese, and it recommends it from the age of twelve.',
    ],
    howToPlay: [
      'Move with the directional pad and use the punch and jump buttons to fight the enemies that come from both sides of the screen.',
      'Press jump and punch together to throw a jumping kick, which reaches further than a standing punch and covers the ground you are walking over.',
      'Pick up the whips and baseball bats that defeated enemies leave behind, and use them while they last to keep the crowd away from you.',
    ],
    tips: [
      'Hit with the bat once and then step back, because the swing takes long enough that the enemies behind you get a free hit.',
      'Use the jumping kick to cross a group rather than to finish one opponent, since it moves you as well as damaging them.',
      'Take the weapon that reaches furthest when a stage is crowded, and take nothing when you are fighting one opponent at a time.',
    ],
    faq: [
      { question: 'How is the Famicom Double Dragon different from the arcade Double Dragon?', answer: 'The Famicom release has fewer buttons, so the grab has fewer outcomes and the jumping kick does much of the work, and it also adds a story in which the two brothers end up fighting each other over Marian.' },
      { question: 'Can two people play the Famicom Double Dragon together?', answer: 'Yes, the catalogue lists this entry with two players and online play available, and the two-player mode of the game works for a while before it turns into a fight between the two characters.' },
      { question: 'What do the dropped weapons do in the Famicom Double Dragon?', answer: 'Whips and baseball bats give the brothers a longer reach than their bare hands for as long as they carry them, which is the practical way to clear the crowded screens near the end of a stage.' },
      { question: 'Does the Famicom Double Dragon need a download?', answer: 'No. The site serves the Famicom build in the browser, so there is no install step and no emulator to set up before the game starts.' },
      { question: 'Is the Famicom Double Dragon free on this site?', answer: 'Yes. The page takes no money and offers no coin or credit of any kind; it is a browser build of the 1988 release.' },
    ],
    sources: [
      { label: 'Wikipedia: Double Dragon', href: 'https://en.wikipedia.org/wiki/Double_Dragon' },
      { label: 'Upstream catalog: Double Dragon (Famicom)', href: 'https://ggemu.com/en/game/69c1f637a5baa4a7195403e2' },
    ],
  },
  'chrono-trigger-snes-1995': {
    reviewedAt: '2026-12-21',
    summary: 'Chrono Trigger is the 1995 Super Famicom role-playing game by Square, in which a party of heroes travels through time to stop Lavos, and its battles happen on the map instead of in a separate screen.',
    description: [
      'The Super Famicom release of Chrono Trigger moves between seven eras of the same world, and the party that travels through them is small enough that every member stays useful for the whole game. The story follows a band of young rebels whose fight against Lavos, the machine that will end the world, is broken into a series of personal battles. What makes the journey unusual is that the eras are connected: a decision taken in one age changes what can be done in another, and the game keeps the open-endedness of that structure all the way to its endings.',
      'Its battles are fought on the same screen as the exploration. There is no transition into a separate battle view, so the party stands where it stood in the field and the enemy steps in. That arrangement is the reason the fights feel fast, and it is also the reason positioning matters: the characters can be lined up so that two of them reach the same enemy at the same time, and the combination attacks called Dual Tech and Triple Tech are triggered by pressing the buttons of two or three characters together.',
      'Progression is about the abilities of the characters rather than their levels, and the party is assembled as the story goes on rather than recruited from a menu. Characters join as the plot brings them in, each with a weapon of their own, and the techs a party member knows widen as the story gives them new abilities. Later stages therefore have a different feel from the opening ones, not only because the enemies are stronger but because the party can do things it could not do an hour earlier.',
      'This entry lists Chrono Trigger for the Super Famicom as a 1995 release by Square, filed under roleplaying, with a single player, no online play and a Japanese interface. The catalogue recommends it from the age of seven, which is reasonable for a story that is mostly about talking to people and solving small puzzles between the fights.',
    ],
    howToPlay: [
      'Walk the party through towns and dungeons, talk to the people you meet for the keywords and the story, and open the menus to spend money on equipment and magic.',
      'Fight in the field where you stand: choose attack, magic, item or defend for each character, and press the buttons of two or three of them together to trigger a Dual Tech or a Triple Tech.',
      'Change the era you are in when a path is closed, since the same place holds different people and different objects in the past, in the present and in the future.',
    ],
    tips: [
      'Line the party up so that two characters can reach the same enemy, because a combination attack is worth more than two separate hits and costs fewer turns.',
      'Talk to every person in a town before you leave it, since a keyword you did not collect can close a door that opens much later.',
      'Keep one character on healing even when the fight is going well, because the difficulty of a boss rises far faster than the difficulty of the streets around it.',
    ],
    faq: [
      { question: 'Why do the battles of the Super Famicom Chrono Trigger happen on the map?', answer: 'The fights take place on the same screen as the exploration, so the party never leaves the field to enter a separate battle scene. That keeps every encounter short and makes the position of the characters on screen a real part of the fight.' },
      { question: 'What are Dual Techs and Triple Techs in the Super Famicom Chrono Trigger?', answer: 'They are combination attacks: press the buttons of two or three characters at the same time and the party performs a move that one of them could not do alone, usually with a much stronger effect.' },
      { question: 'Does this Chrono Trigger page need a download?', answer: 'No. The site serves the Super Famicom build in the browser, so the page opens the player directly and nothing has to be installed first.' },
      { question: 'Is there online play in the Super Famicom Chrono Trigger?', answer: 'No. The catalogue lists this entry with a single player and no online play, so the story runs entirely on the machine that opens the page.' },
      { question: 'Does this site charge money for the Super Famicom Chrono Trigger?', answer: 'No. There is no purchase, no subscription and no wager; the page is a free browser build of the 1995 release.' },
    ],
    sources: [
      { label: 'Wikipedia: Chrono Trigger', href: 'https://en.wikipedia.org/wiki/Chrono_Trigger' },
      { label: 'Upstream catalog: Chrono Trigger (Super Famicom)', href: 'https://ggemu.com/en/game/69cee88082fc0d493a9f83ee' },
    ],
  },
  'chrono-trigger-nds-2008': {
    reviewedAt: '2026-12-21',
    summary: 'Chrono Trigger is the 2008 Nintendo DS release by Square Enix, a portable retelling of the 1995 role-playing game in which the party of rebels still crosses time to stop Lavos and still combines its attacks in the middle of the field.',
    description: [
      'The Nintendo DS version keeps the structure of the 1995 game and rebuilds it for a screen that sits in the hand. The party still travels through the ages to defeat Lavos, the story still turns on the people the heroes meet rather than on a dungeon full of monsters, and the party still grows by gaining new techs from the characters who join it. The differences are mostly in how the game is presented: the dialogue carries the story on the small screen with portraits, and the interface has been rebuilt around the two screens of the handheld.',
      'The battles are still fought where the party stands, on the same map as the exploration, and that is the change that matters most when the game is played on a handheld. A Dual Tech is triggered by pressing the buttons of two characters together, and a Triple Tech needs three, so the party has to be arranged with the fight in mind rather than left wherever the last encounter ended. The system is easier to enter than the original’s, and the side quests that give the party its best equipment are easier to find.',
      'Because it was put together for the handheld, this version is a retelling rather than a straight copy. Areas that were long to cross on the Super Famicom are shorter, and the pacing leans on the parts that work on a small screen: the conversations, the character portraits and the encounter with a party member that changes the way a battle is fought. The result is a game that gives the same journey with less of the walking, which suits a session played on a train rather than a session played at a desk.',
      'This entry lists Chrono Trigger for the Nintendo DS as a 2008 release by Square Enix, filed under roleplaying and adventure, with a single player, no online play and an English interface. The catalogue recommends it from the age of twelve, a little higher than the rating the Super Famicom release carries.',
    ],
    howToPlay: [
      'Talk to the people in each town to move the story along, and open the menu to spend money on weapons, armour and magic before you enter a dungeon.',
      'Fight on the field with the party where it stands, choosing attack, magic, item or defend for each character, and press two or three buttons together to fire a Dual Tech or a Triple Tech.',
      'Take the side quests as they appear, because the equipment they give is what makes the later bosses survivable rather than merely reachable.',
    ],
    tips: [
      'Keep the characters you can combine close together on the field, since a Dual Tech needs both of them to be in reach of the same enemy.',
      'Read the dialogue rather than skipping it, because the party members who join later are the ones that give the combination attacks their power.',
      'Do the side quests before the story takes you to the final era, because there is little room to recover from a boss in a fight with no spare equipment.',
    ],
    faq: [
      { question: 'How does the Nintendo DS Chrono Trigger differ from the Super Famicom release?', answer: 'It is a retelling built for the handheld: the areas are shorter, the dialogue carries the story with character portraits, and the same battles and combination attacks are kept. The 1995 game remains the longer and deeper of the two.' },
      { question: 'Do the Dual Techs and Triple Techs work the same way on the Nintendo DS?', answer: 'Yes. The fights still happen on the map where the party stands, and pressing the buttons of two or three characters together triggers the combination attack.' },
      { question: 'Does the Nintendo DS Chrono Trigger need a download?', answer: 'No. The site serves this release in the browser, so the page starts the game and there is no install step.' },
      { question: 'Is there online play in the Nintendo DS Chrono Trigger?', answer: 'No. The catalogue lists this entry with a single player and no online play.' },
      { question: 'Does this site charge money for the Nintendo DS Chrono Trigger?', answer: 'No. The page is free, takes no money and contains no coin system or wager of any kind.' },
    ],
    sources: [
      { label: 'Wikipedia: Chrono Trigger', href: 'https://en.wikipedia.org/wiki/Chrono_Trigger' },
      { label: 'Wikipedia: Nintendo DS', href: 'https://en.wikipedia.org/wiki/Nintendo_DS' },
      { label: 'Upstream catalog: Chrono Trigger (Nintendo DS)', href: 'https://ggemu.com/en/game/69d19a6aeb21396d6195a0e7' },
    ],
  },
  'final-fantasy-ii-nes-1988': {
    reviewedAt: '2026-12-21',
    summary: 'Final Fantasy II is the 1988 Famicom role-playing game by Square, a rebellion against the Palamecian Empire in which the four members of the party grow by what they do in battle rather than by the experience points other role-playing games hand out.',
    description: [
      'The second Final Fantasy for the Family Computer puts four characters at the centre of a rebellion against the Palamecian Empire. Firion and his three companions fight a war of their own, and the game is interested in what the party becomes rather than in the number that a monster gives when it falls. There is no experience bar to fill and no level to gain, and the fact that the game is still remembered for that decision is a good measure of how strange it was in 1988.',
      'The system that replaces levels is a set of proficiencies. A character who is hit in battle grows tougher, because taking damage raises the maximum health that character can carry, and a character who swings a particular weapon improves at that weapon, so the axe and the sword are not the same upgrade for everyone. Spells work the same way and become stronger as they are cast, which means a character who only ever heals is a healer, and one who only ever casts fire becomes something else entirely.',
      'The conversation system is the other unusual part of the game. The party does not choose from a menu of lines; it collects keywords from the people it meets and then uses those words when it needs to get somewhere, so a phrase picked up in one town is often the key to a door in another. Together with the proficiency system, this gives the game a shape where preparation matters: the useful stat is not the one you can see but the one you have been quietly building.',
      'This entry lists Final Fantasy II for the Famicom as a 1988 release by Square, filed under roleplaying, with a single player, no online play and an interface in Simplified Chinese. The catalogue recommends it from the age of seven, which suits a game whose hardest moments are conversations rather than fights.',
    ],
    howToPlay: [
      'Walk the party across the world map, enter the towns to buy equipment and magic, and speak to the people you meet to collect the keywords the conversation system needs.',
      'In battle choose attack, magic, item or defend for each of the four characters, and fight with the weapon and the spell you want that character to get better at.',
      'Explore the dungeons for the items and the spells that the towns do not sell, because the difficulty of the later castles depends on what you brought back from the earlier ones.',
    ],
    tips: [
      'Use the same weapon with the same character for long stretches, because the proficiency grows with use and the growth is what makes the late game possible.',
      'Let one character take damage on purpose early on, since the maximum health of a character rises with the hits it survives.',
      'Collect every keyword you are given even when the conversation seems over, because the words are often the only way into the next part of the story.',
    ],
    faq: [
      { question: 'Why does the Famicom Final Fantasy II have no experience points?', answer: 'The game replaces them with proficiencies: taking damage raises a character’s maximum health, and using a weapon or a spell makes that character better at it, so the party grows through what it does rather than through a level counter.' },
      { question: 'How does the conversation system work in the Famicom Final Fantasy II?', answer: 'The party collects keywords from the people it meets and uses those words to get further in the story and into places that are otherwise closed, so a phrase heard in one town is often the key to another.' },
      { question: 'Does the Famicom Final Fantasy II need a download?', answer: 'No. The site serves the Famicom build in the browser, so the game starts from the page and there is nothing to install.' },
      { question: 'Which language is the Famicom Final Fantasy II in?', answer: 'The catalogue lists this entry with a Simplified Chinese interface, so the dialogue and the menus appear in that script.' },
      { question: 'Does this site charge money for the Famicom Final Fantasy II?', answer: 'No. There is no purchase and no wager on the page; it is a free browser build of the 1988 release.' },
    ],
    sources: [
      { label: 'Wikipedia: Final Fantasy II', href: 'https://en.wikipedia.org/wiki/Final_Fantasy_II' },
      { label: 'Upstream catalog: Final Fantasy II (Famicom)', href: 'https://ggemu.com/en/game/6a8d411ea283cf9760520358' },
    ],
  },
  'final-fantasy-ii-snes-1991': {
    reviewedAt: '2026-12-21',
    summary: 'Final Fantasy II is the 1991 Super Famicom release by Square, the retelling of the 1988 role-playing game in which Firion and his three companions build a rebel army against the Palamecian Empire and grow by their deeds in battle rather than by levels.',
    description: [
      'The Super Famicom version was published as part of Final Fantasy I•II, which put the first two Famicom games together for the newer machine. The second of them is the one that changed the way role-playing games were talked about, because it does not give experience points and does not have levels. The party of Firion, Maria, Yangus and Leon fights the Palamecian Empire across an overworld of towns and caves, and what the four of them can do depends on what they have been doing.',
      'The proficiency system is the heart of it. Every character has a set of skills that improve through use: a sword raises the skill of the sword, a spell raises the skill of the spell, and taking damage in a fight raises the maximum health the character can carry. A party that spreads its training thin ends up with four characters who are mediocre at everything, while a party that commits early to two or three skills grows frighteningly strong in those and merely adequate elsewhere.',
      'The battles are turn-based, and the party fights while walking across the overworld, so a step on the map can turn into a fight without a screen of its own. Commands are given for each character in turn: attack, cast, use an item or defend. The tension of a boss is usually not the damage but the resources, because the party that spent its last healing spell in the previous encounter arrives with nothing to spend in this one.',
      'This entry lists Final Fantasy II for the Super Famicom as a 1991 release by Square, filed under roleplaying, with a single player, no online play and a Japanese interface. The catalogue recommends it from the age of seven, and it is the same age rating the Famicom release carries.',
    ],
    howToPlay: [
      'Cross the overworld with the party, enter the towns to buy equipment and magic, and speak to the people you meet to open the story and to learn the keywords the conversations need.',
      'Give a command to each character in turn during a battle: attack, cast a spell, use an item or defend, and watch for the moment the party steps into an encounter on the map.',
      'Spend the items you find in the dungeons on the skills you want to grow, rather than spreading them across all four characters.',
    ],
    tips: [
      'Decide early which two characters are the fighters and which two are the casters, because a proficiency that is trained in one direction is never recovered later.',
      'Save the last healing spell for the boss rather than for the walk to it, since the encounters on the road are what decide whether the boss gets a full fight.',
      'Buy the equipment in the towns as soon as the money allows, because a dungeon that a party can barely survive is the fastest way to lose a long run.',
    ],
    faq: [
      { question: 'What is the difference between the Super Famicom Final Fantasy II and the Famicom one?', answer: 'The Super Famicom release is the retelling that came with Final Fantasy I•II in 1991, with a fuller world map, more dungeons and the same proficiency system where characters grow from what they do in battle instead of from experience points.' },
      { question: 'Does the Super Famicom Final Fantasy II have levels?', answer: 'No. It has no level counter and no experience points. Skills rise through use, damage raises a character’s maximum health, and a spell or a weapon becomes stronger the more it is used.' },
      { question: 'Does the Super Famicom Final Fantasy II need a download?', answer: 'No. The site serves the Super Famicom build in the browser, so the game begins from the page without anything being installed.' },
      { question: 'Which language is the Super Famicom Final Fantasy II in?', answer: 'The catalogue lists this entry with a Japanese interface.' },
      { question: 'Does this site charge money for the Super Famicom Final Fantasy II?', answer: 'No. The page takes no money and has no coin, credit or wager of any kind.' },
    ],
    sources: [
      { label: 'Wikipedia: Final Fantasy II', href: 'https://en.wikipedia.org/wiki/Final_Fantasy_II' },
      { label: 'Upstream catalog: Final Fantasy II (Super Famicom)', href: 'https://ggemu.com/en/game/69cecd5f82fc0d493a9f781c' },
    ],
  },
  'prince-of-persia-dos-1989': {
    reviewedAt: '2026-12-21',
    summary: 'Prince of Persia is the 1989 DOS release of a cinematic platformer in which a prince crosses a booby-trapped palace to reach a princess before the clock runs out, all rendered with the rotoscoped animation that made the game famous.',
    description: [
      'The 1989 DOS version places you inside the palace of a sultan whose vizier has imprisoned the princess, and the whole adventure is one continuous hour of pressure. Every corridor is wired with spikes, collapsing floors and drop blades that kill instantly rather than costing a life. The prince moves with the weight of a real body, stopping dead at edges and sagging into landings.',
      'Combat is thin and deliberate: a sword, a guard or two, and little else, so the real opponent is the architecture itself. Jars along the way hold health or extra minutes, and the number counting down on screen is the true antagonist. A death sends you back to the beginning of the level with no fountain to save at, which makes the standard rooms worth memorising.',
      'Movement is handled with the arrow keys, the spacebar jumps, and the shift key performs the careful half-step that lets you edge off a ledge instead of plunging down it. Learning the difference between an ordinary walk and a careful one is the skill the whole game tests. Guard duels reward waiting for a swing to finish before you answer.',
      'This catalogue entry covers the DOS release of Prince of Persia from 1989, developed by Broderbund and filed as a single-player platformer with English text and an age rating of 12. It is a solo, offline experience: there is no online play in this listing, and the clock is the only thing standing between the prince and the princess.',
    ],
    howToPlay: [
      'Read the level before you commit to a jump, looking for the small slack in the wall and the ledge that looks safe until you see the spikes underneath it.',
      'Use the careful step on every edge you are not completely sure about, and time your landing so the prince does not skid off the far side.',
      'Take the potion when health is low, and treat the remaining minutes as the real score, because a level cleared with four minutes left is worth more than one cleared in a panic.',
    ],
    tips: [
      'Learn the pattern of each trap room before running it; the standard rooms are short enough to memorise, and the final rooms punish impatience.',
      'Take guards one at a time and let them swing first, since a lost fight costs far more time than a careful exchange.',
      'Avoid sprinting onto open floor tiles, because a loose tile drops you straight into the spikes beneath.',
    ],
    faq: [
      { question: 'What is Prince of Persia on DOS?', answer: 'It is the 1989 Broderbund platformer in which a prince runs a booby-trapped palace to rescue a princess before a one-hour limit runs out.' },
      { question: 'How do I play this version in a browser?', answer: 'This page runs a browser build served by this site, so nothing has to be downloaded and installed. The site takes no money from players and there is no wagering of any kind on the outcome.' },
      { question: 'Why do I keep dying on the same ledge?', answer: 'The original computer release offers no save point inside a level, so a death means starting that level over, which is why the first rooms pay for careful study.' },
      { question: 'Can I fight my way through the palace?', answer: 'Combat is possible but thin; the sword only helps against a handful of guards, and the traps do most of the killing.' },
      { question: 'Does this DOS version match the later console ports?', answer: 'It is the original PC release, which is harsher than the console conversions because those editions added places to save and far more open room layouts.' },
    ],
    sources: [
      { label: 'Wikipedia: Prince of Persia (1989 video game)', href: 'https://en.wikipedia.org/wiki/Prince_of_Persia_(1989_video_game)' },
      { label: 'Upstream catalog: Prince of Persia', href: 'https://ggemu.com/en/game/69c15a37ae50a5875bfc252e' },
    ],
  },
  'prince-of-persia-snes-1992': {
    reviewedAt: '2026-12-21',
    summary: 'Prince of Persia on Super Famicom is the 1992 console conversion of the palace-escape platformer, adding save fountains and branching rooms to the original one-hour gauntlet of traps, guards and collapsing floors.',
    description: [
      'The Super Famicom conversion keeps the rotoscoped prince and the one-hour countdown, but opens the palace up. Rooms connect in ways the computer original never offered, so backtracking for a missed potion or a hidden passage becomes part of the route. You can wander into a side chamber, find nothing, and lose a minute you do not have.',
      'The port also introduces magic fountains that work as save points. Standing at one stores your progress, which makes the deep palace levels survivable in a way the computer version never was. Health and extra-time potions are scattered along the corridors, and the hour runs out whether you are ready or not.',
      'Everything the original got right survives the move to 16-bit hardware: the prince still runs with a runner\'s weight, guards still demand patience, and traps still ignore every attempt at brute force. The control scheme is a plain pad layout with a jump button and a modifier for the careful step.',
      'This catalogue entry describes Prince of Persia for Super Famicom, released in 1992 by Broderbund, filed as a platformer for one player in English and rated 12. There is no online play attached to this listing, so the hour-long chase is a private contest with the clock.',
    ],
    howToPlay: [
      'Save at every magic fountain you pass, because the palace scrolls long enough that one fatal trap should not undo half an evening.',
      'Sweep the branching rooms for potions and notes before you commit to the main path, since a detour that finds a health jar is cheaper than a fight you cannot win.',
      'Wait out the guard\'s swing and answer it once, then push on quickly, because the clock never stops for a careful duel.',
    ],
    tips: [
      'Fountains are cheap insurance; use one every time the layout changes rather than waiting for a death to teach you the route.',
      'Do not hold the run button near a chasm, because the prince commits to a slide and slides straight past the ledge.',
      'Leave the potion jars alone until health is low, since an early drink wastes time you might have needed for a detour.',
    ],
    faq: [
      { question: 'What changed between the computer game and this Super Famicom version?', answer: 'The console conversion adds save fountains, opens up branching rooms and loosens the strict level order of the original, while keeping the same rotoscoped animation and the same one-hour limit.' },
      { question: 'Can I play this in a browser without downloading anything?', answer: 'Yes, this page serves a browser build directly, so no download or install is needed, and the site takes no money and never asks for a wager.' },
      { question: 'How long does a full run last?', answer: 'The clock allows about an hour, and the prince has to reach the princess before it stops, which turns the last rooms into a sprint rather than a stroll.' },
      { question: 'Is the sword necessary?', answer: 'Only against the guards that stand in doorways; most of the palace is best crossed without a fight at all.' },
      { question: 'Is this the same game as the DOS release?', answer: 'It is the same design by Broderbund, but the Super Famicom version is a conversion with its own level layout rather than a straight emulation of the computer original.' },
    ],
    sources: [
      { label: 'Wikipedia: Prince of Persia', href: 'https://en.wikipedia.org/wiki/Prince_of_Persia' },
      { label: 'Upstream catalog: Prince of Persia on Super Famicom', href: 'https://ggemu.com/en/game/69cec97b82fc0d493a9f76b7' },
    ],
  },
  'fire-shark-arcade-1989': {
    reviewedAt: '2026-12-21',
    summary: 'Fire Shark is a 1989 TOAPLAN vertical shoot \'em up in which a biplane attacks the invading Strange Fleet across scrolling stages of tanks, battleships and kamikaze planes, upgrading between blue spread shots, green lasers and red flame throwers.',
    description: [
      'Fire Shark takes place in the sky above an island that has grown an armed fleet, and the premise is simple: take off, climb, and shoot everything that comes at you. The stage scrolls upward without pause, so the game is a climb that never stops moving. Its dense bullet patterns and tight soundtrack are what made it a fixture in Japanese arcades.',
      'Armoured zeppelins drop the useful cargo, and each kind of pod changes how the biplane behaves. A blue pod spreads the shot into a wide fan, a green pod focuses it into a piercing laser, and a red pod turns the nose into a short-range flame thrower. A speed marker makes the plane more agile, and extra bombs deepen the safety net.',
      'Bombs are the panic button: one detonation clears the screen of bullets and briefly makes the plane untouchable. They are limited, so spending one on a light wave leaves nothing for the stage boss. Cabinet configurations offered both a checkpoint rule and a restart rule, which was unusual for a vertical shooter of that period.',
      'This catalogue entry covers the arcade release of Fire Shark from 1989, developed by TOAPLAN and filed as a shooter for two players with English text, rated 7. Online play is offered for this entry, so the two-player option the catalogue lists can be used over a network as well as in the cabinet.',
    ],
    howToPlay: [
      'Learn the eight-way stick and the separate fire and bomb buttons before anything else, because a vertical shooter punishes a thumb that mixes up the two.',
      'Collect the pods as they drop and pick the weapon that suits the stage ahead: a wide fan for crowds, a laser for armoured targets, flames for close work.',
      'Hold your bombs for the dense waves and the boss, and take the speed marker whenever the pattern turns faster than you can track.',
    ],
    tips: [
      'Move in a rhythm rather than randomly, since predictable weaving passes more bullets than constant panic.',
      'Do not chase the last pod on screen if it drops low, because the ground fire is waiting for slow planes.',
      'Take the extra bomb icons when they appear, since the stage-ending clusters are where a single bomb matters most.',
    ],
    faq: [
      { question: 'What kind of game is Fire Shark?', answer: 'It is a vertical scrolling shoot \'em up from 1989 in which a biplane climbs a column of enemy stages and fights a whole invading fleet.' },
      { question: 'How do I play this arcade title here?', answer: 'The page serves a browser build of the cabinet game, so you need no download, and this site takes no money and no bets of any kind.' },
      { question: 'Which weapon pod should I grab first?', answer: 'A spread shot handles the early formations, and a laser pays off once armoured targets start appearing on the screen.' },
      { question: 'What do the bombs actually do?', answer: 'A bomb clears the bullets from the screen, damages everything on it and gives the plane a short stretch of protection.' },
      { question: 'Can I play with someone else?', answer: 'The catalogue lists two players for this entry and offers online play, so a two-player session is possible without sharing one screen.' },
    ],
    sources: [
      { label: 'Wikipedia: Fire Shark', href: 'https://en.wikipedia.org/wiki/Fire_Shark' },
      { label: 'Upstream catalog: Fire Shark', href: 'https://ggemu.com/en/game/6a85952ab6ca93b88c0356a9' },
    ],
  },
  'fire-shark-genesis-1990': {
    reviewedAt: '2026-12-21',
    summary: 'Fire Shark on Genesis is the 1990 TOAPLAN home conversion of the vertical biplane shooter, retold with a different set of weapon colours and stages paced for a pad rather than a joystick.',
    description: [
      'Toaplan brought Fire Shark to the Genesis itself, and the conversion keeps the upward climb while redrawing the story around an industrial power and a single phantom pilot. The stages remain a vertical run of tanks, ships and aircraft, and the plane still answers to eight directions of movement.',
      'The power-up colours were shuffled for the console release, and that difference catches players out. On the Genesis the green item spreads the shot wide, the blue item burns with a continuous flame stream, and the yellow item fires a focused laser. Keeping track of which colour you are holding matters more here than old arcade habits.',
      'The bomb behaves as the panic button it always was, wiping bullets off the screen and hurting everything nearby, but the count is small. Losing a life resets the firepower, so a death costs more than a single life. Stage-ending bosses want the heavy weapon, which is why players learn the pod route early.',
      'This catalogue entry lists Fire Shark for Genesis, dated 1990 and developed by TOAPLAN, filed as a shooter for a single player with English text and rated 7. No online play is attached to this listing, so it is a solo flight against the pattern.',
    ],
    howToPlay: [
      'Set up the pad mapping first, assigning the eight-way movement, the main shot and the bomb to buttons you can reach without looking down.',
      'Track the pod colour you are carrying rather than the stage you are in, since the Genesis palette and the arcade palette do not match.',
      'Approach each boss with the laser already selected and keep weaving while you fire, since heavy targets punish a stationary plane.',
    ],
    tips: [
      'Fire constantly and weave at the same time, because holding the shot button costs nothing and clears a lot of small craft.',
      'Do not waste bombs on the first wave of a stage, since the boss at the end is where the screen becomes unreadable.',
      'Take a speed icon whenever one appears, because the Genesis patterns arrive faster than the arcade ones.',
    ],
    faq: [
      { question: 'Is the Genesis version the same game as the arcade Fire Shark?', answer: 'It is the same Toaplan shooter converted to the console, with the same biplane premise and the same upward stages, but the power-up colours are rearranged for the pad version.' },
      { question: 'Can I play this without downloading a ROM?', answer: 'This page serves a browser build of the Genesis release, so there is nothing to download and the site takes no money for the session.' },
      { question: 'Why does my weapon change colour mid-stage?', answer: 'Because each pod replaces the current gun, and this console set uses green for spread, blue for flame and yellow for laser.' },
      { question: 'How tough is the difficulty?', answer: 'It is a hard Toaplan shooter, and the bullet density in the later stages leaves very little room for mistakes.' },
      { question: 'Does this version support online multiplayer?', answer: 'No, the catalogue lists one player and no online play for this entry, so it is a single-run score attack.' },
    ],
    sources: [
      { label: 'Wikipedia: Toaplan', href: 'https://en.wikipedia.org/wiki/Toaplan' },
      { label: 'Upstream catalog: Fire Shark on Genesis', href: 'https://ggemu.com/en/game/6a859046b6ca93b88c032946' },
    ],
  },
  'silk-worm-arcade-1988': {
    reviewedAt: '2026-12-21',
    summary: 'Silk Worm is a 1988 TECMO side-scrolling shoot \'em up that lets you attack a ground and air military column from a jeep or a helicopter, with power cells and shields dropped from destroyed cargo choppers.',
    description: [
      'Silk Worm moves sideways through a war zone, and the whole design is about splitting the battlefield in two. The jeep stays on the ground with a machine gun and a turret that swings through a wide arc, while the helicopter owns the sky and can aim its gun straight down. Tanks, jets and landmines arrive from both directions, so neither vehicle alone clears a stage comfortably.',
      'The supplies arrive by helicopter, and the ones you shoot down drop the useful items. Power cells raise the rate of fire, shields add a layer of protection, and a bomb item clears the screen when the pattern gets too dense. The speed on screen is high, which is the part every home conversion struggled to keep.',
      'The armoured anti-aircraft guns are the recurring nuisance, because their shields only drop after enough hits and they punish anyone who tries to rush them. The huge multi-part helicopter that shows up as a mini-boss is a segmented machine, so the trick is to break it piece by piece rather than aim for one weak point.',
      'This catalogue entry describes the arcade release of Silk Worm from 1988, developed by TECMO and filed as a shooter for one player, with English text and a rating of 7. There is no online play on this listing, so the column of enemies is yours to clear alone.',
    ],
    howToPlay: [
      'Decide whether you want ground or air first, then learn the movement pattern of the vehicle you picked, since the jeep jumps over obstacles while the helicopter climbs into open sky.',
      'Shoot down the cargo helicopters early in a wave and collect the cells and shields they release before the rest of the formation arrives.',
      'Treat the armoured anti-aircraft guns as a job in themselves: hold position, break their shields down, then move on before the jets return.',
    ],
    tips: [
      'Share the screen if you can, because one player on the jeep and one on the helicopter covers the sky and the road at the same time.',
      'Do not waste a screen-clearing bomb on a light wave, since the tank columns arrive in numbers a few seconds later.',
      'Keep the jeep moving between outcrops, since its turret covers only the ground lane and the air still needs the helicopter.',
    ],
    faq: [
      { question: 'What is Silk Worm?', answer: 'It is a 1988 Tecmo side-scrolling shooter in which a jeep and a helicopter push through a column of enemy troops.' },
      { question: 'Can I play this in a browser?', answer: 'The page serves a browser build of the arcade game, so nothing needs to be downloaded and this site takes no money and no wagering.' },
      { question: 'Do I have to use the helicopter?', answer: 'No, either vehicle can clear a stage on its own, although the jeep and the helicopter cover different threats.' },
      { question: 'What drops the power-ups?', answer: 'The supply helicopters you shoot down release cells that raise firepower, shields that block damage and bombs that clear the screen.' },
      { question: 'Is there a boss to beat?', answer: 'Yes, a large segmented helicopter made of several connected vehicles appears and has to be broken apart piece by piece.' },
    ],
    sources: [
      { label: 'Wikipedia: Silkworm (video game)', href: 'https://en.wikipedia.org/wiki/Silkworm_(video_game)' },
      { label: 'Upstream catalog: Silk Worm', href: 'https://ggemu.com/en/game/6a902d10407b36a9717cc1f1' },
    ],
  },
  'silk-worm-nes-1990': {
    reviewedAt: '2026-12-21',
    summary: 'Silk Worm on Famicom is the 1990 TECMO conversion of the two-vehicle side-scrolling shooter, with the G-7225 helicopter and the B-52 jeep kept intact and enemy formations rebuilt for the smaller screen.',
    description: [
      'The Famicom version keeps the identity of the arcade game intact, down to the vehicle names. You fly the G-7225 helicopter, which hovers anywhere on screen and drops its nose to fire downwards, or you drive the B-52 jeep along the ground and jump it over obstacles while the turret swings through a wide arc.',
      'The conversion could not keep the original blistering pace, so the stages were rebuilt around steadier formations and denser bullet timing. Twin-rotor cargo helicopters carry the pickups, and the cells they drop raise weapon power and shield capacity at the same time. The B-52\'s jump becomes genuinely useful against low passes.',
      'This release is listed for two players, and the pairing works better than in most conversions of that era. One player takes the air and covers what flies, the other drives the road and deals with ground targets from angles the helicopter cannot reach. Working together shortens the stage.',
      'This catalogue entry lists Silk Worm for Famicom, released in 1990 and developed by TECMO, filed as a shooter for two players with English text and a rating of 7. Online play is offered for this listing, so a second player can join the same run over the network.',
    ],
    howToPlay: [
      'Confirm which machine you are driving, since the helicopter and the jeep have separate movement habits and separate weak spots in an enemy formation.',
      'Shoot the twin-rotor cargo helicopters as soon as they appear and grab the cells, because weapon power and shield capacity both come from what they drop.',
      'Use the jeep\'s jump on low passes and keep firing while you move, since holding still is what turns a formation into a wall of bullets.',
    ],
    tips: [
      'Split the screen by lane, with the helicopter player watching the sky and the jeep player watching the road.',
      'Shoot the anti-aircraft guns while their shields are down, since that is the only window in which they can be damaged.',
      'Keep a bomb for the boss cluster rather than the opening wave, because the multi-vehicle helicopter only starts breaking apart under concentrated fire.',
    ],
    faq: [
      { question: 'Which vehicles do I use in the Famicom version?', answer: 'The G-7225 helicopter and the B-52 jeep, the same pair as the arcade game, and both have their own movement and firing style.' },
      { question: 'Do I need a download to play?', answer: 'No download is needed here: the page serves a browser build, so the game opens on its own and the site takes no money for it.' },
      { question: 'How many players can it take?', answer: 'The catalogue lists two players for this entry, and online play is offered, so a second person can join remotely.' },
      { question: 'Why is it harder to keep up with the action here?', answer: 'The console version runs at a slower, more readable pace than the arcade original, with formations rebuilt to fit the smaller screen.' },
      { question: 'What do the cargo helicopters give me?', answer: 'Shooting them down releases power cells that raise weapon power and shield capacity.' },
    ],
    sources: [
      { label: 'Wikipedia: Tecmo', href: 'https://en.wikipedia.org/wiki/Tecmo' },
      { label: 'Upstream catalog: Silk Worm on Famicom', href: 'https://ggemu.com/en/game/6a663c5d87942e19afc64477' },
    ],
  },
  'disney-s-tarzan-ps1-1999': {
    reviewedAt: '2026-12-21',
    summary: 'Disney\'s Tarzan for the PlayStation is a side-scrolling platformer based on the 1999 animated film, following the jungle hero from a lost infant to a skilled adult as he swings between vines, climbs trees, fights leopards and baboons and collects hidden tokens across hand-painted jungle stages.',
    description: [
      'Disney\'s Tarzan for the PlayStation is a side-scrolling platformer, so the adventure reads like a film reel rather than a jungle you can wander. Layered backdrops of waterfalls, cliffs and dense canopy slide past as you push from left to right. The story traces the Disney plot from a lost infant raised by gorillas to a grown hunter defending his troop.',
      'Everything revolves around the vine swing, which flings Tarzan across wide gaps when you let go at the right moment. On top of that come running, jumping, tree climbing and sliding down trunks, plus close-range moves such as punches and sliding attacks. Baboons, leopards and other creatures from the film stand in the way, and contact with them costs you health.',
      'Stages alternate between quiet traversal stretches, short skirmishes and small environmental puzzles, with collectible tokens hidden in corners and behind the scenery. New moves open up as the story moves along, so the first stages feel far more cramped than the later ones. Boss fights drawn from the film\'s antagonists cap several of the longer stages.',
      'This catalogue entry covers the 1999 PlayStation 1 release from Eurocom, a one-player platformer with English as its only interface language. The entry carries an age rating of 7, and the build has no network features of any kind.',
    ],
    howToPlay: [
      'Learn the vine swing on the opening stage, holding the button to grab a hanging vine and releasing at the top of the arc to clear the wide gaps.',
      'Punch or slide into baboons and leopards from a short distance rather than walking into them, and use a sliding attack to pass enemies on narrow ledges.',
      'Sweep each area for tokens and hidden upgrades before moving on, since the later stages only open up once Tarzan has learned the newer abilities.',
    ],
    tips: [
      'Keep moving during a fight, because enemies often leave a brief window in which a single well-timed hit lands and the attacker steps back.',
      'Check the upper edges of the screen, where tokens and spare health are usually tucked away from the main path.',
      'Watch the animation cues before a predator lunges, since stepping into a pounce is the usual reason health disappears on this platform.',
    ],
    faq: [
      { question: 'Is Disney\'s Tarzan on the PlayStation a free browser game here?', answer: 'This one is a free browser build of the 1999 PlayStation release, so nothing has to be downloaded and the site takes no money from anyone who tries it.' },
      { question: 'How many playable characters does the PlayStation Tarzan have?', answer: 'Only Tarzan himself is playable. Other characters from the film appear in the story scenes, but they never take control of the action.' },
      { question: 'Does the PlayStation version of Tarzan support two players?', answer: 'There is no second player here. The catalogue lists this title as single player, and there is no second controller, versus option or network mode anywhere in the game.' },
      { question: 'Can I finish the Tarzan game here without installing anything?', answer: 'You do not need to install software or fetch a file. The page runs the game inside your browser, and POKOPIE does not charge anybody to play it.' },
      { question: 'What sort of game is Disney\'s Tarzan on PlayStation?', answer: 'It is a two-dimensional action platformer in which you swing on vines, climb tree trunks, collect tokens and fight your way across jungle stages.' },
    ],
    sources: [
      { label: 'Wikipedia: Tarzan (video game)', href: 'https://en.wikipedia.org/wiki/Tarzan_(video_game)' },
      { label: 'Wikipedia: Eurocom', href: 'https://en.wikipedia.org/wiki/Eurocom' },
      { label: 'Upstream catalog: Disney\'s Tarzan (PlayStation 1)', href: 'https://ggemu.com/en/game/69d19035eb21396d6195945e' },
    ],
  },
  'disney-s-tarzan-n64-1999': {
    reviewedAt: '2026-12-21',
    summary: 'Disney\'s Tarzan on the Nintendo 64 is the later 2000 edition of the Eurocom platformer, where the young hero swings on vines, climbs trunks, fights the film\'s predators and roams hub areas between stages of a single-player jungle adventure.',
    description: [
      'The Nintendo 64 build of Disney\'s Tarzan arrived the year after the PlayStation release and lays the jungle out around hub areas you can walk back through. Where the earlier game crawled along one long side-on path, this one breaks the journey into linked clearings with branches leading off them. The story still follows the animated film, from a lost child in the canopy to the grown jungle hero.',
      'Swinging on vines is the main way to cross distance here, and it depends on a timing-based release rather than a single button press. Climbing trunks and cliff faces, sliding along branches and dropping onto enemies fill out the movement set. Fights use punches, kicks and whatever environmental objects you can pick up and throw.',
      'Collectibles are dotted through the stages, including continues and extra lives, and the linear path is broken up by hub areas that let you backtrack for items you missed. Enemies grow tougher as you advance, and later sections mix platforming precision with denser groups of attackers. A health meter runs down as you take hits, so careless entries into a fight are expensive.',
      'This entry describes the 2000 Nintendo 64 edition built by Eurocom, listed as a platformer and adventure title for a single player. The menus are in English, the age rating is 7, and there is no online play in this entry.',
    ],
    howToPlay: [
      'Practise the timing-based vine release in a safe clearing until the arc lands where you want it, because gaps in this version are much wider than a simple hop can cover.',
      'Look across a clearing before you cross it, then climb trunks and cliff faces to reach ledges where the attackers have not gathered.',
      'Sweep the hub areas after each stretch of the story, since continues and extra lives are placed in side routes that are easy to overlook on a first pass.',
    ],
    tips: [
      'Attack from slightly above when you can, because jumping onto a group of enemies hurts you less than walking into them at ground level.',
      'Pick up environmental objects before the fight starts, since throwing them costs nothing and can thin out a crowd that would otherwise surround you.',
      'Retreat to a hub area when your health runs low, because damage taken in this game cannot be undone and the later stages punish careless entries.',
    ],
    faq: [
      { question: 'What makes the Nintendo 64 Tarzan different from the PlayStation one?', answer: 'The Nintendo 64 release came out a year later and breaks the jungle into linked hub areas you can revisit, while the PlayStation game stays on one flat side-scrolling track.' },
      { question: 'Is the Nintendo 64 version of Disney\'s Tarzan playable in a browser on this site?', answer: 'It is, as a browser build served by this page, so nothing has to be downloaded and the site takes no money from anyone who plays it here.' },
      { question: 'Does the N64 Tarzan game have more than one player mode?', answer: 'There is no versus or cooperative mode. The catalogue lists it as a single-player title, and no second controller or network option hides anywhere in the game.' },
      { question: 'How long does it take to finish Tarzan on the Nintendo 64?', answer: 'Nobody times it precisely, but a careful run through the linear stages plus the optional hub areas usually takes a good number of evenings.' },
      { question: 'What does the Nintendo 64 Tarzan ask you to collect while you explore?', answer: 'Tokens and other bonuses are hidden across the stages, and continues plus extra lives are among the pickups tucked into the harder-to-reach corners.' },
    ],
    sources: [
      { label: 'Wikipedia: Nintendo 64', href: 'https://en.wikipedia.org/wiki/Nintendo_64' },
      { label: 'Wikipedia: Tarzan (franchise)', href: 'https://en.wikipedia.org/wiki/Tarzan_(franchise)' },
      { label: 'Upstream catalog: Disney\'s Tarzan (Nintendo 64)', href: 'https://ggemu.com/en/game/69d1927deb21396d61959736' },
    ],
  },
  'castlevania-n64-1999': {
    reviewedAt: '2026-12-21',
    summary: 'The Nintendo 64 entry of Castlevania is a three-dimensional action adventure set inside Dracula\'s castle, where a vampire hunter explores interlocking halls, cracks open locked doors with a whip and sub-weapons, and pushes on toward a final confrontation with the count.',
    description: [
      'The Nintendo 64 version of Castlevania is a three-dimensional action adventure, and the castle is explored from behind the hunter rather than from the side. Rooms, stairwells and courtyards connect in loops that pull you back through areas you have already cleared. The mood is the series\' usual one, with a darkened manor, wandering skeletons and the sense that something waits around every corner. Unlike the flat early entries, this one also tracks the hour of the day inside the castle.',
      'The Vampire Killer whip is the primary attack, swinging in a tight arc in front of the hunter, and because the camera rotates you often have to line up a strike before it lands. Sub-weapons such as axes and holy water are scattered around the castle, and they are what make the tougher groups of monsters manageable. Keys and locked doors gate the deeper parts of the manor.',
      'Bosses guard the way forward, and several of them hit hard enough that healing items are worth saving for the fight rather than the walk there. Special attacks unlocked through relics widen your options when the standard whip is not enough. Health and magic both run down quickly, so stepping back from a bad position is often the smarter play.',
      'The catalogue lists this game as a 1999 Nintendo 64 release from Konami, an action and adventure entry for one player with an English interface. The age rating is 12, and nothing in the build supports network play.',
    ],
    howToPlay: [
      'Rotate the camera before you swing the whip, since the arc only covers what is in front of the hunter and enemies often stand just off screen.',
      'Collect keys and sub-weapons as you go, because the doors that seal the deeper castle rooms will not open without the right key in your pocket.',
      'Save healing items for a boss attempt and enter the arena with as much health as you can carry, because the count\'s servants punish a careless opening.',
    ],
    tips: [
      'Explore each wing before you push deeper, since the castle layout loops back on itself and backtracking is often the only route to a locked gate.',
      'Keep circling a tough enemy instead of standing still, because the whip connects more reliably while you move around the outside of its reach.',
      'Learn the relic special attacks early, as they cost no magic once unlocked and give you an answer the plain whip cannot provide.',
    ],
    faq: [
      { question: 'Is the Nintendo 64 Castlevania the same as the Famicom original?', answer: 'They are not the same game. The Nintendo 64 game explores Dracula\'s castle in three dimensions from behind the hunter, while the 1986 Famicom release is a flat side-scrolling platformer starring Simon Belmont.' },
      { question: 'Which weapons can you use in the Nintendo 64 Castlevania?', answer: 'The Vampire Killer whip is your main attack, and axes, holy water and other sub-weapons are placed around the castle for the heavier encounters.' },
      { question: 'Can I play the Castlevania N64 game online through this site?', answer: 'It is a single-player game with no network features, though the browser build served on this page needs no download and the site takes no money for it.' },
      { question: 'How difficult is the Nintendo 64 Castlevania?', answer: 'It is demanding but fair. The manor is dark, the health drains quickly, and learning what each enemy does before charging a boss usually pays off well.' },
      { question: 'Do you have to revisit the castle to find items in the N64 Castlevania?', answer: 'Going back is part of it. The layout loops back on itself, and the only route to some locked doors runs through rooms you have already cleared earlier.' },
    ],
    sources: [
      { label: 'Wikipedia: Castlevania (Nintendo 64 game)', href: 'https://en.wikipedia.org/wiki/Castlevania_(Nintendo_64_game)' },
      { label: 'Wikipedia: Konami', href: 'https://en.wikipedia.org/wiki/Konami' },
      { label: 'Upstream catalog: Castlevania (Nintendo 64)', href: 'https://ggemu.com/en/game/69d19291eb21396d6195979c' },
    ],
  },
  'castlevania-nes-1986': {
    reviewedAt: '2026-12-21',
    summary: 'Castlevania for the Famicom is the 1986 original that started the series, a side-scrolling action platformer in which Simon Belmont fights through six stages of Dracula\'s castle, whipping monsters, breaking candles for hearts and picking up sub-weapons such as the axe and holy water.',
    description: [
      'The 1986 Famicom release that opened the Castlevania series is a side-scrolling action platformer of exactly the kind the hardware was built for. Simon Belmont fights his way through six stages of Dracula\'s castle while the screen scrolls left and right across stone corridors and gothic halls. The difficulty became famous afterwards, with the first stage taking more lives than a modern tutorial should allow.',
      'The D-pad moves, the B button throws the whip and the A button jumps, so every fight is decided by spacing and by whether you land a hit before a monster closes in. Candles scattered around each stage break into hearts, and hearts buy sub-weapons such as the dagger, the axe and holy water. Pressing A and B together throws whatever sub-weapon you are carrying.',
      'Enemies respawn when you scroll back, which makes farming hearts possible if you know where the rooms loop. A stopwatch can freeze everything on screen for a few seconds, and finding it early turns the hardest stretches into something manageable. Every stage closes with a boss, and the last of them is the count himself.',
      'This catalogue entry covers the 1986 Famicom version developed by Konami, a one-player platformer with English as the only interface language. It is rated 7, and the game was built without any online play.',
    ],
    howToPlay: [
      'Move with the D-pad, strike with B and jump with A, then keep a body length of space between you and any monster that walks toward you.',
      'Smash the candles as you sweep a corridor, because the hearts they drop are the only way to buy the axe, dagger and holy water sub-weapons.',
      'Hold A and B together to launch your sub-weapon, and save holy water for a boss rather than spending it on the smaller enemies in the corridors.',
    ],
    tips: [
      'Look for the stopwatch early, since a few frozen seconds can turn an impossible corridor into a slow walk through.',
      'Scroll back and forth through a room to make enemies reappear, which is the simplest way to refill your heart supply when you are low.',
      'Stand still before you jump a gap, because the whip swing costs a moment of attention that the pits do not give back.',
    ],
    faq: [
      { question: 'Is this the first Castlevania game?', answer: 'Yes, it is the 1986 Famicom original, the entry that introduced Simon Belmont, the whip and the castle of Dracula to the series.' },
      { question: 'How do you use sub-weapons in the Famicom Castlevania?', answer: 'Break candles to collect hearts, spend those hearts on a dagger, axe or holy water, then press A and B together to throw the item you carry.' },
      { question: 'Does the Famicom Castlevania support more than one player?', answer: 'There is no second controller here. The catalogue lists it as a single-player platformer, and the cartridge offers no versus option of any kind.' },
      { question: 'Can I play the original Castlevania in a browser here?', answer: 'Yes, this page serves a browser build of the Famicom version, there is nothing to download and the site takes no money from players.' },
      { question: 'Why is the first stage of the Famicom Castlevania so punishing?', answer: 'Enemies respawn when you scroll back and the whip only reaches a short distance, so an early run usually costs several lives before the spacing becomes natural.' },
    ],
    sources: [
      { label: 'Wikipedia: Castlevania (1986 video game)', href: 'https://en.wikipedia.org/wiki/Castlevania_(1986_video_game)' },
      { label: 'Wikipedia: Simon Belmont', href: 'https://en.wikipedia.org/wiki/Simon_Belmont' },
      { label: 'Upstream catalog: Castlevania (Famicom)', href: 'https://ggemu.com/en/game/69cb81ff9330942a192cf032' },
    ],
  },
  'spider-man-ps1-2000': {
    reviewedAt: '2026-12-21',
    summary: 'Spider-Man on the PlayStation is a three-dimensional action adventure that treats the Marvel character like an open playground, letting you web-swing between city towers, climb walls, trade punches with thugs and fight villains such as Venom and Scorpion in a single-player run.',
    description: [
      'Spider-Man on the PlayStation is a three-dimensional action adventure that treats the Marvel character like an open playground. The camera sits behind the hero as he moves across rooftops, through building interiors and along scaffolding, and web-swinging between towers is the fastest way to cover ground. The tone is bright and comic-bookish, closer to a Saturday morning cartoon than to a grim vigilante story.',
      'Movement is the heart of it, with running, wall climbing, crawling along ceilings and web-swinging arcs that snap around tall structures. On the ground you punch, kick and fire web lines to immobilise enemies, and a few puzzle moments ask you to use webbing in less obvious ways. Spider-sense is available to warn you about an incoming blow.',
      'The villain roster carries most of the drama, with fights against opponents such as Venom and Scorpion built around learning their attack patterns and punishing the recovery. Exploration and combat trade places constantly, so a stage might ask you to clear a room before a gate opens or hide a token behind a wall you can climb. Later levels stack platforming challenges on top of the fights.',
      'The catalogue lists this entry as a 2000 PlayStation 1 release developed by Neversoft, an action and adventure game for a single player. The menus are in English, the age rating is 12, and the game offers no online multiplayer.',
    ],
    howToPlay: [
      'Learn to web-swing between rooftops early, because the swing arcs cover ground far faster than running and they open routes the streets do not.',
      'Climb walls and ceilings when a street is blocked, since many tokens and shortcuts sit on surfaces you can only reach with your spider limbs.',
      'Fight with punches and kicks first, and use the web shot to pin a target while you close the distance for a combo.',
    ],
    tips: [
      'Watch for the spider-sense warning and sidestep the moment it triggers, since a clean dodge usually leaves the villain open for a counter.',
      'Set the camera straight before you commit to a hit, as the aiming is loose and the swing of the camera decides where a punch lands.',
      'Spend the quieter rooms looking for hidden tokens, because the stage structure alternates between exploration and combat and rewards a detour.',
    ],
    faq: [
      { question: 'Is the PlayStation Spider-Man game different from the Game Boy version?', answer: 'The two versions differ a lot. The PlayStation release is a three-dimensional adventure with wall climbing and web-swinging between towers, while the Game Boy game is a small side-scrolling platformer.' },
      { question: 'Which villains does the PlayStation Spider-Man fight?', answer: 'The roster comes straight from the Marvel comics and includes opponents such as Venom and Scorpion, each with an attack pattern you have to learn.' },
      { question: 'Does Spider-Man on PlayStation have online multiplayer?', answer: 'There is no online multiplayer. The catalogue lists a single-player action game with no network play, although the browser build on this site needs no download and the site takes no money for it.' },
      { question: 'What does spider-sense do in the PlayStation Spider-Man?', answer: 'It warns you that an attack is about to land, which gives you a short window to jump, swing away or counter before the blow connects.' },
      { question: 'How long does it take to complete the PlayStation Spider-Man?', answer: 'It varies widely with how much of each stage you explore, since optional routes and hidden tokens reward players who search rather than run straight at the boss.' },
    ],
    sources: [
      { label: 'Wikipedia: Spider-Man (2000 video game)', href: 'https://en.wikipedia.org/wiki/Spider-Man_(2000_video_game)' },
      { label: 'Wikipedia: Neversoft', href: 'https://en.wikipedia.org/wiki/Neversoft' },
      { label: 'Upstream catalog: Spider-Man (PlayStation 1)', href: 'https://ggemu.com/en/game/69d19029eb21396d61959422' },
    ],
  },
  'spider-man-gb-1990': {
    reviewedAt: '2026-12-21',
    summary: 'Spider-Man for the Game Boy is a brisk side-scrolling platformer set across city streets and industrial sites, where you run, jump, shoot webs at armed enemies, climb marked walls and ceilings to reach hidden areas and then fight through to a boss at the end of each stage.',
    description: [
      'Spider-Man on the Game Boy is a small, quick side-scroller that squeezes the Marvel hero into a handful of sprites on a narrow handheld screen. City streets, rooftops and industrial interiors make up the stages, and the playfield scrolls sideways as you move between them. It is a pocket-sized version of the same ideas, with far less room for long camera moves.',
      'You run, jump and throw web lines at armed enemies from a distance, and certain walls and ceilings can be climbed to reach hidden areas or to step over ground hazards. Firing webs first and closing in afterwards is the safer rhythm against the stronger opponents, which hit hard if you trade punches with them head on. Moving platforms and environmental traps tighten up in the later stages.',
      'Each stage mixes a short route through guarded corridors with a handful of nooks that hide collectibles behind climbable surfaces. Bosses close the levels, and their patterns are simple enough to learn once you have watched them fail to reach you a few times. The pace is brisk, so a full stage goes by quickly on a small handheld screen.',
      'The catalogue lists this version as a 2000 Game Boy release from BITS Studios, a one-player platformer with English as its interface language. It carries a rating of 7, and the handheld build has no online play.',
    ],
    howToPlay: [
      'Move left and right, jump over the low hazards and fire web lines at enemies from a screen away instead of walking into their range.',
      'Look for the walls and ceilings you can climb, since they lead to hidden corners and let you skip the ground-level traps entirely.',
      'Fight the end-of-stage boss by dodging its charge first and striking only after it has finished the swing and stood still again.',
    ],
    tips: [
      'Fire a web, wait for the enemy to be caught, then close in and punch, since a one-on-one exchange against the bigger foes rarely ends well.',
      'Work the upper half of the screen, where the hidden paths and the safer collectibles usually sit above the enemies\' patrol route.',
      'Keep your jumps short in the industrial stages, since the moving platforms punish a long leap that lands a frame late.',
    ],
    faq: [
      { question: 'How does Spider-Man on the Game Boy play compared with the PlayStation game?', answer: 'The Game Boy release drops the three-dimensional camera and becomes a quick side-scroller with short stages, web shots and a little ceiling climbing.' },
      { question: 'Can you climb walls in the Game Boy Spider-Man?', answer: 'You can, on particular surfaces that are drawn differently from ordinary scenery, and climbing them leads to hidden corners and past ground traps.' },
      { question: 'Is Spider-Man for Game Boy a single-player game?', answer: 'It is a one-player platformer, with no versus mode and no network features listed anywhere in the catalogue entry for this game.' },
      { question: 'Is a download needed to play Spider-Man on this site?', answer: 'Nothing needs to be downloaded. The game runs as a browser build served by this page, and POKOPIE takes no money from anybody playing it here.' },
      { question: 'What is the hardest part of the Game Boy Spider-Man stages?', answer: 'The later ones, where moving platforms and traps narrow the safe route and the stage boss leaves very little room to recover from a mistake.' },
    ],
    sources: [
      { label: 'Wikipedia: Spider-Man', href: 'https://en.wikipedia.org/wiki/Spider-Man' },
      { label: 'Wikipedia: Bits Studios', href: 'https://en.wikipedia.org/wiki/Bits_Studios' },
      { label: 'Upstream catalog: Spider-Man (Game Boy)', href: 'https://ggemu.com/en/game/69d1993deb21396d61959bd6' },
    ],
  },
  'a-bug-s-life-n64-1998': {
    reviewedAt: '2026-12-21',
    summary: 'A Bug\'s Life for Nintendo 64 is a three-dimensional platform game from Traveller\'s Tales, released in 1999 and based on the Pixar film of the same name, in which the ant Flik tries to organise the colony against a gang of grasshoppers.',
    description: [
      'The Nintendo 64 version of A Bug\'s Life is built around exploration in fully three-dimensional spaces rather than flat scrolling stages. Flik runs across hillsides, inside the anthill and around the surrounding fields while a camera that can be rotated with the shoulder buttons keeps the ground readable. The film licences bring the Pixar cast and the musical score, and the game leans on them to make a story-heavy adventure out of what is essentially a platform game. Traveller\'s Tales, a British studio already known for licensed platform games, handled the whole of this Nintendo 64 conversion.',
      'Movement is built around a jump that grows higher the longer the button is held, which is what makes almost every obstacle in the game solvable. Flik carries a set of gadgets that open routes rather than weapons that win fights, and a dandelion seed head that floats down like a parachute is the one most players rely on constantly. The anthill contains beetles and other hazards as well as grasshoppers, and some of them are only passable once a particular gadget has been picked up. Health is shown as a shrinking amount of food, so what Flik gathers for the colony doubles as what keeps him alive.',
      'Levels mix short jumps with the puzzle of deciding which collectible is worth a detour, and seeds, berries and food are hidden in corners that need a wide camera angle to spot. Walking over a wide area of the map finds them faster than jumping at them from below, which matters on the sloping outdoor stages. Bosses come from Hopper\'s gang and generally need the gadgets rather than a direct confrontation. Beating one unlocks the next region and a new device that changes how the remaining stages are played.',
      'This entry lists A Bug\'s Life for Nintendo 64 as a 1999 release by Traveller\'s Tales, filed under platformer and adventure, with a single player, no online play and an English interface. The age rating carried by the catalogue is seven, which fits a game whose real difficulty is observation rather than reflexes.',
    ],
    howToPlay: [
      'Push the stick to send Flik running and tap the jump button to leap, holding the button so the jump arcs higher and clears ledges that a short hop would miss.',
      'Collect the seeds and food scattered around each area and carry them back to the colony, since the amount you hold is what keeps Flik alive during a fight.',
      'Look for gadgets on the ground before you get stuck, because the dandelion parachute and items like it are what turn a wall into a usable route.',
    ],
    tips: [
      'Rotate the camera before you jump, since a quick turn in the wrong direction is the commonest way to miss a collectible that was clearly in view.',
      'Use the food you pick up to restore Flik rather than hoarding all of it, because a short detour to refill is cheaper than a death in a boss room.',
      'Finish the optional seeds in each area before moving on, since the wide outdoor stages hide them where the camera has to be swung around the anthill.',
    ],
    faq: [
      { question: 'Can I play A Bug\'s Life for Nintendo 64 in a browser here?', answer: 'Yes. This page serves a browser build of the Nintendo 64 version, so the game starts from the page itself with nothing to download and no account to create. The site takes no money and sells nothing.' },
      { question: 'What do you actually do in A Bug\'s Life?', answer: 'You play Flik, an ant, and help the colony gather food and seeds while making sure the grasshoppers do not take over the anthill. The story follows the Pixar film of the same name.' },
      { question: 'Do the film characters and music appear in the game?', answer: 'They do. The title is licensed from the Pixar film, so Flik, Hopper and the rest of the cast are recognisable, and the music is taken from the movie soundtrack.' },
      { question: 'How difficult is the Nintendo 64 version?', answer: 'It is rated seven and it treats difficulty as observation rather than execution. Most trouble comes from camera angles and from missing a gadget that would have opened the obvious path.' },
      { question: 'Can I play with someone else on this page?', answer: 'No. The catalogue lists this Nintendo 64 release as a single player game with no online play, so there is no multiplayer mode to join from the browser.' },
    ],
    sources: [
      { label: 'Wikipedia: A Bug\'s Life (video game)', href: 'https://en.wikipedia.org/wiki/A_Bug%27s_Life_(video_game)' },
      { label: 'Upstream catalog: A Bug\'s Life (Nintendo 64)', href: 'https://ggemu.com/en/game/69d19281eb21396d6195974e' },
    ],
  },
  'a-bug-s-life-gb-1998': {
    reviewedAt: '2026-12-21',
    summary: 'A Bug\'s Life for Game Boy is a side-scrolling action platformer built by Tiertex Design Studios in 1999, where the ant Flik fights through the insect world of the Pixar film, gathering berries that serve as both his health and his ammunition.',
    description: [
      'The Game Boy version of A Bug\'s Life is a flat, side-on platform game that fits the handheld\'s small screen by simplifying the film\'s crowded world into short linear stages. Tiertex Design Studios, a British outfit that converted many licensed titles to Nintendo\'s portable machine, built it around quick jumps and simple enemy patterns. Where the console releases offer gadgets and large explorable maps, the handheld keeps only what fits on a screen four times smaller. Flik still carries his seed shooter, and the whole stage design is arranged to support it.',
      'Berries are the resource the game revolves around. They can be eaten to restore Flik after a hit, and they are also the ammunition fired by the seed shooter, so every trip to a berry patch has two competing uses. The shooter can be aimed in several directions, which means a well-timed shot takes down a grasshopper without Flik having to walk into melee range. Hidden rooms tucked into the stages hold extra lives and other bonuses, which reward the player who explores instead of running straight for the exit.',
      'Each stage ends in a boss taken from Hopper\'s gang, and these fights are the hardest part of an otherwise forgiving game because ammunition is at its most limited right when it matters. Earlier levels are mostly about learning the rhythm of the jumps and the timing of the insect enemies, while later stages add thorn beds, spider webs and moving hazards. Waiting for the right gap is usually quicker than charging through a pattern. Because the game is compact, most players finish it in a single sitting, which makes a second run hunting the hidden rooms an obvious next step.',
      'This entry lists A Bug\'s Life for Game Boy as a 1999 release by Tiertex Design Studios, filed under platformer, with a single player, no online play and an English interface. The catalogue carries an age rating of seven for this handheld edition.',
    ],
    howToPlay: [
      'Move Flik left and right with the d-pad and jump with the A button, keeping jumps short where a platform is narrow and long where a gap needs clearing.',
      'Pick up berries as you go and decide at once whether to eat one for health or to hold it back for the seed shooter.',
      'Shoot at grasshoppers and beetles from a distance, aiming the seed shooter up and down so that you never have to stand beside them.',
    ],
    tips: [
      'Save a couple of berries for every boss instead of emptying the supply on the small enemies that come before it.',
      'Walk into the edges of each stage and press up or down against suspicious walls, because the hidden rooms are rarely marked on the screen.',
      'Learn the enemy timing in the first stage rather than rushing the later ones, since the same grasshopper patterns return with quicker movement.',
    ],
    faq: [
      { question: 'Is the Game Boy version playable in a browser here?', answer: 'Yes, this page serves a browser build of the Game Boy edition, so nothing has to be downloaded and no account is required. The site takes no money and does not sell access.' },
      { question: 'How is the Game Boy version different from the console versions?', answer: 'It is side-on and much shorter, with a seed shooter and berry-based health instead of the explorable three-dimensional areas and gadget puzzles that the console games use.' },
      { question: 'Are there enough berries to get through the game?', answer: 'There are enough for a careful player and not many to spare. Because berries double as health and ammunition, the stages punish a player who fires at everything that moves.' },
      { question: 'How long does the handheld game take to finish?', answer: 'It is short by design. The stages are compact and a boss fight closes each one, so a first playthrough usually runs an hour or two at most.' },
      { question: 'Can two players share this page?', answer: 'No. The catalogue lists the Game Boy entry as single player with no online support, so there is no versus mode to switch on from the browser.' },
    ],
    sources: [
      { label: 'Wikipedia: A Bug\'s Life', href: 'https://en.wikipedia.org/wiki/A_Bug%27s_Life' },
      { label: 'Upstream catalog: A Bug\'s Life (Game Boy)', href: 'https://ggemu.com/en/game/69d1993feb21396d61959bdc' },
    ],
  },
  'richman-4-java-2005': {
    reviewedAt: '2026-12-21',
    summary: 'Richman 4 is the digital version of the Chinese property-trading board game, and this 2005 Java edition from SOFTSTAR turns the classic dice-and-rent loop into a compact casual game with item cards, stock trading and fortune events.',
    description: [
      'The Java edition of Richman 4 is the compact member of the series, built to run on a phone or inside a small browser window rather than on a desktop. That constraint shows in the interface, because the board is a tight grid, the menus are shallow and a whole session can be played in a few minutes at a time. SOFTSTAR, the Taiwanese studio behind the Richman series, kept the Chinese interface and the classical styling that gives the game its character. It is a board game about money, though the money is a cartoon prop and the real currency is luck and timing.',
      'A turn starts with a roll of the dice, which decides how far your piece travels around the board. Land on empty land and you may buy it, land on land somebody owns and you pay rent, and land on a special square and a card, a stock swing or one of the fortune deities changes the situation. The cards are what set this edition apart from a plain Monopoly clone, since a stop card holds a rival in place, a robbery card takes money directly and others defend against an attack. Random events keep every turn slightly uncertain, so a well-built estate is still never a guarantee.',
      'The catalogue classifies this release as casual rather than deep strategy, and the play supports that reading. Upgrades, stock purchases and the fortune events all reward quick, opportunistic decisions instead of long planning. A player who tries to plan three turns ahead usually does worse than one who reacts to the dice as they fall. Only one player is listed for this version, so the practical way to test the systems is to play against the computer opponents and watch where the money actually goes.',
      'This entry lists Richman 4 for Java as a 2005 release by SOFTSTAR, filed under casual games, with a single player, no online play and a Simplified Chinese interface. The catalogue marks it as suitable from the age of twelve.',
    ],
    howToPlay: [
      'Press the action button to roll the dice and let your piece move the number of spaces that the roll gives you.',
      'When you land on an unowned plot, buy it before the opponents can, and hold back enough cash to cover the rent you might owe later.',
      'Spend cards and stock on purpose, using the stop and robbery options to break up a rival position instead of letting them collect quietly.',
    ],
    tips: [
      'Buy the cheap land early even when it looks dull, because the rent on it is what pays for the expensive plots further down the board.',
      'Keep a cash reserve rather than buying every piece you land on, since a random event can empty your account without warning.',
      'Watch the fortune and misfortune draws closely, because a single one can move a comfortable player straight down to last place.',
    ],
    faq: [
      { question: 'Does this Richman 4 page run in the browser?', answer: 'Yes, the Java edition is a browser build served by this site. Nothing has to be downloaded and no account is needed, and the site takes no money from you.' },
      { question: 'What do you do in this version of Richman 4?', answer: 'You roll dice, move around the board, buy and upgrade land and collect rent from the computer opponents until they are out of money.' },
      { question: 'Which language is the interface in?', answer: 'The catalogue lists this Java entry as a Simplified Chinese interface, so the menus and the card names appear in that script.' },
      { question: 'Is there online multiplayer here?', answer: 'Not for this release. The catalogue lists one player and no online play, so the opponents are controlled by the game itself.' },
      { question: 'What do the special cards actually do?', answer: 'They bend the rules of a turn. Some stop a rival from moving, some take cash outright and others protect your holdings from an incoming attack.' },
    ],
    sources: [
      { label: 'Softstar official release timeline', href: 'https://www.softstar.com.tw/about/about/about_04-1.aspx' },
      { label: 'Upstream catalog: Richman 4 (Java)', href: 'https://ggemu.com/en/game/6a902b9b407b36a9717cc1a6' },
    ],
  },
  'richman-4-dos-1998': {
    reviewedAt: '2026-12-21',
    summary: 'Richman 4 for DOS is the 1998 desktop release of SOFTSTAR\'s Chinese board game, a turn-based property-trading title with districts of differing value, property upgrades and item cards, where the map only makes sense once the money starts running out.',
    description: [
      'The DOS edition is the release that established the shape of Richman 4, and it shows that in a fuller board than the later handheld and mobile versions use. The map is a stylised city divided into districts of different value, so where you land matters as much as what you land on. The presentation belongs to an era before most people had met a three-dimensional interface, with flat colours, large readable numbers and a board that fills the screen. SOFTSTAR built it as a serious board simulation with a rulebook\'s worth of options, and the Traditional Chinese interface gives it a distinctly 1990s character.',
      'Each turn rolls the dice and moves the piece, and the decision that follows is the whole game. Land on a free property and you buy it, or upgrade one you already hold; land on a rival\'s property and the rent is deducted automatically, which is how a careless turn empties an account. Item cards add the tactical layer, since they can freeze a rival\'s move, take money outright or shield you from an incoming attack. Stock buying sits alongside the property game as a way to turn idle cash into more cash, and that matters far more in the later turns than at the start.',
      'The balance point is cash. Players who spend everything on land early find that a single bad roll leaves them unable to pay rent, while players who hoard never build the portfolio that makes them dangerous. Selling or mortgaging a property is a legitimate way out, and knowing when to do it is the skill the game quietly teaches. The game ends when only one player is still solvent, so the last stretch is a fight to avoid being the first to run out of money.',
      'This entry lists Richman 4 for DOS as a 1998 release by SOFTSTAR, filed under board and strategy, with a single player, no online play and a Traditional Chinese interface. The catalogue gives this particular edition an age rating of seven.',
    ],
    howToPlay: [
      'Press the roll button to cast the dice and move your piece around the city map by the number shown.',
      'After moving, choose whether to buy the property you landed on, upgrade the one you already hold, or use an item card.',
      'Read the map for danger as well as opportunity, because landing in an expensive rival district can cost far more cash than you expected.',
    ],
    tips: [
      'Keep enough money in reserve to survive a landing on a rival\'s developed property, since the rent rises with every upgrade you let them make.',
      'Buy the middle-value districts early, because they are cheap enough to collect on and hard for opponents to ignore.',
      'Sell or mortgage a property rather than going bankrupt when your cash drops low, since a smaller estate still pays rent.',
    ],
    faq: [
      { question: 'Is the DOS version available to play on this site?', answer: 'Yes, the site serves a browser build of the DOS release, so there is no download step. It runs straight from the page and the site takes no money.' },
      { question: 'Why does this Richman 4 page feel different from the other versions?', answer: 'This is the 1998 desktop release with a full city map, property upgrades, item cards and stock trading, and the catalogue files it under board and strategy rather than as a casual title.' },
      { question: 'Is Richman 4 just a copy of Monopoly?', answer: 'It borrows the same buy-and-rent loop but dresses it differently, adding a Chinese interface, fortune and misfortune deities, stock trading and a card set that can attack a rival directly.' },
      { question: 'Which language does the interface use?', answer: 'The catalogue lists this DOS entry with a Traditional Chinese interface, so the board labels and the menus appear in that script.' },
      { question: 'How many people can play this entry?', answer: 'The catalogue lists a single player for this release. The design supports up to four around the table, but the entry itself offers no online play, so the opponents come from the game.' },
    ],
    sources: [
      { label: 'Softstar official release timeline', href: 'https://www.softstar.com.tw/about/about/about_04-1.aspx' },
      { label: 'Upstream catalog: Richman 4 (DOS)', href: 'https://ggemu.com/en/game/6b0cf535181f11adbe186502' },
    ],
  },
  'pow-prisoners-of-war-arcade-1988': {
    reviewedAt: '2026-12-21',
    summary: 'Prisoners of War is SNK\'s 1988 arcade beat \'em up, a two-player military escape in which captured soldiers fight their way out of an enemy camp and take knives and machine guns from the guards they defeat.',
    description: [
      'The arcade version of Prisoners of War is a side-scrolling beat \'em up in the tradition of the military escape games of its era. Two prisoners of war take on the camp that holds them, working through military yards, barracks and interior corridors. The camera scrolls sideways and the fighting is a simple mix of punches, kicks and jump attacks, with no blocking system to speak of. What gives the game its texture is the arms lying around it, because guards carry weapons and those weapons are the prize for beating them.',
      'Enemies arrive from both sides, so the hardest part of the game is not the fighting but the positioning. Standing in the middle of the screen surrounded by soldiers is how runs end early, while holding a corner and letting them walk in is how they survive. A quick strike at an enemy who has crept up behind catches it before it can land a hit, and a jump kick scatters a group that is closing in. Knives are thrown in short arcs, while the machine guns are held forward and fire continuously, which changes the rhythm of a whole area.',
      'Each area ends with a heavier enemy that takes real ammunition to put down, so the guns collected earlier have to be spent carefully. By the second and third areas the screen fills faster and the ammunition counter matters more than the punching. Weapons are never in short supply, but a given stock never lasts long either. The arcade board also has a two-player setup, so two people can take the camp together from the same cabinet.',
      'This entry lists Prisoners of War for Arcade as a 1988 release by SNK, filed under beat \'em up, with two players, online play available and a Japanese interface. The catalogue recommends it from the age of twelve upwards.',
    ],
    howToPlay: [
      'Walk the stage with the joystick and use the punch, kick and jump buttons to clear the soldiers coming at you from the left and the right.',
      'Take out the guards carrying guns first, because a single shot fired from a distance will undo a good run of close fighting.',
      'Pick up the knife and the machine gun dropped by those guards and spend the ammunition carefully, since the bosses at the end of each area eat it quickly.',
    ],
    tips: [
      'Keep to one side of the screen instead of standing in the middle, so that enemies cannot close in from both directions at once.',
      'Use the quick back-attack on anything that sneaks up behind you, because an unguarded guard gets a free hit in otherwise.',
      'Save the machine gun rounds for the heavy enemies at the end of an area rather than spraying them at ordinary soldiers.',
    ],
    faq: [
      { question: 'Can I play Prisoners of War in my browser here?', answer: 'Yes, this page serves a browser build of the arcade version. There is nothing to download and no account to make, and the site takes no money.' },
      { question: 'What are the weapons in the arcade version?', answer: 'Knives and machine guns, and both come from the guards you defeat. The knife is thrown in a short arc, while the machine gun fires straight ahead and eats through ammunition quickly.' },
      { question: 'Can two people play at once?', answer: 'The original arcade cabinet was built for two players side by side, and the catalogue lists this entry with two players and online play, although what any given browser port supports varies.' },
      { question: 'Who is trying to stop the prisoners?', answer: 'The camp soldiers come in numbers large enough to surround you, armed guards shoot from a distance, and a heavier enemy waits at the end of every area.' },
      { question: 'Is the arcade version hard?', answer: 'It is dated but still demanding, mostly because of the crowding and the limited ammunition. Positions matter far more than the individual attacks.' },
    ],
    sources: [
      { label: 'Wikipedia: Prisoners of War (video game)', href: 'https://en.wikipedia.org/wiki/Prisoners_of_War_(video_game)' },
      { label: 'Wikipedia: Super Neo Geo', href: 'https://en.wikipedia.org/wiki/Super_Neo_Geo' },
      { label: 'Upstream catalog: Prisoners of War (Arcade)', href: 'https://ggemu.com/en/game/6a886bac62f102055b592cef' },
    ],
  },
  'prisoners-of-war-nes-1990': {
    reviewedAt: '2026-12-21',
    summary: 'Prisoners of War on Nintendo Famicom is Konami\'s 1988 stealth-and-combat escape game, in which a captured soldier slips out of an enemy prison camp building by building, using keys, found items and patient timing to reach the outside.',
    description: [
      'The Famicom version of Prisoners of War is a different game from the arcade beat \'em up of the same name, and it plays more like a careful escape puzzle than a fight. Konami built it around one soldier who has to work his way out of a guarded camp a screen at a time. The screens are drawn from the side but filled with doors, patrols and hiding places, so the challenge is reading a room before stepping into it. The film and television licence gave the game a clear subject, a prisoner of war camp and the men inside it.',
      'The core mechanic is the guard. Patrols walk fixed routes, and if one sees the player the screen changes from careful to frantic, because a caught soldier is quickly overwhelmed. That is why timing matters more than fighting, since moving while a patrol looks the other way costs nothing and moving while it is looking costs health and progress. Keys found in each area open the doors that lead deeper into the camp, and items scattered around buy a second chance or remove a guard from its route.',
      'Combat exists but it is deliberately blunt. The player can strike a guard down for a moment, yet a fist fight rarely wins a room outright, so the standard solution is to avoid the fight entirely. The layouts get busier as the camp deepens, with more patrols crossing the same paths and less room to wait in. Later rooms also strip away the items, which pushes the player into tighter timing. The closing stage of an area brings a larger enemy that cannot be dodged, and that one does require the fighting.',
      'This entry lists Prisoners of War for Nintendo Famicom as a 1988 release by Konami, filed under action, with a single player, no online play and an English interface. The catalogue rates this edition at seven.',
    ],
    howToPlay: [
      'Move the soldier with the d-pad and check each screen for patrolling guards before you step out of cover.',
      'Pick up keys and items as you explore, because the doors between camp buildings stay locked until you find the key that matches them.',
      'Fight only once a patrol has already spotted you, using the strike to buy a moment in which to slip past and reach the next room.',
    ],
    tips: [
      'Stand still in a corner and let a patrol walk past rather than trying to sneak by it, since the guards follow fixed and learnable routes.',
      'Search the edges of every screen for keys, because a locked door in the middle of the camp usually hides them a short walk away.',
      'Keep an eye on the items you are carrying, since spending them early on the easiest patrols leaves nothing for the end of the area.',
    ],
    faq: [
      { question: 'Is this Prisoners of War entry a browser game?', answer: 'Yes, the site serves a browser build of the Famicom release, so there is no download and no account to create. The site takes no money.' },
      { question: 'How is the Famicom game different from the arcade one?', answer: 'It is single player and built around stealth rather than clearing crowds. There are no armed enemies to disarm, and the goal is to slip past patrols rather than to fight through them.' },
      { question: 'Do the guards really catch you?', answer: 'Yes, and a caught soldier is in trouble quickly because more guards converge on the spot. The safest route is usually the one where you were never spotted at all.' },
      { question: 'What are the keys for?', answer: 'They open the doors that connect the camp buildings. Each area hides one or more of them, and searching a room carefully is faster than looking for a fight.' },
      { question: 'Can I play with another person here?', answer: 'Not on this entry. The catalogue lists the Famicom version as a single player action game with no online play.' },
    ],
    sources: [
      { label: 'Wikipedia: Konami', href: 'https://en.wikipedia.org/wiki/Konami' },
      { label: 'Wikipedia: Nintendo Entertainment System', href: 'https://en.wikipedia.org/wiki/Nintendo_Entertainment_System' },
      { label: 'Upstream catalog: Prisoners of War (Famicom)', href: 'https://ggemu.com/en/game/69ca5ef8b36aa6a7038ef0fb' },
    ],
  },
  'teenage-mutant-ninja-turtles-gba-2003': {
    reviewedAt: '2026-12-21',
    summary: 'Teenage Mutant Ninja Turtles for Game Boy Advance is Konami\'s 2003 side-scrolling action game built on the animated series of the same name, where you pick one of four brothers and fight through Foot Clan ranks with the weapon that suits your reach.',
    description: [
      'The Game Boy Advance build of Teenage Mutant Ninja Turtles arrived in 2003 from Konami, and it follows the four brothers through street and sewer stages while the Foot Clan and their bosses block the way. Each turtle fights with his own weapon, so Leonardo swings a pair of katana blades, Donatello leans on a bo staff, Michelangelo cracks a pair of nunchaku and Raphael uses sai. The choice is not cosmetic, because reach and speed decide how comfortably you clear a crowd of grunts on a small screen.',
      'Levels alternate between flat fighting arenas and short platforming stretches, and crates scattered along the route break open to give the pickups you would otherwise have to risk the arena for. Pizza restores your health bar and a scroll grants a stretch of invincibility when a stage turns punishing. A meter fills as you fight and spends on the characters\' special attacks, so it is worth saving those charges for a tight group of soldiers rather than spending them on the first one you meet.',
      'The 2003 animated series gave the game its look, with coloured bandanas on the brothers and a leaner Foot Clan than in the older Konami brawlers. Bosses turn up more often in this build, and the fights are tuned to a handheld screen where the sprites stay readable even when the crowd around them does not. On a narrow display the same fight fills up much faster than on a television, so a run that looked calm on the console becomes busy here.',
      'This catalogue entry lists Teenage Mutant Ninja Turtles as a 2003 Game Boy Advance release by KONAMI, filed under the Beat \'em up category, built for one player with no online play and an English interface.',
    ],
    howToPlay: [
      'Choose Leonardo, Donatello, Michelangelo or Raphael at the start, and spend the first stage learning how far your weapon reaches and how fast your turtle moves.',
      'Clear each wave of Foot Clan soldiers with jumps and basic attacks, then break open the crates and pick up the pizza and scrolls that keep you alive.',
      'Watch the pattern of every boss before you commit, and strike during its recovery frames while your special meter charges for the attacks you have not used yet.',
    ],
    tips: [
      'Projectile throwers are worth dealing with first, because a rock or a shuriken arriving from off-screen interrupts a combo that took real work to build.',
      'The jump attack clears a crowd faster than standing hits, and it keeps you moving at the moment the ground under you is the worst place to stand.',
      'Health refills are scarce on the later stretches, so treat pizza as a resource you plan around rather than a reward you spend on contact.',
    ],
    faq: [
      { question: 'Which turtle should I pick on the Game Boy Advance version?', answer: 'Pick the brother whose weapon reach matches how far you can hold a group off, remembering that Donatello reaches farthest with the bo staff while Michelangelo moves quickest with the nunchaku.' },
      { question: 'How do the special attacks work in this side-scrolling game?', answer: 'The meter fills while you fight and spends on a heavier attack, so save the charge for a dense group of Foot Clan soldiers instead of tapping it away on the first grunt.' },
      { question: 'What do the pizza and the scroll pickups do?', answer: 'Pizza puts health back on your bar, and a scroll makes you invincible for a short stretch, which is often the only way past a section that has already emptied your health bar.' },
      { question: 'Is this page a download of Teenage Mutant Ninja Turtles?', answer: 'No, this page serves a browser build of the Game Boy Advance game, so nothing has to be downloaded or installed, and the site itself takes no money from anyone who plays it.' },
      { question: 'How many players does this entry support?', answer: 'The catalogue lists a single-player Game Boy Advance title with no online mode, so you work through the Foot Clan on your own rather than against a friend.' },
    ],
    sources: [
      { label: 'Wikipedia: Teenage Mutant Ninja Turtles (2003 video game)', href: 'https://en.wikipedia.org/wiki/Teenage_Mutant_Ninja_Turtles_(2003_video_game)' },
      { label: 'Upstream catalog: Teenage Mutant Ninja Turtles (Game Boy Advance)', href: 'https://ggemu.com/en/game/6a4125f4994a41a9f732ab13' },
    ],
  },
  'teenage-mutant-ninja-turtles-arcade-1989': {
    reviewedAt: '2026-12-21',
    summary: 'Teenage Mutant Ninja Turtles is Konami\'s 1989 arcade brawler, a four-player romp through New York streets and sewers where the brothers clear Foot Clan ranks and fight Shredder to rescue a kidnapped friend.',
    description: [
      'Konami\'s 1989 arcade machine put four players on one screen, and it remains the busiest take on the turtles since the cabinets. You pick one of the brothers and fight along a scrolling stage that folds back on itself, so the view can travel in any direction while the fight moves around it.',
      'Enemies arrive from above and below as well as from straight ahead, which makes the depth of the screen matter more here than in a flat console brawler. Pizza is the healing item, dropped by civilians who flee past the fight, and it sits on the ground long enough for a busy stretch of combat to move away from it.',
      'With four people at the cabinet, the screen fills fast and cooperation decides whether a stage is fun or miserable. Splitting the screen so that two players watch the upper half while the others handle what rises from below is the usual answer. The run ends in the Technodrome, where Shredder waits behind the Foot Clan that has to be cleared first.',
      'This catalogue entry files Teenage Mutant Ninja Turtles as a 1989 arcade release by KONAMI in the Beat \'em up category, for four players, with network play recorded in the catalogue and an English-language interface.',
    ],
    howToPlay: [
      'Choose a turtle and clear the first stretch of street on your own if the cabinet is empty, learning which of the four brothers hits hardest at short range.',
      'Read the screen in two dimensions, since enemies drop in from the top and rise from the bottom, so keep shifting sideways instead of standing in one lane.',
      'Grab pizza whenever a civilian drops it, cover the turtle playing beside you in co-op, and save your jumps for the moment a crowd actually forms.',
    ],
    tips: [
      'A group of Foot Clan soldiers is easier to clear with a jump attack than with standing punches, because the jump covers ground and hits several of them in one motion.',
      'Spread out when a second player joins, since two turtles standing in the same lane get surrounded faster than a single turtle ever does.',
      'Health does not refill between waves, so the pizza lying on the floor matters more than the damage you are trying to land in the next second.',
    ],
    faq: [
      { question: 'Can four people play this arcade turtles game at the same time?', answer: 'The cabinet was built for four players sharing one screen, and the catalogue lists this entry as a four-player game, so the fight gets crowded the moment the second player joins.' },
      { question: 'What happens when a player loses all of their health?', answer: 'That turtle drops out of the run while the stage carries on without him, which is why keeping a partner close matters more than chasing a high score.' },
      { question: 'Does this page let me play the arcade original?', answer: 'This page serves a browser build of the arcade game, so no cabinet, download or emulator install is required, and this site takes no money from the players who use it.' },
      { question: 'How does the arcade version differ from the console brawlers?', answer: 'The arcade board scrolls in every direction and lets four people share one screen, while the console versions scroll sideways and keep the whole fight on a single line.' },
      { question: 'What is the goal of the arcade run?', answer: 'You fight through the Foot Clan strongholds to rescue the kidnapped friend, and the run ends when that rescue succeeds or when the last brother has been beaten.' },
    ],
    sources: [
      { label: 'Wikipedia: Teenage Mutant Ninja Turtles series overview', href: 'https://en.wikipedia.org/wiki/Teenage_Mutant_Ninja_Turtles' },
      { label: 'Upstream catalog: Teenage Mutant Ninja Turtles (Arcade)', href: 'https://ggemu.com/en/game/6999a82c918c0efd7fd0629e' },
    ],
  },
  'crash-bandicoot-flash-2004': {
    reviewedAt: '2026-12-21',
    summary: 'Crash Bandicoot on Flash is a 2004 browser-era platformer from the Naughty Dog catalogue, a side-scrolling spin-through of jungle stages where Crash gathers Wumpa fruit, breaks crates and works his way toward Doctor Neo Cortex.',
    description: [
      'This Flash entry is a browser adaptation of the classic PlayStation platformer, and it trades the three-dimensional routes of the original for a flat side-scrolling run through jungle stages. Crash runs, jumps and spins his way from left to right, with the arrow keys moving him and the spacebar lifting him over pits, spikes and incoming hazards.',
      'Crates are the traffic of these stages, because breaking one with a spin frees whatever is inside, and spinning the wrong crate is the classic way to lose a life. Aku Aku masks grant a short spell of protection, and one hundred Wumpa fruit buys an extra life, so a careful crate route is worth more than a panicked dash to the exit.',
      'Enemy handling is simple in this build, since a spin clears a walker and dropping onto a head defeats anything standing below a ledge. The Flash version keeps the pace brisk and follows the rhythm of the 1996 game, with short stretches and sudden hazards rather than puzzles of its own.',
      'The catalogue records Crash Bandicoot on FLASH as a 2004 release by NAUGHTY DOG, filed under the Platformer category for a single player, with no online play and English as the interface language.',
    ],
    howToPlay: [
      'Start a stage with the arrow keys and the spacebar, and learn the jump arc early, because most of the pits in the jungle stages punish a mistimed press.',
      'Spin crates to clear the path, count the Wumpa fruit as you go, and pick up an Aku Aku mask whenever one turns up in a crowded stretch.',
      'Deal with enemies by spinning into them or jumping on their heads, and check the colour of a crate before you spin it so the wrong one does not cost you the run.',
    ],
    tips: [
      'A mask costs nothing if you collect it early, so take the protection before you reach the section with the tightest jumps.',
      'One hundred fruit is the extra-life mark, so gathering fruit steadily is worth more than a risky dash to the exit with an empty counter.',
      'Spinning into a hazard you meant to jump over costs a life in this build, so keep the spin for crates and for enemies standing directly in your way.',
    ],
    faq: [
      { question: 'Is this Crash Bandicoot game a Flash version of the PlayStation original?', answer: 'It is a Flash adaptation of the classic PlayStation platformer, and the catalogue lists it as a 2004 Flash release from Naughty Dog rather than as a disc or cartridge release.' },
      { question: 'Do I need to install anything before playing this page?', answer: 'This page serves a browser build, so nothing has to be downloaded or installed, and the site takes no money from anyone playing it here.' },
      { question: 'How do I defeat the enemies in the Flash stages?', answer: 'Use the spin attack mapped to the X or Control key to clear them, or jump straight onto their heads, which works against most of the walkers you meet.' },
      { question: 'What do the Aku Aku masks and the Wumpa fruit do?', answer: 'An Aku Aku mask protects you from damage for a short time, while every hundred Wumpa fruit you collect adds a life to your count.' },
      { question: 'Can the crates kill you in this Flash build?', answer: 'Yes, red TNT crates and green nitro crates can end the run, so the colour of a crate decides whether you spin it or walk around it.' },
    ],
    sources: [
      { label: 'Wikipedia: Naughty Dog studio overview', href: 'https://en.wikipedia.org/wiki/Naughty_Dog' },
      { label: 'Upstream catalog: Crash Bandicoot (Flash)', href: 'https://ggemu.com/en/game/6a61ffbcaeb1547220f2fa30' },
    ],
  },
  'crash-bandicoot-ps1-1996': {
    reviewedAt: '2026-12-21',
    summary: 'Crash Bandicoot for PlayStation is Naughty Dog\'s 1996 action platformer, a fully three-dimensional run through jungle and temple stages where Crash spins his way to crates, collects Wumpa fruit and tries to rescue Tawna from Doctor Neo Cortex.',
    description: [
      'Naughty Dog\'s first Crash game moved the series into three dimensions on the PlayStation, and that shift changed the feel of a run from the start. Crash carries no weapon of his own, so crates become tools: he spins them open, and a crate is often a step, a platform or a hiding place rather than a prize.',
      'Wumpa fruit scattered along the routes build toward an extra life at one hundred, and relics tucked into secret areas open the bonus stages where the real rewards sit. The stages follow a fixed order, so a route you have already learned on one life is a route you can run faster on the next.',
      'Bigger hazards replace the small tricks of the earlier games, with chameleons that turn into piranha plants, platforms that drop away under your weight and boss fights that need a pattern rather than a rush. Cortex waits at the end of the run, and Tawna is the reason for the whole trip.',
      'This catalogue entry lists Crash Bandicoot as a 1996 PlayStation 1 release by Naughty Dog in the Platformer category, for one player with no online play and an English interface.',
    ],
    howToPlay: [
      'Move Crash with the analog stick and the directional pad, and use the spin button to smash crates that block a route or hide a relic.',
      'Work through the early stages until the jumps need no thought, because the later stages mix moving platforms and drop-away floors into the same attacks.',
      'Watch for the enemy that lies flat and waits, and count your fruit as you go so that a bad jump costs you one life and not the whole run.',
    ],
    tips: [
      'Crates that look plain often hold a fruit or a secret, and spinning one is cheaper than the seconds you lose trying to walk around it.',
      'A jump that lands late costs a life, so speed up gradually instead of sprinting into sections you have never practised.',
      'The bonus stages hold the extra fruit, and even a run with a poor score still has room if you go back for the routes you skipped.',
    ],
    faq: [
      { question: 'Why does Crash need to smash so many crates?', answer: 'Crash carries no weapon of his own, so the crate is how he moves, how he reaches fruit and how he opens the paths that hold relics and bonus stages.' },
      { question: 'Is this the three-dimensional PlayStation Crash?', answer: 'Yes, this entry covers the 1996 PlayStation game, and unlike the flatter Flash version it uses full three-dimensional stages arranged in a fixed route order.' },
      { question: 'Can I play this Crash Bandicoot without downloading anything?', answer: 'This page serves a browser build of the PlayStation game, so there is no download and no installation step, and the site takes no money from players.' },
      { question: 'What happens when Crash runs out of lives?', answer: 'The run ends and you start again from the first stage, which is why the extra life earned at one hundred Wumpa fruit matters so much.' },
      { question: 'Does the PlayStation version of Crash support online play?', answer: 'No, the catalogue marks this entry as a single-player game with no online mode, so it is an offline run against the stages and the clock.' },
    ],
    sources: [
      { label: 'Wikipedia: Crash Bandicoot (video game)', href: 'https://en.wikipedia.org/wiki/Crash_Bandicoot_(video_game)' },
      { label: 'Upstream catalog: Crash Bandicoot (PlayStation 1)', href: 'https://ggemu.com/en/game/69ccefd0a1f847282b35c168' },
    ],
  },
  'worms-armageddon-n64-1999': {
    reviewedAt: '2026-12-21',
    summary: 'Worms Armageddon on Nintendo 64 is Team17\'s turn-based artillery game, where a squad of worms trades bazookas, grenades and utility gadgets across a destructible landscape and the last team standing wins the round.',
    description: [
      'The Nintendo 64 version of Worms Armageddon arrived in 2000, a year after the original computer release, and it brought the artillery formula to a console with a controller in your hands. Each team of worms takes a turn, one worm at a time, walking and jumping over a landscape that can be blown apart in the same way.',
      'Every shot has an arc, and the wind at the side of the screen bends it, so a bazooka fired at close range can sail over the target entirely. Crates scattered on the ground hold weapons, health and cash, and a crate landing on a worm can crush it outright, which makes the search for supplies part of the fight itself.',
      'Utilities widen the options beyond a straight shot, since the ninja rope moves a worm out of trouble, the jetpack lifts one over a gap and a teleport can pull a survivor out of a corner. Because the terrain is destructible, a grenade against a ledge can open a hole, and a well-placed shot can drop a foe into the water along the edge of the map.',
      'The catalogue files this Worms Armageddon entry as a 2000 Nintendo 64 release by Team17, in the Strategy category, for one player with no online play and an English interface.',
    ],
    howToPlay: [
      'Move the selected worm with the control stick and jump, then open the weapon wheel and pick the tool you want before you commit to a target.',
      'Read the wind gauge and the arc of your shot before firing, and take a crate early on when a bazooka or a health pack lies within reach.',
      'Plan each turn around the turn timer, and when a worm is low on health use a utility such as the ninja rope or a teleport to get it somewhere safe.',
    ],
    tips: [
      'Kill two birds with one shot by firing at a ledge instead of at the worm, because collapsing the terrain can bury a whole group at once.',
      'A worm knocked off the edge lands in the water and dies whatever its health bar claimed, so the border of the map is worth aiming at.',
      'Do not spend every crate on weapons, because the health packs and the cash often decide a round that drags on longer than expected.',
    ],
    faq: [
      { question: 'Is this the Nintendo 64 version of Worms Armageddon?', answer: 'Yes, this entry covers the console release, which the catalogue dates to 2000 and credits to Team17, a year after the original computer game appeared.' },
      { question: 'How do you aim a shot on the Nintendo 64?', answer: 'You move the aim reticle with the control stick, watch how the wind bends the arc of the projectile, and fire when the line points at the target.' },
      { question: 'Does the terrain in this build really break apart?', answer: 'Yes, explosions carve craters and can remove whole ledges, which opens new lines of fire and turns the edge of the map into a hazard of its own.' },
      { question: 'Can I play this without downloading anything?', answer: 'This page serves a browser build of the Nintendo 64 game, so there is nothing to install and no download step, and this site takes no money from anyone who plays a round.' },
      { question: 'Is there online multiplayer in this entry?', answer: 'The catalogue lists it as a single-player game without online play, so the round is fought between your squad and the computer-controlled one.' },
    ],
    sources: [
      { label: 'Wikipedia: Worms Armageddon', href: 'https://en.wikipedia.org/wiki/Worms_Armageddon' },
      { label: 'Upstream catalog: Worms Armageddon (Nintendo 64)', href: 'https://ggemu.com/en/game/69d19292eb21396d619597a2' },
    ],
  },
  'worms-armageddon-dos-1999': {
    reviewedAt: '2026-12-21',
    summary: 'Worms Armageddon for DOS is Team17\'s 1999 turn-based artillery classic, fought with keyboard and mouse across breakable terrain as two squads of worms try to clear each other off the map.',
    description: [
      'This is the original computer release of Worms Armageddon, from 1999, and it is the version that defines how the series plays. One worm from your team moves per turn within a time limit, then you choose a weapon, aim it and fire, while the worms on the other side wait for their turn.',
      'The keyboard and the mouse split the job neatly, since the arrow keys walk a worm around the terrain and Enter makes it jump, while the mouse aims the shot and sets its power. Wind drifts across the sky and pushes every projectile off its straight line, so a bazooka needs either a shorter range or a bigger wind allowance than it appears to.',
      'Because the ground breaks, a shot can take out a ledge under a worm or drop a survivor into the sea, and that is often cheaper than finishing the job with a weapon. The catalogue lists this build under both Strategy and Action, and the action arrives through the explosions rather than through any test of reflexes.',
      'The catalogue records Worms Armageddon on DOS as a 1999 release by TEAM17, filed under the Strategy and Action categories for one player, with no online play and an English interface.',
    ],
    howToPlay: [
      'Select a worm, walk it with the arrow keys and press Enter to jump over a gap or onto a raised ledge.',
      'Aim with the mouse, watch the wind gauge, and fire a bazooka or a grenade where the terrain will do the damage on your behalf.',
      'Open a crate early in the turn for extra weapons or health, and use the ninja rope or a teleport when a worm is cut off in a bad spot.',
    ],
    tips: [
      'The wind changes from turn to turn, so a shot that sailed wide earlier in the round may land if you try the same angle a little later.',
      'Water along the edge of the map kills a worm that falls into it, which is a cheap finish against a target with almost no health left.',
      'Shooting the ground under a group can send a whole cluster down at once, so weigh the terrain before you weigh the health bar.',
    ],
    faq: [
      { question: 'What controls does the DOS version of Worms Armageddon use?', answer: 'The arrow keys move the worm and Enter jumps it, while the mouse aims the shot and fires, with the wind and the turn timer shown on screen.' },
      { question: 'How does the turn structure work in this game?', answer: 'Each turn one of your worms moves and attacks before control passes to the other team, and the round ends once one side has no worms left standing.' },
      { question: 'Can I play Worms Armageddon through this page?', answer: 'This page serves a browser build of the DOS game, so no download and no install are needed, and the site takes no money from anyone playing it.' },
      { question: 'Are the crates scattered over the levels useful?', answer: 'They are, because they carry weapons, health and cash, and a crate that falls on a worm can finish it without a single shot being fired.' },
      { question: 'Does this DOS entry include online multiplayer?', answer: 'No, the catalogue marks it as a single-player entry with no online play, so you face the computer-controlled squad rather than a friend.' },
    ],
    sources: [
      { label: 'Wikipedia: Worms (video game series)', href: 'https://en.wikipedia.org/wiki/Worms_(series)' },
      { label: 'Upstream catalog: Worms Armageddon (DOS)', href: 'https://ggemu.com/en/game/6b073d5c9a769672429d13fb' },
    ],
  },
  'hook-snes-1992': {
    reviewedAt: '2026-12-21',
    summary: 'Hook on the Super Famicom is Sony Imagesoft\'s 1992 side-scrolling action adventure, where Peter Pan works through Neverland with a sword, a jump and a brief flight earned from fairy dust to reach the children Captain Hook has taken.',
    description: [
      'The 1991 Steven Spielberg film Hook was still fresh in 1992, and Sony Imagesoft turned it into a home console quest rather than a straight film conversion. The player takes the role of Peter Pan, who must cross Neverland to recover the children kidnapped by Captain Hook. The tone is that of a family adventure, with bright scenery and cartoonish enemies rather than the darker moments of the movie. Nothing in the rules depends on knowing the film, although the story is what gives the levels their setting.',
      'This is a single-player platform adventure in which Peter Pan starts without his full kit and picks his abilities back up as he advances, which is why early rooms feel restricted and later ones open up. The D-pad moves him, one button jumps and another swings the sword in a short arc that can be aimed upward or downward. Sword timing matters more than sword strength, since most enemies go down in a couple of clean hits. Health and power pickups are scattered through the stages, and taking one is often the difference between finishing a boss room and restarting it.',
      'Fairy dust is the mechanic that separates this version from the arcade release carrying the same title. Once collected, it lets Peter Pan drift through the air for a few seconds, which opens routes that plain jumping cannot reach and gives a way out of a crowded enemy room. The dust is limited and refills only in small amounts, so spending it to avoid a hit often means it is missing later when a gap has to be crossed. Captain Hook and his stout accomplice close out stages, and each one has a pattern that is easier to read once it has been seen a second time.',
      'This catalogue entry describes Hook on the Super Famicom, released in 1992 and developed by Sony Imagesoft. It is filed as an action and adventure title for one player, runs with an English interface, carries an age rating of 7 and is not marked for online play. The arcade version of Hook from the same year is a different game with different rules and is listed separately.',
    ],
    howToPlay: [
      'Move with the directional pad and use the jump button for gaps, ledges and enemies on the ground.',
      'Swing the sword with the attack button, and time the swing so the arc catches a target before it reaches you.',
      'Gather fairy dust as you go and spend it to float over wide gaps or to leave a group of enemies behind.',
    ],
    tips: [
      'Save the fairy dust for the gaps that a jump cannot clear, since the flight lasts only a moment.',
      'Collect every health and power pickup you pass, because the sword alone will not win a boss fight.',
      'Watch an enemy pattern twice before engaging, then attack during the pause rather than during the swing.',
    ],
    faq: [
      { question: 'Is this the Super Famicom version of Hook or the arcade game?', answer: 'It is the Super Famicom version, a single-player platform adventure from Sony Imagesoft, while the arcade Hook from 1992 is a separate two-player title.' },
      { question: 'How do you fly in this game?', answer: 'Fairy dust collected in the stages lets Peter Pan hover for a short time, which is how the higher routes and the escape routes are reached.' },
      { question: 'Can I play Hook online on this site?', answer: 'This entry is not marked for online play, so it is played on this site as a single-player game in the browser.' },
      { question: 'Do I need to download anything to play this page?', answer: 'No, this is a browser build served by this site, so nothing is downloaded, no emulator is installed and the site takes no money from players.' },
      { question: 'Who made the Super Famicom Hook?', answer: 'Sony Imagesoft developed the 1992 Super Famicom release, and the arcade game with the same title was made by IREM the same year.' },
    ],
    sources: [
      { label: 'Wikipedia: Hook (1991 film)', href: 'https://en.wikipedia.org/wiki/Hook_(1991_film)' },
      { label: 'Upstream catalog: Hook (Super Famicom)', href: 'https://ggemu.com/en/game/69cdaaf082fc0d493a9f589e' },
    ],
  },
  'hook-arcade-1992': {
    reviewedAt: '2026-12-21',
    summary: 'Hook is IREM\'s 1992 arcade action title, a two-player side-scrolling brawler where Peter Pan and a companion work through Captain Hook\'s forces with a sword, mixing beat \'em up combat with short platforming passages.',
    description: [
      'The arcade Hook takes the same 1991 movie and trades the story quest for a two-player action board. Up to two players share the cabinet and fight side by side through a series of scrolling stages, with the goal of getting the children back from Captain Hook. Instead of one long adventure there is a run of short fights, each one a mixture of swordplay and platforming. The colourful sprites and large cartoon characters suit the arcade audience of the time as well as the small screen the Super Famicom version had to work with.',
      'Combat is the centre of the design. Peter Pan swings a sword, grabs enemies and throws them, and the second player can help clear the screen when a crowd gathers around. Weapons and health items drop from defeated foes and lie on the floor, and picking them up mid-fight is the difference between holding a line and being pushed back. Learning where the enemies come from and which ones can be thrown is what carries a run of the stages.',
      'The stages mix ground level stretches with short raised paths, so a stage is not only a fight but also a small platforming problem. Bosses appear at the end of the sections, and the tough ones punish a player who stands still in the middle of a crowd. Because the two players share the screen, one of them can hold off a group on the ground while the other collects what has dropped. Coordinated play is not a luxury here; two players who ignore each other lose ground quickly.',
      'This catalogue entry describes the arcade release of Hook, dated 1992 and credited to IREM. It is listed as a platformer and beat \'em up for two players, with an English interface and an age rating of 7. Unlike the Super Famicom entry from the same year, this one is marked as supporting online play on this site. The two Hook entries share a title and a film, but not a designer.',
    ],
    howToPlay: [
      'Walk with the joystick and press the attack button to swing the sword at the pirates closing in around you.',
      'Grab or throw an enemy when you are surrounded, since a thrown body clears space faster than a swing.',
      'Pick up the weapons and food that fall from defeated enemies before moving to the next section.',
    ],
    tips: [
      'Work as a pair: one player holds the crowd while the other sweeps up the dropped items.',
      'Do not stand in the middle of the screen, because enemies attack from both sides without warning.',
      'Learn the pattern of each section before taking on the boss that closes it.',
    ],
    faq: [
      { question: 'How many players does the arcade Hook take?', answer: 'Two players can share the cabinet, and this entry is marked as supporting online play on this site as well.' },
      { question: 'Is this the same game as the Super Famicom Hook?', answer: 'No, they are separate releases of the same film, with the arcade build by IREM built around two-player brawling and the console build around a solo quest.' },
      { question: 'What do I do in the arcade Hook?', answer: 'You fight through scrolling stages as Peter Pan, using the sword and thrown enemies to clear the way towards Captain Hook and the children.' },
      { question: 'Do I need to download the game to play it here?', answer: 'This page runs a browser build served by this site, with no download step, and the site takes no money and sells no part of the game.' },
      { question: 'What are the items on the floor of the stage for?', answer: 'They are weapons and food dropped by defeated enemies, and they are worth collecting because a good sword can shorten a difficult stage.' },
    ],
    sources: [
      { label: 'Wikipedia: Peter Pan', href: 'https://en.wikipedia.org/wiki/Peter_Pan' },
      { label: 'Upstream catalog: Hook (Arcade)', href: 'https://ggemu.com/en/game/6999a680918c0efd7fd0625f' },
    ],
  },
  'alien-vs-predator-jaguar-1994': {
    reviewedAt: '2026-12-21',
    summary: 'Alien vs Predator on the Atari Jaguar is Rebellion\'s 1994 first-person shooter, a single-player game in which you choose a Colonial Marine, an Alien or a Predator and fight a three-way war through dark industrial levels.',
    description: [
      'Rebellion developed Alien vs Predator as a first-person shooter at a time when the Atari Jaguar was short of first-person games, and the choice of viewpoint is what gives it its character. You pick one of three species before a stage begins and stay with that character for the whole run, so the game is really three shooters sharing a set of levels. The Colonial Marine walks the corridors with a shotgun and a motion tracker, the Alien crawls along walls and ceilings, and the Predator stalks its prey with a cloak and a shoulder cannon. The result is one campaign that feels different depending on which character you choose at the start.',
      'Each species has its own resources and its own rules about damage. The Marine carries limited ammunition and heals with medkits, so every shot has to count and every corner is a place to fight from. The Alien regenerates health on its own but has to get close, and it uses the walls and the ceiling to reach places the other two cannot. The Predator cloaks to become nearly invisible, reads the room through a thermal imaging device, can strike from an unseen angle with wrist blades, and the level design leans into these differences with ducts and ledges that only the Alien can use.',
      'The stages are dark, industrial and full of blind corners, which is what makes the motion tracker and thermal vision more than decoration. Enemies are aggressive and rarely arrive one at a time, so conserving ammunition matters more than clearing a room quickly. Learning the layout of the early areas pays off later, because the later ones reuse familiar geometry in worse lighting. Coming out of hiding and landing the first hit is usually the moment a fight is decided.',
      'This catalogue entry describes Alien vs Predator for the Atari Jaguar, released in 1994 and developed by Rebellion Developments. It is catalogued as a shooter for a single player, with an English interface and an age rating of 16. No online play is listed for this entry. The arcade release of the same title from the same year is a different game, made by Capcom and played from the side.',
    ],
    howToPlay: [
      'Choose a species at the start of the campaign, then learn what that character can and cannot do before moving on.',
      'Work through the corridors slowly with the weapon ready, and use the motion tracker or thermal view to check what is around the corner.',
      'Spend ammunition and medkits carefully, because a failed encounter in a dark area can end the run quickly.',
    ],
    tips: [
      'As the Marine, hold a corner and pick enemies off one at a time rather than pushing into open rooms.',
      'As the Alien, travel across the ceiling whenever the path allows it, since the Marine cannot follow you there easily.',
      'As the Predator, cloak while you reposition and save the shoulder cannon for a target that cannot dodge.',
    ],
    faq: [
      { question: 'Do I play as the Marine, the Alien or the Predator?', answer: 'You choose one of the three at the start of the campaign and play it for the whole run, and each species has its own weapons, movement and health rules.' },
      { question: 'Can I play the Jaguar Alien vs Predator online?', answer: 'This entry is not marked for online play, so it runs as a single-player game in the browser on this site.' },
      { question: 'How is this different from the arcade Alien vs Predator?', answer: 'The Jaguar game by Rebellion is a first-person shooter where you play one species, while the 1994 Capcom arcade game is a side-scrolling brawler with two players.' },
      { question: 'Is there anything to download for this page?', answer: 'No, this is a browser build served by this site, so no download or emulator setup is needed, and the site takes no money from players.' },
      { question: 'What kind of game is Alien vs Predator on the Jaguar?', answer: 'It is a first-person shooter from 1994 by Rebellion Developments, rated for players aged 16 and over, and it runs with an English interface.' },
    ],
    sources: [
      { label: 'Wikipedia: Alien vs Predator (video game)', href: 'https://en.wikipedia.org/wiki/Alien_vs._Predator_(video_game)' },
      { label: 'Upstream catalog: Alien vs Predator (Atari Jaguar)', href: 'https://ggemu.com/en/game/69d1873aeb21396d61959255' },
    ],
  },
  'alien-vs-predator-arcade-1994': {
    reviewedAt: '2026-12-21',
    summary: 'Alien vs Predator is Capcom\'s 1994 arcade beat \'em up, a two-player side-scroller in which a Colonial Marine, a Predator or an Alien fights through seven stages of franchise enemies and their bosses.',
    description: [
      'While Rebellion was making the first-person Alien vs Predator for home consoles, Capcom produced an arcade version built on the same three characters and the same films. Two players work through seven stages, each one a horizontal run filled with soldiers, xenomorphs and predators, ending in a boss. The camera stays at the side, so the whole fight is a matter of spacing, timing and crowd control. Colour is used more boldly than in the Jaguar game, and the sprites are drawn large so the silhouettes read from a distance.',
      'The three playable characters are the Colonial Marine, the Predator and the Alien, and they differ in range more than in speed. The Marine fires rifles and shotguns from a distance, the Predator relies on a plasma caster and wrist blades, and the Alien attacks with claws at close range. Each one also has a special move that is triggered by pressing attack and jump together, and that special move costs a slice of health as its price. Using it to clear a tight crowd is worth the cost; using it against a single enemy is a poor trade.',
      'Weapons lying in the stages, including pulse rifles and smart guns, grant temporary firepower and can rescue a character whose health has already been spent on a special. Health does not come back on its own, so a run that burns through specials early tends to arrive at a boss with nothing left to spend. The boss fights are pattern-based and punishing, and recognising the pattern is worth more than any single special move. Two players who cover each other can also handle a boss that one player would have to fight alone.',
      'This catalogue entry describes the arcade release of Alien vs Predator, dated 1994 and developed by Capcom. It is filed as a beat \'em up for two players, with an English interface and an age rating of 16, and it is marked as supporting online play on this site. The Atari Jaguar entry from the same year, made by Rebellion, is a first-person shooter and a separate game.',
    ],
    howToPlay: [
      'Walk left and right along the stage, using the attack button for the basic strike and the jump button for the jump.',
      'Press attack and jump together to unleash the character\'s special move, and remember that it costs part of your health.',
      'Grab the weapons that appear in the stages, such as pulse rifles and smart guns, before the next wave arrives.',
    ],
    tips: [
      'Hold the special move back until several enemies are lined up, since its health cost is only worth it against a crowd.',
      'Pick up a dropped weapon when your own health is low, because borrowed firepower is cheaper than a trip to the continue screen.',
      'Watch the boss pattern for a full round before attacking, and strike in the gap after its attack rather than during it.',
    ],
    faq: [
      { question: 'How many players can play the arcade Alien vs Predator?', answer: 'Two players can play together, and this entry is marked as supporting online play on this site.' },
      { question: 'Is the arcade Alien vs Predator the same as the Jaguar game?', answer: 'No, the Capcom arcade release of 1994 is a side-scrolling brawler, while the Rebellion Jaguar release of the same year is a first-person shooter for one player.' },
      { question: 'How do I use the special moves?', answer: 'Press the attack and jump buttons at the same time, and expect the move to take a portion of your health as its cost.' },
      { question: 'Do I need to install anything to play this on the site?', answer: 'No, this page serves a browser build of the game, there is no download step, and the site takes no money and does not sell access.' },
      { question: 'How many stages are there in this arcade game?', answer: 'There are seven stages, and each one ends with a boss that has to be recognised and survived before the run continues.' },
    ],
    sources: [
      { label: 'Wikipedia: Alien (franchise)', href: 'https://en.wikipedia.org/wiki/Alien_(franchise)' },
      { label: 'Wikipedia: Capcom', href: 'https://en.wikipedia.org/wiki/Capcom' },
      { label: 'Upstream catalog: Alien vs Predator (Arcade)', href: 'https://ggemu.com/en/game/69cf98d09bbc9c2ab2daf41b' },
    ],
  },
  'monopoly-gba-2004': {
    reviewedAt: '2026-12-21',
    summary: 'Monopoly on the Game Boy Advance is the 2004 portable conversion built by Destination Software, a single-player board game that squeezes the property trading, rent and bankruptcy of the cardboard original into a small screen full of menus.',
    description: [
      'The Game Boy Advance brought the property-trading formula of Monopoly to a handheld screen in 2004, and Destination Software handled this conversion. It plays against computer opponents rather than passing cards across a table, and every decision the physical game involves has become a menu choice. The board is seen from above as a compact grid, and the four-sided movement of a token around it is reproduced faithfully. What the small screen cannot show is the physical table itself, so the presentation leans on numbers and short messages instead of props.',
      'A turn begins with a dice roll and a move, and landing on a free property brings up the option to buy it or to let it go. Land on a rival\'s developed space and rent is due, scaled by how many houses stand there. Chance and Community Chest still turn up, as do taxes and the jail cell, so the pattern of a round follows the familiar board. The tension comes from the cash side, because money that goes into property is money that cannot cover a bad landing.',
      'The mid-game is about completing colour groups and then protecting them. A set with houses and a hotel on it is a serious threat, which is exactly why trades matter, and the menus here make an offer or a refusal possible with the computer opponents. Mortgaging a deed is the pressure valve when the money runs out, and it freezes any buildings on that property while the loan is outstanding. Building early and building wide are different strategies, and the sensible one depends on which opponents are still in the game.',
      'This catalogue entry describes Monopoly for the Game Boy Advance, released in 2004 and developed by Destination Software. It is catalogued as a board game for one player, with an English interface, an age rating of 3 and no online play. The Famicom entry for Monopoly in this catalogue is an older conversion from a different developer, with the same rules on different hardware.',
    ],
    howToPlay: [
      'Roll the dice at the start of your turn and move the token the number of spaces shown.',
      'Choose to buy a property when you land on one that is free, or decline and keep your cash for a better group.',
      'Open the management menu to place houses and hotels on a complete colour group, and to trade or mortgage when you need to raise money.',
    ],
    tips: [
      'Buy the cheaper spaces of a group first, because a set only pays once every property in it is yours.',
      'Keep a cash reserve in hand, since rent on a developed group arrives without any warning.',
      'Mortgage a deed rather than lose the game outright, since a frozen property can be unmortgaged later.',
    ],
    faq: [
      { question: 'How do I play Monopoly on the Game Boy Advance?', answer: 'You roll the dice, move the token around the board, buy or decline the property you land on and pay rent to the opponents who own it.' },
      { question: 'Can this version be played online?', answer: 'No, this entry is a single-player board game with no online play listed, so you play against the computer opponents.' },
      { question: 'Is there a download for this page?', answer: 'No, this is a browser build served by this site, so nothing is downloaded and no setup is required, and the site takes no money from players.' },
      { question: 'Can I trade with the computer players?', answer: 'Yes, trades can be proposed and refused through the menus, which is the main way a colour group gets completed or broken up.' },
      { question: 'Who developed this Game Boy Advance version?', answer: 'Destination Software developed the 2004 Game Boy Advance release, and it carries an age rating of 3 with an English interface.' },
    ],
    sources: [
      { label: 'Wikipedia: Game Boy Advance', href: 'https://en.wikipedia.org/wiki/Game_Boy_Advance' },
      { label: 'Upstream catalog: Monopoly (Game Boy Advance)', href: 'https://ggemu.com/en/game/6b22df0bde1fa3e1c45988ce' },
    ],
  },
  'monopoly-nes-1991': {
    reviewedAt: '2026-12-21',
    summary: 'Monopoly on the Famicom is the 1991 console conversion by Sculptured Software, a single-player board game that puts the full property trading of the classic game on the Japanese version of the NES, with menu-driven buying, building and trading.',
    description: [
      'Before the touch screens and the mobile boards came the cartridge, and this 1991 Famicom conversion from Sculptured Software is part of the wave of Monopoly releases that filled the early nineties consoles. It is a plain, workmanlike translation of the cardboard game: a board seen from above, a token, a pair of dice and a stack of computer opponents that play reasonably. The rules are the familiar ones, from Go and Jail to Free Parking and the tax squares. What is missing is the table, which is why the game leans on readable menus rather than animation.',
      'The play is straightforward: roll the dice, move the token, and when you land on an unowned property the game offers a purchase that you can accept or decline, with the declined space going to auction. Landing on a rival\'s space costs rent, and that rent climbs as houses and then a hotel go up on the group. Buildings can only be placed on a set you own completely, which is what makes the early buying decisions worth some thought. Cards are drawn when the token reaches Chance or Community Chest, and they can move you, charge you or send you to jail.',
      'Because there is no physical table, trades have to happen through the interface, and the interface here is slower than the modern handhelds. You pick through menus to name a property, offer it and wait for the computer to answer, so a swap that would take two seconds in person takes a good deal longer here. It also means the computer opponents hold their deeds less visibly than a human player would, which is worth remembering before you trust the board state on screen. Money is the score that matters, and a round ends when only one player is still solvent.',
      'This catalogue entry describes Monopoly for the Famicom, released in 1991 and developed by Sculptured Software. It is listed as a board game for one player, in English, with an age rating of 3 and no online play. The Game Boy Advance entry for the same game in this catalogue is a later conversion from a different developer, with quicker menus.',
    ],
    howToPlay: [
      'Press confirm to roll the dice and move the token the number of spaces the dice show.',
      'When you land on a free property, choose to buy it or to decline and leave it to the auction.',
      'Use the menus to place houses and hotels on a completed colour group and to propose trades to the other players.',
    ],
    tips: [
      'Keep money aside for rent, because the computer opponents will land on your developed group when it hurts most.',
      'Complete a colour group before building, since a house on an unfinished set collects very little.',
      'Expect trades to take some menu work, so start the negotiation early rather than during a busy turn.',
    ],
    faq: [
      { question: 'What version of Monopoly does this page cover?', answer: 'It covers the 1991 Famicom conversion made by Sculptured Software, which uses the same rules as the other Monopoly releases in this catalogue.' },
      { question: 'Can I play this with other people online?', answer: 'No, this entry is listed for one player against computer opponents and carries no online play option.' },
      { question: 'Do I have to download the game to play it?', answer: 'No, this page serves a browser build directly, so there is nothing to install, and the site takes no money and does not charge for access.' },
      { question: 'How does this compare with the Game Boy Advance Monopoly?', answer: 'The Famicom release is the older conversion with slower menus and no touch input, while the Game Boy Advance version by another developer came later with faster, clearer screens.' },
      { question: 'What happens when a player runs short of cash?', answer: 'That player is bankrupted and drops out, and the round carries on until one player still has money, which is the win condition in this conversion.' },
    ],
    sources: [
      { label: 'Wikipedia: Monopoly', href: 'https://en.wikipedia.org/wiki/Monopoly' },
      { label: 'Upstream catalog: Monopoly (Famicom)', href: 'https://ggemu.com/en/game/6b1e56b75edc99b9d64890a5' },
    ],
  },

}

const localizedTaikoEditorial: Partial<Record<Locale, GameEditorial>> = {
  'zh-CN': {
    summary: '太鼓 Web（Taiko Web）是一款浏览器鼓点节奏游戏。选择歌曲和难度，在音符到达判定线时敲击对应按键：红色音符敲鼓面，蓝色音符敲鼓边。',
    description: [
      '本页提供 HTML5 网页版入口，无需安装独立模拟器。实际曲库、难度和控制器选项以加载后的游戏为准，不代表主机版的完整内容。',
      '上游玩法说明列出的键位是 F/J 对应红色音符、D/K 对应蓝色音符。先点击游戏区域使其获得焦点；如果键位不同，请查看游戏内的设置。网站界面语言不会自动改变游戏内的语言。',
    ],
    howToPlay: [
      '点击开始游玩。如果播放器还显示启动按钮，按屏幕提示继续，等待游戏加载，再选择歌曲和适合自己的难度。',
      '红色音符到达判定线时按 F 或 J，蓝色音符到达时按 D 或 K。先用较慢的谱面练习节奏，避免只顾按键而忽略音符颜色。',
      '选曲时，上游说明列出的分类切换快捷键是 Shift + 左右方向键。暂停快捷键为 Escape 或 Q；实际设置以当前播放器为准。',
    ],
    tips: ['没有声音时，先点击游戏区域，再检查播放器静音、浏览器标签页静音和设备音量。', '按键无响应时，确认焦点在游戏内，并查看游戏键位设置。音画不同步时，检查是否有延迟校准选项。'],
    faq: [
      { question: '太鼓 Web 的红色和蓝色音符分别按什么键？', answer: '上游说明列出 F 或 J 为红色鼓面音符，D 或 K 为蓝色鼓边音符。点击游戏区域后再操作，修改过的键位请以游戏设置为准。' },
      { question: '太鼓 Web 需要下载吗？', answer: '本页提供浏览器入口，无需下载独立模拟器。首次启动仍需要加载游戏资源。' },
      { question: '太鼓 Web 没有声音或按键无响应怎么办？', answer: '先点击游戏区域，检查播放器和浏览器是否静音，再查看设备音量与游戏键位设置。如果加载失败，可重新尝试启动；刷新前注意未保存的进度。' },
      { question: '网页版的歌曲和主机版一样吗？', answer: '不能保证。可选歌曲、难度和外接鼓控制器支持取决于当前加载的版本，请查看游戏内的曲库和设置。' },
    ],
    quickStart: {
      title: '太鼓 Web 按键速查',
      intro: '以下键位来自上游玩法说明。先点击游戏区域，实际键位以游戏内设置为准。',
      entries: [
        { label: '红色音符：鼓面', detail: '音符到达判定线时敲击。', keys: 'F / J' },
        { label: '蓝色音符：鼓边', detail: '按颜色选择正确的敲击方式。', keys: 'D / K' },
        { label: '切换歌曲分类', detail: '在选曲界面使用。', keys: 'Shift + ← / →' },
        { label: '暂停', detail: '查看当前游戏设置确认快捷键。', keys: 'Escape / Q' },
      ],
    },
    sources: [{ label: '上游太鼓 Web 玩法说明', href: 'https://ggemu.com/en/game/69a412bab9aa381e667b08cf' }],
  },
  ja: {
    summary: '太鼓ウェブ（Taiko Web）は、ブラウザで遊べるドラムのリズムゲームです。曲と難易度を選び、音符が判定位置に来たら、赤は面、青はふちを叩きます。',
    description: [
      'このページは HTML5 版のブラウザ用入口です。専用エミュレーターのインストールは不要です。収録曲、難易度、コントローラー設定は読み込まれたバージョンによって異なり、家庭用ゲーム機版と同じ内容とは限りません。',
      '配信元の操作ガイドでは、赤い音符は F/J、青い音符は D/K です。ゲーム画面をクリックしてから操作してください。サイトの表示言語を変更しても、ゲーム内の言語が変わるとは限りません。',
    ],
    howToPlay: [
      'プレイボタンを押し、プレイヤーにも開始ボタンが表示された場合は画面の案内に従います。読み込みが終わったら曲と難易度を選びます。',
      '赤い音符が判定位置に来たら F または J、青い音符なら D または K を押します。最初はゆっくりした譜面で、色とタイミングを確認しましょう。',
      '配信元のガイドでは、選曲中のカテゴリ切り替えは Shift + 左右矢印、ポーズは Escape または Q です。現在のキー設定も確認してください。',
    ],
    tips: ['音が出ない場合はゲーム画面をクリックし、プレイヤー、ブラウザのタブ、端末の音量を確認してください。', 'キーが反応しない場合はゲーム画面にフォーカスを合わせ、キー設定を確認します。音と譜面がずれる場合は、タイミング調整があるか確認してください。'],
    faq: [
      { question: '太鼓ウェブの赤・青の音符はどのキーで叩きますか？', answer: '配信元のガイドでは、赤い面の音符は F または J、青いふちの音符は D または K です。ゲーム画面をクリックしてから操作し、変更済みのキー設定がある場合はそちらに従ってください。' },
      { question: '太鼓ウェブはダウンロードが必要ですか？', answer: 'このページからブラウザで起動でき、専用エミュレーターのダウンロードは不要です。初回起動時にはゲームのデータを読み込みます。' },
      { question: '音が出ない、またはキーが反応しない場合は？', answer: 'ゲーム画面をクリックし、ミュート設定、端末の音量、ゲーム内のキー設定を確認してください。読み込みに失敗した場合は起動を再試行できます。再読み込みの前に未保存の進行状況に注意してください。' },
      { question: '収録曲は家庭用ゲーム機版と同じですか？', answer: '同じとは限りません。曲、難易度、外付けの太鼓コントローラーへの対応は、現在のバージョンの曲一覧と設定で確認してください。' },
    ],
    quickStart: {
      title: '太鼓ウェブの操作早見表',
      intro: '配信元の操作ガイドに基づくキーです。ゲーム画面をクリックし、現在の設定も確認してください。',
      entries: [
        { label: '赤い音符：面', detail: '判定位置に来たら叩きます。', keys: 'F / J' },
        { label: '青い音符：ふち', detail: '音符の色に合わせて叩き分けます。', keys: 'D / K' },
        { label: '曲のカテゴリ切り替え', detail: '選曲画面で使用します。', keys: 'Shift + ← / →' },
        { label: 'ポーズ', detail: '現在の設定でショートカットを確認してください。', keys: 'Escape / Q' },
      ],
    },
    sources: [{ label: '配信元の Taiko Web 操作ガイド', href: 'https://ggemu.com/en/game/69a412bab9aa381e667b08cf' }],
  },
}

const chineseDoubleDragonIiEditorial: GameEditorial = {
  summary: '《双截龙 II》是一款横版动作游戏。这个条目对应红白机（NES）版的中文翻译版本，玩法和关卡以家用机版为准。',
  description: [
    '比利和吉米·李一路迎战从两侧靠近的敌人。开局最值得练的是左右攻击：两颗攻击键分别打向不同方向，敌人绕到背后时可以换键回击。',
  ],
  howToPlay: [
    '进入播放器后，先查看键位设置，找到方向键和 NES 的 A、B 键。原版手柄的 A 向右攻击，B 向左攻击，同时按 A 和 B 可以跳跃。浏览器里的实际按键以播放器设置为准。',
    '先找一个落单敌人练习左右攻击。被夹击时，可以沿画面的上下方向移动，拉开距离再出手。遇到跳台前，先在安全位置试一次组合按键。',
  ],
  tips: ['如果播放器提供即时存档，可以先在安全位置测试保存和读取，再开始长时间游玩。'],
  faq: [
    { question: '这里是《双截龙 II》的哪个版本？', answer: '本站条目对应 NES 版的中文翻译版本。街机版和 NES 版的关卡设计有差异。' },
    { question: '敌人跑到身后时该按哪个键？', answer: '看敌人位于角色的哪一侧。原版 NES 手柄的 A 打右侧，B 打左侧。' },
    { question: '手机上怎么跳？', answer: '先确认播放器是否显示 A 和 B 两个触控键，并检查它们能否同时触发。也可以用电脑键盘，按播放器设置里的对应键。' },
  ],
  sources: [{ label: '《双截龙 II》NES 原版操作手册', href: 'https://www.digitpress.com/library/manuals/nes/Double%20Dragon%20II.pdf' }],
}

const chineseThreeKingdomsEditorial: GameEditorial = {
  summary: '三国群英传 2 是以三国时代为背景的策略游戏。本页提供浏览器版本入口：在大地图上管理城池和武将，在战场上指挥部队并使用武将技。',
  description: [
    '原作《三國群英傳 II》由奥汀科技开发，于 1999 年推出，结合城池经营、行军和即时战斗。选择进攻目标时，需要兼顾守城兵力、武将状态和部队配置。',
    '本页使用 HTML5 浏览器版本。页面地址保留了上游目录中的 1998 年标记，但原作二代的发行年份为 1999 年。网页版的制作方、快捷键和存档实现尚未独立确认，请以当前游戏菜单为准。',
  ],
  howToPlay: [
    '点击立即开玩，按播放器提示启动游戏。进入游戏后，先查看己方城池、武将与部队，熟悉当前版本的操作菜单，再选择出征目标。',
    '出征前保留守城部队，避免把主要武将全部调离边境。根据敌方兵力调整出征阵容，在战斗中观察兵种和阵形，再选择武将技的使用时机。',
    '重大行军或攻城前先查看游戏的存档菜单。尝试保存并确认可以读取，再开始长时间游玩；不要假定网页版使用原作的存档路径或快捷键。',
  ],
  tips: ['优先守住重要城池，再逐步扩大势力范围。', '武将技留到能改变战局的时机使用，避免刚开战就全部消耗。', '刷新页面或清理浏览器数据前，先确认当前版本如何保存进度。'],
  faq: [
    { question: '三国群英传 2 可以在线玩吗？', answer: '本页提供浏览器版本入口，可以通过播放器启动。实际操作方式和可用功能以加载后的游戏为准。' },
    { question: '三国群英传 2 网页版怎么操作？', answer: '进入游戏后先查看操作菜单，再管理城池、安排武将出征和指挥战斗。本页尚未核实该 HTML5 版本的具体快捷键，因此不直接套用原版 PC 键位。' },
    { question: '三国群英传 2 网页版怎么存档？', answer: '先查看游戏或播放器的保存、读取菜单，并验证保存后的进度能否恢复。不同浏览器版本的存档实现可能不同，不能保证刷新或清理浏览器数据后仍保留进度。' },
    { question: '三国群英传 2 是 1998 年还是 1999 年发行的？', answer: '二代原作发行于 1999 年，1998 年对应系列第一代。本页地址沿用上游旧标记，展示信息以二代为准。' },
    { question: '网页版和原版 PC 游戏完全一样吗？', answer: '不能保证。浏览器封装可能改变控制、存档和可用功能，请查看当前版本的菜单。' },
  ],
  quickStart: {
    title: '三国群英传 2 新手上手',
    intro: '先熟悉当前浏览器版本的菜单，再安排出征和长时间游玩。',
    entries: [
      { label: '查看势力', detail: '先检查城池、武将和兵力，确定需要防守的边境。' },
      { label: '安排出征', detail: '保留守城力量，再选择进攻目标和部队阵容。' },
      { label: '指挥战斗', detail: '观察敌方部队，在关键时机使用武将技。' },
      { label: '确认存档', detail: '检查保存和读取菜单，确认进度能恢复后再继续。' },
    ],
  },
  sources: [
    { label: '宇峻奥汀系列历史', href: 'https://file.uj.com.tw/PathFile/UJ_Image/PDF/20231114_slides.pdf' },
    { label: '发行商《三國群英傳 2》游戏介绍', href: 'https://store.steampowered.com/app/1437830/?l=tchinese' },
  ],
}

const chineseMurdokuEditorial: GameEditorial = {
  summary: 'Murdoku 是 Manuel Garand 创作的凶案逻辑推理游戏。根据人物线索确定每个人在现场的位置，再找出与受害者独处在同一区域的人。它借用了数独的行列排除思路，但不用填写数字。',
  description: [
    '每个人物必须位于不同的行和列，同时满足案件给出的地点、物品和人物关系线索。先阅读现场图例：房间、地毯和家具可能代表不同区域或可站立位置，不能把所有格子都当成空地。',
    '下面是本站自编的教学示例，不是官方关卡答案：假设小林只能在第 2 行第 1 列或第 2 行第 4 列，而另一条线索已确定小周位于第 5 行第 1 列。第 1 列已经有人，因此小林只能在第 2 行第 4 列。接下来，其他人物也不能再占用第 2 行或第 4 列。',
    '注意区分“相邻”和“同一区域”。官方法庭案件中，beside 指同一区域内上、下、左、右紧挨着的格子，不包含斜对角。“在某个房间里”通常只是缩小范围，仍需结合行列和其他线索继续排除。',
    '判断凶手要看受害者所在区域：完成所有人物的位置后，找出唯一与受害者独处的人，不要只凭距离最近或单独一条线索下结论。官方另提供在线案件与可打印谜题，可通过下方资料链接查看原始规则。',
  ],
  howToPlay: [
    '在电脑上点击本页游玩入口，按播放器提示启动，再在游戏中选择 Start。已核对的版本允许以访客身份继续；未揭晓的案件可能需要先点击揭晓，再点击进入。',
    '先选中人物，再在网格上记录可能的位置。已核对的电脑版本中，短按用于记录候选，按住用于确认位置；操作与菜单文字以当前加载版本的提示为准。',
    '从能直接限定区域或物品的线索开始。每确认一个位置，就排除其他人物在同一行和同一列的候选，再回头检查先前未能确定的线索。',
    '如果出现矛盾，先用 Undo 撤销最近一步，检查是否把候选当成了确认位置，或把斜对角误读成相邻。全部线索都满足后，再判断谁与受害者独处。',
  ],
  tips: [
    '保留多个候选比随意确认一个位置更稳妥。',
    '人物所在区域和具体格子是两层条件，需要同时满足。',
    '放置人物前检查图例，确认该格是否允许站立。',
    '若站内播放器提示仅支持电脑，手机可使用上方官方游玩链接。',
  ],
  quickStart: {
    title: 'Murdoku 新手规则与操作',
    intro: '先记录候选，再确认位置；用行列排除法还原现场，最后判断凶手。以下操作参考已核对的电脑嵌入版本，具体提示以当前游戏为准。',
    entries: [
      { label: '启动案件', detail: '进入播放器后选择 Start，可尝试访客模式。先揭晓案件，再打开现场网格。' },
      { label: '短按与按住', detail: '选中人物后，短按网格用于记录候选，按住用于确认位置；用 Undo 撤销上一步。' },
      { label: '行列排除', detail: '每行、每列只能有一个人。确认一个位置后，排除其他人物在该行和该列的候选。' },
      { label: '相邻的含义', detail: '官方法庭规则中的 beside 是同一区域内上下左右紧邻，不包括斜对角。' },
      { label: '最后找凶手', detail: '先让全部位置满足线索，再检查谁与受害者独处在同一区域。' },
      { label: '手机游玩', detail: '站内版本若限制电脑，请使用页面上的官方游玩链接；切换网站语言不能解除上游设备限制。' },
    ],
  },
  faq: [
    { question: 'Murdoku 和普通数独有什么不同？', answer: 'Murdoku 用人物和现场线索代替数字。每行、每列只能有一个人，最终目标是确定所有位置，并找出与受害者独处在同一区域的人。' },
    { question: 'Murdoku 应该从哪里开始推理？', answer: '先读完人物线索和现场图例，从区域或物品限定最明确的人物开始。记录所有可能格子，确认一个位置后，再排除其他人物所在的同一行和列。' },
    { question: '短按和按住有什么区别？', answer: '已核对的电脑版本中，选中人物后短按格子可记录候选，按住可确认人物位置。若当前版本显示不同提示，请按游戏内说明操作。' },
    { question: 'beside 包括斜对角吗？', answer: '官方法庭案件中不包括。它指同一区域内向上、下、左、右紧挨着的格子，不能跨区域或按斜对角判断。' },
    { question: '怎样确定谁是凶手？', answer: '先完成所有人物的位置并核对全部线索，再检查受害者所在区域。唯一与受害者独处在该区域的人就是凶手，不是简单找距离最近的人。' },
    { question: '为什么手机打不开站内 Murdoku？', answer: '上游嵌入版本可能限制电脑访问。页面提供官方游玩链接供手机玩家尝试；网站语言设置和游戏的设备支持是两回事。' },
    { question: '示例会剧透官方案件吗？', answer: '不会。小林和小周是本站教学示例中的虚构人物，只演示如何排除被占用的列，不对应真实案件答案。' },
  ],
  sources: [
    { label: 'Murdoku 官方法庭案件与规则（PDF）', href: 'https://murdoku.com/pdf/the-courtroom-bw.pdf' },
    { label: '作者 Manuel Garand 的 Murdoku 官网', href: 'https://murdoku.com/?lang=en' },
  ],
}

const chineseAgeOfEmpiresIiEditorial: GameEditorial = {
  reviewedAt: '2026-12-19',
  summary: '帝国时代2（Age of Empires II）是 Ensemble Studios 于 1999 年推出的即时战略游戏。规划村落，采集食物、木材、金币和石头，把文明从黑暗时代推进到帝王时代，最后由仍然站着一方决定胜负。',
  description: [
    '即时战略游戏不会等你。村民在你决定建什么、派去哪里、派谁出村侦察的时候继续干活，每一条指令都要占用你并不充裕的注意力。',
    '四种资源决定每一局。食物维持人口，木材和石头铺开聚落，金币支付高级兵种和开启下一个时代的技术。城镇中心既是经济的中心，也是研究技术的地方，最先被忽略的那座建筑，往往正是拖慢其余一切的起点。',
    '每个时代都会扩兵。步兵顶住战线，弓箭手在后方削弱对手，骑兵用血量换速度，攻城器械负责拆掉挡住早期进攻的城墙。早期侦察比早期军队更值钱，因为知道你位置的人可以袭击你换不起的村民。',
    '本页的目录条目对应 1999 年的 DOS 版，浏览器里运行的是该版本的上游 DOS 封装。条目标记为单人游戏，所以零售原版的联机功能需要你在当前播放器中自行确认，不要当成现成条件。这一作今天的对应版本是《帝国时代2：Definitive Edition》，其中有四十多个文明、三个官方扩展、场景编辑器和在线联机。',
  ],
  howToPlay: [
    '打开播放器后先点击游戏画面，让鼠标输入进入游戏。即时战略游戏靠鼠标驱动，读单位按钮的时候世界不会停下来。',
    '先用好手上的农民。优先采集食物，再转向木材，攒够资源就把农民送进城镇中心研究技术，因为每次研究都会开启下一个时代。',
    '在造第二座军事建筑之前，先派一个侦察单位摸清地图边缘。早点找到对方的金币和石头往往能决定胜负，晚一步通常就来不及了。',
    '只有经济撑得住时才进阶。空着金库冲时代，会输给慢慢攒满资源的对手。',
  ],
  tips: [
    '早期把城镇中心和它下面的农民放在安全位置。一次袭击损失三个农民，代价高过赢下那场战斗的军队。',
    '不要一有钱就盖满房子。人口上限是持续成本，花在房子上的金币就是兵力缺席的金币。',
    '把升时代当成一个决定，而不是时间表。资源已经花光时，这个时代给你的兵种也发挥不了作用。',
  ],
  faq: [
    { question: '帝国时代2 可以在线玩吗？', answer: '可以。本页提供浏览器入口，打开播放器后点击游戏画面就能开始。实际可玩的内容和存档方式以加载后的版本为准。' },
    { question: '帝国时代2 有哪些资源？', answer: '四种：食物、木材、金币和石头。食物供农民吃饭，木材和石头建起聚落，金币购买高级兵种和推进时代的技术。' },
    { question: '帝国时代2 一共有几个时代？', answer: '四个。游戏从黑暗时代一路走到帝王时代，中间要靠城镇中心研究升级才能过去。' },
    { question: '帝国时代2 支持多人联机吗？', answer: '本页对应的目录条目标记为单人游戏，所以浏览器版本没有对外说明联机功能。零售原版支持网络对战，《帝国时代2：Definitive Edition》支持在线联机，打算联机前请先确认当前播放器的菜单。' },
    { question: '这里玩的是《帝国时代2：Definitive Edition》吗？', answer: '不是。本页对应的是 Ensemble Studios 的 1999 年 DOS 版。它的现代对应版本是《帝国时代2：Definitive Edition》，其中有四十多个文明、三个官方扩展、场景编辑器和在线联机。' },
  ],
  sources: [
    { label: 'Steam：帝国时代2 Definitive Edition', href: 'https://store.steampowered.com/app/813780/Age_of_Empires_II_Definitive_Edition/' },
    { label: '微软：帝国时代2 Definitive Edition 官方扩展介绍', href: 'https://www.ageofempires.com/age-of-empires-ii-de-expansions/' },
  ],
}

const traditionalChineseAgeOfEmpiresIiEditorial: GameEditorial = {
  reviewedAt: '2026-12-19',
  summary: '帝國時代2（Age of Empires II）是 Ensemble Studios 於 1999 年推出的即時戰略遊戲。規劃村落，採集食物、木材、金幣和石頭，把文明從黑暗時代推進到帝王時代，最後由仍然站著的一方決定勝負。',
  description: [
    '即時戰略遊戲不會等你。村民在你決定建什麼、派去哪裡、派誰出村偵察的時候繼續幹活，每一條指令都要佔用你並不充裕的注意力。',
    '四種資源決定每一局。食物維持人口，木材和石頭鋪開聚落，金幣支付高級兵種和開啟下一個時代的技術。城鎮中心既是經濟的中心，也是研究技術的地方，最先被忽略的那座建築，往往正是拖慢其餘一切的起點。',
    '每個時代都會擴兵。步兵頂住戰線，弓箭手在後方削弱對手，騎兵用血量換速度，攻城器械負責拆掉擋住早期進攻的城牆。早期偵察比早期軍隊更值錢，因為知道你位置的人可以襲擊你換不起的村民。',
    '本頁的目錄條目對應 1999 年的 DOS 版，瀏覽器裡執行的是該版本的上游 DOS 封裝。條目標記為單人遊戲，所以零售原版的連線功能需要你在目前播放器中自行確認，不要當成現成條件。這一作今天的對應版本是《帝國時代2：Definitive Edition》，其中有四十多個文明、三個官方擴充、場景編輯器和線上連線。',
  ],
  howToPlay: [
    '開啟播放器後先點擊遊戲畫面，讓滑鼠輸入進入遊戲。即時戰略遊戲靠滑鼠驅動，讀取單位按鈕的時候世界不會停下來。',
    '先用好手上的農民。優先採集食物，再轉向木材，攢夠資源就把農民送進城鎮中心研究技術，因為每次研究都會開啟下一個時代。',
    '在蓋第二座軍事建築之前，先派一個偵察單位摸清地圖邊緣。早點找到對方的金幣和石頭往往能決定勝負，晚一步通常就來不及了。',
    '只有經濟撐得住時才進階。空著金庫衝時代，會輸給慢慢攢滿資源的對手。',
  ],
  tips: [
    '早期把城鎮中心和它下面的農民放在安全位置。一次襲擊損失三個農民，代價高過贏下那場戰鬥的軍隊。',
    '不要一有錢就蓋滿房子。人口上限是持續成本，花在房子上的金幣就是兵力缺席的金幣。',
    '把升時代當成一個決定，而不是時間表。資源已經花光時，這個時代給你的兵種也發揮不了作用。',
  ],
  faq: [
    { question: '帝國時代2 可以線上玩嗎？', answer: '可以。本頁提供瀏覽器入口，開啟播放器後點擊遊戲畫面就能開始。實際可玩的內容和存檔方式以載入後的版本為準。' },
    { question: '帝國時代2 有哪些資源？', answer: '四種：食物、木材、金幣和石頭。食物供農民吃飯，木材和石頭建起聚落，金幣購買高級兵種和推進時代的技術。' },
    { question: '帝國時代2 一共有幾個時代？', answer: '四個。遊戲從黑暗時代一路走到帝王時代，中間要靠城鎮中心研究升級才能過去。' },
    { question: '帝國時代2 支援多人連線嗎？', answer: '本頁對應的目錄條目標記為單人遊戲，所以瀏覽器版本沒有對外說明連線功能。零售原版支援網路對戰，《帝國時代2：Definitive Edition》支援線上連線，打算連線前請先確認目前播放器的選單。' },
    { question: '這裡玩的是《帝國時代2：Definitive Edition》嗎？', answer: '不是。本頁對應的是 Ensemble Studios 的 1999 年 DOS 版。它的現代對應版本是《帝國時代2：Definitive Edition》，其中有四十多個文明、三個官方擴充、場景編輯器和線上連線。' },
  ],
  sources: [
    { label: 'Steam：帝國時代2 Definitive Edition', href: 'https://store.steampowered.com/app/813780/Age_of_Empires_II_Definitive_Edition/' },
    { label: '微軟：帝國時代2 Definitive Edition 官方擴充介紹', href: 'https://www.ageofempires.com/age-of-empires-ii-de-expansions/' },
  ],
}

const chinesePlantsVsZombiesHybridEditorial: GameEditorial = {
  reviewedAt: '2026-12-19',
  summary: '《植物大战僵尸杂交版》是一款粉丝制作的《植物大战僵尸》浏览器改编游戏。每一株杂交植物都把两种以上原版植物的能力合在一起，改编版还加入了新的僵尸类型、重新调整过的关卡数值，以及无需安装就能打开的 HTML5 版本。',
  description: [
    '原作的框架很容易说清：PopCap 的《植物大战僵尸》2009 年发售，用豌豆射手、樱桃炸弹和一片草坪挡在僵尸和你家之间。收集阳光，把防御植物种在方格上，挡住每一波进攻。官方发行列表里的《Plants vs. Zombies GOTY Edition》正是这一作，由 PopCap Games 与 Electronic Arts 发行，是一款单人策略游戏。',
    '这个改编版保留了同样的玩法框架，换掉了植物阵容。杂交植物把两种以上原版植物合成一张卡片，所以一张卡可以同时输出和支援。目录条目还列出了新的僵尸类型，以及重新调整过数值的关卡，也就是说每一波的难度不再沿用 2009 年原版的曲线。',
    '目录把这个条目记为 2024 年的 HTML5 作品，制作方是潜艇伟伟迷，分类为策略与休闲，并标记为单人游戏。上游描述本身写明这是粉丝制作的改编版，它确实如此：它不是 PopCap 或 Electronic Arts 的作品，Steam 和 EA 上关于原作的条目也不涵盖它。',
    '目录同时写明游戏语言只有简体中文。无论页面本身用什么语言，游戏界面都保持简体中文，具体怎么启动、按键怎么安排，要以浏览器播放器里加载的版本为准。',
  ],
  howToPlay: [
    '收集阳光。阳光会从天而降，也能由向日葵产出，而每一张杂交植物卡都要用阳光来买。',
    '先选中种子卡片，再点击草坪方格把植物种下去。有些杂交植物可以立即使用，铲子则用来清掉想重新利用的格子。',
    '前期把阳光花在杂交向日葵和便宜的防御杂交植物上。这个改编版的经济节奏，取决于你最先种下哪几种杂交植物。',
    '中期把能打整条路的杂交植物、能减速的杂交植物混着用，墙类杂交植物则用来守住其他植物覆盖的那几条路。',
    '把秒杀和大范围清场的杂交植物留给 Boss 路线，波次变成抢时间的时候再用植物能量。',
  ],
  tips: [
    '阳光决定这一局。买不起的杂交植物只是一张用不了的卡。',
    '开局几分钟不要把阳光花光。前期的杂交植物正是中期那些卡的钱。',
    '秒杀杂交植物留给 Boss 路线。提前用掉不会改变什么，只是让你后面少一张牌。',
  ],
  faq: [
    { question: '这是原版《植物大战僵尸》吗？', answer: '不是。原版是 PopCap 与 EA 的《植物大战僵尸》（2009 年），如今以《Plants vs. Zombies GOTY Edition》发行。本页对应的是加入杂交植物、新僵尸类型和重做关卡数值的粉丝改编版。' },
    { question: '什么是杂交植物？', answer: '把两种以上原版植物的能力合到一张卡上的植物。这正是这个改编版的核心变化：一张卡可以同时输出和支援。' },
    { question: '需要下载吗？', answer: '目录把这个条目记为 HTML5 网页版本，直接在本页的播放器里就能玩。打开播放器，在游戏里开始即可。' },
    { question: '游戏是什么语言的？', answer: '目录写明只有简体中文，所以即使在本站的英文页或繁体中文页上，游戏界面仍然是简体中文。' },
    { question: '《植物大战僵尸 杂交版》支持多人对战吗？', answer: '这个目录条目标记为单人游戏、1 名玩家，所以浏览器版本没有对外说明联机功能。打算和朋友一起玩之前，请先确认当前播放器的菜单。' },
  ],
  sources: [
    { label: 'Steam：Plants vs. Zombies GOTY Edition', href: 'https://store.steampowered.com/app/3590/' },
    { label: 'EA：Plants vs. Zombies 官方页面', href: 'https://www.ea.com/games/plants-vs-zombies' },
    { label: '上游目录：植物大战僵尸杂交版', href: 'https://ggemu.com/en/game/6b2146d5c7fb0ec5f6155c8f' },
  ],
}

const traditionalChinesePlantsVsZombiesHybridEditorial: GameEditorial = {
  reviewedAt: '2026-12-19',
  summary: '《植物大戰殭屍雜交版》是一款粉絲製作的《植物大戰殭屍》瀏覽器改編遊戲。每一株雜交植物都把兩種以上原版植物的能力合在一起，改編版還加入了新的殭屍類型、重新調整過的關卡數值，以及無需安裝就能打開的 HTML5 版本。',
  description: [
    '原作的框架很容易說清：PopCap 的《植物大戰殭屍》2009 年發售，用豌豆射手、櫻桃炸彈和一片草坪擋在殭屍和你家之間。收集陽光，把防禦植物種在方格上，擋住每一波進攻。官方發行列表裡的《Plants vs. Zombies GOTY Edition》正是這一作，由 PopCap Games 與 Electronic Arts 發行，是一款單人策略遊戲。',
    '這個改編版保留了同樣的玩法框架，換掉了植物陣容。雜交植物把兩種以上原版植物合成一張卡片，所以一張卡可以同時輸出和支援。目錄條目還列出了新的殭屍類型，以及重新調整過數值的關卡，也就是說每一波的難度不再沿用 2009 年原版的曲線。',
    '目錄把這個條目記為 2024 年的 HTML5 作品，製作方是潜艇伟伟迷，分類為策略與休閒，並標記為單人遊戲。上游描述本身寫明這是粉絲製作的改編版，它確實如此：它不是 PopCap 或 Electronic Arts 的作品，Steam 和 EA 上關於原作的條目也不涵蓋它。',
    '目錄同時寫明遊戲語言只有簡體中文。無論頁面本身用什麼語言，遊戲介面都保持簡體中文，具體怎麼啟動、按鍵怎麼安排，要以瀏覽器播放器裡載入的版本為準。',
  ],
  howToPlay: [
    '收集陽光。陽光會從天而降，也能由向日葵產出，而每一張雜交植物卡都要用陽光來買。',
    '先選中種子卡片，再點擊草坪方格把植物種下去。有些雜交植物可以立即使用，鏟子則用來清掉想重新利用的格子。',
    '前期把陽光花在雜交向日葵和便宜的防禦雜交植物上。這個改編版的經濟節奏，取決於你最先種下哪幾種雜交植物。',
    '中期把能打整條路的雜交植物、能減速的雜交植物混著用，牆類雜交植物則用來守住其他植物覆蓋的那幾條路。',
    '把秒殺和大範圍清場的雜交植物留給 Boss 路線，波次變成搶時間的時候再用植物能量。',
  ],
  tips: [
    '陽光決定這一局。買不起的雜交植物只是一張用不了的卡。',
    '開局幾分鐘不要把陽光花光。前期的雜交植物正是中期那些卡的錢。',
    '秒殺雜交植物留給 Boss 路線。提前用掉不會改變什麼，只是讓你後面少一張牌。',
  ],
  faq: [
    { question: '這是原版《植物大戰殭屍》嗎？', answer: '不是。原版是 PopCap 與 EA 的《植物大戰殭屍》（2009 年），如今以《Plants vs. Zombies GOTY Edition》發行。本頁對應的是加入雜交植物、新殭屍類型和重做關卡數值的粉絲改編版。' },
    { question: '什麼是雜交植物？', answer: '把兩種以上原版植物的能力合到一張卡上的植物。這正是這個改編版的核心變化：一張卡可以同時輸出和支援。' },
    { question: '需要下載嗎？', answer: '目錄把這個條目記為 HTML5 網頁版本，直接在本頁的播放器裡就能玩。打開播放器，在遊戲裡開始即可。' },
    { question: '遊戲是什麼語言的？', answer: '目錄寫明只有簡體中文，所以即使在本站的英文頁或繁體中文頁上，遊戲介面仍然是簡體中文。' },
    { question: '《植物大戰僵屍 雜交版》支援多人對戰嗎？', answer: '這個目錄條目標記為單人遊戲、1 名玩家，所以瀏覽器版本沒有對外說明連線功能。打算和朋友一起玩之前，請先確認目前播放器的選單。' },
  ],
  sources: [
    { label: 'Steam：Plants vs. Zombies GOTY Edition', href: 'https://store.steampowered.com/app/3590/' },
    { label: 'EA：Plants vs. Zombies 官方頁面', href: 'https://www.ea.com/games/plants-vs-zombies' },
    { label: '上游目錄：植物大战僵尸杂交版', href: 'https://ggemu.com/en/game/6b2146d5c7fb0ec5f6155c8f' },
  ],
}

const chinesePlantsVsZombiesEditorial: GameEditorial = {
  reviewedAt: '2026-12-19',
  summary: '《植物大战僵尸》（Plants vs. Zombies）是 PopCap Games 于 2009 年推出的塔防游戏。收集阳光换取植物，在草坪上种下向日葵、豌豆射手和坚果墙，挡住一波又一波走向你家的僵尸。',
  description: [
    '这一作是塔防玩法的代表作：僵尸沿着固定的路线从右边走来，你在草坪的方格上种植物，把它们挡在房屋之前。目录条目把它记为 2009 年的 HTML5 网页作品，分类为策略与休闲，标记为单人游戏，界面语言只有英语。',
    '阳光是这一局唯一的资源。阳光会从天而降，也能由向日葵产出；你用阳光买下负责输出的豌豆射手，用坚果墙拖延僵尸，最后用樱桃炸弹一次性清掉整片区域。每一种植物都有价格和冷却时间，所以先种什么决定了后面能做什么。',
    '僵尸分路推进，因此每一路都要单独布防：在它要走的那一路种下攻击植物拦住它，或者用防御植物换取时间。后面的波次越来越密，前期的阳光几乎全花在向日葵和便宜的输出植物上，等收入起来才铺得起完整的防线。',
    '零售原版由 PopCap Games 开发、Electronic Arts 发行，如今以《Plants vs. Zombies GOTY Edition》出售，官方介绍里还包含冒险、益智和挑战等模式。上游目录只描述了草坪塔防这一部分，所以这一页讲的是浏览器里能看到的塔防玩法，其他模式以当前播放器的菜单为准。',
  ],
  howToPlay: [
    '收集阳光。点击掉落的阳光，或者先种向日葵让它们持续产出。',
    '在顶部选择植物卡片，再点击草坪方格把它种下去。卡片有冷却时间，刚用过的植物要等一会儿才能再种。',
    '前期把阳光投在向日葵和豌豆射手上。向日葵决定后面的阳光收入，豌豆射手决定你能不能撑过第一波。',
    '每一路都要有输出。僵尸沿着固定路线前进，只在它要走的那一路种豌豆射手才能拦住它，坚果墙用来给别的植物争取时间。',
    '密集的波次靠樱桃炸弹清场。它一次性炸掉整片区域，用在敌人最多的那一波最划算。',
  ],
  tips: [
    '前期不要急着把草坪铺满。先把阳光换成能产阳光的植物，收入起来之后才有钱布防。',
    '坚果墙放在别的植物前面，而不是放在最后一格。它挡住的僵尸越多，后面的植物就有越多时间输出。',
    '樱桃炸弹留到僵尸扎堆的时候用。零散扔出去只是炸掉一只僵尸，成片用才能改变这一波的节奏。',
  ],
  faq: [
    { question: '植物大战僵尸可以在线玩吗？', answer: '可以。本页提供浏览器入口，打开播放器就能在网页里玩，不必下载模拟器。实际可玩的内容以加载后的版本为准。' },
    { question: '植物大战僵尸怎么获得阳光？', answer: '阳光会从天而降，点击即可收集，向日葵则持续产出阳光。前期的阳光几乎都该花在向日葵上，因为后面所有的植物都要用阳光来买。' },
    { question: '游戏里都有哪些植物？', answer: '上游玩法说明点名的有三种：负责输出的豌豆射手、负责拖延的坚果墙，以及一次性清场的樱桃炸弹，向日葵负责产出阳光。更多植物以当前播放器里的种子卡片为准。' },
    { question: '《植物大战僵尸》的界面语言是什么？', answer: '目录写明只有英语，所以即使在本站的中文页上，游戏界面仍然是英文。' },
    { question: '《植物大战僵尸》支持多人对战吗？', answer: '这个目录条目标记为单人游戏、1 名玩家、不支持联网，所以浏览器版本没有对外说明联机功能。零售原版同样是单人游戏，打算和朋友一起玩之前，请先确认当前播放器的菜单。' },
  ],
  sources: [
    { label: 'Steam：Plants vs. Zombies GOTY Edition', href: 'https://store.steampowered.com/app/3590/' },
    { label: 'EA：Plants vs. Zombies 官方页面', href: 'https://www.ea.com/games/plants-vs-zombies' },
    { label: '上游目录：Plants VS Zombies', href: 'https://ggemu.com/en/game/6b16a97147faa39557fd3690' },
  ],
}

const traditionalChinesePlantsVsZombiesEditorial: GameEditorial = {
  reviewedAt: '2026-12-19',
  summary: '《植物大戰殭屍》（Plants vs. Zombies）是 PopCap Games 於 2009 年推出的塔防遊戲。收集陽光換取植物，在草坪上種下向日葵、豌豆射手和堅果牆，擋住一波又一波走向你家的殭屍。',
  description: [
    '這一作是塔防玩法的代表：殭屍沿著固定的路線從右邊走來，你在草坪的方格上種植物，把牠們擋在房屋之前。目錄條目把它記為 2009 年的 HTML5 網頁作品，分類為策略與休閒，標記為單人遊戲，介面語言只有英語。',
    '陽光是這一局唯一的資源。陽光會從天而降，也能由向日葵產出；你用陽光買下負責輸出的豌豆射手，用堅果牆拖延殭屍，最後用櫻桃炸彈一次性清掉整片區域。每一種植物都有價格和冷卻時間，所以先種什麼決定了後面能什麼。',
    '殭屍分路推進，因此每一路都要單獨布防：在牠要走的那一路種下攻擊植物攔住牠，或者用防禦植物換取時間。後面的波次越來越密，前期陽光幾乎全花在向日葵和便宜的輸出植物上，等收入起來才鋪得起完整的防線。',
    '零售原版由 PopCap Games 開發、Electronic Arts 發行，如今以《Plants vs. Zombies GOTY Edition》出售，官方介紹裡還包含冒險、益智和挑戰等模式。上游目錄只描述了草坪塔防這一部分，所以這一頁講的是瀏覽器裡能看到的塔防玩法，其他模式以目前播放器的選單為準。',
  ],
  howToPlay: [
    '收集陽光。點擊掉落的陽光，或者先種向日葵讓牠們持續產出。',
    '在頂部選擇植物卡片，再點擊草坪方格把牠種下去。卡片有冷卻時間，剛用過的植物要等一會兒才能再種。',
    '前期把陽光投在向日葵和豌豆射手上。向日葵決定後面的陽光收入，豌豆射手決定你能不能撐過第一波。',
    '每一路都要有輸出。殭屍沿著固定路線前進，只在牠要走的那一路種豌豆射手才能攔住牠，堅果牆用來給別的植物爭取時間。',
    '密集的波次靠櫻桃炸彈清場。它一次性炸掉整片區域，用在敵人最多的那一波最划算。',
  ],
  tips: [
    '前期不要急著把草坪鋪滿。先把陽光換成能產陽光的植物，收入起來之後才有钱布防。',
    '堅果牆放在別的植物前面，而不是放在最後一格。它擋住的殭屍越多，後面的植物就有越多時間輸出。',
    '櫻桃炸彈留到殭屍紮堆的時候用。零散扔出去只是炸掉一隻殭屍，成片用才能改變這一波的節奏。',
  ],
  faq: [
    { question: '植物大戰殭屍可以在線玩嗎？', answer: '可以。本頁提供瀏覽器入口，打開播放器就能在網頁裡玩，不必下載模擬器。實際可玩的內容以載入後的版本為準。' },
    { question: '植物大戰殭屍怎麼獲得陽光？', answer: '陽光會從天而降，點擊即可收集，向日葵則持續產出陽光。前期的陽光幾乎都該花在向日葵上，因為後面所有的植物都要用陽光來買。' },
    { question: '遊戲裡都有哪些植物？', answer: '上游玩法說明點名的有三種：負責輸出的豌豆射手、負責拖延的堅果牆，以及一次性清場的櫻桃炸彈，向日葵負責產出陽光。更多植物以目前播放器裡的種子卡片為準。' },
    { question: '《植物大戰僵屍》的介面語言是什麼？', answer: '目錄寫明只有英語，所以即使在本站的中文頁上，遊戲介面仍然是英文。' },
    { question: '《植物大戰僵屍》支援多人對戰嗎？', answer: '這個目錄條目標記為單人遊戲、1 名玩家、不支援連線，所以瀏覽器版本沒有對外說明連線功能。零售原版同樣是單人遊戲，打算和朋友一起玩之前，請先確認目前播放器的選單。' },
  ],
  sources: [
    { label: 'Steam：Plants vs. Zombies GOTY Edition', href: 'https://store.steampowered.com/app/3590/' },
    { label: 'EA：Plants vs. Zombies 官方頁面', href: 'https://www.ea.com/games/plants-vs-zombies' },
    { label: '上游目錄：Plants VS Zombies', href: 'https://ggemu.com/en/game/6b16a97147faa39557fd3690' },
  ],
}

const chineseKartRiderEditorial: GameEditorial = {
  reviewedAt: '2026-12-19',
  summary: '《跑跑卡丁车》（KartRider）是 2026 年上架的浏览器卡丁车竞速游戏。卡通角色在彩色赛道上飞驰，靠漂移过弯和道具抢占名次，目录条目把它记为 4 人、支持联网的 HTML5 网页作品。',
  description: [
    '这类游戏的核心是漂移：按住漂移键转向，在弯道末端松手，车子就会得到一段加速。赛道上还散布着道具箱，捡到之后按情况给出导弹或护盾之类的攻防道具，所以每一圈的胜负既看走线，也看道具出手的时机。',
    '目录条目把它记为 2026 年的 HTML5 网页作品，分类为竞速与儿童向，界面语言只有简体中文，最多 4 人游玩并标记支持联网。原版《跑跑卡丁车》原本是在线多人竞速游戏，这个网页版本把核心竞速体验搬进了浏览器，所以实际能匹配到多少人以当前播放器为准。',
    '操作上，方向键或屏幕上的虚拟按键负责转向、加速和刹车，漂移通常也绑在同一个按键上。刚开始时先把加速、刹车和漂移都试一遍，确认输入有响应再冲第一个弯，否则很容易在起跑阶段就冲出赛道。',
    '目录还把这一条目标记为仅支持电脑端，所以手机上看不到内嵌播放器是正常的，想在手机上游玩需要前往官方页面。这一页提供的是网页入口和玩法说明，实际能玩到的内容以加载后的版本为准。',
  ],
  howToPlay: [
    '打开页面后先确认输入：方向键或屏幕按钮负责转向、加速和刹车，漂移键通常是同一个按键的长按。',
    '起步后先直线加速，在第一个弯前按住漂移键转入弯道，出弯的一刻松手触发加速。',
    '漂移的时间越长，蓄到的加速越多，但转过头的弯道会直接把速度优势抵消掉，所以入弯点比漂移时长更重要。',
    '路过赛道上的道具箱就吃掉，导弹用来追前面的车，护盾用来挡住别人的攻击，道具不必留着不用。',
    '名次靠圈数和冲线顺序决定，被道具打中掉速的代价往往比少一个道具更大，所以留意前车什么时候会拿到箱子。',
  ],
  tips: [
    '漂移要在入弯前按住，出弯时才松手。中途松开加速就没了，弯心乱打方向更容易冲出赛道。',
    '道具不要见箱就抢。前方有人时留一个护盾，比多一个导弹更能保住名次。',
    '跑第一圈先把线路和按键练熟，等名次稳下来再去抢道具盒。',
  ],
  faq: [
    { question: '跑跑卡丁车可以在线玩吗？', answer: '可以。本页提供浏览器入口，打开播放器就能在网页里玩。目录把它记为支持联网的 HTML5 网页作品，实际能匹配到多少位玩家以当前播放器为准。' },
    { question: '跑跑卡丁车怎么漂移加速？', answer: '按住漂移键同时转向进入弯道，在出弯的瞬间松开，车子就会得到一段加速。漂移蓄得越久加速越强，但转过头的弯道会把优势抵消掉。' },
    { question: '跑跑卡丁车有哪些道具？', answer: '上游玩法说明点名的有导弹和护盾两种：导弹用来攻击前面的车，护盾用来挡住别人的攻击。更多道具以当前赛道里的道具箱为准。' },
    { question: '可以用手机玩吗？', answer: '目录把这一条目标记为仅支持电脑端，所以本站不给手机提供内嵌播放器，手机用户请前往官方页面。' },
    { question: '《跑跑卡丁车》的界面语言是什么？', answer: '目录写明界面语言只有简体中文，所以无论在本站的哪种语言页上，游戏界面都是简体中文。' },
  ],
  sources: [
    { label: 'Wikipedia：KartRider', href: 'https://en.wikipedia.org/wiki/KartRider' },
    { label: '上游目录：跑跑卡丁车', href: 'https://ggemu.com/en/game/6b1217733102acf7afa2355d' },
  ],
}

const traditionalChineseKartRiderEditorial: GameEditorial = {
  reviewedAt: '2026-12-19',
  summary: '《跑跑卡丁車》（KartRider）是 2026 年上架的瀏覽器卡丁車競速遊戲。卡通角色在彩色賽道上飛馳，靠漂移過彎和道具搶佔名次，目錄條目把它記為 4 人、支援連線的 HTML5 網頁作品。',
  description: [
    '這類遊戲的核心是漂移：按住漂移鍵轉向，在彎道末端鬆手，車子就會得到一段加速。賽道上還散佈著道具箱，撿到之後按情況給出飛彈或護盾之類的攻防道具，所以每一圈的勝負既看走線，也看道具出手的時機。',
    '目錄條目把它記為 2026 年的 HTML5 網頁作品，分類為競速與兒童向，介面語言只有簡體中文，最多 4 人遊玩並標記支援連線。原版《跑跑卡丁車》原本是在線多人競速遊戲，這個網頁版本把核心競速體驗搬進了瀏覽器，所以實際能配對到多少人以目前播放器為準。',
    '操作上，方向鍵或螢幕上的虛擬按鍵負責轉向、加速和煞車，漂移通常也綁在同一個按鍵上。剛開始時先把加速、煞車和漂移都試一遍，確認輸入有反應再衝第一個彎，否則很容易在起跑階段就衝出賽道。',
    '目錄還把這一條目標記為僅支援電腦端，所以手機上看不到內嵌播放器是正常的，想在手機上游玩需要前往官方頁面。這一頁提供的是網頁入口和玩法說明，實際能玩到的內容以載入後的版本為準。',
  ],
  howToPlay: [
    '打開頁面後先確認輸入：方向鍵或螢幕按鈕負責轉向、加速和煞車，漂移鍵通常是同一個按鍵的長按。',
    '起步後先直線加速，在第一個彎前按住漂移鍵轉入彎道，出彎的一刻鬆手觸發加速。',
    '漂移的時間越長，蓄到的加速越多，但轉過頭的彎道會直接把速度優勢抵消掉，所以入彎點比漂移時長更重要。',
    '路過賽道上的道具箱就吃掉，飛彈用來追前面的車，護盾用來擋住別人的攻擊，道具不必留著不用。',
    '名次靠圈數和衝線順序決定，被道具打中掉速的代價往往比少一個道具更大，所以留意前車什麼時候會拿到箱子。',
  ],
  tips: [
    '漂移要在入彎前按住，出彎時才鬆手。中途鬆開加速就沒了，彎心亂打方向更容易衝出賽道。',
    '道具不要見箱就搶。前方有人時留一個護盾，比多一個飛彈更能保住名次。',
    '跑第一圈先把線路和按鍵練熟，等名次穩下來再去搶道具盒。',
  ],
  faq: [
    { question: '跑跑卡丁車可以在線玩嗎？', answer: '可以。本頁提供瀏覽器入口，打開播放器就能在網頁裡玩。目錄把它記為支援連線的 HTML5 網頁作品，實際能配對到多少位玩家以目前播放器為準。' },
    { question: '跑跑卡丁車怎麼漂移加速？', answer: '按住漂移鍵同時轉向進入彎道，在出彎的瞬間鬆開，車子就會得到一段加速。漂移蓄得越久加速越強，但轉過頭的彎道會把優勢抵消掉。' },
    { question: '跑跑卡丁車有哪些道具？', answer: '上游玩法說明點名的有飛彈和護盾兩種：飛彈用來攻擊前面的車，護盾用來擋住別人的攻擊。更多道具以目前賽道裡的道具箱為準。' },
    { question: '可以用手機玩嗎？', answer: '目錄把這一條目標記為僅支援電腦端，所以本站不給手機提供內嵌播放器，手機玩家請前往官方頁面。' },
    { question: '《跑跑卡丁車》的介面語言是什麼？', answer: '目錄寫明介面語言只有簡體中文，所以無論在本站的哪種語言頁上，遊戲介面都是簡體中文。' },
  ],
  sources: [
    { label: 'Wikipedia：KartRider', href: 'https://en.wikipedia.org/wiki/KartRider' },
    { label: '上游目錄：跑跑卡丁车', href: 'https://ggemu.com/en/game/6b1217733102acf7afa2355d' },
  ],
}

const chineseTarzanEditorial: GameEditorial = {
  reviewedAt: '2026-12-19',
  summary: '《泰山闯天关2》是鈊象（IGS）1998 年的街机投注游戏，走的是老派水果机的路子。选好符号下注，开奖由随机数决定，命中特定组合才有机会拿到倍率或进入奖励小游戏。',
  description: [
    '上游对这一条目的描述很直接：这是一款街机式的博彩游戏，靠运气而不是技巧。台湾九十年代末的街边游戏厅里常见这种机器，界面是一排符号和彩灯，玩家用面板上的按键选线或选中某个图标下注，然后按下开始让灯号轮转。',
    '每一轮的结果由随机数生成器决定，屏幕上的图案并不代表玩家的操作有多好。下注之后能拿到的倍率取决于随机出的组合，特定的连线或图案还能触发奖励小游戏，这是这类机器唯一的正向反馈。',
    '目录条目把它记为 1998 年的作品，分类为博彩类，界面语言有简体中文和繁体中文，标记为单人、不支持联网，建议年龄为 12 岁。它现在以 HTML5 网页版的形式收录在本站，所以浏览器里也能打开，但玩法和街机上的原机一样，结果不由玩家控制。',
    '这一页提供的是网页入口和玩法说明，不提供任何投注资金或货币功能，也不承诺任何收益。目录把它归在博彩分类，读者应当清楚它的性质：结果由随机数决定，长期投入的期望为负。请以了解玩法和怀旧为目的，不要把它当成可以赚钱的方式。',
  ],
  howToPlay: [
    '先确认自己的理解：这是一款按下注和随机开奖来结算的街机游戏，没有技巧可以提高中奖率。',
    '用面板按键选择要押的符号或投注线，看清楚每个选项对应的倍率再决定下注。',
    '按下开始让灯号轮转，最后停在哪个图案就按哪个图案结算，倍率按屏幕上的赔率表计算。',
    '命中特定组合会进入奖励小游戏，那是这类机器回报最高的部分，通常伴随灯效和音效。',
    '结算后先看剩余分数再决定下一轮；分数是这台机器唯一的进度，输到零就结束本轮游戏。',
  ],
  tips: [
    '先用很小的注去摸清各个符号出现的频率，不要一上来就押大注。',
    '倍率高的选项出现得更少，把大部分分数压在倍率低、出现更频繁的选项上更稳。',
    '赢到的分数先落袋再继续，别把全部身家押在一次奖励游戏上。',
  ],
  faq: [
    { question: '泰山闯天关2可以在线玩吗？', answer: '可以。这是一款浏览器里的街机投注游戏，打开页面中的播放器就能开始，不必安装模拟器。目录把它记为单人、不支持联网的 HTML5 网页作品，中奖结果由随机数决定。' },
    { question: '泰山闯天关2是赌博游戏吗？', answer: '上游把它描述为街机式的博彩游戏，结果由随机数生成器决定，玩家只能选择下注的符号和赔付倍率，没有可以练习的技巧。' },
    { question: '这个游戏支持多人吗？', answer: '目录标记为单人游戏、1 名玩家、不支持联网，所以它没有联机对战玩法。' },
    { question: '玩这个游戏需要付费吗？', answer: '本站提供的是网页入口，游戏内的分数只是游戏内的虚拟计数，本页不提供任何投注、充值或提现功能。' },
    { question: '《泰山闯天关2》的界面语言是什么？', answer: '目录写明这一条目的界面同时提供简体中文和繁体中文。' },
  ],
  sources: [
    { label: 'Wikipedia：International Game System', href: 'https://en.wikipedia.org/wiki/International_Game_System' },
    { label: '上游目录：泰山闯天关2', href: 'https://ggemu.com/en/game/6aacbc27806bdbb48ec33379' },
  ],
}

const traditionalChineseTarzanEditorial: GameEditorial = {
  reviewedAt: '2026-12-19',
  summary: '《泰山闖天關2》是鈊象（IGS）1998 年的街機投注遊戲，走的是老派水果機的路子。選好符號下注，開獎由隨機數決定，命中特定組合才有機會拿到倍率或進入獎勵小遊戲。',
  description: [
    '上游對這一條目的描述很直接：這是一款街機式的博彩遊戲，靠運氣而不是技巧。台灣九十年代末的街邊遊戲廳裡常見這種機器，介面是一排符號和彩燈，玩家用面板上的按鍵選線或選中某個圖示下注，然後按下開始讓燈號輪轉。',
    '每一輪的結果由隨機數生成器決定，螢幕上的圖案並不代表玩家的操作有多好。下注之後能拿到的倍率取決於隨機出的組合，特定的連線或圖案還能觸發獎勵小遊戲，這是這類機器唯一的正向回饋。',
    '目錄條目把它記為 1998 年的作品，分類為博彩類，介面語言有簡體中文和繁體中文，標記為單人、不支援連線，建議年齡為 12 歲。它現在以 HTML5 網頁版的形式收錄在本站，所以瀏覽器裡也能打開，但玩法和街機上的原機一樣，結果不由玩家控制。',
    '這一頁提供的是網頁入口和玩法說明，不提供任何投注資金或貨幣功能，也不承諾任何收益。目錄把它歸在博彩分類，讀者應當清楚它的性質：結果由隨機數決定，長期投入的期望為負。請以了解玩法和懷舊為目的，不要把它當成可以賺錢的方式。',
  ],
  howToPlay: [
    '先確認自己的理解：這是一款按下注和隨機開獎來結算的街機遊戲，沒有技巧可以提高中獎率。',
    '用面板按鍵選擇要押的符號或投注線，看清楚每個選項對應的倍率再決定下注。',
    '按下開始讓燈號輪轉，最後停在哪個圖案就按哪個圖案結算，倍率按螢幕上的賠率表計算。',
    '命中特定組合會進入獎勵小遊戲，那是這類機器回報最高的部分，通常伴隨燈效和音效。',
    '結算後先看剩餘分數再決定下一輪；分數是這台機器唯一的進度，輸到零就結束本輪遊戲。',
  ],
  tips: [
    '先用很小的注去摸清各個符號出現的頻率，不要一上來就押大注。',
    '倍率高的選項出現得更少，把大部分分數壓在倍率低、出現更頻繁的選項上更穩。',
    '贏到的分數先落袋再繼續，別把全部身家押在一次獎勵遊戲上。',
  ],
  faq: [
    { question: '泰山闖天關2可以在線玩嗎？', answer: '可以。這是瀏覽器裡的街機投注遊戲，開啟頁面中的播放器就能開始，不必安裝模擬器。目錄把它記為單人、不支援連線的 HTML5 網頁作品，中獎結果由隨機數決定。' },
    { question: '泰山闖天關2是賭博遊戲嗎？', answer: '上游把它描述為街機式的博彩遊戲，結果由隨機數生成器決定，玩家只能選擇下注的符號和賠付倍率，沒有可以練習的技巧。' },
    { question: '這個遊戲支援多人嗎？', answer: '目錄標記為單人遊戲、1 名玩家、不支援連線，所以它沒有連機對戰玩法。' },
    { question: '玩這個遊戲需要付費嗎？', answer: '本站提供的是網頁入口，遊戲內的分數只是遊戲內的虛擬計數，本頁不提供任何投注、充值或提現功能。' },
    { question: '《泰山闖天關2》的介面語言是什麼？', answer: '目錄寫明這一條目的介面同時提供簡體中文和繁體中文。' },
  ],
  sources: [
    { label: 'Wikipedia：International Game System', href: 'https://en.wikipedia.org/wiki/International_Game_System' },
    { label: '上游目錄：泰山闯天关2', href: 'https://ggemu.com/en/game/6aacbc27806bdbb48ec33379' },
  ],
}

const chineseDenshiKibanEditorial: GameEditorial = {
  reviewedAt: '2026-12-19',
  summary: '《电子基盘》（Mahjong Denshi Kiban）是日本厂商日商（Nichibutsu）的街机麻将游戏，也是最早把两人对局做成独立机台形式的作品之一。网页版沿用日本立直麻将的规则：凑齐四组面子加一对雀牌即可和牌。',
  description: [
    '这一作在街机麻将的历史上有明确的位置：上游把它称为最早普及了一人一机对局机台的作品之一。传统麻将桌需要四个人围坐，而《电子基盘》把对手换成了机器，于是两三个人随时能开一局，这也是它当年能在游戏厅里长期运转的原因。',
    '规则是完整的日本立直麻将：手牌十四张，由四组面子加一对雀牌组成和牌型，可以吃、碰、杠，也可以在听牌时宣言立直。得分高低不看牌的大小，而看牌型的役，役越稀有、越复杂，得分越高。',
    '上游还提到这一作带有特殊机制：某些时候会出现换牌之类的道具，甚至可以偷看对手的手牌。这部分和标准立直麻将的规则不同，玩家在网页版里遇到时以画面提示为准，不要把标准麻将的常识直接套上去。',
    '目录条目把它记为 HTML5 网页作品，分类为博彩类，界面语言有简体中文和繁体中文，标记为单人游戏，建议年龄 12 岁。需要留意的是，条目地址写的是 1981 年，而上游记录的发行年份字段填的是 1993 年，开始之前建议先看标题画面确认版本。',
  ],
  howToPlay: [
    '开局先确认自己的目标：和牌拿到分数，同时避免喂牌（舍出对手要的牌）让对方直接和牌。',
    '出牌前先看副露区：已经亮出的牌会暴露对手的牌型，打鸣牌或碰牌之前要想清楚是否会喂牌。',
    '摸牌之后先整理手牌，把孤张的中张和风牌优先打掉，留下连搭得上的搭子，牌型越宽越容易听牌。',
    '听牌后考虑立直：立直能让对家的听牌范围变窄、倍数提高，但立直后不能改牌，风险也一起变高。',
    '遇到上游提到的换牌或道具提示时，按画面给出的选项操作，它不属于标准立直麻将的规则。',
  ],
  tips: [
    '牌型宽度优先：先保搭子再组对子，能听的面子越多，越不容易被对手抢先和牌。',
    '立直前先确认副露：这一局副露越多，危险牌越少，立直的收益也越明显。',
    '别为了凑役去碰一两张的搭子，很多牌型看着诱人，实际会把听牌范围缩到一两张。',
  ],
  faq: [
    { question: '电子基盘可以在线玩吗？', answer: '可以。页面中的播放器直接运行这款日式麻将网页版，不用另外下载模拟器。目录把它记为单人、不支持联网的 HTML5 网页作品，对局情况以加载后的牌桌为准。' },
    { question: '电子基盘怎么和牌？', answer: '手牌凑齐四组面子加一对雀牌就是和牌型，可以吃、碰、杠，听牌时可以宣言立直。' },
    { question: '电子基盘和普通麻将有什么不同？', answer: '它把四人麻将改成一人对机器的对局机台形式，玩的是完整的日本立直麻将规则，另外还带有换牌之类的特殊机制。' },
    { question: '目录里的年份是哪一个？', answer: '条目地址写的是 1981 年，上游记录的发行年份字段填的是 1993 年，两处对不上，进入游戏后可以先看标题画面确认。' },
    { question: '《电子基盘》的界面语言是什么？', answer: '上游记录写明这一款同时提供简体中文和繁体中文界面。' },
  ],
  sources: [
    { label: 'Wikipedia：Nichibutsu', href: 'https://en.wikipedia.org/wiki/Nichibutsu' },
    { label: 'Wikipedia：Mahjong', href: 'https://en.wikipedia.org/wiki/Mahjong' },
    { label: '上游目录：电子基盘', href: 'https://ggemu.com/en/game/6aaccc97806bdbb48ec4231a' },
  ],
}

const traditionalChineseDenshiKibanEditorial: GameEditorial = {
  reviewedAt: '2026-12-19',
  summary: '《電子基盤》（Mahjong Denshi Kiban）是日本廠商日商（Nichibutsu）的街機麻將遊戲，也是最早把兩人對局做成獨立機台形式的作品之一。網頁版沿用日本立直麻將的規則：湊齊四組面子加一對雀牌即可和牌。',
  description: [
    '這一手在街機麻將的歷史上有明確的位置：上游把它稱為最早普及了一人一機對局機台的作品之一。傳統麻將桌需要四個人圍坐，而《電子基盤》把對手換成了機器，於是兩三個人隨時能開一局，這也是它當年能在遊戲廳裡長期運轉的原因。',
    '規則是完整的日本立直麻將：手牌十四張，由四組面子加一對雀牌組成和牌型，可以吃、碰、槓，也可以在聽牌時宣言立直。得分高低不看牌的大小，而看牌型的役，役越稀有、越複雜，得分越高。',
    '上游還提到這一手帶有特殊機制：某些時候會出現換牌之類的道具，甚至可以偷看對手的手牌。這部分和標準立直麻將的規則不同，玩家在網頁版裡遇到時以畫面提示為準，不要把標準麻將的常識直接套上去。',
    '目錄條目把它記為 HTML5 網頁作品，分類為博彩類，介面語言有簡體中文和繁體中文，標記為單人遊戲，建議年齡 12 歲。需要留意的是，條目地址寫的是 1981 年，而上游記錄的發行年份欄位填的是 1993 年，開始之前建議先看標題畫面確認版本。',
  ],
  howToPlay: [
    '開局先確認自己的目標：和牌拿到分數，同時避免餵牌（捨出對手要的牌）讓對方直接和牌。',
    '出牌前先看副露區：已經亮出的牌會暴露對手的牌型，打鳴牌或碰牌之前要想清楚是否會餵牌。',
    '摸牌之後先整理手牌，把孤張的中張和風牌優先打掉，留下連搭得上的搭子，牌型越寬越容易聽牌。',
    '聽牌後考慮立直：立直能讓對家的聽牌範圍變窄、倍數提高，但立直後不能改牌，風險也一起變高。',
    '遇到上游提到的換牌或道具提示時，按畫面給出的選項操作，它不屬於標準立直麻將的規則。',
  ],
  tips: [
    '牌型寬度優先：先保搭子再組對子，能聽的面子越多，越不容易被對手搶先和牌。',
    '立直前先確認副露：這一局副露越多，危險牌越少，立直的收益也越明顯。',
    '別為了湊役去碰一兩張的搭子，很多牌型看著誘人，實際會把聽牌範圍縮到一兩張。',
  ],
  faq: [
    { question: '電子基盤可以在線玩嗎？', answer: '可以。頁面中的播放器直接執行這款日式麻將網頁版，不用另外下載模擬器。目錄把它記為單人、不支援連線的 HTML5 網頁作品，對局情況以載入後的牌桌為準。' },
    { question: '電子基盤怎麼和牌？', answer: '手牌湊齊四組面子加一對雀牌就是和牌型，可以吃、碰、槓，聽牌時可以宣言立直。' },
    { question: '電子基盤和普通麻將有什麼不同？', answer: '它把四人麻將改成一人對機器的對局機台形式，玩的是完整的日本立直麻將規則，另外還帶有換牌之類的特殊機制。' },
    { question: '目錄裡的年份是哪一個？', answer: '條目地址寫的是 1981 年，上游記錄的發行年份欄位填的是 1993 年，兩處對不上，進入遊戲後可以先看標題畫面確認。' },
    { question: '《電子基盤》的介面語言是什麼？', answer: '上游記錄寫明這一款同時提供簡體中文和繁體中文介面。' },
  ],
  sources: [
    { label: 'Wikipedia：Nichibutsu', href: 'https://en.wikipedia.org/wiki/Nichibutsu' },
    { label: 'Wikipedia：Mahjong', href: 'https://en.wikipedia.org/wiki/Mahjong' },
    { label: '上游目錄：电子基盘', href: 'https://ggemu.com/en/game/6aaccc97806bdbb48ec4231a' },
  ],
}

const chineseXinJianXiaQingYuanEditorial: GameEditorial = {
  reviewedAt: '2026-12-19',
  summary: '《新剑侠情缘》是西山居（Seasun Games）2001 年的武侠动作角色扮演游戏，主角独孤剑在宋代的中国闯荡。探索城镇与野外、与 NPC 对话接任务，在地图上实时挥剑战斗，同时管理血瓶和装备。',
  description: [
    '它是国产武侠动作角色扮演的代表作之一：故事放在宋代，主角独孤剑一路向北，卷入门派纷争和国事动荡。游戏的重心在江湖，所以地图上除了战斗区域，还有城镇、门派和可以对话的人物，任务推进往往要先找人、再动身。',
    '战斗是实时的，在地图上直接挥剑和使用武学技能，没有回合制的思考时间。敌人会围上来，所以站位和走位和招式同样重要；中期遇到围攻时，靠位移拉开距离、抓住空档放技能，比正面硬拼更稳。',
    '背包里的东西分三类：血瓶负责续航，装备负责强度，任务道具负责推进剧情。血瓶放在快捷栏上，遇到危险时才来得及按出来；武器则要常常回城升级，否则越往后打不动。',
    '目录条目把它记为 2001 年的 HTML5 网页作品，分类为冒险与角色扮演，界面语言有简体中文和繁体中文，标记为单人游戏，建议年龄 12 岁。这一页提供的是网页入口和玩法说明，实际的关卡内容与存档方式以当前播放器为准。',
  ],
  howToPlay: [
    '先在城镇里接任务，和 NPC 对话推进剧情，顺路把初始任务做完升级，属性上来后面才打得动后面的怪。',
    '学会基础连招再出门。先在城外练熟普通攻击和一到两个技能，出手时机比按键频率更重要。',
    '进图前把血瓶放到快捷栏，路上随时补血；被打断的连招往往比少打一拳致命得多。',
    '回城就升级武器和装备，攻击力的差距在后面的守卫和头目战里会被放大。',
    '进入头目战或剧情关键点之前先存档，这一页的网页版是否支持存档以播放器的提示为准。',
  ],
  tips: [
    '前期别急着挑战头目，把村子和城镇的支线做完，装备和等级自然就跟上了。',
    '被围住时先走位拉开，别在包围圈里硬用技能，血瓶比技能更早按下去。',
    '技能不要一次交完，留一个控制或位移留给突发情况，敌人往往在你用完技能时才真正开始输出。',
  ],
  faq: [
    { question: '新剑侠情缘可以在线玩吗？', answer: '可以。新剑侠情缘以网页版形式运行，打开浏览器播放器就能开始，不用下载模拟器。目录把它记为单人、不支持联网的 HTML5 网页作品，能否存档要看当前的播放器是否提供。' },
    { question: '新剑侠情缘讲的是什么故事？', answer: '故事背景是宋代，主角是独孤剑，一路上闯荡江湖、卷入门派冲突和国事动荡。' },
    { question: '新剑侠情缘是回合制吗？', answer: '不是。战斗在地图上实时进行，挥剑和武学技能都要按时机放，走位节奏和招式一样重要。' },
    { question: '怎么练级比较快？', answer: '先把城镇和初始村子的任务做完，顺路收集装备并回城升级，前期把属性拉起来再往外走。' },
    { question: '网页版能存档吗？', answer: '这一页使用的是浏览器播放器，进度保存方式以播放器提供的说明为准，长篇推进前建议先测试一次保存和读取。' },
  ],
  sources: [
    { label: 'Wikipedia：Kingsoft', href: 'https://en.wikipedia.org/wiki/Kingsoft' },
    { label: '上游目录：新剑侠情缘', href: 'https://ggemu.com/en/game/6a9a38bf6a525ad57e409ca4' },
  ],
}

const traditionalChineseXinJianXiaQingYuanEditorial: GameEditorial = {
  reviewedAt: '2026-12-19',
  summary: '《新劍俠情緣》是西山居（Seasun Games）2001 年的武俠動作角色扮演遊戲，主角獨孤劍在宋代的中國闖蕩。探索城鎮與野外、與 NPC 對話接任務，在地圖上實時揮劍戰鬥，同時管理血瓶和裝備。',
  description: [
    '它是國產武俠動作角色扮演的代表作之一：故事放在宋代，主角獨孤劍一路向北，捲入門派紛爭和國事動盪。遊戲的重心在江湖，所以地圖上除了戰鬥區域，還有城鎮、門派和可以對話的人物，任務推進往往要先找人、再動身。',
    '戰鬥是實時的，在地圖上直接揮劍和使用武學技能，沒有回合制的思考時間。敵人會圍上來，所以站位和走位和招式同樣重要；中期遇到圍攻時，靠位移拉開距離、抓緊空檔放技能，比正面硬拼更穩。',
    '背包裡的東西分三類：血瓶負責續航，裝備負責強度，任務道具負責推進劇情。血瓶放在快捷列上，遇到危險時才來得及按出來；武器則要常常回城升級，否則越往後打不動。',
    '目錄條目把它記為 2001 年的 HTML5 網頁作品，分類為冒險與角色扮演，介面語言有簡體中文和繁體中文，標記為單人遊戲，建議年齡 12 歲。這一頁提供的是網頁入口和玩法說明，實際的關卡內容與存檔方式以目前播放器為準。',
  ],
  howToPlay: [
    '先在城鎮裡接任務，和 NPC 對話推進劇情，順路把初始任務做完升級，屬性上來後面才打得動後面的怪。',
    '學會基礎連招再出門。先在城外練熟普通攻擊和一到兩個技能，出手時機比按鍵頻率更重要。',
    '進圖前把血瓶放到快捷列，路上隨時補血；被打斷的連招往往比少打一拳致命得多。',
    '回城就升級武器和裝備，攻擊力的差距在後面的守衛和頭目戰裡會被放大。',
    '進入頭目戰或劇情關鍵點之前先存檔，這一頁的網頁版是否支援存檔以播放器的提示為準。',
  ],
  tips: [
    '前期別急著挑戰頭目，把村莊和城鎮的支線做完，裝備和等級自然就跟上了。',
    '被圍住時先走位拉開，別在包圍圈裡硬用技能，血瓶比技能更早按下去。',
    '技能不要一次交完，留一個控制或位移留給突發狀況，敵人往往在你用完技能時才真正開始輸出。',
  ],
  faq: [
    { question: '新劍俠情緣可以在線玩嗎？', answer: '可以。新劍俠情緣以網頁版形式執行，開啟瀏覽器播放器就能開始，不必下載模擬器。目錄把它記為單人、不支援連線的 HTML5 網頁作品，能否存檔要看目前的播放器是否提供。' },
    { question: '新劍俠情緣講的是什麼故事？', answer: '故事背景是宋代，主角是獨孤劍，一路上闖蕩江湖、捲入門派衝突和國事動盪。' },
    { question: '新劍俠情緣是回合制嗎？', answer: '不是。戰鬥在地圖上實時進行，揮劍和武學技能都要按時機放，走位節奏和招式一樣重要。' },
    { question: '怎麼練級比較快？', answer: '先把城鎮和初始村莊的任務做完，順路收集裝備並回城升級，前期把屬性拉起來再往外走。' },
    { question: '網頁版能存檔嗎？', answer: '這一頁使用的是瀏覽器播放器，進度儲存方式以播放器提供的說明為準，長篇推進前建議先測試一次儲存和讀取。' },
  ],
  sources: [
    { label: 'Wikipedia：Kingsoft', href: 'https://en.wikipedia.org/wiki/Kingsoft' },
    { label: '上游目錄：新剑侠情缘', href: 'https://ggemu.com/en/game/6a9a38bf6a525ad57e409ca4' },
  ],
}

const chineseJianXiaQingYuan2Editorial: GameEditorial = {
  reviewedAt: '2026-12-19',
  summary: '《剑侠情缘 - 贰》是西山居（Seasun Games）2000 年的武侠动作角色扮演游戏，主角南宫飞云。俯视角的江湖地图上实时挥剑，用内功心法压制对手，边打边采集药材维持血量和内力。',
  description: [
    '它是《新剑侠情缘》的前作，时间更早一年，故事讲的是少年南宫飞云的成长。地图用俯视角铺开，城镇和野外各有各的打法：城镇里找人接任务、触发剧情，野外里清怪和采集。',
    '战斗同样在地图上直接发生：近距离挥剑是基本手段，内功心法是拉开差距的关键，不同属性的心法对不同敌人效果不一样。敌人招式重、范围大，硬接一下往往要掉一大截血，所以走位和边打边退更重要。',
    '血量和内力是两套消耗。采集到的药材可以补状态，快捷栏上放上回复道具，被压制的时候先吃药再找机会反打，比急着输出更划算。',
    '目录条目把它记为 2000 年的 HTML5 网页作品，分类为冒险与角色扮演，界面语言有简体中文和繁体中文，标记为单人游戏，建议年龄 12 岁。这一页讲的是浏览器里能看到的玩法，剧情细节和存档方式以当前播放器为准。',
  ],
  howToPlay: [
    '在城镇里和 NPC 对话，接下主线与支线任务，顺路熟悉地图上的传送点和道具位置。',
    '出门前先练熟普通攻击的节奏，挥剑的时机比连按更快更能减少无效伤害。',
    '用快捷栏吃药，血量和内力分开算，内力见底时心法放不出来，先退开补状态。',
    '遇到范围大的重招式就拉开距离再回身，不要站在原地硬吃伤害。',
    '推进到剧情和头目战之前先存档，浏览器播放器的保存方式以页面提示为准。',
  ],
  tips: [
    '按属性挑心法，同一套心法打不同属性的敌人，效率差得很远。',
    '边打边退比站桩输出省血，尤其是重招敌人的面前，退两步再回身常常更安全。',
    '别忽略采集，药材在关键时刻就是一条命，空着背包进图等于少了一条命。',
  ],
  faq: [
    { question: '剑侠情缘 - 贰可以在线玩吗？', answer: '可以。剑侠情缘 - 贰的网页版在页面的播放器里直接运行，不用另外下载客户端。目录把它记为单人、不支持联网的 HTML5 网页作品，江湖地图的进度能否保存取决于播放器提供的功能。' },
    { question: '剑侠情缘 - 贰和新剑侠情缘有什么区别？', answer: '《剑侠情缘 - 贰》更早一年，主角是南宫飞云；页面上的《新剑侠情缘》主角是独孤剑，故事背景同为宋代。' },
    { question: '游戏里的心法是什么？', answer: '心法就是内功招式，属于强力输出手段，不同属性的心法对不同敌人效果不同，配合血瓶一起用才稳。' },
    { question: '战斗是回合制吗？', answer: '不是。战斗直接在地图上实时进行，近战挥剑、心法和吃药都要按时机。' },
    { question: '《剑侠情缘 - 贰》的界面语言是什么？', answer: '目录把这一条目的界面语言写成简体中文和繁体中文两种。' },
  ],
  sources: [
    { label: 'Wikipedia：Kingsoft', href: 'https://en.wikipedia.org/wiki/Kingsoft' },
    { label: '上游目录：剑侠情缘 - 贰', href: 'https://ggemu.com/en/game/6a9a388c6a525ad57e4099d1' },
  ],
}

const traditionalChineseJianXiaQingYuan2Editorial: GameEditorial = {
  reviewedAt: '2026-12-19',
  summary: '《劍俠情緣 - 貳》是西山居（Seasun Games）2000 年的武俠動作角色扮演遊戲，主角南宮飛雲。俯視角的江湖地圖上實時揮劍，用內功心法壓制對手，邊打邊採集藥材維持血量和內力。',
  description: [
    '它是《新劍俠情緣》的前作，時間更早一年，故事講的是少年南宮飛雲的成長。地圖用俯視角鋪開，城鎮和野外各有各的打法：城鎮裡找人接任務、觸發劇情，野外裡清怪和採集。',
    '戰鬥同樣在地圖上直接發生：近距離揮劍是基本手段，內功心法是拉開差距的關鍵，不同屬性的心法對不同敵人效果不一樣。敵人招式重、範圍大，硬接一下往往要掉一大截血，所以走位和邊打邊退更重要。',
    '血量和內力是兩套消耗。採集到的藥材可以補狀態，快捷列上放上回復道具，被壓制的時候先吃藥再找機會反打，比急著輸出更划算。',
    '目錄條目把它記為 2000 年的 HTML5 網頁作品，分類為冒險與角色扮演，介面語言有簡體中文和繁體中文，標記為單人遊戲，建議年齡 12 歲。這一頁講的是瀏覽器裡能看到的玩法，劇情細節和存檔方式以目前播放器為準。',
  ],
  howToPlay: [
    '在城鎮裡和 NPC 對話，接下主線與支線任務，順路熟悉地圖上的傳送點和道具位置。',
    '出門前先練熟普通攻擊的節奏，揮劍的時機比連按更快更能減少無效傷害。',
    '用快捷列吃藥，血量和內力分開算，內力見底時心法放不出來，先退開補狀態。',
    '遇到範圍大的重招式就拉開距離再回身，不要站在原地硬吃傷害。',
    '推進到劇情和頭目戰之前先存檔，瀏覽器播放器的儲存方式以頁面提示為準。',
  ],
  tips: [
    '按屬性挑心法，同一套心法打不同屬性的敵人，效率差得很遠。',
    '邊打邊退比站樁輸出省血，尤其是重招敵人的面前，退兩步再回身常常更安全。',
    '別忽略採集，藥材在關鍵時刻就是一條命，空著背包進圖等於少了一條命。',
  ],
  faq: [
    { question: '劍俠情緣 - 貳可以在線玩嗎？', answer: '可以。劍俠情緣 - 貳的網頁版在頁面的播放器裡直接執行，不用另外下載客戶端。目錄把它記為單人、不支援連線的 HTML5 網頁作品，江湖地圖的進度能否保存取決於播放器提供的功能。' },
    { question: '劍俠情緣 - 貳和新劍俠情緣有什麼區別？', answer: '《劍俠情緣 - 貳》更早一年，主角是南宮飛雲；頁面上的《新劍俠情緣》主角是獨孤劍，故事背景同為宋代。' },
    { question: '遊戲裡的心法是什麼？', answer: '心法就是內功招式，屬於強力輸出手段，不同屬性的心法對不同敵人效果不同，配合血瓶一起用才穩。' },
    { question: '戰鬥是回合制嗎？', answer: '不是。戰鬥直接在地圖上實時進行，近戰揮劍、心法和吃藥都要按時機。' },
    { question: '《劍俠情緣 - 貳》的介面語言是什麼？', answer: '目錄把這一條目的介面語言寫成簡體中文和繁體中文兩種。' },
  ],
  sources: [
    { label: 'Wikipedia：Kingsoft', href: 'https://en.wikipedia.org/wiki/Kingsoft' },
    { label: '上游目錄：剑侠情缘 - 贰', href: 'https://ggemu.com/en/game/6a9a388c6a525ad57e4099d1' },
  ],
}

const chineseDouDiZhuEditorial: GameEditorial = {
  reviewedAt: '2026-12-19',
  summary: '《超级斗地主》是 2007 年的三人斗地主网页游戏，一副 54 张牌，三名玩家中一人当地主、另外两人当农民。开局先叫地主，地主拿到底牌，目标是率先把手牌出完。',
  description: [
    '斗地主的规则大家都熟：一副 54 张牌含大小王，三人成局，一人当地主，另外两人合作。每局开始先比手牌叫地主，地主因此多拿三张底牌，这三张牌决定了这一局能不能打。',
    '牌型是这一游戏的骨架：单张、对子、三张、顺子、连对、飞机，以及炸弹。牌型必须一样才能接，后手出的牌要比先手大或一样大，除了炸弹和王炸压一切之外。',
    '作为农民时，两个人的牌其实是拼在一起的。某一手牌两家都接不住，就等于把回合让给了地主，所以要算牌，也要在必要时替队友顶一手，别只顾自己出得爽。',
    '目录条目把它记为 2007 年的 HTML5 网页作品，分类为博彩类，界面语言有简体中文和繁体中文，标记为单人游戏，建议年龄 12 岁。上游还提到它带有排位和虚拟货币机制，那是游戏内的排行与点数，本站不提供任何充值或提现。',
  ],
  howToPlay: [
    '开局看牌再叫地主。手牌整齐、牌多的人当地主对两家的压制更强，但地主也要一个人对付两副牌。',
    '地主拿到三张底牌后先把它们理进自己的牌型里，多出来的牌往往是一手顺子或对子。',
    '出牌时记住自己是地主还是农民：农民要配合队友，谁手里牌多谁先走，队友能把一手牌顺畅接走就别抢。',
    '炸弹和火箭留着压关键的一手，尤其在对方快出完牌的时候，一个炸弹能直接把局面翻过来。',
    '出牌前先数一数对手还剩多少张牌，他只剩一两张时，你手里的对子和顺子都要留着防一手。',
  ],
  tips: [
    '叫地主不要只看牌多，手里有没有炸弹、有没有大的顺子更关键。',
    '当农民少接一手没有意义的牌，让队友顺利走牌比自己多出一手更重要。',
    '炸弹不要开局就丢，它最值钱的时刻是对手快要走完的时候。',
  ],
  faq: [
    { question: '超级斗地主可以在线玩吗？', answer: '可以。超级斗地主就是浏览器里运行的网页游戏，打开播放器即可开始，不必安装模拟器。目录把它记为单人、不支持联网的 HTML5 网页作品，同桌对战要靠自己开多个窗口轮流操作。' },
    { question: '超级斗地主几个人玩？', answer: '三人成局，一名地主加两名农民。目录把这一条目标记为单人游戏，网页版可能由电脑充当另外两名玩家。' },
    { question: '炸弹怎么用？', answer: '炸弹压任何普通牌型，火箭压一切，但炸弹数量有限，最好留到对手快要出完牌的时候再用。' },
    { question: '有排位和金币吗？', answer: '上游提到游戏带有排位和虚拟货币机制，那是游戏内部的排行与点数，本站不提供任何充值或提现。' },
    { question: '《超级斗地主》的界面语言是什么？', answer: '这一条目录记录给出的界面语言是简体中文和繁体中文两种。' },
  ],
  sources: [
    { label: 'Wikipedia：Dou Dizhu', href: 'https://en.wikipedia.org/wiki/Dou_Dizhu' },
    { label: '上游目录：超级斗地主', href: 'https://ggemu.com/en/game/6aad6889a27576390300e8a0' },
  ],
}

const traditionalChineseDouDiZhuEditorial: GameEditorial = {
  reviewedAt: '2026-12-19',
  summary: '《超級斗地主》是 2007 年的三人斗地主網頁遊戲，一副 54 張牌，三名玩家中一人當地主、另外兩人當農民。開局先叫地主，地主拿到底牌，目標是率先把手牌出完。',
  description: [
    '斗地主的規則大家都熟：一副 54 張牌含大小王，三人成局，一人當地主，另外兩人合作。每局開始先比手牌叫地主，地主因此多拿三張底牌，這三張牌決定了這一章能不能打。',
    '牌型是這一遊戲的骨架：單張、對子、三張、順子、連對、飛機，以及炸彈。牌型必須一樣才能接，後手出的牌要比先手大或一樣大，除了炸彈和王炸壓一切之外。',
    '作為農民時，兩個人的牌其實是拼在一起的。某一手牌兩家都接不住，就等於把回合讓給了地主，所以要算牌，也要在必要時替隊友頂一手，別只顧自己出得爽。',
    '目錄條目把它記為 2007 年的 HTML5 網頁作品，分類為博彩類，介面語言有簡體中文和繁體中文，標記為單人遊戲，建議年齡 12 歲。上游還提到它帶有排位和虛擬貨幣機制，那是遊戲內的排行與點數，本站不提供任何充值或提現。',
  ],
  howToPlay: [
    '開局看牌再叫地主。手牌整齊、牌多的人當地主對兩家的壓制更強，但地主也要一個人對付兩副牌。',
    '地主拿到三張底牌後先把它們理進自己的牌型裡，多出來的牌往往是一手順子或對子。',
    '出牌時記住自己是地主還是農民：農民要配合隊友，誰手裡牌多誰先走，隊友能把一手牌順暢接走就別搶。',
    '炸彈和火箭留著壓關鍵的一手，尤其在對方快出完牌的時候，一個炸彈能直接把局面翻過來。',
    '出牌前先數一數對手還剩多少張牌，他只剩一兩張時，你手裡的對子和順子都要留著防一手。',
  ],
  tips: [
    '叫地主不要只看牌多，手裡有沒有炸彈、有沒有大的順子更關鍵。',
    '當農民少接一手沒有意義的牌，讓隊友順利走牌比自己多出一手更重要。',
    '炸彈不要開局就丟，它最值錢的時刻是對手快要走完的時候。',
  ],
  faq: [
    { question: '超級斗地主可以在線玩嗎？', answer: '可以。超級斗地主就是瀏覽器裡執行的網頁遊戲，開啟播放器即可開始，不必安裝模擬器。目錄把它記為單人、不支援連線的 HTML5 網頁作品，同桌對戰要靠自己開多個視窗輪流操作。' },
    { question: '超級斗地主幾個人玩？', answer: '三人成局，一名地主加兩名農民。目錄把這一條目標記為單人遊戲，網頁版可能由電腦充當另外兩名玩家。' },
    { question: '炸彈怎麼用？', answer: '炸彈壓任何普通牌型，火箭壓一切，但炸彈數量有限，最好留到對手快要出完牌的時候再用。' },
    { question: '有排位和金幣嗎？', answer: '上游提到遊戲帶有排位和虛擬貨幣機制，那是遊戲內部的排行與點數，本站不提供任何充值或提現。' },
    { question: '《超級斗地主》的介面語言是什麼？', answer: '這一條目錄記錄給出的介面語言是簡體中文和繁體中文兩種。' },
  ],
  sources: [
    { label: 'Wikipedia：Dou Dizhu', href: 'https://en.wikipedia.org/wiki/Dou_Dizhu' },
    { label: '上游目錄：超级斗地主', href: 'https://ggemu.com/en/game/6aad6889a27576390300e8a0' },
  ],
}

const chineseLongHuBangEditorial: GameEditorial = {
  reviewedAt: '2026-12-19',
  summary: '《龙虎榜 2》是鈊象（IGS）1996 年的中式街机投注游戏，走水果机加网格下注的路子。押龙、虎或各种图案，等灯号停下看结果，赔率不同回报也不同。',
  description: [
    '这台机器的玩法和台湾老式水果机接近：屏幕是一张网格，上面画着龙、虎和各种符号，玩家在下注区选好图案或线路，再让灯号转起来，最后停在哪一格就按那一格结算。',
    '它是靠运气结算的——每一轮由随机数决定停下的位置，赔付倍率由屏幕上写明的赔率表给出。所以真正能控制的只有两件事：押哪个图案，以及押多少。',
    '上游提到这类机器常见的两种做法：一是观察灯号轮转的节奏找规律，二是如果有加倍功能就用来放大当轮收益。第二种同时也在放大风险，加倍失败会把这一轮的利润一起输掉。',
    '目录条目把它记为 1996 年的 HTML5 网页作品，分类为博彩类，界面语言有简体中文和繁体中文，标记为单人、不支持联网，建议年龄 12 岁。本页提供网页入口和玩法说明，不提供投注资金、充值或提现功能，目录把它归在博彩分类，请以了解玩法和怀旧为目的。',
  ],
  howToPlay: [
    '先看屏幕上的赔率表，每个图案的倍率不一样，出现得多的图案倍率低，出现得少的倍率高。',
    '在下注区选择要押的图案或线路，下注前确认押的金额，因为倍率是按这个金额结算的。',
    '按下开始让灯号轮转，最后停在哪一格，押中的图案就按赔率表给分。',
    '如果机器提供了加倍功能，赢下之后可以再搏一次，赢了翻倍，输了这一轮的利润归零。',
    '每一轮结束后先看剩余分数，再决定下一轮押多少；分数是这台机器唯一的进度。',
  ],
  tips: [
    '先用小注摸清各个图案出现的频率，再决定把分数压在哪里。',
    '把大部分分数押在出现更频繁的低倍率图案上，高倍率图案只当彩头。',
    '加倍功能只在刚赢下、分数还厚的时候用，输光了这一轮就再也翻不回来。',
  ],
  faq: [
    { question: '龙虎榜 2可以在线玩吗？', answer: '可以。龙虎榜 2 在浏览器的播放器里运行，打开页面就能玩，不需要下载任何客户端。目录把它记为单人、不支持联网的 HTML5 网页作品，下注和开奖都按游戏本身的规则进行。' },
    { question: '龙虎榜 2怎么玩？', answer: '在网格上押龙、虎或其他图案，按下开始让灯号轮转，最后停在哪一格就按那个图案的赔率结算。' },
    { question: '龙虎榜 2能赢钱吗？', answer: '游戏里的分数只是游戏内的虚拟计数，本页不提供任何投注、充值或提现功能。结果由随机数决定，没有可以练习的技巧。' },
    { question: '可以多人一起玩吗？', answer: '目录标记为单人游戏、1 名玩家、不支持联网，没有联机对战玩法。' },
    { question: '《龙虎榜 2》的界面语言是什么？', answer: '这一款在目录里的界面语言写作简体中文和繁体中文两种。' },
  ],
  sources: [
    { label: 'Wikipedia：International Game System', href: 'https://en.wikipedia.org/wiki/International_Game_System' },
    { label: '上游目录：龙虎榜 2', href: 'https://ggemu.com/en/game/6aacd01a806bdbb48ec4591c' },
  ],
}

const traditionalChineseLongHuBangEditorial: GameEditorial = {
  reviewedAt: '2026-12-19',
  summary: '《龍虎榜 2》是鈊象（IGS）1996 年的中式街機投注遊戲，走水果機加網格下注的路子。押龍、虎或各種圖案，等燈號停下看結果，賠率不同回報也不同。',
  description: [
    '這台機器的玩法和台灣老式水果機接近：螢幕是一張網格，上面畫著龍、虎和各種符號，玩家在下注區選好圖案或線路，再讓燈號轉起來，最後停在哪一格就按那一格結算。',
    '它是靠運氣結算的——每一輪由隨機數決定停下的位置，賠付倍率由螢幕上寫明的賠率表給出。所以真正能控制的只有兩件事：押哪個圖案，以及押多少。',
    '上游提到這類機器常見的兩種做法：一是觀察燈號輪轉的節奏找規律，二是如果有加倍功能就拿來放大當輪收益。第二種同時也在放大風險，加倍失敗會把這一輪的利潤一起輸掉。',
    '目錄條目把它記為 1996 年的 HTML5 網頁作品，分類為博彩類，介面語言有簡體中文和繁體中文，標記為單人、不支援連線，建議年齡 12 歲。本頁提供網頁入口和玩法說明，不提供投注資金、充值或提現功能，目錄把它歸在博彩分類，請以了解玩法和懷舊為目的。',
  ],
  howToPlay: [
    '先看螢幕上的賠率表，每個圖案的倍率不一樣，出現得多的圖案倍率低，出現得少的倍率高。',
    '在下注區選擇要押的圖案或線路，下注前確認押的金額，因為倍率是按這個金額結算的。',
    '按下開始讓燈號輪轉，最後停在哪一格，押中的圖案就按賠率表給分。',
    '如果機器提供了加倍功能，贏下之後可以再搏一次，贏了翻倍，輸了這一輪的利潤歸零。',
    '每一輪結束後先看剩餘分數，再決定下一輪押多少；分數是這台機器唯一的進度。',
  ],
  tips: [
    '先用小注摸清各個圖案出現的頻率，再決定把分數壓在哪裡。',
    '把大部分分數押在出現更頻繁的低倍率圖案上，高倍率圖案只當彩頭。',
    '加倍功能只在剛贏下、分數還厚的時候用，輸光了這一輪就再也翻不回來。',
  ],
  faq: [
    { question: '龍虎榜 2可以在線玩嗎？', answer: '可以。龍虎榜 2 在瀏覽器的播放器裡執行，開啟頁面就能玩，不需要下載任何客戶端。目錄把它記為單人、不支援連線的 HTML5 網頁作品，下注和開獎都按遊戲本身的規則進行。' },
    { question: '龍虎榜 2怎麼玩？', answer: '在網格上押龍、虎或其他圖案，按下開始讓燈號輪轉，最後停在哪一格就按那個圖案的賠率結算。' },
    { question: '龍虎榜 2能贏錢嗎？', answer: '遊戲裡的分數只是遊戲內的虛擬計數，本頁不提供任何投注、充值或提現功能。結果由隨機數決定，沒有可以練習的技巧。' },
    { question: '可以多人一起玩嗎？', answer: '目錄標記為單人遊戲、1 名玩家、不支援連線，沒有連機對戰玩法。' },
    { question: '《龍虎榜 2》的介面語言是什麼？', answer: '這一款在目錄裡的介面語言寫作簡體中文和繁體中文兩種。' },
  ],
  sources: [
    { label: 'Wikipedia：International Game System', href: 'https://en.wikipedia.org/wiki/International_Game_System' },
    { label: '上游目錄：龙虎榜 2', href: 'https://ggemu.com/en/game/6aacd01a806bdbb48ec4591c' },
  ],
}

// The reviewed copy of the pages that are not written in English. A page is
// only published in a language when it has its own copy in that language.

// The four pages below used to carry the same generated sentences, with only
// the game title changed, so the Chinese pages of this series are written out
// one by one here.
const chineseStreetsOfRageEditorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《Streets of Rage》（怒之铁拳）是 SEGA 1991 年在 Mega Drive 上推出的横版清版动作游戏，本系列的第一作。主角 Axel 与 Blaze 替被黑帮接管的街区清场，逐段推进，最后对上幕后头目。',
  description: [
    '这一作把八十年代末的横版清版动作搬到了 Mega Drive（Genesis）上：画面横向卷动，敌人从两侧涌来，你得在屏幕被塞满之前把它们清掉。首发于 1991 年，同一套程序在欧洲和日本分别用过 Bare Knuckle 这样的别名。',
    '可选主角有 Axel 和 Blaze 两人，背景是黑帮已经接管了城市街区，他们替街区出头。关卡由好几段街区组成，每一段都要先解决掉一整批杂兵再往前走，最后面对的是这一系列最有名的黑帮头目。',
    '动作系统简单直接：拳、脚、跳跃和必杀技。必杀技会吃掉一点体力，所以它值得按的时刻是被围住的时候，而不是开场清场。敌人还会掉下水管、刀这类武器，捡起来能省不少力气，不过挨打时武器也会脱手。',
    '目录条目把它记为 1991 年的 Mega Drive 作品，分类为清版动作，标记为单人、不支持联网，建议年龄 12 岁，界面语言为英语。',
  ],
  howToPlay: [
    '先把一段屏幕上的杂兵清干净再往前走，站着不动只会让背后也被围上。',
    '手里有武器时优先用在杂兵成群的地方，徒手打三四个小兵比想象中费体力。',
    '必杀技留到被围住或者要打倒杂兵头目时再按，平路上用拳脚推进更划算。',
  ],
  tips: [
    '被堵住时先跳一下再出招，跳击常常能打散围上来的阵型。',
    '地上掉了武器要记得捡回，少一把刀就等于多打一轮。',
    '血量偏低的时候不要贪最后一刀，绕开杂兵群先往前走更安全。',
  ],
  faq: [
    { question: '《Streets of Rage》可以在线玩吗？', answer: '可以。这一页在浏览器的播放器里运行，打开页面点击开始就能进入游戏，不必另外下载模拟器。' },
    { question: '《Streets of Rage》支持两个人一起玩吗？', answer: '不支持。目录把它标记为单人游戏，也不支持联网，这一作没有双人合作模式。' },
    { question: '《Streets of Rage》怎么打比较省力？', answer: '先清场再推进，武器优先用在杂兵成群的地方，必杀技留到被围住时再按，这三件事做到位，体力消耗会明显下降。' },
    { question: '《Streets of Rage》是系列的第几作？', answer: '第一作，1991 年推出，后面还有 1992 年的续作和 1994 年的第三代。' },
    { question: '这个游戏的界面是什么语言的？', answer: '目录写明界面语言为英语。' },
  ],
  sources: [
    { label: 'Wikipedia：Streets of Rage', href: 'https://en.wikipedia.org/wiki/Streets_of_Rage' },
    { label: '上游目录：Streets of Rage', href: 'https://ggemu.com/en/game/6a5856cd150992256cd03077' },
  ],
}

const chineseStreetsOfRage2Editorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《Streets of Rage 2》（怒之铁拳 II）是 SEGA 1992 年的横版清版动作续作。这一作把角色扩到四名、加入了连段与更漂亮的人物立绘，配乐也换成当时最有名的街机摇滚。',
  description: [
    '续作在 1992 年推出，画面比初代细腻不少，人物不再只是方块似的像素，而是一张张立绘加上会动的表情，这在当年的 Mega Drive 上是很大的卖相。',
    '可选角色扩成四名：Axel、Blaze、Skate 和矮人 Gilius Thunderhead。四人各有自己的体型和必杀技，Skate 用滑板动作、Gilius 力量最猛，队伍搭配不同，打法也会跟着变。',
    '系统上的改动比画面更实在：连续按同一方向和攻击键可以接连段，连段接上必杀技是清掉一整片杂兵最快的办法；必杀技依然会消耗一点体力，所以仍要挑时机按。',
    '上游把这一条目标为 1992 年的 Mega Drive 清版动作作品，单人游玩、不开放联网，界面语言是英语，建议年龄 12 岁。',
  ],
  howToPlay: [
    '同一时间按方向键和攻击键接出连段，把连段最后一下接上必杀技，一轮就能清掉一群小兵。',
    '选角色时先想清楚要打哪一关：Gilius 靠蛮力，Skate 的滑板攻击范围大，Axel 和 Blaze 的招式更均衡。',
    '被围住时优先跳出去重排阵型，落地那一瞬间的拳脚通常比硬接必杀技更划算。',
  ],
  tips: [
    '连段一旦断了就不要硬按方向键，改用拳脚把对手打回原位再重新起手。',
    'Gilius 的力气大但速度慢，把他放在队伍前面顶住第一波比较合适。',
    '必杀技留着打杂兵头目，前面的小兵用连段清更省体力。',
  ],
  faq: [
    { question: '《Streets of Rage 2》能在浏览器里玩吗？', answer: '能。播放器就嵌在这一页里，点开始游戏即可，键盘和手柄都能操作。' },
    { question: '《Streets of Rage 2》有几个可选角色？', answer: '四名，分别是 Axel、Blaze、Skate 和 Gilius Thunderhead，各有各的招式和必杀技。' },
    { question: '《Streets of Rage 2》可以连招吗？', answer: '可以。连续按攻击键能接出连段，把连段接上必杀技是清场最有效率的打法。' },
    { question: '《Streets of Rage 2》可以联机对战吗？', answer: '不可以。目录把这一条目标记为单人游戏，没有对外说明的联网功能。' },
    { question: '《Streets of Rage 2》的界面语言是什么？', answer: '上游把它记为英语界面。' },
  ],
  sources: [
    { label: 'Wikipedia：Streets of Rage 2', href: 'https://en.wikipedia.org/wiki/Streets_of_Rage_2' },
    { label: '上游目录：Streets of Rage 2', href: 'https://ggemu.com/en/game/6a5857a3150992256cd0364f' },
  ],
}

const chineseStreetsOfRage3Editorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《Streets of Rage 3》（怒之铁拳 III）是 SEGA 1994 年的横版清版动作作品，也是初代三部曲的收尾。加入双人同屏、闪避翻滚、可解锁角色和多条分支路线，结局会随时间变化。',
  description: [
    '1994 年的这一作把整个系列推向了新的形态：双人可以同屏配合，一名玩家负责打，另一名照看侧面，后期的关卡也因此好打了不少。',
    '可选角色从四人扩到六人，起手四人之外还有两名要靠游戏进度解锁。每个人都多了冲刺和闪避翻滚，闪避翻滚不只是逃生手段，它自带一段能打人的动画，是被包围时最划算的动作。',
    '关卡结构是这一代改动最大的地方：一段关卡会分成两条路线，各有各的地形和敌人配置，你走的路会影响后面的安排。武器改成有耐久，用到一定次数就会断；结局同样看你在关卡里花了多少时间。',
    '上游记录标注这一作是 1994 年的 Mega Drive 作品，类型为清版动作，单人游玩、不可联网，界面语言为英语，建议年龄 12 岁。',
  ],
  howToPlay: [
    '被围住时先翻滚拉开距离，再回头输出，翻滚带攻击，比硬吃一下必杀技划算。',
    '武器有耐久，快要断的时候提前换一把，别指望它撑完整个房间。',
    '双人同屏时一人负责清正面，一人盯着侧边补刀，分工比两个人挤在一起打更顺。',
  ],
  tips: [
    '同一个必杀技反复用会变强，轮流换招反而把等级练不上去。',
    '解锁出来的角色值得换着玩，其中有一位能把地上的武器变成能量弹。',
    '结局跟时间和难度挂钩，心急跳过支线只会拿到次一点的结局。',
  ],
  faq: [
    { question: '《Streets of Rage 3》支持双人一起玩吗？', answer: '支持，而且这是这一代的主打之一。两名玩家可以同屏打同一关，第二名玩家拿不了武器，部分解锁角色仍然只能单人使用。' },
    { question: '《Streets of Rage 3》的结局有什么区别？', answer: '游戏里有多个结局，拿到哪一个取决于你选的难度和在这一关花了多少时间，最好的结局还留了给系列后来复活的伏笔。' },
    { question: '《Streets of Rage 3》的必杀技会掉血吗？', answer: '一开始会，但只要打中敌人把能量槽充满，之后的必杀技就不再扣体力，这也是一直进攻比一味防守更划算的原因。' },
    { question: '《Streets of Rage 3》是系列的最后一部吗？', answer: '它是最初三部曲的收尾，1994 年之后这个系列改由其他团队接手，以新的名字重新出现过。' },
    { question: '《Streets of Rage 3》的界面语言是什么？', answer: '目录写明为英语。' },
  ],
  sources: [
    { label: 'Wikipedia：Streets of Rage 3', href: 'https://en.wikipedia.org/wiki/Streets_of_Rage_3' },
    { label: '上游目录：Streets of Rage 3', href: 'https://ggemu.com/en/game/6a585841150992256cd03af4' },
  ],
}

const chineseGoldenAxe2Editorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《Golden Axe II》（黄金斧 II）是 SEGA 1991 年的横版动作砍杀作品，中世纪奇幻背景。玩家从三名英雄中选一人上路，靠巨斧、长剑与魔法打穿敌阵，把黄金斧从黑暗古尔德手里夺回来。',
  description: [
    '这一作延续了初代《Golden Axe》的奇幻外壳：城邦被黑暗势力占据，英雄要一路向上爬，最后夺回被带走的黄金斧。它的节奏比街机原作慢一些，关卡也更长。',
    '三名英雄的差别很大：Ax Battler 用阔斧，攻守均衡；Gilius Thunderhead 是矮人，力量最大，动作也最慢；Tyris Flare 是精灵，体型最小，出手最快，靠火焰魔法取胜。选谁几乎决定了整局的打法。',
    '除了近身武器，魔法是另一条路。Gilius 的雷电和 Tyris 的火球可以清掉成群的敌人，但魔法有使用次数限制，用完之后剩下的关卡就得靠斧子和剑。',
    '上游把这一条目记为 1991 年的 Mega Drive 作品，分类为清版动作，单人游玩、不支持联网，界面语言为英语，建议年龄 12 岁。',
  ],
  howToPlay: [
    '开局先定路线：想省事就选 Tyris Flare 求快，想硬碰硬就选 Ax Battler 求稳。',
    '魔法留着打密集的杂兵，等敌人散开以后改用斧子和剑推进。',
    '被围住时用跳跃攻击脱身，这一作的跳跃键位和攻击键不同，先确认再按。',
  ],
  tips: [
    'Gilius 的动作慢，被敌人围着时反而吃亏，早点拉开距离比硬拼更实际。',
    '每一关的魔法次数是有限的，别在开头的小兵身上浪费。',
    '捡到的武器和药水在关卡中途就会消失，不要指望留着下一关用。',
  ],
  faq: [
    { question: '《Golden Axe II》可以在线玩吗？', answer: '可以。游戏在浏览器的模拟器里跑，打开页面点开始就能操作，不需要另外装模拟器。' },
    { question: '《Golden Axe II》有哪几个角色？', answer: '三个：阔斧战士 Ax Battler、矮人 Gilius Thunderhead 和精灵 Tyris Flare，每个人的武器和魔法都不一样。' },
    { question: '《Golden Axe II》可以几个人玩？', answer: '目录把这一条目标记为单人游戏、1 名玩家，也不支持联网。' },
    { question: '《Golden Axe II》的故事讲的是什么？', answer: '黑暗势力夺走了黄金斧，三名英雄各自上路，一路清掉挡路的敌人，最后把黄金斧夺回来。' },
    { question: '《Golden Axe II》的界面语言是什么？', answer: '上游记录标注的是英语。' },
  ],
  sources: [
    { label: 'Wikipedia：Golden Axe II', href: 'https://en.wikipedia.org/wiki/Golden_Axe_II' },
    { label: '上游目录：Golden Axe II', href: 'https://ggemu.com/en/game/6ad82762b73eac80ed9b795e' },
  ],
}

const chineseKingOfFighters98Editorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《The King of Fighters ’98》（拳皇 ’98）是 SNK 1998 年的街机格斗作品，也是《热血物语》《龙虎之拳》等前作的汇总大会。三名角色一组轮流出战，没有故事限制，是系列里最纯粹的对战版本之一。',
  description: [
    '这一代取消了前一年的主线剧情，改成没有胜负限制的梦境擂台：能登场的角色来自《热血物语》《龙虎之拳》《艺术大师》《拳皇》各代，规模大到可以自己组队。',
    '对战规则是三人一组，按顺序一对一出场，赢下一场就能继续留下，输掉就由下一位顶上。真正拉开差距的还有角色选择画面上的模式设定：ADV 模式有额外设定，2000 模式则把能量与倒地规则统一起来，两种打法的节奏完全不同。',
    '系统上还有后来被反复研究的无限连段，也就是利用特定的取消关系让一套连击不落地。这让能量槽的分配变得非常讲究，也是街机时代后期玩家争论最多的部分。',
    '上游条目把它记为 1998 年的街机格斗作品，标记为 2 人、支持联网，界面语言为英语，建议年龄 12 岁。',
  ],
  howToPlay: [
    '先决定队伍顺序：把擅长起手或者擅长收尾的人放在前后两端，中间留给能扛的角色。',
    '选定 ADV 还是 2000 模式再开局，两套规则下的倒地处理和能量节奏差很多，别混着打。',
    '用普通技把对手逼到墙角再接必杀技，比在场地中央空放一个大招更有效。',
  ],
  tips: [
    '能量不要一次用光，留一段在对手血量见底时收尾。',
    '把对手打飞后追过去接落地，街机版的伤害往往比空中追击更划算。',
    '每次出招前先确认站位，格斗游戏里一次走位失误比挨一下还亏。',
  ],
  faq: [
    { question: '《The King of Fighters ’98》可以两个人对战吗？', answer: '可以。上游把这一条目标记为 2 人并支持联网，街机版本本来就是为双人对战设计的。' },
    { question: '《The King of Fighters ’98》是系列第几作？', answer: '是 1998 年的作品，游戏本身没有主线剧情，属于把历代角色集合起来的对战版本。' },
    { question: '《The King of Fighters ’98》有几种难度模式？', answer: '难度本身可以调，但更常被讨论的是角色选择画面上的 ADV 模式与 2000 模式，两者的规则并不相同。' },
    { question: '《The King of Fighters ’98》能在网页里玩吗？', answer: '能，本页提供了浏览器里的入口，街机操作习惯和手柄都可以直接用。' },
    { question: '《The King of Fighters ’98》的界面语言是什么？', answer: '上游把这一款的界面记为英语。' },
  ],
  sources: [
    { label: 'Wikipedia：The King of Fighters ’98', href: 'https://en.wikipedia.org/wiki/The_King_of_Fighters_%2798' },
    { label: '上游目录：The King of Fighters ’98', href: 'https://ggemu.com/en/game/699955c6918c0efd7fd060f7' },
  ],
}

const chineseKingOfFighters2002Editorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《The King of Fighters 2002》（拳皇 2002）是 SNK 2002 年的街机格斗作品，也是系列第九作。这一代取消了前后几作使用的交替追击系统，改成纯三人组队的连续对决。',
  description: [
    '2002 年的这一作在系列里算是一次大手术：上一代还保留的交替追击机制被整个拿掉，战斗变成纯粹的三对三排队对决，每名角色各自打完一场。',
    '可登场的角色来自 SNK 早年的作品库，人数比前作更多，而且没有主线剧情限制，想换谁就换谁。四键的操作方式依旧，拳和脚各有轻重两档，能量槽随着打中对手而累积。',
    '少了一层追击之后，重心回到单挑的质量上：起身、压制和连段的衔接决定胜负，能量槽什么时候放、留给谁收尾，成了这一代最常被讨论的问题。',
    '上游把这条目标为 2002 年的街机格斗作品，2 人游玩、开放联网，界面语言为英语，建议年龄 12 岁。',
  ],
  howToPlay: [
    '三个人出场顺序要搭配：把起手强的放第一个，收尾强的放第三个，中间那位负责拖时间。',
    '能量槽在对手倒地时不会自动清空，把它留到自己能连上两三个回合的时候再用。',
    '这一代没有交替追击，遇到对手倒地就用自己的角色继续压，别指望队友补刀。',
  ],
  tips: [
    '倒地起身的瞬间是最好打的时机，对手刚站起来时防御还没有调整好。',
    '重脚比轻脚慢但伤害高，进攻时用轻脚牵制，确攻时才动重脚。',
    '角色熟练度比阵容更重要，先把三个人各自练到能稳定连段再谈队伍搭配。',
  ],
  faq: [
    { question: '《The King of Fighters 2002》和前一代有什么不同？', answer: '最大区别是取消了交替追击系统，战斗改为纯粹的三对三排队对决，没有队友补刀这一层。' },
    { question: '《The King of Fighters 2002》是系列第几作？', answer: '第九作，2002 年在街机推出，人物规模是当时系列里最大的一次。' },
    { question: '《The King of Fighters 2002》支持双人对战吗？', answer: '支持，上游记录标记为 2 人并带有联网标记，这是街机格斗的常规配置。' },
    { question: '《The King of Fighters 2002》可以在线玩吗？', answer: '可以，本页的播放器直接运行街机原版，不需要额外下载。' },
    { question: '《The King of Fighters 2002》的界面语言是什么？', answer: '目录写明是英语。' },
  ],
  sources: [
    { label: 'Wikipedia：The King of Fighters 2002', href: 'https://en.wikipedia.org/wiki/The_King_of_Fighters_2002' },
    { label: '上游目录：The King of Fighters 2002', href: 'https://ggemu.com/en/game/69ce1c8482fc0d493a9f5fc2' },
  ],
}

const chineseOcarinaOfTimeEditorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《The Legend of Zelda: Ocarina of Time》（塞尔达传说：时之笛）是任天堂 1998 年 N64 上的三维动作冒险作品。少年林克走进海拉鲁，收集灵之石与勋章，在时间的两端之间来回奔跑。',
  description: [
    '这是把《塞尔达传说》从俯视平面搬到三维里的那一作。1998 年的 N64 撑不起今天习以为常的画面，但有限的多边形配上贴图已经足够让房间、城镇和地牢读得清楚。',
    '故事从少年林克开始：他在科基里森林长大，梦见一枚三角力量散落到海拉鲁各地。收集三块精灵之石和三枚历代英雄的勋章，才能打开最后的门，而每一次开门都让林克长大一次，于是同一个地点会以少年和成年的两种面貌出现。',
    '打斗是即时进行的，不是回合制：挥剑、格挡、举盾和锁定都靠手柄按钮完成，敌人的攻击前摇看得出来，学会看那一下就少挨很多。解开谜题的方式也在变，很多机关要靠道具的具体用法而不是单纯的钥匙。',
    '上游条目把它记为 1998 年的 N64 动作冒险作品，单人游玩、不支持联网，界面语言有日语和英语，建议年龄 12 岁。',
  ],
  howToPlay: [
    '进地牢前先把剑术和体力补满，第一层的小怪不练手，后面会很难打。',
    '遇到拿盾的怪从侧面绕，绕到背后一刀解决比正面硬砍省血。',
    '同一个地点的少年版和成年版差别很大，回去之前先想清楚自己要找的是哪一面的东西。',
  ],
  tips: [
    '第一次进地牢迷路很正常，记住回去的路比一路清怪更重要。',
    '拿到新道具先在手柄菜单里读一遍它的说明，很多机关的解法就写在里面。',
    '别急着打最终头目，把该拿的道具拿齐，战斗难度会差很多。',
  ],
  faq: [
    { question: '《时之笛》可以在线玩吗？', answer: '可以。游戏运行在页面里的 N64 模拟器上，打开页面点击开始即可进入。' },
    { question: '《时之笛》可以联机吗？', answer: '不行。上游把这一条目标记为单人游戏，没有对外说明的联机功能。' },
    { question: '《时之笛》讲的是什么故事？', answer: '少年林克为了阻止加农多夫取得三角力量，收集精灵之石与历代英雄的勋章，并在时间的两端之间来回奔跑。' },
    { question: '《时之笛》属于什么类型？', answer: '动作冒险类，三维视角的即时战斗加上解谜。' },
    { question: '这个游戏的界面语言有哪些？', answer: '目录写明界面语言有日语和英语两种。' },
  ],
  sources: [
    { label: 'Wikipedia：Ocarina of Time', href: 'https://en.wikipedia.org/wiki/Ocarina_of_Time' },
    { label: '上游目录：The Legend of Zelda: Ocarina of Time', href: 'https://ggemu.com/en/game/69ccc9cae9b9c3b4b736ef66' },
  ],
}

const chineseMajoraMaskEditorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《The Legend of Zelda: Majora’s Mask》（塞尔达传说：梦之假面）是任天堂 2000 年 N64 上的动作冒险作品。林克要在三天之内阻止月亮坠向特米那，靠吹奏时间之笛把一天倒回去重来。',
  description: [
    '这一作比《时之笛》更狠，也更独特。故事发生在面具王国特米那，一个注定被落下的月亮砸中的世界，林克必须在三天的循环里做完所有事。',
    '时间既是关卡也是资源。吹响时间之笛可以把一天倒回去、加快或者放慢，倒回过去时大部分进度会重置，但面具、歌曲和重要道具会留下来。三天听起来宽裕，实际上每一个夜晚都要花在赶路上。',
    '面具是这一代的收集主线：每个面具都来自一位愿意交换的怪人，拿到面具才能进新的区域。面具也换能力，比如变成半透明穿过墙，或者变成青蛙重新跳。',
    '上游记录标注它是 2000 年的 N64 动作冒险作品，单人游玩、没有联网标记，界面语言有日语和英语，建议年龄 12 岁。',
  ],
  howToPlay: [
    '第一天先跑图把路认熟，别急着打怪，夜晚来得比想象中早。',
    '面具按区域拿到手再往下走，很多门只有戴上面具才开得动。',
    '把时间之笛的曲谱早点记熟，倒回一天是这一作最常用的工具。',
  ],
  tips: [
    '同一晚重跑一段路，比第二天重来省时间得多。',
    '钟塔是这一作的中心，先去那里看一次时间表的走法，后面才不会被倒计时追着跑。',
    '青蛙形态不能说话但能跳得高，赶路时比走路快。',
  ],
  faq: [
    { question: '《梦之假面》的时间只有三天吗？', answer: '对，整个世界在三天循环里重复，过了三天月亮就会坠下。可以用时间之笛把时间倒回去重来，但大部分进度也会跟着重置。' },
    { question: '《梦之假面》可以在线玩吗？', answer: '可以，页面内已经放好了入口和操作说明。' },
    { question: '《梦之假面》和其他塞尔达有什么不同？', answer: '它把时间做成了关卡本身，同一个三天可以重复经历，还加入了会改变能力的面具收集。' },
    { question: '《梦之假面》能联机对战吗？', answer: '不能，上游把它记为单人游戏。' },
    { question: '《梦之假面》的界面语言是什么？', answer: '目录写明有日语和英语两种。' },
  ],
  sources: [
    { label: 'Wikipedia：Majora’s Mask', href: 'https://en.wikipedia.org/wiki/Majora%27s_Mask' },
    { label: '上游目录：The Legend of Zelda: Majora’s Mask', href: 'https://ggemu.com/en/game/69ccca51e9b9c3b4b736ef80' },
  ],
}

const chineseSuperMarioWorldEditorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《Super Mario World》（超级马里奥世界）是任天堂 1990 年 Super Famicom 上的横版平台作品。马里奥与路易吉在恐龙大陆上奔跑，骑上耀西、拿下羽毛披风，把七个世界的关卡一路打通。',
  description: [
    '这一作把横版平台玩法的天花板抬到了新的高度。1990 年的 Super Famicom 上，《Super Mario World》第一次让主角骑在另一只角色背上移动，耀西会跟着跳、会把马里奥甩出去，这个配合后来几乎成了马里奥系列的固定解法。',
    '地图由七个世界组成，关卡不是一条直线，而是可以上下左右绕的地图。里面藏着各种隐藏通道，通往收集金币的区域或者跳过难题的捷径，这也是当年找收集品时的乐趣所在。',
    '道具系统也换了思路：蘑菇变大、火之花可以发射火焰球、羽毛披风让马里奥扇动翅膀飞过缺口。三件道具不能同时拿，所以每一关都要决定这一段要的是防御、攻击还是机动。',
    '上游条目把它记为 1990 年的 Super Famicom 平台作品，单人游玩、不支持联网，界面语言为英语，建议年龄 3 岁。',
  ],
  howToPlay: [
    '进关先看地图，找有没有需要特殊道具的缺口，缺道具绕路比硬冲划算。',
    '骑上耀西再跳过坑，耀西的跳跃高度比马里奥高很多。',
    '同一件道具在一关里只能留一件，先想清楚要不要拿火之花。',
  ],
  tips: [
    '蘑菇变小就等于少挨一次伤害，受伤后先找蘑菇再往前走。',
    '隐藏通道里通常有金币或者出口，进关前扫一眼地图边缘。',
    '羽毛披风的飞行时间有限，落点不对就要重新走一遍。',
  ],
  faq: [
    { question: '《Super Mario World》可以在线玩吗？', answer: '可以，本页提供浏览器入口，打开后点击开始游戏即可。' },
    { question: '《Super Mario World》能几个人玩？', answer: '目录把它标记为单人游戏、1 名玩家，也不支持联网。' },
    { question: '《Super Mario World》有多少个世界？', answer: '七个世界，每个世界里还有不少可以绕行的支路和隐藏通道。' },
    { question: '《Super Mario World》为什么一定要带耀西？', answer: '耀西是这一代新增的伙伴，骑上它之后跳跃高度和移动方式都会变，很多原本过不去的地方要靠它。' },
    { question: '《Super Mario World》的界面语言是什么？', answer: '上游记录写的界面语言是英语。' },
  ],
  sources: [
    { label: 'Wikipedia：Super Mario World', href: 'https://en.wikipedia.org/wiki/Super_Mario_World' },
    { label: '上游目录：Super Mario World', href: 'https://ggemu.com/en/game/69ce8a6f82fc0d493a9f6a3c' },
  ],
}

const chineseSuperMarioAllStarsEditorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《Super Mario All-Stars》（超级马里奥收藏家）是任天堂 1993 年 Super Famicom 上的合集作品，把初代到第三代的四款马里奥 NES 游戏重制进 16 位主机，画面和音效全面翻新。',
  description: [
    '这一作是一次彻底的整理：NES 上的初代《Super Mario Bros.》《Super Mario Bros. 2》《Super Mario Bros. 3》加上《大金刚 Mario》，被重制进 Super Famicom，画面换成 16 位，音效重新录制。',
    '四个游戏共用同一套操作和同一套规则，所以搬进新主机的不只是画面。关卡手感变得更顺，按键响应更直接，玩家熟悉的那一套跑法在这里依然成立。',
    '合集之外还多了两块新内容：《Super Mario Bros. 3》多出一个完整的世界关卡，另外还加入了能让四人轮流抢分的多人对战模式，把原作的分数系统变成了计分竞赛。',
    '上游把它记为 1993 年的 Super Famicom 平台作品，单人游玩、不支持联网，界面语言为英语，建议年龄 3 岁。',
  ],
  howToPlay: [
    '刚上手时先玩《Super Mario Bros. 3》，它最接近这一代的手感，也最接近现在的习惯。',
    '多人模式里别急着抢小道具，分数高低由最后拿到什么决定，前期乱冲容易把好牌送人。',
    '在初代里按 B 键可以跑，习惯之后整卷关卡会快很多。',
  ],
  tips: [
    '四个游戏的道具规则不完全一样，第二代的蘑菇会把你变成大马里奥，方向键再按一次就换道具。',
    '《Super Mario Bros. 3》的世界地图上可以随时重打已经通过的关卡。',
    '多人模式是这台主机上少见的热闹玩法，一个人玩久了可以换换。',
  ],
  faq: [
    { question: '《Super Mario All-Stars》包含哪几款游戏？', answer: '四款：初代《Super Mario Bros.》《Super Mario Bros. 2》《Super Mario Bros. 3》和《大金刚 Mario》，全部重制过。' },
    { question: '《Super Mario All-Stars》可以在线玩吗？', answer: '可以，页面里就有浏览器版入口。' },
    { question: '《Super Mario All-Stars》支持多人吗？', answer: '这一作在目录里记为单人游戏，但合集本身额外做了一个四人轮流抢分的多人模式。' },
    { question: '《Super Mario All-Stars》和 NES 原版有什么不同？', answer: '画面换成 16 位、音效重新录制、操作更跟手，还多了世界关卡和多人计分模式。' },
    { question: '《Super Mario All-Stars》的界面语言是什么？', answer: '上游记录写明为英语。' },
  ],
  sources: [
    { label: 'Wikipedia：Super Mario All-Stars', href: 'https://en.wikipedia.org/wiki/Super_Mario_All-Stars' },
    { label: '上游目录：Super Mario All-Stars', href: 'https://ggemu.com/en/game/69ce8a1482fc0d493a9f6a0f' },
  ],
}

const traditionalChineseStreetsOfRageEditorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《Streets of Rage》（怒之鐵拳）是 SEGA 1991 年在 Mega Drive 上推出的橫版清版動作遊戲，本系列的第一作。主角 Axel 與 Blaze 替被黑幫接管的街區清場，逐段推進，最後對上幕後頭目。',
  description: [
    '這一作把八十年代末的橫版清版動作搬到了 Mega Drive（Genesis）上：畫面橫向捲動，敵人從兩側湧來，你得在螢幕被塞滿之前把它們清掉。首發於 1991 年，同一套程式在歐洲和日本分別用過 Bare Knuckle 這樣的別名。',
    '可選主角有 Axel 和 Blaze 兩人，背景是黑幫已經接管了城市街區，他們替街區出頭。關卡由好幾段街區組成，每一段都要先解決掉一整批雜兵再往前走，最後面對的是這一系列最有名的黑幫頭目。',
    '動作系統簡單直接：拳、腳、跳躍和必殺技。必殺技會吃掉一點體力，所以它值得按的時刻是被圍住的時候，而不是開場清場。敵人還會掉下水管、刀這類武器，撿起來能省不少力氣，不過捱打時武器也會脫手。',
    '目錄條目把它記為 1991 年的 Mega Drive 作品，分類為清版動作，標記為單人、不支援連線，建議年齡 12 歲，介面語言為英語。',
  ],
  howToPlay: [
    '先把一段螢幕上的雜兵清乾淨再往前走，站著不動只會讓背後也被圍上。',
    '手裡有武器時優先用在雜兵成群的地方，徒手打三四個小兵比想像中費體力。',
    '必殺技留到被圍住或者要打倒雜兵頭目時再按，平路上用拳腳推進更划算。',
  ],
  tips: [
    '被堵住時先跳一下再出招，跳擊常常能打散圍上來的陣型。',
    '地上掉了武器要記得撿回，少一把刀就等於多打一輪。',
    '血量偏低的時候不要貪最後一刀，繞開雜兵群先往前走更安全。',
  ],
  faq: [
    { question: '《Streets of Rage》可以線上玩嗎？', answer: '可以。這一頁在瀏覽器的播放器裡執行，開啟頁面點選開始就能進入遊戲，不必另外下載模擬器。' },
    { question: '《Streets of Rage》支援兩個人一起玩嗎？', answer: '不支援。目錄把它標記為單人遊戲，也不支援連線，這一作沒有雙人合作模式。' },
    { question: '《Streets of Rage》怎麼打比較省力？', answer: '先清場再推進，武器優先用在雜兵成群的地方，必殺技留到被圍住時再按，這三件事做到位，體力消耗會明顯下降。' },
    { question: '《Streets of Rage》是系列的第幾作？', answer: '第一作，1991 年推出，後面還有 1992 年的續作和 1994 年的第三代。' },
    { question: '這個遊戲的介面是什麼語言的？', answer: '目錄寫明介面語言為英語。' },
  ],
  sources: [
    { label: 'Wikipedia：Streets of Rage', href: 'https://en.wikipedia.org/wiki/Streets_of_Rage' },
    { label: '上游目錄：Streets of Rage', href: 'https://ggemu.com/en/game/6a5856cd150992256cd03077' },
  ],
}

const traditionalChineseStreetsOfRage2Editorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《Streets of Rage 2》（怒之鐵拳 II）是 SEGA 1992 年的橫版清版動作續作。這一作把角色擴到四名、加入了連段與更漂亮的人物立繪，配樂也換成當時最有名的街機搖滾。',
  description: [
    '續作在 1992 年推出，畫面比初代細膩不少，人物不再只是方塊似的畫素，而是一張張立繪加上會動的表情，這在當年的 Mega Drive 上是很大的賣相。',
    '可選角色擴成四名：Axel、Blaze、Skate 和矮人 Gilius Thunderhead。四人各有自己的體型和必殺技，Skate 用滑板動作、Gilius 力量最猛，隊伍搭配不同，打法也會跟著變。',
    '系統上的改動比畫面更實在：連續按同一方向和攻擊鍵可以接連段，連段接上必殺技是清掉一整片雜兵最快的辦法；必殺技依然會消耗一點體力，所以仍要挑時機按。',
    '上游把這一條目標為 1992 年的 Mega Drive 清版動作作品，單人遊玩、不開放連線，介面語言是英語，建議年齡 12 歲。',
  ],
  howToPlay: [
    '同一時間按方向鍵和攻擊鍵接出連段，把連段最後一下接上必殺技，一輪就能清掉一群小兵。',
    '選角色時先想清楚要打哪一關：Gilius 靠蠻力，Skate 的滑板攻擊範圍大，Axel 和 Blaze 的招式更均衡。',
    '被圍住時優先跳出去重排陣型，落地那一瞬間的拳腳通常比硬接必殺技更划算。',
  ],
  tips: [
    '連段一旦斷了就不要硬按方向鍵，改用拳腳把對手打回原位再重新起手。',
    'Gilius 的力氣大但速度慢，把他放在隊伍前面頂住第一波比較合適。',
    '必殺技留著打雜兵頭目，前面的小兵用連段清更省體力。',
  ],
  faq: [
    { question: '《Streets of Rage 2》能在瀏覽器裡玩嗎？', answer: '能。播放器就嵌在這一頁裡，點開始遊戲即可，鍵盤和手柄都能操作。' },
    { question: '《Streets of Rage 2》有幾個可選角色？', answer: '四名，分別是 Axel、Blaze、Skate 和 Gilius Thunderhead，各有各的招式和必殺技。' },
    { question: '《Streets of Rage 2》可以連招嗎？', answer: '可以。連續按攻擊鍵能接出連段，把連段接上必殺技是清場最有效率的打法。' },
    { question: '《Streets of Rage 2》可以連線對戰嗎？', answer: '不可以。目錄把這一條目標記為單人遊戲，沒有對外說明的連線功能。' },
    { question: '《Streets of Rage 2》的介面語言是什麼？', answer: '上游把它記為英語介面。' },
  ],
  sources: [
    { label: 'Wikipedia：Streets of Rage 2', href: 'https://en.wikipedia.org/wiki/Streets_of_Rage_2' },
    { label: '上游目錄：Streets of Rage 2', href: 'https://ggemu.com/en/game/6a5857a3150992256cd0364f' },
  ],
}

const traditionalChineseStreetsOfRage3Editorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《Streets of Rage 3》（怒之鐵拳 III）是 SEGA 1994 年的橫版清版動作作品，也是初代三部曲的收尾。加入雙人同屏、閃避翻滾、可解鎖角色和多條分支路線，結局會隨時間變化。',
  description: [
    '1994 年的這一作把整個系列推向了新的形態：雙人可以同屏配合，一名玩家負責打，另一名照看側面，後期的關卡也因此好打了不少。',
    '可選角色從四人擴到六人，起手四人之外還有兩名要靠遊戲進度解鎖。每個人都多了衝刺和閃避翻滾，閃避翻滾不只是逃生手段，它自帶一段能打人的動畫，是被包圍時最划算的動作。',
    '關卡結構是這一代改動最大的地方：一段關卡會分成兩條路線，各有各的地形和敵人配置，你走的路會影響後面的安排。武器改成有耐久，用到一定次數就會斷；結局同樣看你在關卡里花了多少時間。',
    '上游記錄標註這一作是 1994 年的 Mega Drive 作品，型別為清版動作，單人遊玩、不可連線，介面語言為英語，建議年齡 12 歲。',
  ],
  howToPlay: [
    '被圍住時先翻滾拉開距離，再回頭輸出，翻滾帶攻擊，比硬吃一下必殺技划算。',
    '武器有耐久，快要斷的時候提前換一把，別指望它撐完整個房間。',
    '雙人同屏時一人負責清正面，一人盯著側邊補刀，分工比兩個人擠在一起打更順。',
  ],
  tips: [
    '同一個必殺技反覆用會變強，輪流換招反而把等級練不上去。',
    '解鎖出來的角色值得換著玩，其中有一位能把地上的武器變成能量彈。',
    '結局跟時間和難度掛鉤，心急跳過支線只會拿到次一點的結局。',
  ],
  faq: [
    { question: '《Streets of Rage 3》支援雙人一起玩嗎？', answer: '支援，而且這是這一代的主打之一。兩名玩家可以同屏打同一關，第二名玩家拿不了武器，部分解鎖角色仍然只能單人使用。' },
    { question: '《Streets of Rage 3》的結局有什麼區別？', answer: '遊戲裡有多個結局，拿到哪一個取決於你選的難度和在這一關花了多少時間，最好的結局還留了給系列後來復活的伏筆。' },
    { question: '《Streets of Rage 3》的必殺技會掉血嗎？', answer: '一開始會，但只要打中敵人把能量槽充滿，之後的必殺技就不再扣體力，這也是一直進攻比一味防守更划算的原因。' },
    { question: '《Streets of Rage 3》是系列的最後一部嗎？', answer: '它是最初三部曲的收尾，1994 年之後這個系列改由其他團隊接手，以新的名字重新出現過。' },
    { question: '《Streets of Rage 3》的介面語言是什麼？', answer: '目錄寫明為英語。' },
  ],
  sources: [
    { label: 'Wikipedia：Streets of Rage 3', href: 'https://en.wikipedia.org/wiki/Streets_of_Rage_3' },
    { label: '上游目錄：Streets of Rage 3', href: 'https://ggemu.com/en/game/6a585841150992256cd03af4' },
  ],
}

const traditionalChineseGoldenAxe2Editorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《Golden Axe II》（黃金斧 II）是 SEGA 1991 年的橫版動作砍殺作品，中世紀奇幻背景。玩家從三名英雄中選一人上路，靠巨斧、長劍與魔法打穿敵陣，把黃金斧從黑暗顧爾德手裡奪回來。',
  description: [
    '這一作延續了初代《Golden Axe》的奇幻外殼：城邦被黑暗勢力佔據，英雄要一路向上爬，最後奪回被帶走的黃金斧。它的節奏比街機原作慢一些，關卡也更長。',
    '三名英雄的差別很大：Ax Battler 用闊斧，攻守均衡；Gilius Thunderhead 是矮人，力量最大，動作也最慢；Tyris Flare 是精靈，體型最小，出手最快，靠火焰魔法取勝。選誰幾乎決定了整局的打法。',
    '除了近身武器，魔法是另一條路。Gilius 的雷電和 Tyris 的火球可以清掉成群的敵人，但魔法有使用次數限制，用完之後剩下的關卡就得靠斧子和劍。',
    '上游把這一條目記為 1991 年的 Mega Drive 作品，分類為清版動作，單人遊玩、不支援連線，介面語言為英語，建議年齡 12 歲。',
  ],
  howToPlay: [
    '開局先定路線：想省事就選 Tyris Flare 求快，想硬碰硬就選 Ax Battler 求穩。',
    '魔法留著打密集的雜兵，等敵人散開以後改用斧子和劍推進。',
    '被圍住時用跳躍攻擊脫身，這一作的跳躍鍵位和攻擊鍵不同，先確認再按。',
  ],
  tips: [
    'Gilius 的動作慢，被敵人圍著時反而吃虧，早點拉開距離比硬拼更實際。',
    '每一關的魔法次數是有限的，別在開頭的小兵身上浪費。',
    '撿到的武器和藥水在關卡中途就會消失，不要指望留著下一關用。',
  ],
  faq: [
    { question: '《Golden Axe II》可以線上玩嗎？', answer: '可以。遊戲在瀏覽器的模擬器裡跑，開啟頁面點開始就能操作，不需要另外裝模擬器。' },
    { question: '《Golden Axe II》有哪幾個角色？', answer: '三個：闊斧戰士 Ax Battler、矮人 Gilius Thunderhead 和精靈 Tyris Flare，每個人的武器和魔法都不一樣。' },
    { question: '《Golden Axe II》可以幾個人玩？', answer: '目錄把這一條目標記為單人遊戲、1 名玩家，也不支援連線。' },
    { question: '《Golden Axe II》的故事講的是什麼？', answer: '黑暗勢力奪走了黃金斧，三名英雄各自上路，一路清掉擋路的敵人，最後把黃金斧奪回來。' },
    { question: '《Golden Axe II》的介面語言是什麼？', answer: '上游記錄標註的是英語。' },
  ],
  sources: [
    { label: 'Wikipedia：Golden Axe II', href: 'https://en.wikipedia.org/wiki/Golden_Axe_II' },
    { label: '上游目錄：Golden Axe II', href: 'https://ggemu.com/en/game/6ad82762b73eac80ed9b795e' },
  ],
}

const traditionalChineseKingOfFighters98Editorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《The King of Fighters ’98》（拳皇 ’98）是 SNK 1998 年的街機格鬥作品，也是《熱血物語》《龍虎之拳》等前作的彙總大會。三名角色一組輪流出戰，沒有故事限制，是系列裡最純粹的對戰版本之一。',
  description: [
    '這一代取消了前一年的主線劇情，改成沒有勝負限制的夢境擂臺：能登場的角色來自《熱血物語》《龍虎之拳》《藝術大師》《拳皇》各代，規模大到可以自己組隊。',
    '對戰規則是三人一組，按順序一對一出場，贏下一場就能繼續留下，輸掉就由下一位頂上。真正拉開差距的還有角色選擇畫面上的模式設定：ADV 模式有額外設定，2000 模式則把能量與倒地規則統一起來，兩種打法的節奏完全不同。',
    '系統上還有後來被反覆研究的無限連段，也就是利用特定的取消關係讓一套連擊不落地。這讓能量槽的分配變得非常講究，也是街機時代後期玩家爭論最多的部分。',
    '上游條目把它記為 1998 年的街機格鬥作品，標記為 2 人、支援連線，介面語言為英語，建議年齡 12 歲。',
  ],
  howToPlay: [
    '先決定隊伍順序：把擅長起手或者擅長收尾的人放在前後兩端，中間留給能扛的角色。',
    '選定 ADV 還是 2000 模式再開局，兩套規則下的倒地處理和能量節奏差很多，別混著打。',
    '用普通技把對手逼到牆角再接必殺技，比在場地中央空放一個大招更有效。',
  ],
  tips: [
    '能量不要一次用光，留一段在對手血量見底時收尾。',
    '把對手打飛後追過去接落地，街機版的傷害往往比空中追擊更划算。',
    '每次出招前先確認站位，格鬥遊戲裡一次走位失誤比挨一下還虧。',
  ],
  faq: [
    { question: '《The King of Fighters ’98》可以兩個人對戰嗎？', answer: '可以。上游把這一條目標記為 2 人並支援連線，街機版本本來就是為雙人對戰設計的。' },
    { question: '《The King of Fighters ’98》是系列第幾作？', answer: '是 1998 年的作品，遊戲本身沒有主線劇情，屬於把歷代角色集合起來的對戰版本。' },
    { question: '《The King of Fighters ’98》有幾種難度模式？', answer: '難度本身可以調，但更常被討論的是角色選擇畫面上的 ADV 模式與 2000 模式，兩者的規則並不相同。' },
    { question: '《The King of Fighters ’98》能在網頁裡玩嗎？', answer: '能，本頁提供了瀏覽器裡的入口，街機操作習慣和手柄都可以直接用。' },
    { question: '《The King of Fighters ’98》的介面語言是什麼？', answer: '上游把這一款的介面記為英語。' },
  ],
  sources: [
    { label: 'Wikipedia：The King of Fighters ’98', href: 'https://en.wikipedia.org/wiki/The_King_of_Fighters_%2798' },
    { label: '上游目錄：The King of Fighters ’98', href: 'https://ggemu.com/en/game/699955c6918c0efd7fd060f7' },
  ],
}

const traditionalChineseKingOfFighters2002Editorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《The King of Fighters 2002》（拳皇 2002）是 SNK 2002 年的街機格鬥作品，也是系列第九作。這一代取消了前後幾作使用的交替追擊系統，改成純三人組隊的連續對決。',
  description: [
    '2002 年的這一作在系列裡算是一次大手術：上一代還保留的交替追擊機制被整個拿掉，戰鬥變成純粹的三對三排隊對決，每名角色各自打完一場。',
    '可登場的角色來自 SNK 早年的作品庫，人數比前作更多，而且沒有主線劇情限制，想換誰就換誰。四鍵的操作方式依舊，拳和腳各有輕重兩檔，能量槽隨著打中對手而累積。',
    '少了一層追擊之後，重心回到單挑的品質上：起身、壓制和連段的銜接決定勝負，能量槽什麼時候放、留給誰收尾，成了這一代最常被討論的問題。',
    '上游把這條目標為 2002 年的街機格鬥作品，2 人遊玩、開放連線，介面語言為英語，建議年齡 12 歲。',
  ],
  howToPlay: [
    '三個人出場順序要搭配：把起手強的放第一個，收尾強的放第三個，中間那位負責拖時間。',
    '能量槽在對手倒地時不會自動清空，把它留到自己能連上兩三個回合的時候再用。',
    '這一代沒有交替追擊，遇到對手倒地就用自己的角色繼續壓，別指望隊友補刀。',
  ],
  tips: [
    '倒地起身的瞬間是最好打的時機，對手剛站起來時防禦還沒有調整好。',
    '重腳比輕腳慢但傷害高，進攻時用輕腳牽制，確攻時才動重腳。',
    '角色熟練度比陣容更重要，先把三個人各自練到能穩定連段再談隊伍搭配。',
  ],
  faq: [
    { question: '《The King of Fighters 2002》和前一代有什麼不同？', answer: '最大區別是取消了交替追擊系統，戰鬥改為純粹的三對三排隊對決，沒有隊友補刀這一層。' },
    { question: '《The King of Fighters 2002》是系列第幾作？', answer: '第九作，2002 年在街機推出，人物規模是當時系列裡最大的一次。' },
    { question: '《The King of Fighters 2002》支援雙人對戰嗎？', answer: '支援，上游記錄標記為 2 人並帶有連線標記，這是街機格鬥的常規配置。' },
    { question: '《The King of Fighters 2002》可以線上玩嗎？', answer: '可以，本頁的播放器直接執行街機原版，不需要額外下載。' },
    { question: '《The King of Fighters 2002》的介面語言是什麼？', answer: '目錄寫明是英語。' },
  ],
  sources: [
    { label: 'Wikipedia：The King of Fighters 2002', href: 'https://en.wikipedia.org/wiki/The_King_of_Fighters_2002' },
    { label: '上游目錄：The King of Fighters 2002', href: 'https://ggemu.com/en/game/69ce1c8482fc0d493a9f5fc2' },
  ],
}

const traditionalChineseOcarinaOfTimeEditorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《The Legend of Zelda: Ocarina of Time》（塞爾達傳說：時之笛）是任天堂 1998 年 N64 上的三維動作冒險作品。少年林克走進海拉魯，收集靈之石與勳章，在時間的兩端之間來回奔跑。',
  description: [
    '這是把《塞爾達傳說》從俯視平面搬到三維裡的那一作。1998 年的 N64 撐不起今天習以為常的畫面，但有限的多邊形配上貼圖已經足夠讓房間、城鎮和地牢讀得清楚。',
    '故事從少年林克開始：他在科基裡森林長大，夢見一枚三角力量散落到海拉魯各地。收集三塊精靈之石和三枚歷代英雄的勳章，才能開啟最後的門，而每一次開門都讓林克長大一次，於是同一個地點會以少年和成年的兩種面貌出現。',
    '打鬥是即時進行的，不是回合制：揮劍、格擋、舉盾和鎖定都靠手柄按鈕完成，敵人的攻擊前搖看得出來，學會看那一下就少挨很多。解開謎題的方式也在變，很多機關要靠道具的具體用法而不是單純的鑰匙。',
    '上游條目把它記為 1998 年的 N64 動作冒險作品，單人遊玩、不支援連線，介面語言有日語和英語，建議年齡 12 歲。',
  ],
  howToPlay: [
    '進地牢前先把劍術和體力補滿，第一層的小怪不練手，後面會很難打。',
    '遇到拿盾的怪從側面繞，繞到背後一刀解決比正面硬砍省血。',
    '同一個地點的少年版和成年版差別很大，回去之前先想清楚自己要找的是哪一面的東西。',
  ],
  tips: [
    '第一次進地牢迷路很正常，記住回去的路比一路清怪更重要。',
    '拿到新道具先在手柄選單裡讀一遍它的說明，很多機關的解法就寫在裡面。',
    '別急著打最終頭目，把該拿的道具拿齊，戰鬥難度會差很多。',
  ],
  faq: [
    { question: '《時之笛》可以線上玩嗎？', answer: '可以。遊戲執行在頁面裡的 N64 模擬器上，開啟頁面點選開始即可進入。' },
    { question: '《時之笛》可以連線嗎？', answer: '不行。上游把這一條目標記為單人遊戲，沒有對外說明的連線功能。' },
    { question: '《時之笛》講的是什麼故事？', answer: '少年林克為了阻止加農多夫取得三角力量，收集精靈之石與歷代英雄的勳章，並在時間的兩端之間來回奔跑。' },
    { question: '《時之笛》屬於什麼型別？', answer: '動作冒險類，三維視角的即時戰鬥加上解謎。' },
    { question: '這個遊戲的介面語言有哪些？', answer: '目錄寫明介面語言有日語和英語兩種。' },
  ],
  sources: [
    { label: 'Wikipedia：Ocarina of Time', href: 'https://en.wikipedia.org/wiki/Ocarina_of_Time' },
    { label: '上游目錄：The Legend of Zelda: Ocarina of Time', href: 'https://ggemu.com/en/game/69ccc9cae9b9c3b4b736ef66' },
  ],
}

const traditionalChineseMajoraMaskEditorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《The Legend of Zelda: Majora’s Mask》（塞爾達傳說：夢之假面）是任天堂 2000 年 N64 上的動作冒險作品。林克要在三天之內阻止月亮墜向特米那，靠吹奏時間之笛把一天倒回去重來。',
  description: [
    '這一作比《時之笛》更狠，也更獨特。故事發生在面具王國特米那，一個註定被落下的月亮砸中的世界，林克必須在三天的迴圈裡做完所有事。',
    '時間既是關卡也是資源。吹響時間之笛可以把一天倒回去、加快或者放慢，倒回過去時大部分進度會重置，但面具、歌曲和重要道具會留下來。三天聽起來寬裕，實際上每一個夜晚都要花在趕路上。',
    '面具是這一代的收集主線：每個面具都來自一位願意交換的怪人，拿到面具才能進新的區域。面具也換能力，比如變成半透明穿過牆，或者變成青蛙重新跳。',
    '上游記錄標註它是 2000 年的 N64 動作冒險作品，單人遊玩、沒有連線標記，介面語言有日語和英語，建議年齡 12 歲。',
  ],
  howToPlay: [
    '第一天先跑圖把路認熟，別急著打怪，夜晚來得比想像中早。',
    '面具按區域拿到手再往下走，很多門只有戴上面具才開得動。',
    '把時間之笛的曲譜早點記熟，倒回一天是這一作最常用的工具。',
  ],
  tips: [
    '同一晚重跑一段路，比第二天重來省時間得多。',
    '鐘塔是這一作的中心，先去那裡看一次時間表的走法，後面才不會被倒計時追著跑。',
    '青蛙形態不能說話但能跳得高，趕路時比走路快。',
  ],
  faq: [
    { question: '《夢之假面》的時間只有三天嗎？', answer: '對，整個世界在三天迴圈裡重複，過了三天月亮就會墜下。可以用時間之笛把時間倒回去重來，但大部分進度也會跟著重置。' },
    { question: '《夢之假面》可以線上玩嗎？', answer: '可以，頁面內已經放好了入口和操作說明。' },
    { question: '《夢之假面》和其他塞爾達有什麼不同？', answer: '它把時間做成了關卡本身，同一個三天可以重複經歷，還加入了會改變能力的面具收集。' },
    { question: '《夢之假面》能連線對戰嗎？', answer: '不能，上游把它記為單人遊戲。' },
    { question: '《夢之假面》的介面語言是什麼？', answer: '目錄寫明有日語和英語兩種。' },
  ],
  sources: [
    { label: 'Wikipedia：Majora’s Mask', href: 'https://en.wikipedia.org/wiki/Majora%27s_Mask' },
    { label: '上游目錄：The Legend of Zelda: Majora’s Mask', href: 'https://ggemu.com/en/game/69ccca51e9b9c3b4b736ef80' },
  ],
}

const traditionalChineseSuperMarioWorldEditorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《Super Mario World》（超級瑪利歐世界）是任天堂 1990 年 Super Famicom 上的橫版平臺作品。瑪利歐與路易吉在恐龍大陸上奔跑，騎上耀西、拿下羽毛披風，把七個世界的關卡一路打通。',
  description: [
    '這一作把橫版平臺玩法的天花板抬到了新的高度。1990 年的 Super Famicom 上，《Super Mario World》第一次讓主角騎在另一隻角色背上移動，耀西會跟著跳、會把瑪利歐甩出去，這個配合後來幾乎成了瑪利歐系列的固定解法。',
    '地圖由七個世界組成，關卡不是一條直線，而是可以上下左右繞的地圖。裡面藏著各種隱藏通道，通往收集金幣的區域或者跳過難題的捷徑，這也是當年找收集品時的樂趣所在。',
    '道具系統也換了思路：蘑菇變大、火之花可以發射火焰球、羽毛披風讓瑪利歐扇動翅膀飛過缺口。三件道具不能同時拿，所以每一關都要決定這一段要的是防禦、攻擊還是機動。',
    '上游條目把它記為 1990 年的 Super Famicom 平臺作品，單人遊玩、不支援連線，介面語言為英語，建議年齡 3 歲。',
  ],
  howToPlay: [
    '進關先看地圖，找有沒有需要特殊道具的缺口，缺道具繞路比硬衝划算。',
    '騎上耀西再跳過坑，耀西的跳躍高度比瑪利歐高很多。',
    '同一件道具在一關裡只能留一件，先想清楚要不要拿火之花。',
  ],
  tips: [
    '蘑菇變小就等於少挨一次傷害，受傷後先找蘑菇再往前走。',
    '隱藏通道里通常有金幣或者出口，進關前掃一眼地圖邊緣。',
    '羽毛披風的飛行時間有限，落點不對就要重新走一遍。',
  ],
  faq: [
    { question: '《Super Mario World》可以線上玩嗎？', answer: '可以，本頁提供瀏覽器入口，開啟後點擊開始遊戲即可。' },
    { question: '《Super Mario World》能幾個人玩？', answer: '目錄把它標記為單人遊戲、1 名玩家，也不支援連線。' },
    { question: '《Super Mario World》有多少個世界？', answer: '七個世界，每個世界裡還有不少可以繞行的支路和隱藏通道。' },
    { question: '《Super Mario World》為什麼一定要帶耀西？', answer: '耀西是這一代新增的夥伴，騎上它之後跳躍高度和移動方式都會變，很多原本過不去的地方要靠它。' },
    { question: '《Super Mario World》的介面語言是什麼？', answer: '上游記錄寫的介面語言是英語。' },
  ],
  sources: [
    { label: 'Wikipedia：Super Mario World', href: 'https://en.wikipedia.org/wiki/Super_Mario_World' },
    { label: '上游目錄：Super Mario World', href: 'https://ggemu.com/en/game/69ce8a6f82fc0d493a9f6a3c' },
  ],
}

const traditionalChineseSuperMarioAllStarsEditorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《Super Mario All-Stars》（超級瑪利歐收藏家）是任天堂 1993 年 Super Famicom 上的合集作品，把初代到第三代的四款瑪利歐 NES 遊戲重製進 16 位主機，畫面和音效全面翻新。',
  description: [
    '這一作是一次徹底的整理：NES 上的初代《Super Mario Bros.》《Super Mario Bros. 2》《Super Mario Bros. 3》加上《大金剛 Mario》，被重製進 Super Famicom，畫面換成 16 位，音效重新錄製。',
    '四個遊戲共用同一套操作和同一套規則，所以搬進新主機的不只是畫面。關卡手感變得更順，按鍵響應更直接，玩家熟悉的那一套跑法在這裡依然成立。',
    '合集之外還多了兩塊新內容：《Super Mario Bros. 3》多出一個完整的世界關卡，另外還加入了能讓四人輪流搶分的多人對戰模式，把原作的分數系統變成了計分競賽。',
    '上游把它記為 1993 年的 Super Famicom 平臺作品，單人遊玩、不支援連線，介面語言為英語，建議年齡 3 歲。',
  ],
  howToPlay: [
    '剛上手時先玩《Super Mario Bros. 3》，它最接近這一代的手感，也最接近現在的習慣。',
    '多人模式裡別急著搶小道具，分數高低由最後拿到什麼決定，前期亂衝容易把好牌送人。',
    '在初代裡按 B 鍵可以跑，習慣之後整卷關卡會快很多。',
  ],
  tips: [
    '四個遊戲的道具規則不完全一樣，第二代的蘑菇會把你變成大瑪利歐，方向鍵再按一次就換道具。',
    '《Super Mario Bros. 3》的世界地圖上可以隨時重打已經通過的關卡。',
    '多人模式是這臺主機上少見的熱鬧玩法，一個人玩久了可以換換。',
  ],
  faq: [
    { question: '《Super Mario All-Stars》包含哪幾款遊戲？', answer: '四款：初代《Super Mario Bros.》《Super Mario Bros. 2》《Super Mario Bros. 3》和《大金剛 Mario》，全部重製過。' },
    { question: '《Super Mario All-Stars》可以線上玩嗎？', answer: '可以，頁面裡就有瀏覽器版入口。' },
    { question: '《Super Mario All-Stars》支援多人嗎？', answer: '這一作在目錄裡記為單人遊戲，但合集本身額外做了一個四人輪流搶分的多人模式。' },
    { question: '《Super Mario All-Stars》和 NES 原版有什麼不同？', answer: '畫面換成 16 位、音效重新錄製、操作更跟手，還多了世界關卡和多人計分模式。' },
    { question: '《Super Mario All-Stars》的介面語言是什麼？', answer: '上游記錄寫明為英語。' },
  ],
  sources: [
    { label: 'Wikipedia：Super Mario All-Stars', href: 'https://en.wikipedia.org/wiki/Super_Mario_All-Stars' },
    { label: '上游目錄：Super Mario All-Stars', href: 'https://ggemu.com/en/game/69ce8a1482fc0d493a9f6a0f' },
  ],
}

const chineseDoudizhuEditorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《全民斗地主》是 2013 年收录的经典三人斗地主网页游戏，一副 54 张牌去掉大小王，三名玩家里一人当地主、另外两人当农民，谁先把手牌出完谁就赢。',
  description: [
    '这一版是纯粹的单人网页牌局，你在页面里和另外两个由电脑接管的对手轮流出牌。除了发牌和出牌速度由系统决定，规则和常见的斗地主一致：单张、对子、三张、顺子、连对、飞机和炸弹都能出，后手出的牌要比先手大。',
    '开局先叫地主，轮到你的时候可以叫，也可以不叫，最后叫到的人拿走三张底牌。底牌往往决定这一局好不好打，所以手牌整齐的时候叫地主更稳，牌很散的时候不叫也是一种策略。',
    '两个农民的牌合在一起才能赢，但轮到你时只能打自己手上的牌。留意队友已经出过什么牌型，别抢队友接得顺的那一手，把拆不开的散牌早点处理掉。',
    '上游条目把它记为 2013 年的 HTML5 网页作品，分类为卡牌，标记为单人游戏，界面语言只有简体中文，建议年龄 3 岁。它以网页版的形式收录在本站，打开页面就能开局，本站不提供任何充值或投注。',
  ],
  howToPlay: [
    '先数清自己手牌里的顺子、三张和炸弹各有几手，再决定要不要抢地主。',
    '出牌先处理散牌，把连得上的牌留到最后一段一起出，能省下一手。',
    '当地主时留意两个对手的出牌习惯，记住谁爱跟牌、谁爱压牌。',
  ],
  tips: [
    '炸弹留到对手快走完牌的时候再用，开局丢出去往往白送一手牌权。',
    '底牌拿到之后重新理一遍牌型，三张底牌常常正好补成一手顺子。',
    '打顺子之前先看还有没有更长的连对，能一次出更多就不要分成两手。',
  ],
  faq: [
    { question: '《全民斗地主》是几个人玩？', answer: '三个人成局，一名地主加两名农民，网页版里另外两位由电脑接管。' },
    { question: '《全民斗地主》需要下载吗？', answer: '不需要，这是浏览器里运行的网页版，打开页面点开始就能玩，不用先装模拟器。' },
    { question: '《全民斗地主》有排位和金币吗？', answer: '上游只写了经典斗地主的玩法，没有提到排位或者虚拟货币机制。' },
    { question: '《全民斗地主》的界面语言是什么？', answer: '上游记录写的是简体中文。' },
    { question: '本站在这个游戏上收费吗？', answer: '不收，本站只提供浏览器里的游戏入口和玩法说明，没有任何充值或投注。' },
  ],
  sources: [
    { label: 'Wikipedia：Dou Dizhu', href: 'https://en.wikipedia.org/wiki/Dou_Dizhu' },
    { label: '上游目录：全民斗地主', href: 'https://ggemu.com/en/game/6a53d3e093023d4670691986' },
  ],
}

const chineseDoudizhuGCoinEditorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《全民斗地主 GCoin》是同一款三人斗地主的 GCoin 网页版本，2013 年收录，用 GCoin 平台的游戏币记录当局成绩，卡牌规则本身和常见的斗地主一致。',
  description: [
    '和普通的斗地主网页版相比，这一版挂在 GCoin 平台上：每一局的成绩折算成游戏币的输赢。币数只存在于这个网页游戏内部，不能兑换，也不能提现。',
    '牌局规则没有变化：一副 54 张牌去掉大小王，三人成局，先叫到地主的人多拿三张底牌，地主一个人对付两个农民，能出的牌型有单张、对子、三张、顺子、连对、飞机和炸弹。',
    '既然胜负要折算成游戏币，节奏会比普通版更明显：出牌要算着来，能少出一手是一手，因为被压一手就可能把这一局的收益吐回去。',
    '上游把这一条目标为 2013 年的 HTML5 网页作品，分类为卡牌，标记为单人游戏，界面语言为简体中文，建议年龄 12 岁。本站只提供浏览器入口和玩法说明，不涉及任何充值或提现。',
  ],
  howToPlay: [
    '开局先看清楚游戏币的结算方式，再决定要不要叫地主。',
    '出牌顺序尽量紧凑，能一手出完的牌型不要拆成两手。',
    '对手只剩几张牌的时候，优先用小牌逼他出大牌，把炸弹留到最后。',
  ],
  tips: [
    '炸弹用得越早越不值，牌权换不回游戏币。',
    '农民一方记得队友出过什么，别把队友能顺利接下的那一手抢掉。',
    '底牌和手牌凑成顺子时优先走顺子，出牌省事也更容易逼出对手的牌。',
  ],
  faq: [
    { question: '《全民斗地主 GCoin》和普通斗地主有什么不同？', answer: '玩法规则一样，区别是这一版挂在 GCoin 平台上，每一局的成绩折算成游戏币的输赢。' },
    { question: 'GCoin 可以兑换或者提现吗？', answer: '不能，游戏币只存在于这个网页游戏内部，本站不提供任何充值或提现。' },
    { question: '《全民斗地主 GCoin》是几个人玩？', answer: '三个人成局，一名地主加上两名农民，对手由电脑扮演。' },
    { question: '《全民斗地主 GCoin》需要下载吗？', answer: '不需要，页面里的网页版直接就能开局，不用先安装模拟器。' },
    { question: '《全民斗地主 GCoin》的界面语言是什么？', answer: '上游把它记为简体中文界面。' },
  ],
  sources: [
    { label: 'Wikipedia：Dou Dizhu', href: 'https://en.wikipedia.org/wiki/Dou_Dizhu' },
    { label: '上游目录：全民斗地主 GCoin', href: 'https://ggemu.com/en/game/6a9c5f5d7edb5b8bafdfa725' },
  ],
}

const traditionalChineseDoudizhuEditorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《全民鬥地主》是 2013 年收錄的經典三人鬥地主網頁遊戲，一副 54 張牌去掉大小王，三名玩家裡一人當地主、另外兩人當農民，誰先把手牌出完誰就贏。',
  description: [
    '這一版是純粹的單人網頁牌局，你在頁面裡和另外兩個由電腦接管的對手輪流出牌。除了發牌和出牌速度由系統決定，規則和常見的鬥地主一致：單張、對子、三張、順子、連對、飛機和炸彈都能出，後手出的牌要比先手大。',
    '開局先叫地主，輪到你的時候可以叫，也可以不叫，最後叫到的人拿走三張底牌。底牌往往決定這一局好不好打，所以手牌整齊的時候叫地主更穩，牌很散的時候不叫也是一種策略。',
    '兩個農民的牌合在一起才能贏，但輪到你時只能打自己手上的牌。留意隊友已經出過什麼牌型，別搶隊友接得順的那一手，把拆不開的散牌早點處理掉。',
    '上游條目把它記為 2013 年的 HTML5 網頁作品，分類為卡牌，標記為單人遊戲，介面語言只有簡體中文，建議年齡 3 歲。它以網頁版的形式收錄在本站，開啟頁面就能開局，本站不提供任何充值或投注。',
  ],
  howToPlay: [
    '先數清自己手牌裡的順子、三張和炸彈各有幾手，再決定要不要搶地主。',
    '出牌先處理散牌，把連得上的牌留到最後一段一起出，能省下一手。',
    '當地主時留意兩個對手的出牌習慣，記住誰愛跟牌、誰愛壓牌。',
  ],
  tips: [
    '炸彈留到對手快走完牌的時候再用，開局丟出去往往白送一手牌權。',
    '底牌拿到之後重新理一遍牌型，三張底牌常常正好補成一手順子。',
    '打順子之前先看還有沒有更長的連對，能一次出更多就不要分成兩手。',
  ],
  faq: [
    { question: '《全民鬥地主》是幾個人玩？', answer: '三個人成局，一名地主加兩名農民，網頁版裡另外兩位由電腦接管。' },
    { question: '《全民鬥地主》需要下載嗎？', answer: '不需要，這是瀏覽器裡執行的網頁版，開啟頁面點開始就能玩，不用先裝模擬器。' },
    { question: '《全民鬥地主》有排位和金幣嗎？', answer: '上游只寫了經典鬥地主的玩法，沒有提到排位或者虛擬貨幣機制。' },
    { question: '《全民鬥地主》的介面語言是什麼？', answer: '上游記錄寫的是簡體中文。' },
    { question: '本站在這個遊戲上收費嗎？', answer: '不收，本站只提供瀏覽器裡的遊戲入口和玩法說明，沒有任何充值或投注。' },
  ],
  sources: [
    { label: 'Wikipedia：Dou Dizhu', href: 'https://en.wikipedia.org/wiki/Dou_Dizhu' },
    { label: '上游目錄：全民鬥地主', href: 'https://ggemu.com/en/game/6a53d3e093023d4670691986' },
  ],
}

const traditionalChineseDoudizhuGCoinEditorial: GameEditorial = {
  reviewedAt: '2026-12-21',
  summary: '《全民鬥地主 GCoin》是同一款三人鬥地主的 GCoin 網頁版本，2013 年收錄，用 GCoin 平臺的遊戲幣記錄當局成績，卡牌規則本身和常見的鬥地主一致。',
  description: [
    '和普通的鬥地主網頁版相比，這一版掛在 GCoin 平臺上：每一局的成績折算成遊戲幣的輸贏。幣數只存在於這個網頁遊戲內部，不能兌換，也不能提現。',
    '牌局規則沒有變化：一副 54 張牌去掉大小王，三人成局，先叫到地主的人多拿三張底牌，地主一個人對付兩個農民，能出的牌型有單張、對子、三張、順子、連對、飛機和炸彈。',
    '既然勝負要折算成遊戲幣，節奏會比普通版更明顯：出牌要算著來，能少出一手是一手，因為被壓一手就可能把這一局的收益吐回去。',
    '上游把這一條目標為 2013 年的 HTML5 網頁作品，分類為卡牌，標記為單人遊戲，介面語言為簡體中文，建議年齡 12 歲。本站只提供瀏覽器入口和玩法說明，不涉及任何充值或提現。',
  ],
  howToPlay: [
    '開局先看清楚遊戲幣的結算方式，再決定要不要叫地主。',
    '出牌順序儘量緊湊，能一手出完的牌型不要拆成兩手。',
    '對手只剩幾張牌的時候，優先用小牌逼他出大牌，把炸彈留到最後。',
  ],
  tips: [
    '炸彈用得越早越不值，牌權換不迴遊戲幣。',
    '農民一方記得隊友出過什麼，別把隊友能順利接下的那一手搶掉。',
    '底牌和手牌湊成順子時優先走順子，出牌省事也更容易逼出對手的牌。',
  ],
  faq: [
    { question: '《全民鬥地主 GCoin》和普通鬥地主有什麼不同？', answer: '玩法規則一樣，區別是這一版掛在 GCoin 平臺上，每一局的成績折算成遊戲幣的輸贏。' },
    { question: 'GCoin 可以兌換或者提現嗎？', answer: '不能，遊戲幣只存在於這個網頁遊戲內部，本站不提供任何充值或提現。' },
    { question: '《全民鬥地主 GCoin》是幾個人玩？', answer: '三個人成局，一名地主加上兩名農民，對手由電腦扮演。' },
    { question: '《全民鬥地主 GCoin》需要下載嗎？', answer: '不需要，頁面裡的網頁版直接就能開局，不用先安裝模擬器。' },
    { question: '《全民鬥地主 GCoin》的介面語言是什麼？', answer: '上游把它記為簡體中文介面。' },
  ],
  sources: [
    { label: 'Wikipedia：Dou Dizhu', href: 'https://en.wikipedia.org/wiki/Dou_Dizhu' },
    { label: '上游目錄：全民鬥地主 GCoin', href: 'https://ggemu.com/en/game/6a9c5f5d7edb5b8bafdfa725' },
  ],
}

const localizedEditorials: Readonly<Record<string, Partial<Record<Locale, GameEditorial>>>> = {
  'age-of-empires-ii-dos-1999': {
    'zh-CN': chineseAgeOfEmpiresIiEditorial,
    'zh-TW': traditionalChineseAgeOfEmpiresIiEditorial,
  },
  'chao-ji-dou-di-zhu-arcade-2007': {
    'zh-CN': chineseDouDiZhuEditorial,
    'zh-TW': traditionalChineseDouDiZhuEditorial,
  },
  'double-dragon-ii-revenge-nes-1989': { 'zh-CN': chineseDoubleDragonIiEditorial },
  'jianxia-qingyuan-2-html5-2000': {
    'zh-CN': chineseJianXiaQingYuan2Editorial,
    'zh-TW': traditionalChineseJianXiaQingYuan2Editorial,
  },
  'kartrider-html5-2026': {
    'zh-CN': chineseKartRiderEditorial,
    'zh-TW': traditionalChineseKartRiderEditorial,
  },
  'long-hu-bang-2-arcade-1996': {
    'zh-CN': chineseLongHuBangEditorial,
    'zh-TW': traditionalChineseLongHuBangEditorial,
  },
  'mahjong-denshi-kiban-html5-1981': {
    'zh-CN': chineseDenshiKibanEditorial,
    'zh-TW': traditionalChineseDenshiKibanEditorial,
  },
  'murdoku-html5-2026': { 'zh-CN': chineseMurdokuEditorial },
  'plants-vs-zombies-hybrid-html5-2024': {
    'zh-CN': chinesePlantsVsZombiesHybridEditorial,
    'zh-TW': traditionalChinesePlantsVsZombiesHybridEditorial,
  },
  'plants-vs-zombies-html5-2009': {
    'zh-CN': chinesePlantsVsZombiesEditorial,
    'zh-TW': traditionalChinesePlantsVsZombiesEditorial,
  },
  'san-guo-qun-ying-zhuan-2-html5-1998': { 'zh-CN': chineseThreeKingdomsEditorial },
  'taiko-no-tatsujin-taiko-web-html5-2011': localizedTaikoEditorial,
  'tarzan-chuan-tian-guan-2-arcade-1998': {
    'zh-CN': chineseTarzanEditorial,
    'zh-TW': traditionalChineseTarzanEditorial,
  },
  'xin-jian-xia-qing-yuan-html5-2001': {
    'zh-CN': chineseXinJianXiaQingYuanEditorial,
    'zh-TW': traditionalChineseXinJianXiaQingYuanEditorial,
  },
  'streets-of-rage-genesis-1991': {
    'zh-CN': chineseStreetsOfRageEditorial,
    'zh-TW': traditionalChineseStreetsOfRageEditorial,
  },
  'streets-of-rage-2-genesis-1992': {
    'zh-CN': chineseStreetsOfRage2Editorial,
    'zh-TW': traditionalChineseStreetsOfRage2Editorial,
  },
  'streets-of-rage-3-genesis-1994': {
    'zh-CN': chineseStreetsOfRage3Editorial,
    'zh-TW': traditionalChineseStreetsOfRage3Editorial,
  },
  'golden-axe-ii-genesis-1991': {
    'zh-CN': chineseGoldenAxe2Editorial,
    'zh-TW': traditionalChineseGoldenAxe2Editorial,
  },
  'the-king-of-fighters-98-arcade-1998': {
    'zh-CN': chineseKingOfFighters98Editorial,
    'zh-TW': traditionalChineseKingOfFighters98Editorial,
  },
  'the-king-of-fighters-2002-arcade-2002': {
    'zh-CN': chineseKingOfFighters2002Editorial,
    'zh-TW': traditionalChineseKingOfFighters2002Editorial,
  },
  'the-legend-of-zelda-ocarina-of-time-n64-1998': {
    'zh-CN': chineseOcarinaOfTimeEditorial,
    'zh-TW': traditionalChineseOcarinaOfTimeEditorial,
  },
  'the-legend-of-zelda-majora-s-mask-n64-2000': {
    'zh-CN': chineseMajoraMaskEditorial,
    'zh-TW': traditionalChineseMajoraMaskEditorial,
  },
  'super-mario-world-snes-1990': {
    'zh-CN': chineseSuperMarioWorldEditorial,
    'zh-TW': traditionalChineseSuperMarioWorldEditorial,
  },
  'super-mario-all-stars-snes-1993': {
    'zh-CN': chineseSuperMarioAllStarsEditorial,
    'zh-TW': traditionalChineseSuperMarioAllStarsEditorial,
  },
  'doudizhu-html5-2013': {
    'zh-CN': chineseDoudizhuEditorial,
    'zh-TW': traditionalChineseDoudizhuEditorial,
  },
  'doudizhu-gcoin-html5-2013': {
    'zh-CN': chineseDoudizhuGCoinEditorial,
    'zh-TW': traditionalChineseDoudizhuGCoinEditorial,
  },
}

export function getEditorialGameRouteIds() {
  // A page that only carries reviewed copy in Chinese still belongs to the
  // list of the pages the site can publish.
  return [
    ...Object.keys(editorials),
    ...Object.keys(localizedEditorials),
  ]
}

// The reviewed date is the last known change of the reviewed content, so it can
// be published as the last modification of the game page.
export function getGameEditorialLastModified(routeId: string) {
  const id = routeId.trim().toLowerCase()
  const localized = Object.values(localizedEditorials[id] ?? {}).find(Boolean)

  return editorials[id]?.reviewedAt ?? localized?.reviewedAt
}

export function getGameEditorial(game: PublicGame, locale: Locale) {
  const routeId = game.url_slug?.trim().toLowerCase() ?? ''

  if (locale !== 'en') {
    return localizedEditorials[routeId]?.[locale]
  }

  return editorials[routeId] ?? editorials[game._id ?? '']
}
