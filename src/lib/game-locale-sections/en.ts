import type { GameLocaleSection } from '../game-locale-sections'

// The steps, the questions and the tips of the English pages. Every English
// page that carries these blocks shows its own guide, so the panels below the
// overview never print the same sentences on every title of the catalogue.
export const en: Record<string, GameLocaleSection> = {
  '24-jack-bauer-java-2006': {
    howToPlay: [
      'Guide Jack Bauer through the level, using crates and walls as cover from guard fire.',
      'Creep up behind a patrolling guard and take him down without firing a shot.',
      'Reload during the quiet stretches so the next firefight never catches you empty.',
      'Solve the timed wire and hacking puzzles to open the next objective.',
    ],
    faq: [
      { question: 'Does the browser version of 24 Jack Bauer need a download?', answer: 'The page runs the Java build in an embedded player, so you can start a mission without installing anything on your own machine.' },
      { question: 'How do the health packs work in 24 Jack Bauer?', answer: 'They are limited pickups you carry in your inventory. Spending one restores Jack\'s health, so save them for the firefights later in the mission.' },
      { question: 'Can you finish a mission without firing a shot?', answer: 'Partly. Silent takedowns clear many guards quietly, but the armed sections at the end of a mission are fought openly.' },
    ],
    tips: [
      'Keep to the walls on entry, because a guard spots you faster in open ground.',
      'Reload right after a firefight, while nothing is shooting at you.',
      'Take a health pack only when the meter drops into the red.',
    ],
  },
  '3d-pinball-space-cadet-html5-1995': {
    howToPlay: [
      'Hold a flipper to send the ball up a ramp and keep the rally alive.',
      'Clear the central ramp to light the three yellow mission targets.',
      'Hit the lit mission targets in order to claim the large bonus.',
      'Shoot the left ramp when it glows to send the ball into the warp hole.',
    ],
    faq: [
      { question: 'What does the warp hole do in 3D Pinball?', answer: 'It is a short mini-game entered by shooting the lit left ramp. The ball vanishes into it and comes back with a burst of points.' },
      { question: 'Is this the same table that shipped with Windows?', answer: 'The Space Cadet table is the Maxis game that came bundled with Windows, and this page runs a browser version of it.' },
      { question: 'How do you win multiball?', answer: 'Multiball is earned by finishing the table\'s objectives, normally after the mission sequence and a rally long enough to qualify.' },
    ],
    tips: [
      'Keep the ball low near the flippers so a bad bounce does not drain it.',
      'Shoot the central ramp early, because the mission bonus pays more than the bumpers.',
      'Use the warp hole when the table gets busy and you need a bigger score.',
    ],
  },
  '3d-tetris-vb-1996': {
    howToPlay: [
      'Read the shape of the falling tetratoid and pick the rotation that fits the well.',
      'Fill a full ring around the cylinder to clear that layer of the well.',
      'Clear the lowest rings first so the stack never reaches the top of the well.',
    ],
    faq: [
      { question: 'How is 3D Tetris different from the usual Tetris?', answer: 'The playing field is a cylinder rather than a flat well, the pieces are solid three-dimensional shapes, and a layer only clears when a whole ring is filled.' },
      { question: 'Does the Virtual Boy version keep the red screen look?', answer: 'The page runs the Virtual Boy release, so the game keeps the headset\'s dark red palette and its low resolution instead of a modern remake.' },
      { question: 'What is a tetratoid?', answer: 'The name the game gives to its falling pieces. Each one is a small solid block that can be rotated along several axes before it drops.' },
    ],
    tips: [
      'Look at the whole ring before you drop, not just the gap in front of you.',
      'Keep the lowest layers level, because uneven rings waste the space you need.',
      'Clear one ring at a time when the well is nearly full.',
    ],
  },
  'angry-birds-html5-2009': {
    howToPlay: [
      'Drag the slingshot back to set the launch angle and the strength of the shot.',
      'Release to fire the bird at the pigs inside the structure.',
      'Tap the screen mid-flight to trigger the special power of that bird.',
      'Target the thin supports so the structure collapses onto the pigs.',
    ],
    faq: [
      { question: 'What does the blue bird do in Angry Birds?', answer: 'It splits into three smaller birds in flight, which spreads the damage over a wider area of the structure instead of one narrow line.' },
      { question: 'Can I play Angry Birds on a phone?', answer: 'The page is built for touch, so pulling the slingshot and tapping for the bird power works on a phone as well as on a desktop.' },
      { question: 'How many birds do I get per level?', answer: 'The number is fixed for each level and shown before you shoot, so birds you do not spend carry nothing over into the next stage.' },
    ],
    tips: [
      'Aim at the tallest column, because that is usually what holds the rest up.',
      'Save the black bird for a stack of stone rather than for glass.',
      'Watch the whole tower first, then pick the one support that matters.',
    ],
  },
  'bad-piggies-hd-flash-2012': {
    howToPlay: [
      'Drag parts from the bin onto the frame to build a vehicle for the pig.',
      'Press play and let the contraption move on its own over the terrain.',
      'Use the on-screen controls to accelerate, brake or trigger a fitted gadget.',
      'Tap the pig to make it hop out when it has to reach the flag itself.',
    ],
    faq: [
      { question: 'Is Bad Piggies HD the same as the mobile game?', answer: 'It is the Flash edition of the 2012 mobile release, with the same build-and-drive puzzle loop, and it runs here in the browser.' },
      { question: 'Why does my vehicle not reach the flag?', answer: 'The physics decide the run, not your inputs alone. A design that tips, stalls or clips a wall will fail the same way every time, so rebuild and retry.' },
      { question: 'What do the stars in a level mean?', answer: 'They are extra objectives, such as reaching the finish with the pig, keeping parts attached or beating the stage inside the time limit.' },
    ],
    tips: [
      'Build the frame first, then add propulsion, so the machine stays stable.',
      'Test a simple cart before adding balloons or rockets.',
      'Retries are quick, so try a different build rather than patching one.',
    ],
  },
  'battle-city-nes-1985': {
    howToPlay: [
      'Drive the tank with the D-pad and fire with the action button.',
      'Destroy every enemy tank on the stage to move to the next one.',
      'Use brick cover for your shots, and remember steel walls stop shells.',
      'Pick up the power-ups that fall from the red tanks.',
    ],
    faq: [
      { question: 'What happens if an enemy reaches my base in Battle City?', answer: 'The eagle at the bottom of the screen is destroyed and you lose a life. The stage restarts with the tanks you had left.' },
      { question: 'What does the shovel power-up do?', answer: 'It destroys the brick walls around your eagle, which clears the way for enemy shells, so use it only when you have a plan for the gap.' },
      { question: 'Can two people play Battle City at once?', answer: 'The game supports two players, each taking one tank, and both of you fight the same waves.' },
    ],
    tips: [
      'Shoot the red tanks first, since they carry the useful power-ups.',
      'Keep a brick wall between you and the lane your base sits in.',
      'Deal with the tank closest to your base before the far ones.',
    ],
  },
  'bleach-vs-naruto-35b-flash-2015': {
    howToPlay: [
      'Choose a fighter and an assist character before the match starts.',
      'Move, block and land light and heavy attacks to drain the health bar.',
      'Spend energy on special moves when the opponent leaves an opening.',
      'Call in your assist character to break up a long combo.',
    ],
    faq: [
      { question: 'Is Bleach VS Naruto 3.5B an official game?', answer: 'The build is a fan-made crossover assembled with Adobe Flash, so the roster, the moves and the presentation come from the community rather than from a publisher.' },
      { question: 'What does the assist character do?', answer: 'The assist is a second fighter who can be brought in to interrupt the opponent, which is a good way to end a combo or create space.' },
      { question: 'How does the energy meter work?', answer: 'Special moves draw from it and it refills over time. Empty it carelessly and you are left with only light attacks for a while.' },
    ],
    tips: [
      'Block first, then answer, instead of pressing attack into an incoming string.',
      'Save energy for a punish rather than spending it on a guess.',
      'Learn the assist timing, because it cancels more than it looks.',
    ],
  },
  'brotato-html5-2022': {
    howToPlay: [
      'Move around the arena to dodge attacks while the weapons fire on their own.',
      'Survive each wave of aliens and collect the materials it drops.',
      'Spend the materials in the shop on weapons, armour and stat bonuses.',
      'Keep your distance from the crowd, because contact damage stacks quickly.',
    ],
    faq: [
      { question: 'Do I aim the weapons in BROTATO?', answer: 'Weapons fire at nearby enemies automatically, so your job is movement, spacing and the build you buy between waves.' },
      { question: 'What are materials used for?', answer: 'They are the currency of the shop between waves, and you spend them on weapons, armour and stat items that define how the run plays.' },
      { question: 'How long does a run of BROTATO last?', answer: 'It lasts as long as you survive. The waves get harder, the shop gets tighter, and eventually a crowd gets through.' },
    ],
    tips: [
      'Keep circling so the enemies arrive from more than one side at once.',
      'Buy armour before damage, since a hit you cannot take is a wave you keep.',
      'Spread your weapons out instead of stacking one type early.',
    ],
  },
  'cadillacs-and-dinosaurs-arcade-1993': {
    howToPlay: [
      'Choose one of the four fighters, each with its own punches, kicks and special move.',
      'Clear the stage from left to right, dealing with every thug and dinosaur on screen.',
      'Grab the corner item box for health, an extra life or a weapon you can fire.',
      'Save the health-draining special attack for bosses instead of spending it on crowds.',
    ],
    faq: [
      { question: 'How many characters can I pick in Cadillacs and Dinosaurs?', answer: 'Four. Each one has a different stat balance and its own special attack, and the browser build lets you swap between them from the start screen.' },
      { question: 'Can you ride the dinosaurs in this game?', answer: 'Some of the dinosaurs can be mounted, and a rider gains enough extra power to make short work of the rest of the stage.' },
      { question: 'What should I do when enemies surround me?', answer: 'Knock one thug into another to thin the group, break whatever is standing nearby, and keep walking rather than backing into a wall.' },
    ],
    tips: [
      'Learn one character\'s combo and special move first, then stick to that fighter.',
      'Take the weapon pickup when the screen fills up, since bare hands lose to numbers.',
      'Bank the health-costing special attack for a boss rather than using it on every wave.',
    ],
  },
  'chaotix-knuckles-s-chaotix-32x-1995': {
    howToPlay: [
      'Pick a pair from the Chaotix crew; an elastic band ties the second one to the first.',
      'Lead the pair through the stage while the partner trails and stretches behind you.',
      'Swing the band to slingshot across gaps or pull distant switches and objects closer.',
      'Collect Chaos Rings and open the side routes that lead deeper into the zone.',
    ],
    faq: [
      { question: 'Why does my second character keep catching up with me?', answer: 'The band only stretches to a fixed length, so the leader slows down when the partner falls too far behind.' },
      { question: 'What can Knuckles do that the others cannot?', answer: 'He climbs walls and glides, which makes him the right pick on stages built around vertical shafts.' },
      { question: 'Is Knuckles\'s Chaotix an open game like Sonic?', answer: 'It is a linear platformer with branching side routes, and the main stages lead on to tougher bonus rounds.' },
    ],
    tips: [
      'Pull the band against a wall to swing the partner up instead of jumping alone.',
      'Separate the pair early in a stage so one of them can scout what lies ahead.',
      'Save the Chaos Rings for the side branches, since the main path skips most of them.',
    ],
  },
  'commandos-behind-enemy-lines-dos-1998': {
    howToPlay: [
      'Pick your squad members and drop them onto the map inside the enemy-held area.',
      'Watch the guard patrols and note their routes before moving anyone across open ground.',
      'Split the team so one commando handles the objective while another covers the way out.',
      'Silence any alarm at once, then regroup in cover before reinforcements arrive.',
    ],
    faq: [
      { question: 'Is Commandos a real-time game or a turn-based one?', answer: 'Real time, but deliberately slow. The action never pauses, so the plan has to be settled before the first move.' },
      { question: 'Can a squad get through without killing anyone?', answer: 'Yes. Knife takedowns, distractions and traps let the team cut through a position without firing a shot.' },
      { question: 'Why do my commandos keep dying?', answer: 'Rushing is the usual reason. Isolate lone guards first, use cover and props, and keep the loud tools for real obstacles.' },
    ],
    tips: [
      'Save before every risky step, because a failed infiltration usually means starting the map again.',
      'Traps and the long rifle save more lives than another exchange of gunfire.',
      'Cut the power at a base first; a dark map changes how the guards move.',
    ],
  },
  'contra-gender-swap-nes-1988': {
    howToPlay: [
      'Run through side-scrolling and vertical stages, timing jumps over pits and gaps.',
      'Fire in eight directions, upward and diagonally included, and crouch under heavy fire.',
      'Shoot the floating pods and sensor capsules to release the weapon icons.',
      'Reach the end of each stage and take down the boss waiting there.',
    ],
    faq: [
      { question: 'Is this the original Contra or a changed version?', answer: 'It is a fan-made gender-swapped modification of the 1988 Famicom game, with the commandos redrawn as heroines.' },
      { question: 'Which of the weapons are worth collecting?', answer: 'The Spread Shot covers a wide area, the Laser Rifle hits hard at range and the Fire Gun is the strongest of the three.' },
      { question: 'Are the stages the same as in the original Contra?', answer: 'The layouts follow the 1988 campaigns, so anyone who knows the original will recognise where the jumps and ambushes sit.' },
    ],
    tips: [
      'Take the Spread Shot first, since a wide spread of bullets clears a corridor faster than any rifle.',
      'Keep jumping instead of walking, because many enemy shots cover the lower lane.',
      'Learn the boss patterns of the original stages, as the re-skin does not soften them.',
    ],
  },
  'contra-nes-1988': {
    howToPlay: [
      'Run, jump and crouch through the stage while firing in eight directions.',
      'Shoot the floating capsules to collect the Spread Gun and the Laser.',
      'Jump the gaps and gun emplacements that block the only forward path.',
      'Reach the end of each of the eight stages and defeat the boss guarding it.',
    ],
    faq: [
      { question: 'Who are the two commandos in Contra?', answer: 'Bill Rizer and Lance Bean, both special forces soldiers sent to fight the alien force holding the island.' },
      { question: 'What does the Konami Code do?', answer: 'Entering it on the title screen gives the run thirty lives instead of the usual three, which makes the early stages far easier.' },
      { question: 'How many stages does Contra have?', answer: 'Eight, each closing with a boss, and the difficulty climbs steadily through the second half.' },
    ],
    tips: [
      'Aim diagonally as you jump, since the dense groups of enemies sit above the walkway.',
      'Hold the Laser back for a boss and use the Spread Gun to clear the corridors.',
      'Do not stop moving, because most of the damage comes from standing on a bridge.',
    ],
  },
  'counter-strike-1-6-html5-1999': {
    howToPlay: [
      'Move with the keyboard, aim with the mouse and shoot with the primary fire button.',
      'Watch the magazine counter and reload before it runs dry.',
      'Swap between rifle, pistol and knife according to the range and the ammunition left.',
      'Buy weapons and armour between rounds only when the money allows it.',
    ],
    faq: [
      { question: 'Is this the same as the retail Counter-Strike 1.6 client?', answer: 'No. It is an HTML5 browser build that follows the Counter-Strike formula and plays with a keyboard and mouse in a web page.' },
      { question: 'How do you win a round?', answer: 'Win a round by removing the other team or by finishing the map task before the clock on the round runs out.' },
      { question: 'What are grenades useful for?', answer: 'They flush opponents out of corners, block a sightline, or break up a group holding a narrow approach.' },
    ],
    tips: [
      'Walk with the walk key when you want a quieter step and steadier aim at range.',
      'Buy a pistol in the early rounds so you are never left running with only a knife.',
      'Hold the crosshair at head height, since most of the damage in a round comes from chest shots.',
    ],
  },
  'daytona-usa-saturn-1995': {
    howToPlay: [
      'Hold the accelerator to build speed and tap the brake to slow into a corner.',
      'Lift off the accelerator and turn sharply to start a drift around the bend.',
      'Steer through the slide so the car keeps pointing down the road while it drifts.',
      'Cross the line first after three laps to take the race.',
    ],
    faq: [
      { question: 'How do you drift in Daytona USA?', answer: 'Lift off the accelerator, turn into the corner and add a light touch on the brake to set the rear wheels sliding.' },
      { question: 'Which car do you drive?', answer: 'The Hornet, the winged stock car that Sega used on the arcade cabinet and kept for the ports.' },
      { question: 'Is the Saturn version different from the arcade original?', answer: 'It is a direct port of the 1995 arcade game, with the same tracks and the same loose handling model.' },
    ],
    tips: [
      'Learn the racing line on one track before worrying about the rest of the field.',
      'A light brake tap starts a cleaner slide than a full stop does.',
      'Keep the rival cars in view, since one collision can cost a whole lap.',
    ],
  },
  'detana-twinbee-pce-1992': {
    howToPlay: [
      'Fly upward through the stage, firing the rapid shot at the aircraft in your path.',
      'Shoot the floating bells to set their colour before you go for them.',
      'Press down and fire to drop a bomb on the ground targets below the ship.',
      'Keep the green shield bell, since the later stages fill the screen with bullets.',
    ],
    faq: [
      { question: 'What do the coloured bells do in Detana!! TwinBee?', answer: 'Blue speeds up the shots, red adds mirror satellites and green raises the shield, so the colour worth chasing depends on the stage.' },
      { question: 'How do you attack the ground enemies?', answer: 'Press down together with the fire button to drop a bomb on the targets below the ship.' },
      { question: 'Is TwinBee part of Konami\'s Gradius series?', answer: 'No, it has its own line, but it keeps the same cute look, with a hovering ship, rounded enemies and a bell-based power-up system.' },
    ],
    tips: [
      'Shoot a bell once to set its colour and then grab it, rather than catching it as it appears.',
      'Save the green shield for the stage where the bullet patterns get tight.',
      'Bomb the ground targets early, before they fill the lower half of the screen.',
    ],
  },
  'doom-jaguar-1994': {
    howToPlay: [
      'Push the directional pad to move through the corridors and the action buttons to fire.',
      'Collect the coloured key cards that open the locked doors on the way to the exit.',
      'Save the shotgun and the rocket launcher for the tougher demons and use the pistol on the rest.',
      'Search the side rooms for health, armour and ammunition before you push for the exit switch.',
    ],
    faq: [
      { question: 'Is this the original PC version of DOOM or the Jaguar cartridge?', answer: 'It is the 1994 Atari Jaguar conversion of id Software\'s first-person shooter, so the browser build runs the console release with its own presentation.' },
      { question: 'Which weapons are worth carrying in the Jaguar version of DOOM?', answer: 'The pistol never runs out of ammunition, while the shotgun and the rocket launcher are the scarce pickups that decide a fight against a Baron or a Cyberdemon.' },
      { question: 'How does a DOOM episode end on Jaguar?', answer: 'Each episode ends with a single monster fight in an arena, and the stats screen that follows reports how much of the level you managed to clear.' },
    ],
    tips: [
      'Explore the side passages before moving on, since keys and shells are rarely on the main path.',
      'The pistol is unlimited, so bleed weaker demons with it and keep the shotgun for trouble.',
      'Back off into a doorway when the screen fills with enemies, the corridors are narrow enough.',
    ],
  },
  'echochrome-psp-2008': {
    howToPlay: [
      'Rotate the stage with the analog stick until the walkway ahead of the mannequin looks continuous.',
      'Watch the mannequin walk on its own, since it stops wherever the current angle breaks the path.',
      'Line up two ledges from one viewpoint so the figure crosses the gap without stopping.',
      'Press a switch that only shows from one side to open the route to the silhouette goal.',
    ],
    faq: [
      { question: 'Who controls the mannequin in Echochrome?', answer: 'Nobody does. The figure walks by itself along whatever path the current camera angle makes visible, so your only input is the rotation of the stage.' },
      { question: 'How do you make a gap in Echochrome disappear?', answer: 'Turn the camera until something solid hides the gap from the mannequin\'s point of view, because the stage only counts what it can see from the current angle.' },
      { question: 'Is Echochrome an original game or a remake?', answer: 'It is an original 2008 Sony puzzle release for the PSP, and the browser build plays that version rather than one of the later sequels.' },
    ],
    tips: [
      'Rotate in small steps, since the path often connects and breaks again within a few degrees.',
      'Hide a hole behind a pillar instead of trying to build a bridge across it.',
      'Solve a stage from the goal backwards, because the last stretch is usually the hard part.',
    ],
  },
  'final-fantasy-iv-wsc-2002': {
    howToPlay: [
      'Move Cecil and the party across the world map, then enter the towns and dungeons on foot.',
      'Choose an action for each character from the battle menu before their time gauge fills.',
      'Use elemental spells against the weaknesses the enemies show once the fight has started.',
      'Spend the party\'s items early, since one lost battle can empty the stock for a whole dungeon.',
    ],
    faq: [
      { question: 'Is this the original Final Fantasy IV or a remake?', answer: 'It is Square\'s 2002 WonderSwan Color remake of the 1991 Super Famicom original, with its own presentation and some adjusted balance in the battles.' },
      { question: 'What does the Active Time Battle system change in Final Fantasy IV?', answer: 'Every character fills a gauge in real time, so a slow choice in the menu lets the enemy attack before your orders are entered.' },
      { question: 'Who is Rydia in this version of the game?', answer: 'She joins the party early and handles the spell work, which matters once the enemies begin to shrug off ordinary physical attacks.' },
    ],
    tips: [
      'Watch the time gauge on every character, not only the one you are steering.',
      'Buy the equipment you can afford in towns before a long dungeon run.',
      'Hold the healing magic back for the moment after a boss lands its first hit.',
    ],
  },
  'flowline-an-endless-mountain-html5': {
    howToPlay: [
      'Steer down the slope and start each carve early, before the ground forces a sharp turn.',
      'Hold the arc across the whole hillside instead of zig-zagging over it.',
      'Link each carve into the next without stopping, since a broken rhythm ends the run.',
      'Ride at a pace you can hold down a long descent instead of sprinting the first turn.',
    ],
    faq: [
      { question: 'How long does a run in FLOWLINE last?', answer: 'There is no fixed length. The slope continues until you break the rhythm, crash, or ride badly enough that the run is called.' },
      { question: 'What does FLOWLINE score?', answer: 'The score follows the flow of your line, so a long unbroken arc earns more than a fast descent full of choppy corrections.' },
      { question: 'Do I need to install anything to play FLOWLINE?', answer: 'No. It is an HTML5 browser game, so it runs inside a page with no download and no console involved.' },
    ],
    tips: [
      'Keep your eyes ahead down the slope and begin the turn before the hill narrows.',
      'Smooth, wide arcs hold speed, while sharp corrections cost more than they give.',
      'Start the descent at a moderate pace and let the speed build later on.',
    ],
  },
  'governor-of-poker-flash-2005': {
    howToPlay: [
      'Choose a table in the saloon and buy in with an amount you can afford to lose.',
      'Read the betting round and call, raise or fold according to the strength of your hand.',
      'Watch what the regulars do with their chips, since the table\'s habits give them away.',
      'Spend your winnings on the town\'s saloons and hotels to earn a steady cut later on.',
    ],
    faq: [
      { question: 'How do I win at poker in Governor of Poker?', answer: 'You take the pot when your five-card hand beats the others at the showdown, and the betting before that decides how much the pot is worth.' },
      { question: 'What can I buy with my winnings in Governor of Poker?', answer: 'Saloon and hotel properties in each town, which then hand you a slice of their takings whenever you travel through.' },
      { question: 'Is Governor of Poker played against other people?', answer: 'No, every opponent is a computer player with its own betting habits, so the reads come from patterns rather than from real people.' },
    ],
    tips: [
      'Start at the low-buy-in tables and learn what the regulars do before raising your stakes.',
      'Fold early when the betting tells you your hand is not worth the price.',
      'Note which tables play loose, since that is where the money is waiting.',
    ],
  },
  'grand-theft-auto-2-ps1-1999': {
    howToPlay: [
      'Take a taxi or delivery job first to learn the street layout before the bigger missions.',
      'Drive, shoot and steal whatever the mission asks for while keeping an eye on the police.',
      'Use the respray garage to change your car\'s colour and shake off a wanted level.',
      'Watch which faction you favour, since the other gangs will start hunting you for it.',
    ],
    faq: [
      { question: 'Which gangs exist in Grand Theft Auto 2?', answer: 'Three: the Gangs, the Enclave and the Mob. Each one has its own respect ladder and its own missions, and they compete for the same city.' },
      { question: 'How do I lose the police in Grand Theft Auto 2?', answer: 'The wanted level drops when you reach a respray garage and the car takes a new colour, which hides you from the patrol cars.' },
      { question: 'Is Grand Theft Auto 2 the same as the first game?', answer: 'No, it arrived in 1999 with a higher top-down camera, three factions and a larger map than the original.' },
    ],
    tips: [
      'Bank cash on the small jobs early, then move on to the faction missions that pay respect.',
      'Change your car colour after a chase instead of trying to outrun the patrol cars.',
      'Keep a weapon in the car, because the foot chases are harder than they look.',
    ],
  },
  'grand-theft-auto-chinatown-wars-nds-2009': {
    howToPlay: [
      'Use the touch screen to hot-wire a parked car and pull away before the driver returns.',
      'Take missions from the Triads and later the Tong to build respect and unlock weapons.',
      'Throw a Molotov cocktail to stop a car from following you during a chase.',
      'Change your car\'s colour at a spray shop to lose the police when the heat rises.',
    ],
    faq: [
      { question: 'Who is Huang Lee in Chinatown Wars?', answer: 'He is the young man the story follows, pulled into the Triads\' business in Liberty City and caught between them and the Tong.' },
      { question: 'How do the touch screen controls work in Chinatown Wars?', answer: 'Dragging on a car hot-wires it, the stylus picks menu items, and a swipe on the map sets a destination for the marker.' },
      { question: 'Can Chinatown Wars be played with more than one player?', answer: 'The upstream listing marks it as a single-player game, so the browser build runs the campaign on its own.' },
    ],
    tips: [
      'Hot-wiring is faster and quieter than paying for a car in this city.',
      'Keep the Molotov cocktails for the chase, since the police cars will follow you.',
      'Open the map screen to check which gang owes you the next job.',
    ],
  },
  'grand-theft-auto-v-html5-2013': {
    howToPlay: [
      'Move between the three protagonists from the pause menu and pick who suits the task.',
      'Use Michael\'s bullet time, Franklin\'s slow driving and Trevor\'s damage boost when it counts.',
      'Plan a heist crew and choose between the loud approach and the quiet one.',
      'Buy property and vehicles between missions to cut the travel time around the map.',
    ],
    faq: [
      { question: 'How do I switch characters in Grand Theft Auto V?', answer: 'Pause the game and pick another protagonist from the list, since each one has their own health, skills and position on the map.' },
      { question: 'What are the three special abilities in Grand Theft Auto V?', answer: 'Michael shoots in bullet time, Franklin drives in slow motion, and Trevor takes reduced damage and hits harder than the other two.' },
      { question: 'Is this the full console release of Grand Theft Auto V?', answer: 'This catalogue entry is filed under HTML5, so what runs in the browser is the browser edition of the game rather than the original 2013 console release.' },
    ],
    tips: [
      'Give Michael the missions with heavy shooting, since he handles a firefight best.',
      'Franklin\'s slow driving turns a chase around in a single pull.',
      'Buy a car early, because walking across Los Santos wastes whole minutes.',
    ],
  },
  'jian-xia-qing-yuan-wai-chuan-yue-ying-chuan-shuo-html5-2001': {
    howToPlay: [
      'Walk Yang Yingfeng through isometric towns and paths, and talk to villagers to open quests.',
      'Fight in real time with light sword strikes, dodge rolls and named martial arts techniques.',
      'Spend skill points on high-damage sword arts and defensive passives as you level up.',
      'Carry healing potions and better gear from shops and bosses into the next chapter.',
    ],
    faq: [
      { question: 'Is this the original 2001 release of 月影传说?', answer: 'The browser build is an HTML5 edition of the 2001 SEASUN Games release, so the story, isometric maps and real-time fights run in a browser without an install.' },
      { question: 'Does Yang Yingfeng get more than one ending?', answer: 'Branching dialogue and the martial arts you invest in lead to different conclusions, so a second playthrough can diverge from the first.' },
      { question: 'How do I survive the harder martial artists?', answer: 'Keep your distance, wait for the area attacks to telegraph themselves, and save a strong special move for the opening a boss gives after it recovers.' },
    ],
    tips: [
      'Practise the basic three-hit combo on low-level enemies until it comes out without thinking.',
      'Bought gear beats skill points early on, so spend your gold on the sword and armour first.',
      'Talk to every villager in a town before leaving, since one of them usually holds the next quest.',
    ],
  },
  'knights-of-valour-plus-arcade-1999': {
    howToPlay: [
      'Choose one of the five warriors, then start the stage and walk through the enemy ranks.',
      'Chain the attack button into a combo and press jump for an aerial strike on the same target.',
      'Press attack and jump together for a screen-clearing special, which costs part of your health.',
      'Grab dropped swords and spears for a stronger reach, and eat food to recover between waves.',
    ],
    faq: [
      { question: 'Which character should I pick in Knights of Valour Plus?', answer: 'Each of the five warriors has a different combo, a different special and a different super, so try one for a stage and switch if it does not suit your timing.' },
      { question: 'How do I stop a boss from beating me?', answer: 'Watch the telegraphed swing, step aside, and use the recovery pause to land a combo before the boss turns back to face you.' },
      { question: 'Do the weapons on the ground matter?', answer: 'They do. A picked up sword or spear keeps its attack bonus until you drop it or the stage changes, which makes the early waves much easier.' },
    ],
    tips: [
      'Do not hold attack and jump for a special while the crowd is still far away; it costs health.',
      'Bank the super move for the boss instead of spending it on the last rank of soldiers.',
      'Keep the food for the moment before a boss instead of eating it at full health.',
    ],
  },
  'mahjong-chao-ji-man-guan-2-arcade-2002': {
    howToPlay: [
      'Take a seat and let the table deal the opening tiles of the round.',
      'Pick a tile from your hand and discard the one that no longer fits your plan.',
      'Build melds of three and the final pair as soon as the tiles support them.',
      'Read the discards to see which tiles the other players still need before you discard.',
    ],
    faq: [
      { question: 'How do I win a hand of mahjong?', answer: 'Complete a legal hand: sets of three, either a run in one suit or a triplet, plus one pair, taken either from the tile the table discards or from your own draw.' },
      { question: 'What makes the score go up?', answer: 'The size and shape of the finished hand matters, so a hand built from several large sets and a valuable pair scores far more than a quick, plain one.' },
      { question: 'Can I block the other players?', answer: 'Only by discarding tiles they still need. Watch the discard piles, and if one seat is close to a win, keep those tiles out of your own discards.' },
    ],
    tips: [
      'Discard isolated honours and singletons early; they rarely complete a run.',
      'Keep one tile of each suit you are collecting in case a sequence needs it.',
      'Watch the discards before your own turn, not after, so you can hold a useful tile.',
    ],
  },
  'mario-teaches-typing-dos-1992': {
    howToPlay: [
      'Pick a lesson level and start typing the characters shown in the box at the top of the screen.',
      'Type single letters first so Mario can break blocks and stomp the Goombas.',
      'Move up to full words and then whole sentences for the water and castle levels.',
      'Follow the on-screen hand guide so you use the right fingers for each key.',
    ],
    faq: [
      { question: 'Is Mario Teaches Typing a game or a typing course?', answer: 'Both. Each level plays like a side-scrolling Mario stage, but progress depends entirely on typing the text the screen asks for.' },
      { question: 'Should I type fast or carefully?', answer: 'Carefully at first. Accuracy builds the muscle memory, and once the words come out at an even pace the speed follows on its own.' },
      { question: 'Do I need a special keyboard?', answer: 'The on-screen hands show which finger should press which key, so a standard keyboard is enough to learn touch typing from the lessons.' },
    ],
    tips: [
      'Keep your eyes on the text box and let your hands find the keys by shape.',
      'Type the easy levels before the timed ones; an even rhythm beats a sprint.',
      'Do not chase the clock in the first week; the letter levels already teach the layout.',
    ],
  },
  'metal-gear-solid-gbc-2000': {
    howToPlay: [
      'Move Snake with the D-pad through corridors, checking the radar before you turn a corner.',
      'Punch guards, crawl through vents and knock on walls to draw a patrol away from you.',
      'Stay out of camera arcs and patrol lines, since both raise the alert level fast.',
      'Collect keycards and codec frequency codes so locked doors and support contact open up.',
    ],
    faq: [
      { question: 'How do I stop the alert from turning into a chase?', answer: 'Get out of sight after a guard spots you and stay in cover until the alert state drops back to caution. Running while the search is on only spreads it.' },
      { question: 'What does the codec do in the Game Boy Color version?', answer: 'It is Snake\'s radio link to support. Tune in the right frequency codes and you get mission advice and hints about what lies ahead.' },
      { question: 'Is this the same game as the PlayStation Metal Gear Solid?', answer: 'The Game Boy Color release is a handheld entry built from top-down rooms and tile graphics, not a cut-down version of the 3D original.' },
    ],
    tips: [
      'Learn the patrol loop of one room at a time before you move on to the next.',
      'Knocking on a wall is safer than punching a guard when three others are nearby.',
      'Save rations for the stretches where you cannot reach a kitchen, not for convenience.',
    ],
  },
  'minecraft-26-html5-2026': {
    howToPlay: [
      'Punch a tree for wood and craft the tools that let you mine stone and ore.',
      'Place a shelter with a closed door before nightfall, when the mobs come out.',
      'Work through the crafting table to build better tools and armour from mined ore.',
      'Keep food on hand, since hunger drains as you mine and travel.',
    ],
    faq: [
      { question: 'What changed in Minecraft 26?', answer: 'Versions are named by year instead of by number, and the content arrives as a run of smaller updates rather than one big release.' },
      { question: 'Can I play it without an account or an install?', answer: 'The browser build opens straight into a world, so there is nothing to download and no separate client to launch for a single session.' },
      { question: 'Does Creative mode exist here as well?', answer: 'Creative mode removes hunger and the hostile mobs, which makes it a quiet place to build large structures without a fight.' },
    ],
    tips: [
      'Dig a shelter before dark and put a door on it; a lit hole is not safe.',
      'Plant a farm early so food stops depending on what you happen to find in caves.',
      'Keep an eye on the hunger bar, since it decides what you are still able to do.',
    ],
  },
  'minecraft-offline-edition-html5-2011': {
    howToPlay: [
      'Break a tree by hand and turn the wood into a crafting table and a pickaxe.',
      'Mine stone and ore with the pickaxe, then smelt and craft better gear.',
      'Build a walled shelter with a door before the hostile mobs come out at night.',
      'Farm food so your hunger bar stops dropping while you dig and build.',
    ],
    faq: [
      { question: 'Do I need a Mojang account to play this edition?', answer: 'The point of the offline build is that it runs in the browser without logging in or launching a separate client, which suits a quick session.' },
      { question: 'Is this the same as the full Minecraft release?', answer: 'It is the same sandbox loop running in a browser, but not the official release with the launcher, the account system or the wider mod and server support.' },
      { question: 'How do I survive the first night?', answer: 'Dig a hole with sides, roof it over, cut a door and light it. That takes a few minutes of the first day and covers most of the night.' },
    ],
    tips: [
      'The first ten minutes decide the run: wood, then a pickaxe, then a roof.',
      'Torches cost little and keep mobs from spawning right next to your door.',
      'Store food in chests so you are not carrying weight while you mine.',
    ],
  },
  'san-andreas-html5-2004': {
    howToPlay: [
      'Use the map and the coloured marker to find the mission the story asks for next.',
      'Steal a car, drive it to the marker and keep the vehicle for the trips between cities.',
      'Take over a street by fighting the gang that holds it until the area changes to your colour.',
      'Watch the hunger meter, stop for food and raise the weapon skills at the gym as you go.',
    ],
    faq: [
      { question: 'Which city do you start in?', answer: 'CJ starts in Los Santos around Grove Street, and the later missions move him on to San Fierro and Las Venturas.' },
      { question: 'Is this the original console release?', answer: 'No. The catalogue lists this as the HTML5 browser edition of the 2004 game, so the graphics and the load times differ from the console release.' },
      { question: 'What can you do between the missions?', answer: 'You can eat to fill the hunger meter, swim, work out to raise your skills, drive around the state and take over gang territory.' },
    ],
    tips: [
      'Keep the weapon skill high at the gym, because the higher levels steady your aim.',
      'Buy a good car early, since the map is large and crossing it on foot takes hours.',
      'Save before a mission starts, so a restart costs you the street and not the whole session.',
    ],
  },
  'sonic-the-hedgehog-sms-1991': {
    howToPlay: [
      'Hold the button to run, then roll into the enemies instead of jumping on their heads.',
      'Collect the rings so that a hit costs a ring rather than a whole life.',
      'Follow the corridor to the end of the act and destroy the machine Robotnik built.',
      'Break the pots and the rocks, because the hidden items and lives sit inside them.',
    ],
    faq: [
      { question: 'How many zones does the Master System version have?', answer: 'Six, each built around one of Robotnik\'s machines, and every zone ends with a boss in front of that machine.' },
      { question: 'Is this the same game as the Mega Drive release?', answer: 'No. This is the Master System port of the 1991 Mega Drive game, with fewer acts and its own stage arrangements.' },
      { question: 'What happens when you run out of rings?', answer: 'The next hit takes a life and sends you back to the start of the act. Lose your last life and the game ends.' },
    ],
    tips: [
      'Carry a few rings through the later acts, because one mistake there costs a life.',
      'Spin dash into the loops to hold your speed instead of walking through them.',
      'Look behind the scenery in the first zones, where the extra lives hide.',
    ],
  },
  'sonic-the-hedgehog-triple-trouble-gg-1994': {
    howToPlay: [
      'Learn to fly with Tails, because parts of his route only open up above the ground.',
      'Roll into the enemies as Sonic, and use the flight of Tails to pass over them.',
      'Collect rings as you run so that a mistake costs a ring rather than a life.',
      'Clear the boss at the end of an act to open the special stage that holds a gem.',
    ],
    faq: [
      { question: 'What is the difference between Sonic and Tails?', answer: 'Sonic runs faster and spins into enemies, while Tails can fly for short distances and reaches the higher ledges.' },
      { question: 'Who are the two villains in the game?', answer: 'Dr. Robotnik and Knack the Weasel, who has joined the doctor to collect the Chaos Emeralds.' },
      { question: 'How do you get the Chaos Emeralds?', answer: 'They are awarded in the special stages that open after a boss, so clearing the acts in order matters.' },
    ],
    tips: [
      'Fly with Tails instead of walking, since the ground route in his zones is longer.',
      'Collect the rings in one run rather than chasing them one at a time.',
      'Watch the boss pattern before you rush in, because both endings need a clean jump.',
    ],
  },
  'subway-surf-web-html5-2012': {
    howToPlay: [
      'Change between the three lanes with the arrow keys, or with a swipe on a touch screen.',
      'Jump the barriers and slide under the trains and the low tunnels in the track.',
      'Collect the coins as you run and spend them on hoverboards and on power-ups.',
      'Keep a steady rhythm, because the pace rises and a late reaction means a crash.',
    ],
    faq: [
      { question: 'How does a run end?', answer: 'It ends as soon as you hit a train, a barrier or a tunnel wall. The distance and the coins decide the score.' },
      { question: 'What does the hoverboard do?', answer: 'It is bought with the collected coins and takes one crash for you, so the run continues a little further.' },
      { question: 'Can it be played on a phone?', answer: 'Yes. This is the browser edition, so the arrow keys work on a desktop and swipes work on a touch screen.' },
    ],
    tips: [
      'Stay in the middle lane when a train arrives, since it gives you time to read both sides.',
      'Bank the coins early, because a full total buys the upgrades that make the later pace easier.',
      'Slide rather than jump at a low barrier, since a jump lands you on the train behind it.',
    ],
  },
  'super-mario-bros-nes-1985': {
    howToPlay: [
      'Move Mario with the D-pad, hold the run button to sprint and jump with the other button.',
      'Break the bricks and the question blocks to pick up coins, mushrooms and flowers.',
      'Stomp the Goombas and the Koopa Troopas rather than walking into them from the side.',
      'Reach the flagpole to clear a level, then take the axe in the castle to drop Bowser.',
    ],
    faq: [
      { question: 'How many levels does the game have?', answer: 'Eight worlds of four levels each, 32 levels in total, before the final castle and the rescue of the princess.' },
      { question: 'What does the fire flower do?', answer: 'It turns big Mario into a fighter who throws fireballs, and those fireballs clear several enemies at once.' },
      { question: 'Do you have to fight Bowser at the end of every world?', answer: 'No. Each castle holds a Bowser, but you can also slip past him and use the axe to drop him into the lava.' },
    ],
    tips: [
      'Keep the mushroom once you have it, because a Koopa catch costs you the size and a life.',
      'Time the jump so the Goomba is under you, and you bounce it instead of taking the hit.',
      'Look for the hidden block near the start of a level, since the coins there pay for a bigger Mario.',
    ],
  },
  'the-king-of-fighters-97-plus-arcade-1997': {
    howToPlay: [
      'Pick a team of three, and try the unlocked Orochi fighters, whose specials hit harder.',
      'Block with the stick held back, and roll under the projectiles with light punch and light kick.',
      'Input the quarter-circle and the attack button together to bring up the special moves.',
      'Hold the Desperation Move for low health, because it can finish a round on its own.',
    ],
    faq: [
      { question: 'What is different from the original \'97?', answer: 'The hidden Orochi fighters are unlocked, the power gauge fills faster, and the roster carries extra specials and moves.' },
      { question: 'How do I perform a Desperation Move?', answer: 'It needs a quarter-circle motion and the right attack button. The screen-clearing super is a last measure at low health.' },
      { question: 'Can I block a projectile?', answer: 'Holding the stick back blocks a standing strike. For a projectile, roll instead by pressing the light punch and light kick together.' },
    ],
    tips: [
      'Practise the roll, since it answers the fireballs that a standing guard does not stop.',
      'Poke with the long normal attack before you commit to a special move.',
      'Keep gauge for a super, because a round rarely turns without one.',
    ],
  },
  'the-legend-of-zelda-breath-of-the-wild-switch-2017': {
    howToPlay: [
      'Climb the nearest tower to reveal that region of the map and open up fast travel.',
      'Look for shrines in the wild and solve their puzzles to collect Spirit Orbs.',
      'Cook meals before long climbs, since cold drains your stamina faster than food stores.',
      'Clear the four Divine Beast dungeons to weaken Ganon and unlock new abilities.',
    ],
    faq: [
      { question: 'Is this the same game as the 2017 Switch release of Breath of the Wild?', answer: 'The catalogue lists this entry as an HTML5 release of Nintendo\'s 2017 game, so it plays in a browser tab rather than from a Switch cartridge or a disc.' },
      { question: 'What should I do first when the game starts?', answer: 'Head down the mountain, find a cooking pot and a weapon, then look for a shrine or a tower, because cold and stamina drain start working against you early.' },
      { question: 'How do I get more hearts in Hyrule?', answer: 'Shrines award Spirit Orbs, and the goddess statues scattered around the kingdom trade those orbs for extra heart containers or a larger stamina wheel.' },
    ],
    tips: [
      'Keep a meal cooked and equipped; the heat rise is worth the short stop at the pot.',
      'Sprint in bursts and watch the stamina wheel, or you will slip halfway up a cliff.',
      'Save before a Divine Beast fight, since a boss you cannot retry means a long walk back.',
    ],
  },
  'tower-bloxx-flash': {
    howToPlay: [
      'Slide the crane left and right to line the incoming block up over the top of the tower.',
      'Release the block with a click or a key press and watch whether it sits flat.',
      'Keep every floor centred, since an overhang makes the whole lower section wobble.',
      'Correct for wind in later rounds, because it nudges the block sideways while it falls.',
    ],
    faq: [
      { question: 'Why does my tower lose floors in Tower Bloxx?', answer: 'A block that hangs over the edge makes that part of the tower unbalanced, and the game breaks off the offending storeys, taking your height down with them.' },
      { question: 'What gets harder as the levels go up?', answer: 'The crane moves faster and travels further, blocks drop from higher up, and wind pushes them sideways, so the margin for a clean placement gets thin.' },
      { question: 'Is Tower Bloxx a puzzle game or an action game?', answer: 'It is a casual arcade puzzler from Digital Chocolate in 2006, played as a series of towers with no long campaign to work through.' },
    ],
    tips: [
      'Release the block on the beat of the crane\'s sway rather than the moment it looks aligned.',
      'Fix the lower floors before chasing height, since a bad base undermines everything above it.',
      'Let a block fall slightly higher when wind is pushing it and counter the drift with the crane.',
    ],
  },
  'vice-city-html5-2002': {
    howToPlay: [
      'Open the map, find the next story marker and drive or walk to the entry point.',
      'Pull the driver out of a parked car to steal it and pick a radio station while you cruise.',
      'Change cars and duck into an alley or a garage to shake the police off your tail.',
      'Pick up the hidden packages around the island to unlock the military weapons.',
    ],
    faq: [
      { question: 'Is this the retail GTA: Vice City or a remake?', answer: 'It is the 2002 original running in a browser through the open-source reVC engine, with the map streamed in, so the missions and the city are the retail ones.' },
      { question: 'How do I save my progress in the browser version?', answer: 'A save manager on the page accepts your .b file from the PC or PS2 release, and lets you download a backup of the current progress.' },
      { question: 'Can I play Vice City on a phone?', answer: 'Yes. The browser build adds on-screen touch controls for mobile devices, while a keyboard and mouse cover the desktop version.' },
    ],
    tips: [
      'Change cars when the wanted stars appear, because the police keep tracking the car you were in.',
      'Park facing the exit when you reach a hideout, since reversing out of one wastes whole seconds.',
      'Save from the pause menu after each mission so a browser crash does not cost the whole run.',
    ],
  },
  'wow-new-fantasia-arcade-2002': {
    howToPlay: [
      'Draw a block of colour inside the silhouette to uncover more of the hidden picture.',
      'Keep every edge of the block within the picture, since stray parts are wiped away.',
      'Watch the pointer in the bar above the field, it drifts toward the second portrait as you hesitate.',
      'Cover a wide area in one move to pull the pointer back toward the first portrait.',
    ],
    faq: [
      { question: 'How do I win a round of WOW New Fantasia?', answer: 'Uncover 80 percent of the picture inside the time limit and end the round with the first portrait showing, otherwise the round restarts from the beginning.' },
      { question: 'What does the bar at the top of the screen do?', answer: 'Its pointer slides toward the second portrait the longer you take, and it jumps that way whenever a large piece of the picture is uncovered at once.' },
      { question: 'What is different here compared to the earlier Fantasia games?', answer: 'The monster backgrounds are gone and the pressure now comes from the sliding meter and the clock, while enemies still move through the field.' },
    ],
    tips: [
      'Plan the shape of your next block before committing, since a rushed square loses more than a small one.',
      'Fill wide areas in a single move, that pulls the pointer back faster than several small blocks.',
      'Never let a block overlap an enemy, the whole shape disappears and the clock keeps running.',
    ],
  },
}
