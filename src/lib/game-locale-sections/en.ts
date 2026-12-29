import type { GameLocaleSection } from '../game-locale-sections'

// The steps, the questions and the tips of the English pages. Every English
// page that carries these blocks shows its own guide, so the panels below the
// overview never print the same sentences on every title of the catalogue.
export const en: Record<string, GameLocaleSection> = {
  '1945-iii-arcade-2000': {
    howToPlay: [
      'Hold the plane on one side of the screen and slide it through gaps in the incoming volleys.',
      'Collect the P power-up as soon as it drops so the main gun reaches full strength.',
      'Bank a sub-weapon from a destroyed enemy when the stage throws heavy fire at you.',
      'Spend a bomb to clear the screen when bullets box you in and no escape route is left.',
    ],
    faq: [
      { question: 'Do I aim the plane\'s shots?', answer: 'No. The main gun fires automatically, so all of your attention goes to dodging and to picking up power-ups.' },
      { question: 'What does the P icon do?', answer: 'It raises the power level of your main gun, so the plane fires a wider and stronger stream as you collect it.' },
      { question: 'Can I clear the screen when the bullets get thick?', answer: 'Yes. Bombs are limited, and one wipes the bullets away, which buys time in a crowded stage or against a boss.' },
    ],
    tips: [
      'Stay high when bullets are rising, but pull back before you reach the top edge.',
      'Keep a bomb in reserve for the boss, since a second-phase pattern often leaves no gap.',
      'Collect the P icon early in a stage, because later waves punish a thin main gun.',
    ],
  },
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
  'amazing-spider-man-the-web-of-fire-32x-1996': {
    howToPlay: [
      'Hold the action button to charge a jump, release it, and keep moving to clear wide gaps.',
      'Fire a web line at a wall to swing across chasms and reach ledges that jumps cannot reach.',
      'Chase down the small red health icons left behind by defeated enemies to refill your meter.',
      'Learn the layout of a stage before you chase speed; the enemy waves arrive on a set route.',
    ],
    faq: [
      { question: 'How do I refill health?', answer: 'Defeated enemies drop small red icons that refill the meter, so clearing a wave is also the way to stay alive for the next one.' },
      { question: 'Is the web swing free to use?', answer: 'Yes, it costs nothing and can be used mid-jump, but the line needs a nearby wall or ledge to anchor to.' },
      { question: 'Should I chase a high score?', answer: 'The stages are short enough that replaying one route until it is clean works better than chasing variety, since every run follows the same order.' },
    ],
    tips: [
      'Web-swing over enemies you cannot reach; a shot taken from above often ends a fight in one hit.',
      'Keep moving between stages, because the meter refills only when you collect the drops.',
      'Learn the layout first; backtracking for a missed item costs more time than a cautious pass.',
    ],
  },
  'amazing-spider-man-vs-kingpin-segacd-1993': {
    howToPlay: [
      'Swing on web lines to cross the gaps between buildings and land on the next ledge.',
      'Shoot webbing from a distance to take out guards before they close in on you.',
      'Read the spider-sense warning and move away from the attacker it flags.',
      'Search each interior for the items the level requires, then go after the Kingpin.',
    ],
    faq: [
      { question: 'Do you have to fight every guard?', answer: 'No. Webbing a guard from a distance, or slipping past him, is often cheaper than a melee exchange with the whole room.' },
      { question: 'What does the spider-sense do?', answer: 'It flashes a warning when an enemy is about to strike, which gives you a moment to jump, swing or web away instead of taking the hit.' },
      { question: 'Is the Kingpin the last stop?', answer: 'The Kingpin\'s plot is the thread the levels follow, so the confrontation with him is where the story of the game comes to a head.' },
    ],
    tips: [
      'Swing high to keep rooftops between you and ranged guards for most of a room.',
      'Use webbing on the tougher henchmen first, then close in on what is left.',
      'Check the corners of an interior; items are rarely in the middle of the path.',
    ],
  },
  'android-assault-segacd-1994': {
    howToPlay: [
      'Fly the jet across the opening stretch and shoot down the first formations.',
      'Shift into the ground form when the stage slows and cover starts.',
      'Pick up spread fire and homing missiles from the machines you drop.',
      'Dodge the boss pattern first, then punish it in the walker form.',
    ],
    faq: [
      { question: 'How do I switch between the two forms?', answer: 'Transformation happens during play, and each form suits a different stretch: reach and speed in the air, strength and staying power on the ground.' },
      { question: 'What do the power-ups add?', answer: 'Spread shots widen your coverage, and homing missiles chase enemies on their own, which helps against the dense formations in later stages.' },
      { question: 'Is the action the same the whole way through?', answer: 'Fast aerial shooting gives way to slower ground passages, where your position matters more than how quickly you move.' },
    ],
    tips: [
      'Stay in the jet over open ground, then switch before the ground section starts.',
      'Save the homing missiles for packed formations instead of single enemies.',
      'Use the walker\'s extra health to trade hits with the boss rather than dodge forever.',
    ],
  },
  'angry-birds-2-html5-2015': {
    howToPlay: [
      'Pull the sling band down to the left, aim across the structure, and let go to launch.',
      'Tap in mid-flight to call up the bird\'s special move, such as a dash or a blast.',
      'Choose your birds before the level starts and send the right one at each material.',
      'Use a spell or the Mighty Eagle when the remaining pigs are out of reach.',
    ],
    faq: [
      { question: 'What do the different birds do?', answer: 'Red charges in a straight line, Chuck gains speed to smash through wood, Bomb detonates on contact, and the Blues fan out into three.' },
      { question: 'Can I get more birds in a level?', answer: 'Sometimes. Extra birds are awarded as the destructometer fills, but the main budget is the team you bring in, so saving a bird counts.' },
      { question: 'Is the Mighty Eagle in every level?', answer: 'No. The Mighty Eagle is a one-use rescue that turns up in some levels when it is worth it, and it clears a path through the structure.' },
    ],
    tips: [
      'Take out a wooden strut at the base so the whole upper floor drops at once.',
      'Hold the Bomb bird back for a group of pigs, since one blast clears several at once.',
      'On multi-room levels, clear the near room before the back one opens up.',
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
  'animal-crossing-wild-world-nds-2005': {
    howToPlay: [
      'Read the clock and the season on the lower screen before deciding where the day goes.',
      'Dig in the soil, shake the trees and gather what the ground of the village gives up.',
      'Empty a full pocket into the chest at home, since the bag only holds so much.',
      'Order a piece of furniture from the catalogue instead of carrying one from the shop.',
    ],
    faq: [
      { question: 'Does the village keep going when the console is switched off?', answer: 'Yes. The clock follows the real time of day, so the shops open and close and the days pass while the console is off, and a day that goes by is a day you cannot get back.' },
      { question: 'How do I move things around in my house?', answer: 'Furniture can be picked up and placed with the touch screen, and the catalogue lets a new piece be ordered from home instead of carried back from the shop.' },
      { question: 'Can I visit a friend in the browser version?', answer: 'The Nintendo DS release carried local wireless, so two systems close to each other could open the same village and walk around in it together.' },
    ],
    tips: [
      'Buy a shovel early, since the fossils and the buried items are easy to miss without one.',
      'Keep the pocket empty between trips, because a full bag stops you catching anything.',
      'Set the clock in bed one day at a time, so a whole season does not slip past.',
    ],
  },
  'asphalt-4-elite-racing-java-2008': {
    howToPlay: [
      'Steer with the left and right keys and keep the car off the barriers on tight city streets.',
      'Hold the nitro key on the straights to pull away from the pack.',
      'In a takedown event, drive into rivals to take them out and collect the bounty.',
      'Spend the cash you earn between events on the car and on its upgrades.',
    ],
    faq: [
      { question: 'What kinds of events are in Asphalt 4?', answer: 'A mix: races to the finish, cash-collection runs where you gather a target amount, and takedown events where wrecking a set number of rivals is the goal.' },
      { question: 'Does the car handle like a simulator?', answer: 'No. The handling is arcade-simple, with sharp turns, wide slides, and collisions you can lean into rather than a physics model to learn.' },
      { question: 'Which version runs in the browser?', answer: 'Gameloft\'s Java ME edition, the feature-phone build of the same game, and the browser page runs that version rather than a handset.' },
    ],
    tips: [
      'Bank the nitro for the last straight instead of spending it in a crowded corner.',
      'On cash runs, the money on the road is often worth a detour off the ideal line.',
      'Upgrade the boost before the engine; more boost is worth more than raw speed.',
    ],
  },
  'asphalt-6-adrenaline-java-2010': {
    howToPlay: [
      'Steer left and right through the city corners and hold the drift through the bends.',
      'Take jumps clean to charge the boost meter, since a rough landing wastes it.',
      'Pick up nitro cans on the road to push the boost bar toward full.',
      'Spend your winnings on a new car and on engine, tyre and boost upgrades.',
    ],
    faq: [
      { question: 'What does Adrenaline mode do?', answer: 'With the boost bar full, Adrenaline gives the car a surge of speed that lets you overtake the field and barrel through rivals.' },
      { question: 'How do I earn boost?', answer: 'Two ways: drifting a corner and landing a clean jump both charge the meter, and nitro cans scattered on the track add to it.' },
      { question: 'Are bikes in Asphalt 6?', answer: 'Yes. Bikes sit alongside licensed cars, and the choice of vehicle changes how a race feels before a single upgrade is bought.' },
    ],
    tips: [
      'Hold the drift instead of straightening out, because that is where the boost comes from.',
      'Save a full bar for the final straight and use it to close the gap.',
      'Keep clear of traffic while boosting, since a crash costs more than the boost gains.',
    ],
  },
  'assassins-creed-java-2007': {
    howToPlay: [
      'Run and jump across rooftops, then climb the walls that lead to the next level.',
      'Approach a guard from behind to assassinate him before he raises the alarm.',
      'Fight in the open when you must, and time the strike that breaks his guard.',
      'Collect the blue memory orbs to recover health and sync at the right moments.',
    ],
    faq: [
      { question: 'Is this a phone-sized version of the console game?', answer: 'No. It is Gameloft\'s Java ME adaptation, a 2D side-scrolling version built for feature phones rather than the full console release.' },
      { question: 'What are the blue orbs for?', answer: 'They restore health as you collect them, and each one also marks a point where Altaïr synchronises with the city around him.' },
      { question: 'Do I have to fight every guard?', answer: 'No. A quiet assassination from behind is the cheapest option, and haystacks and crowds give you cover when a patrol spots you.' },
    ],
    tips: [
      'Take the rooftops between objectives, because the street is where the guards are.',
      'A missed assassination turns into a loud fight, so plan the approach first.',
      'Drop into a haystack before a search pattern catches you mid-street.',
    ],
  },
  'atari-karts-jaguar-1995': {
    howToPlay: [
      'Choose a character and their vehicle on the start screen, then pick a cup to enter.',
      'Hold accelerate on the straights and tap brake before a tight corner to set up a drift.',
      'Drift through hairpins to carry speed out of the bend instead of straightening the kart.',
      'Collect item boxes for boosts and protection, then spend them on the rival ahead.',
    ],
    faq: [
      { question: 'Do the racers have individual handling?', answer: 'Yes. Each character drives a different kart with its own balance on corners, so a vehicle that feels loose can still win once you learn its rhythm.' },
      { question: 'Can I race against a friend?', answer: 'Racing is single-player cup racing against computer opponents. Two-player support is not listed in the catalogue record for this Jaguar release.' },
      { question: 'How long does a race take?', answer: 'Most tracks are short enough to finish in a couple of minutes, which makes the cup format a quick stop rather than a long session.' },
    ],
    tips: [
      'Learn one track inside out before chasing a cup; shortcuts are easier to use once you know where they open.',
      'Drift early on a corner. The kart keeps most of its speed and you pull ahead on the exit.',
      'Save a defensive item until someone is right behind you, not when they are far back.',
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
  'baseball-stars-color-ngpc-1999': {
    howToPlay: [
      'Pick your lineup and take the field, then read the pitcher\'s motion before you swing.',
      'Tap the swing button as the ball reaches the plate, and aim with the directional pad.',
      'On defence, select the pitch type and location, then take control of a fielder.',
      'Watch the pitch count and keep your pitcher fresh for the later innings.',
    ],
    faq: [
      { question: 'How does batting work?', answer: 'The swing is a timing check rather than a button mash. Hit the button at the right moment and the pad decides where the ball goes, from a single to a long drive.' },
      { question: 'Is there team management between games?', answer: 'You can change who bats and fields. The catalogue record highlights team management as part of the game, so your roster decisions affect results.' },
      { question: 'Can two players share a game?', answer: 'The Neo Geo Pocket Color is a single handheld and the record does not list a two-player mode, so the game is designed for one player at a time.' },
    ],
    tips: [
      'Mix your pitch locations early so the hitter has no rhythm to settle into.',
      'Aim bunts and soft contact toward the open side of the field to steal a base.',
      'Swap in a fresh reliever before the ninth if your starter is running out of steam.',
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
  'big-bang-pro-wrestling-ngpc-1999': {
    howToPlay: [
      'Choose a wrestler from the roster, then step into the ring to start the match.',
      'Land punches and kicks to drain your opponent\'s health and build your spirit gauge.',
      'Grapple when your opponent is close to open a hold or set up a throw.',
      'Spend a full spirit gauge on a special move once their health is low.',
    ],
    faq: [
      { question: 'How do I win a match?', answer: 'You win by pinning the opponent for a three count or making them submit. Both options need their health drained first, so damage comes before the finish.' },
      { question: 'What is the spirit gauge for?', answer: 'It fills as you land attacks and represents your momentum. When it is full you can unleash a special move, usually the fastest way to break a stalemate.' },
      { question: 'How many wrestlers are in the roster?', answer: 'The catalogue record highlights a roster of colourful wrestlers without giving a number, so treat the count as a bonus to discover rather than a fact.' },
    ],
    tips: [
      'Keep the combo short and clean; the spirit gauge is worth more than extra damage.',
      'Move toward the ropes before a throw so you can use the rebound on your next attack.',
      'Save a reversal for the moment your opponent winds up a big move.',
    ],
  },
  'bleach-vs-naruto-3-01-flash-2007': {
    howToPlay: [
      'Pick a fighter from either series and learn the two or three moves they rely on.',
      'Dash and jump around the arena to control the space in front of your opponent.',
      'Land a light attack into a heavy one to open up a special move.',
      'Hold the energy bar back for a special or an awakening in a tight exchange.',
    ],
    faq: [
      { question: 'Is this an official game?', answer: 'No. It is a fan project by KoolArchive, released as a browser Flash game in 2007, and it holds no licence from either manga publisher.' },
      { question: 'What does the energy gauge do?', answer: 'It fills as the fight goes on and pays for the special moves and the awakening state, which is where the biggest damage comes from.' },
      { question: 'How many fighters can I choose from?', answer: 'Several from both series, each with a distinct moveset, so the roster is wide enough that the character choice changes the match.' },
    ],
    tips: [
      'Memorise two or three moves per character rather than the whole moveset.',
      'Keep moving, because a cornered fighter has no room to back off from a combo.',
      'Save the awakening for when your opponent has already lost health.',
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
  'bloxorz-flash-2007': {
    howToPlay: [
      'Roll the block with the arrow keys and let it tip onto the next face.',
      'Watch which face is down, since a block on its long side cannot fall into the hole.',
      'Cross switches and bridges only once the tile beneath them has been tested.',
      'Roll back onto solid ground before you reach the edge of a platform.',
    ],
    faq: [
      { question: 'How do I win a level?', answer: 'The block has to stand upright on its smallest face directly over the square hole; anything else leaves the level unsolved.' },
      { question: 'What are the fragile tiles for?', answer: 'They hold a route open for one crossing and crumble on the next, so a path that works going out may not work coming back.' },
      { question: 'How many stages are there?', answer: 'Thirty-three, from a plain opening run to stages that combine switches, moving platforms and tiles that break under weight.' },
    ],
    tips: [
      'Plan two rolls ahead, because a block on the wrong face blocks the next move.',
      'A switch is only useful if you can still reach the bridge it opens.',
      'On moving platforms, count the moves before the ground shifts again.',
    ],
  },
  'bomberman-nes-1985': {
    howToPlay: [
      'Move through the maze with the D-pad and place a bomb with the action button.',
      'Walk clear of the blast before the fuse reaches the bomb.',
      'Break the soft blocks to find the power-ups and the exit.',
      'Clear every enemy on the stage before the clock runs down.',
    ],
    faq: [
      { question: 'How is a Bomberman stage cleared?', answer: 'Every enemy has to be gone and then you step through the exit, which sits under one of the soft blocks on the map.' },
      { question: 'What do the power-ups change in Bomberman?', answer: 'They add bombs, extend the blast range and raise your walking speed, so a stage opens up once you find one.' },
      { question: 'What happens when the timer runs out in Bomberman?', answer: 'The stage ends, you lose a life and the same stage starts again from the beginning.' },
    ],
    tips: [
      'Open a route away from where you stand before you place the next bomb.',
      'Take the extra bomb power-up early, since more bombs open the stage faster.',
      'Do not leave the exit until the last, because the clock keeps running.',
    ],
  },
  'break-block-html5': {
    howToPlay: [
      'Move the cursor to a tile and swap it with a neighbour above, below or beside it.',
      'Line up a run of matching blocks to sweep them off the board.',
      'Let the tiles above drop, because a fall often starts a chain of further clears.',
      'Keep a move available; when no swap makes a match, the round ends.',
    ],
    faq: [
      { question: 'What ends the game?', answer: 'The round finishes when the board is full and no swap can create a group of three or more, so keeping one spare match in mind is what keeps you going.' },
      { question: 'How do chain reactions happen?', answer: 'When tiles drop into a gap they can complete a new group, which clears again and sends more tiles falling, so a single well-placed swap can clear half the grid.' },
      { question: 'Is anything based on chance?', answer: 'No. The tiles fall where there is room and the matches are made by your own swaps, so a bad board is the result of your choices.' },
    ],
    tips: [
      'Look at the bottom of the grid, since falls are easier to set up there.',
      'Build one big group rather than clearing small ones as they appear.',
      'Keep a spare pair of like tiles at the edge for an emergency swap.',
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
  'brothers-in-arms-symbian-2006': {
    howToPlay: [
      'Move the soldier with the direction keys or the numeric keypad.',
      'Move into cover when enemy fire comes down the street.',
      'Let your squad suppress the defenders while you take the objective.',
      'Reload between engagements, since a magazine runs out fast in the open.',
    ],
    faq: [
      { question: 'Is this the console Brothers In Arms game?', answer: 'No. It is the 2006 Gameloft phone adaptation, trimmed to a small screen and played through the browser page.' },
      { question: 'How do I control the soldier in Brothers In Arms?', answer: 'The directional keys move and aim, and the numeric keypad carries the same commands on a layout that fits a handset.' },
      { question: 'Does the game cover the whole campaign of the console release?', answer: 'It runs a set of self-contained missions across war-torn town and street maps rather than the full console campaign.' },
    ],
    tips: [
      'Keep a wall between you and the street before you fire back.',
      'Give the squad time to suppress before you move up a corner.',
      'Reload as soon as the fire stops, not when the counter reaches zero.',
    ],
  },
  'bubsy-in-fractured-furry-tales-jaguar-1995': {
    howToPlay: [
      'Run along the floor and press jump to clear gaps, aiming for the higher platforms.',
      'Collect yarn balls as you go, since the counter tracks how many you have found.',
      'Pounce onto an enemy to defeat it and keep your momentum going.',
      'Read the stage before you jump; the traps usually sit where the path looks obvious.',
    ],
    faq: [
      { question: 'Do I need the yarn to finish a stage?', answer: 'The yarn balls are the collectibles the stage is built around, so gathering them is the main task rather than an optional extra.' },
      { question: 'Is there a jump button and an attack button?', answer: 'Both exist. The jump handles movement and the pounce doubles as the attack, which keeps the button count small on a console pad.' },
      { question: 'How hard is it for a new player?', answer: 'It is forgiving at the start and tightens later on. Stages reward patience, since rushing into a pounce often lands you on a spike.' },
    ],
    tips: [
      'Hold jump a little longer for the big leaps; a tap only clears the short gaps.',
      'Collect the yarn on the way back, not on the way in, to keep the pace steady.',
      'Attack from above rather than side-on; the pounce bounces off most enemies.',
    ],
  },
  'bust-a-move-pocket-ngpc-1999': {
    howToPlay: [
      'Aim the launcher with the directional pad and check the angle before you fire.',
      'Fire a bubble to connect with two of the same colour and make a match of three.',
      'Watch for hanging groups; when they lose their support, they drop for free.',
      'Keep the pile low on one side so you have room to shoot from there.',
    ],
    faq: [
      { question: 'What happens when a shot does not match?', answer: 'The bubble sticks to the board and the ceiling moves closer to the launcher. Fill the space down to the danger line and the run ends.' },
      { question: 'Are there power-ups?', answer: 'The portable release adds some helpful items, but the core loop stays the same: aim, match three, and let the rest of the pile collapse.' },
      { question: 'How do I get better at aiming?', answer: 'Look at the empty spaces rather than the colours. A bubble fired into a gap that supports a large group can clear a whole column in one go.' },
    ],
    tips: [
      'Aim for the sides of the board, where a clean break opens a big hole.',
      'Fire a spare bubble under a group that is already unsupported to trigger a chain.',
      'Count the rows you have filled before you take a shot; it stops panic aiming.',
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
  'call-of-duty-black-ops-nds-2010': {
    howToPlay: [
      'Move the soldier with the D-pad and fire with the L button.',
      'Aim by sliding the stylus across the screen at the target.',
      'Take cover when the fire gets heavy, since health recovers over time.',
      'Pick up the intel items scattered on the stage to earn experience for the multiplayer loadouts.',
    ],
    faq: [
      { question: 'How do the touch controls work in this version?', answer: 'Movement and actions sit on the buttons, while the stylus is what points the weapon and the L button sends the shot.' },
      { question: 'Is the campaign the same as the console Black Ops?', answer: 'It is a shortened version built for the handheld, with its own short missions rather than the full console campaign.' },
      { question: 'Can you play with other people locally?', answer: 'The Nintendo DS build carries a local multiplayer mode, so several players can share the handheld.' },
    ],
    tips: [
      'Aim before you move, since the stylus follows the point you choose.',
      'Let the health meter refill before you push into the next room.',
      'Take the grenades to a corner, where the enemies gather together.',
    ],
  },
  'cannon-fodder-jaguar-1995': {
    howToPlay: [
      'Select a soldier with the cursor, then click a spot on the map to send him running.',
      'Hold the fire command so the soldier shoots enemies that come into his range.',
      'Use the terrain: place troops behind hills and trees to block incoming fire.',
      'Take out enemy emplacements from a distance before you send the squad close.',
    ],
    faq: [
      { question: 'Is this an arcade shooter or a strategy game?', answer: 'It is both, and the strategy side dominates. You issue orders and reposition soldiers rather than aiming a crosshair, so planning matters more than reflexes.' },
      { question: 'Can I recover a lost soldier?', answer: 'A soldier killed in action stays out for the rest of the mission, so it is worth pulling him back before he gets into trouble.' },
      { question: 'How does the Jaguar version compare to the computer original?', answer: 'The Jaguar release comes from the same Sensible Software series and keeps the squad command structure, so it plays like the campaign games rather than an arcade variant.' },
    ],
    tips: [
      'Send two soldiers at a time, never one; a lone soldier cannot cover both sides.',
      'Walk to the crest of a hill before firing, since open ground exposes your whole squad.',
      'Save smart bombs for the moment a squad of enemies bunches around a building.',
    ],
  },
  'captain-america-and-the-avengers-arcade-1991': {
    howToPlay: [
      'Pick one of the four heroes; each has its own weapon and its own strengths in a brawl.',
      'Clear the walking stages by punching and jumping, then use the ranged weapon in the shooting sections.',
      'Take help from the guest heroes who turn up mid-stage to soften up the larger groups.',
      'End every stage with its named villain, and finish the fifth stage to complete the story.',
    ],
    faq: [
      { question: 'How many heroes can I play as?', answer: 'Four at the start: Captain America, Iron Man, Vision and Hawkeye. Each one fights with a different weapon, so the character you pick changes how a stage feels.' },
      { question: 'Can more than one person play?', answer: 'Yes, the arcade cabinet supports cooperative four-player play, with each player taking control of a different hero.' },
      { question: 'Are there shooting stages as well?', answer: 'Some stages switch to a side-scrolling shooting mode where the hero grabs a gun, so the style of combat changes partway through a stage.' },
    ],
    tips: [
      'Save your ranged weapon for the shooting stages, where the walking brawl moves do little.',
      'Let the guest heroes draw fire before you step in for the finishing hit.',
      'Watch the boss patterns instead of mashing; every villain has its own rhythm.',
    ],
  },
  'captain-commando-arcade-1991': {
    howToPlay: [
      'Pick a character before the first stage and spend a little time with them, since each one feels different.',
      'Attack, jump and use your special move together, pressing both attack buttons at once when the screen fills.',
      'Watch for thrown objects and boss projectiles, stepping aside rather than trading blows.',
      'Grab the healing items and score bonuses as you clear each wave through the city.',
    ],
    faq: [
      { question: 'How many characters are there?', answer: 'Four, each with their own weapon and specials, and you can change character between rounds if your first choice suits you badly.' },
      { question: 'Does the special attack cost anything?', answer: 'A small amount of health, yes. It wipes the surrounding enemies away, so it is worth the price in a tight spot.' },
      { question: 'How many people can play?', answer: 'Up to four at once. Extra players make the later stages and the bosses far easier to clear.' },
    ],
    tips: [
      'Spend time with one character before you trade, because each of them has its own reach and its own timing.',
      'Spend the special attack only when you are surrounded, not as a way to open an empty room.',
      'Take the health pickups, because a boss hit with an empty bar rarely ends well.',
    ],
  },
  'captain-tsubasa-vol-ii-super-striker-nes-1990': {
    howToPlay: [
      'Move the players on the pitch with the D-pad and work the ball forward.',
      'Choose between a pass, a shot and a special move from the command list.',
      'Save the stamina for the special shots, since each one costs it.',
      'Train the squad between fixtures to raise the stats of the players.',
    ],
    faq: [
      { question: 'How is this different from an ordinary soccer game?', answer: 'The matches are played next to a role-playing layer, so training and player stats carry over from one fixture to the next.' },
      { question: 'What do the special moves cost?', answer: 'They draw on the player\'s stamina, so using them often leaves him without the strength for the next shot or tackle.' },
      { question: 'Can you train the team in Captain Tsubasa?', answer: 'Between fixtures you put training into the players, and the improvement shows in the matches that follow.' },
    ],
    tips: [
      'Spread the training across the whole side rather than one striker.',
      'Spend the stamina late in a match, when the goal is worth chasing.',
      'Watch the defence too, since a goal conceded costs more than a shot missed.',
    ],
  },
  'carrier-air-wing-arcade': {
    howToPlay: [
      'Choose the jet whose weapon spread suits you, from the wide F-14D to the heavy punch of the A-6E.',
      'Slide across the lower edge of the view and fire at a steady rate, because standing still invites a swarm.',
      'Pick up matching power-ups to cycle through upgraded guns and missiles without leaving the flight path.',
      'Hold a smart bomb in reserve for the instant the screen fills up, then use it to clear the bullets.',
    ],
    faq: [
      { question: 'Which jet should I pick?', answer: 'The F-14D fires wide for crowd control, the F/A-18 is balanced, and the A-6E hits hardest along a narrow line.' },
      { question: 'How do the power-ups work?', answer: 'Collect a few matching shots and the game rolls through its upgraded arsenal, so you can swap guns in mid-flight.' },
      { question: 'Are there smart bombs?', answer: 'Yes, and they are limited. One wipes the bullets off the screen, which saves you in the crowded stretches of a stage.' },
    ],
    tips: [
      'Keep an eye on the upper edge early, since the first enemies of a wave usually arrive from there.',
      'Take out the big carriers first, because each one that dies releases a run of useful power-ups.',
      'Firing upwards is a poor trade: it leaves the ground under you with nothing watching it.',
    ],
  },
  'castle-of-magic-java-2008': {
    howToPlay: [
      'Walk and jump through side-view stages, using slopes and ledges to reach the far edge.',
      'Collect scattered objects and coins so blocked routes open and progress continues.',
      'Time your jumps around patrolling enemies instead of running straight through them.',
      'Find the exits that carry the boy further into the magical world and toward the rescue.',
    ],
    faq: [
      { question: 'How is the rescue of the missing friend handled in this quest?', answer: 'The journey is broken into connected stages. Each one ends at an exit that carries the boy further into the realm, and the final stretch of the route leads to the place where his friend is held.' },
      { question: 'Does this page carry the smaller-screen edition of the game?', answer: 'Yes. A phone edition of a larger platform game, trimmed to a handful of stages, so one run can be finished in a single sitting instead of spread over many sessions.' },
      { question: 'What makes the jumping difficult in later levels?', answer: 'Later stages widen the gaps between ledges, hide enemies in blind spots and add moving scenery. The jumps also have to be timed against patrol routes instead of taken at a steady pace.' },
    ],
    tips: [
      'Save a jump for the moment an enemy turns away; timing beats raw speed.',
      'Collect every loose item on a stage, since some gates only open when the set is full.',
      'Backtrack when a route looks unclear, because hidden ledges sit behind the scenery.',
    ],
  },
  'castlevania-harmony-of-dissonance-gba': {
    howToPlay: [
      'Move Juste with the D-pad and swing the whip at close range, then jump back before enemies close in.',
      'Chain two spell elements together to fire a combined attack that clears the screen of smaller foes.',
      'Search each room for hidden walls and breakable objects, since secrets hold the strength needed later.',
      'Watch the health bar carefully, because a fall or a hit removes the hearts you need for boss fights.',
    ],
    faq: [
      { question: 'Who is Juste Belmont?', answer: 'He is the whip-carrying heir of the Belmont clan, sent into the castle to find Maxim and to stop what Maxim set in motion.' },
      { question: 'Can spells be combined?', answer: 'Yes. Pairing two different elements produces a stronger combined cast that hits everything around you, at the cost of more magic.' },
      { question: 'Is this a two-player game?', answer: 'No, it is built for one player on the Game Boy Advance, so the whole castle run is a solo affair.' },
    ],
    tips: [
      'Use the whip for crowds and a spell for armoured foes, instead of leaning on one attack for everything.',
      'Save the combined cast for tight corridors, where it clears more ground than a single element would.',
      'Check the shifting castle map as you go, since its rooms do not stay in the same place twice.',
    ],
  },
  'cat-mario-flash-2007': {
    howToPlay: [
      'Move the cat with the arrow keys and jump with the jump key.',
      'Reach the flag at the end of the stage without touching a trap.',
      'Test the floor before you trust it, since some of it gives way.',
      'Learn the stage by meeting it, because the traps stay hidden.',
    ],
    faq: [
      { question: 'Is Cat Mario an official Mario game?', answer: 'It is a Japanese fan-made parody released as a Flash game in 2007, and it borrows the stages of the original without Nintendo involvement.' },
      { question: 'Why does the cat keep dying?', answer: 'The obstacles are designed to catch you out, so a stage often has to be repeated until every trap is known and every safe route is taken.' },
      { question: 'Are the power-ups useful in Cat Mario?', answer: 'They are part of the parody, and several of them hurt the cat instead of helping it.' },
    ],
    tips: [
      'Walk onto a suspicious platform first, before you jump onto it.',
      'Take the longer way round the obvious route, since it is safer.',
      'Note where a trap sits after every death, and avoid it next time.',
    ],
  },
  'championship-lode-runner-nes-1985': {
    howToPlay: [
      'Move the thief with the D-pad and climb the ladders on the platforms.',
      'Dig into the floor to drop a guard that comes too close.',
      'Collect every bar of gold on the stage before the guards corner you.',
      'Keep moving while a hole is open, because the floor closes over it.',
    ],
    faq: [
      { question: 'How do you stop the guards in Lode Runner?', answer: 'You dig a hole in their path and let them fall in. The pit holds them only for a short while before the floor fills it back in.' },
      { question: 'What happens if you dig a hole and fall into it?', answer: 'The thief stands in the pit until the ground closes over it, which costs the time you needed for the gold.' },
      { question: 'Does the mine change as the levels go on?', answer: 'Later stages add more guards and place the gold further apart, so the route has to be planned further ahead.' },
    ],
    tips: [
      'Dig ahead of a guard rather than behind him, so he walks into the pit.',
      'Take the gold nearest to a fresh pit before the floor closes again.',
      'Never stand still on a platform while a guard is still walking.',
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
  'chip-n-dale-rescue-rangers-nes-1990': {
    howToPlay: [
      'Throw apples at enemies and pick up the acorns they drop while moving through each stage.',
      'Send Chip up the walls that block your route, and give the glide to Dale where a drop is too long.',
      'Search the platforms above and below your path, since hidden areas often hold extra lives.',
      'With a second player, split the screen so each chipmunk watches for enemies coming from above.',
    ],
    faq: [
      { question: 'How do the brothers differ?', answer: 'Chip can scale walls that Dale cannot, while Dale glides on his ears. Between them they open routes the other cannot pass.' },
      { question: 'What are the acorns for?', answer: 'They are collected as you go, and gathering a set of them is how you earn extra lives before you run out.' },
      { question: 'Can I play it alone?', answer: 'Yes, one player handles both chipmunks. A second player simply takes the other brother and covers more ground.' },
    ],
    tips: [
      'Look up before you jump, since plenty of the danger drops onto the player from overhead branches.',
      'Save the glide for the long descents, and use Chip\'s wall climb to find the way back up.',
      'Collect acorns on the way through each stage, since a lost life costs you more than a small detour.',
    ],
  },
  'choo-choo-world-html5-2017': {
    howToPlay: [
      'Pick a starting station and lay track outward from it, choosing the direction that reaches the next town.',
      'Send a train along the finished route and check that every passenger reaches the station they wanted.',
      'Add junctions where lines meet, so one train can be redirected instead of dead-ending.',
      'Keep tracks apart so two trains never arrive at the same crossing while both are on the move.',
    ],
    faq: [
      { question: 'What is the goal in Choo Choo World?', answer: 'You are building a railway that carries passengers between stations, and the score rises with the deliveries you complete.' },
      { question: 'How many trains run at once?', answer: 'Several, and that is where the trouble starts. Once two services overlap on the same line you will need to reroute one of them.' },
      { question: 'Does it run on a phone?', answer: 'It plays in a browser, so it should open on a phone or tablet as easily as it does on a desktop.' },
    ],
    tips: [
      'Build the shortest line between two stations first, then extend outwards once the traffic is flowing.',
      'Leave gaps between parallel tracks so a slow train never blocks the one queued behind it.',
      'Watch the places where the landscape forces a bend, since a tight curve is where trains bunch up.',
    ],
  },
  'circus-charlie-nes-1984': {
    howToPlay: [
      'Move Charlie with the D-pad and jump with the action button.',
      'Time the jump over the rolling balls and the running lions.',
      'Vault the galloping horses with the pole in the third act.',
      'Ride the trapezes to the finish of the last act.',
    ],
    faq: [
      { question: 'How many acts does Circus Charlie have?', answer: 'Five, each with its own obstacle pattern: bouncing balls, lions, horses with the pole, flaming hoops and the trapeze finish.' },
      { question: 'Is the Famicom version the same as the arcade game?', answer: 'It plays the same five acts Konami showed on arcade hardware in 1984, so the routines are familiar to anyone who has seen the machine.' },
      { question: 'What are the balloons for in Circus Charlie?', answer: 'They add to your score, and the score decides the prize you receive at the end of the act.' },
    ],
    tips: [
      'Watch the pattern run through twice before you jump, since it repeats.',
      'Grab the balloons on the way, since collecting them costs nothing extra.',
      'Use the pole early on the horses, since the timing there is tight.',
    ],
  },
  'city-hunter-pce': {
    howToPlay: [
      'Walk right along the street and stop when thugs appear, since the screen will not move on.',
      'Use punches and kicks against the group, and the special attack to break through the thickest fights.',
      'Jump over or onto an enemy with the jumping kick when the crowd pushes you back.',
      'Knock enemies away to make space, then take them one at a time.',
    ],
    faq: [
      { question: 'Why can\'t I move to the next screen?', answer: 'Each section has to be cleared of its enemies first, so finish the fight before the street opens up.' },
      { question: 'What is the jumping kick for?', answer: 'It covers more ground than a standing kick and helps when enemies keep their distance or stand above you.' },
      { question: 'Is it only punching?', answer: 'No, there are close range techniques and a special move as well, and every stage ends with a boss waiting for you.' },
    ],
    tips: [
      'Clear one section completely before moving on; the screen stays put until the last thug is down.',
      'When you are surrounded, knock one enemy away and use the gap to fight the rest.',
      'Save the special attack for a crowd rather than spending it on the first opponent you meet.',
    ],
  },
  'coin-pusher-html5-2024': {
    howToPlay: [
      'Drop a coin onto the playfield and watch the pile shift forward.',
      'Aim at the top of a prize cluster, since that is where the push travels.',
      'Wait for the shelf to advance before you place the next coin.',
      'Keep an eye on the prizes sitting closest to the edge.',
    ],
    faq: [
      { question: 'How do you win in Coin Pusher?', answer: 'You shove prizes over the ledge of the shelf, and each one that tumbles into the tray adds to the score of the round.' },
      { question: 'Does the shelf move on its own?', answer: 'The shelf advances by itself from time to time, which reshapes the pile and can move a prize closer to the edge.' },
      { question: 'Where should I drop the coins?', answer: 'On top of a dense group of prizes near the top of the stack, since that is where the movement passes through most of the pile.' },
    ],
    tips: [
      'Drop one coin at a time, so you can see what each push did.',
      'Target the prizes closest to the edge once the pile is moving well.',
      'Change your target when the shelf advances, since the pile rearranges.',
    ],
  },
  'command-conquer-red-alert-dos-1996': {
    howToPlay: [
      'Raise a Construction Yard first, then add refineries, a power plant and a barracks.',
      'Send infantry and vehicles out once the base produces them and the power is covered.',
      'Guard the ore field, because losing the refineries stops the credits that build everything else.',
      'Attack a defended base with tanks and infantry together, since lone units die.',
    ],
    faq: [
      { question: 'What makes Red Alert different from the original Command & Conquer?', answer: 'The timeline is the difference. Here the Soviets and the Allies are the enemy of each other, and the campaign follows that split rather than a generic desert war.' },
      { question: 'Do I need the ore field or the Tiberium to keep building?', answer: 'Both help. Ore pays for the early structures, while Tiberium brings in larger sums once a refinery is connected to a patch of it.' },
      { question: 'Is this a single-player game or can I fight another person?', answer: 'The DOS release offers a solo campaign against computer opponents and matches against a second player on the same computer.' },
    ],
    tips: [
      'Keep a second refinery working, since one of them stops the whole base when it falls.',
      'Build the power plant before the defences, or the defences come up dead.',
      'Send tanks to a defended base as a group rather than one at a time.',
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
  'contra-1987-arcade-1987': {
    howToPlay: [
      'Run and jump through the jungle and base stages, and dive forward over incoming fire.',
      'Fire the rifle in eight directions, aiming diagonally while you jump.',
      'Shoot the floating capsules to pick up the Spread Gun, the Laser or the Machine Gun.',
      'Push through the perspective corridors and take out the Red Falcon guards inside.',
    ],
    faq: [
      { question: 'How is the arcade Contra different from the NES version?', answer: 'The cabinet game adds the corridors drawn in forced perspective and puts the enemy in the hands of the Red Falcon group rather than an alien force.' },
      { question: 'What does the Spread Gun do?', answer: 'It throws a wide fan of shots at once, which covers the space above and below you while you are moving through a corridor.' },
      { question: 'Can two people play Contra in the browser?', answer: 'Yes, the arcade release supports two players on the same machine, and the second commando makes the crowded screens easier to clear.' },
    ],
    tips: [
      'Dive forward to cross a stream of bullets, since the dive does not get you hit.',
      'Take the Spread Gun early, as the wide shot clears screens the rifle struggles with.',
      'Learn the pattern of the first corridor, because it repeats in the later bases.',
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
  'contra-hard-corps-genesis-1994': {
    howToPlay: [
      'Choose one of the four soldiers and learn that character\'s weapon and special move before the first stage.',
      'Run, jump and fire in several directions at once, since enemies attack from above and from behind.',
      'Hold the burst attack back for the moment the screen fills, saving it for the situations you cannot dodge.',
      'Decide your branch as early as you can, because the route decides what waits further ahead.',
    ],
    faq: [
      { question: 'What makes this one different?', answer: 'Its branching stage routes mean the path chosen early on decides which stages and guardians appear later in the run.' },
      { question: 'Can two people play together?', answer: 'Yes, a second player can join at any time, and picking a different character usually makes co-op easier than doubling up.' },
      { question: 'Is it hard?', answer: 'It is known for being unforgiving, so memorizing every patrol and mastering the rolling dodge pay off more than quick reflexes.' },
    ],
    tips: [
      'Memorise where enemies appear before you move on, since respawning into a wall of fire is the usual death.',
      'Keep moving even when nothing is shooting at you, because a rolling dodge slips through enemy patterns.',
      'Hold back on long-range shots early, and let the power-ups do the work instead of spending health.',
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
  'cooking-mama-nds-2006': {
    howToPlay: [
      'Swipe the stylus across an ingredient to slice it, repeating until the pieces are even.',
      'Stir the pan in circles and flip the food when the on-screen prompt turns up.',
      'Watch Mama\'s hints, since one usually marks the exact moment a step wants.',
      'Finish each dish with a good rating to earn medals and open the next recipe.',
    ],
    faq: [
      { question: 'Do I need the stylus or can I play with buttons?', answer: 'The recipes are built for the touch screen, so the stylus does the chopping, the stirring and the flipping. A mouse works as a substitute.' },
      { question: 'What do the medals at the end of a dish mean?', answer: 'They grade the cooking, from a poor result up to a perfect one, and they raise the score you collect for the restaurant.' },
      { question: 'Is Cooking Mama a single-player game?', answer: 'It is built for one cook at a time, and the challenge comes from the mini-games rather than from anything a second player would add.' },
    ],
    tips: [
      'Watch the rhythm of a step instead of the motion, since timing scores more than speed.',
      'Read Mama\'s comment before the next step, since she points out what went wrong.',
      'Keep the stylus on the screen while the pan heats, so the flip lands on time.',
    ],
  },
  'cool-cool-jam-ngpc-1999': {
    howToPlay: [
      'Watch the notes scroll and learn the shape of the track before you press anything.',
      'Tap the matching button as the note crosses the target line on the screen.',
      'Keep the chain alive; every connected hit feeds the score multiplier.',
      'Start on an easier difficulty to learn the pattern, then move up a level.',
    ],
    faq: [
      { question: 'Do I need a special accessory?', answer: 'The game is played with the handheld\'s own buttons, and the notes in the lane tell you which to press and when.' },
      { question: 'What happens if I miss a note?', answer: 'The song carries on, but your chain breaks and the multiplier resets, so a few late taps can cost you more than they look like they will.' },
      { question: 'Is it hard for someone with no rhythm?', answer: 'Most tracks are slow at the easier setting, which gives you time to spot the pattern, and every song becomes noticeably easier the second time through.' },
    ],
    tips: [
      'Use the easier setting for a new song; speed is easier to add than to remove later.',
      'Watch the note icons rather than the target line, so you can prepare early.',
      'Play with the sound on; the beat tells you the timing better than the screen does.',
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
  'crimson-room-flash-2004': {
    howToPlay: [
      'Move the cursor around the screen and click anything that responds, filling your inventory as you go.',
      'Drag one inventory item onto another to combine them into a tool or to reveal a hidden clue.',
      'Use a found item on a feature of the room itself, since many objects double as parts of a lock.',
      'Work through the smaller puzzles first, because the lock near the door depends on the rest.',
    ],
    faq: [
      { question: 'How do you escape the Crimson Room?', answer: 'Collect and combine items, then apply them to the room until the door mechanism is solved and opens.' },
      { question: 'Is CRIMSON ROOM a one-player puzzle game?', answer: 'Yes, it is a solo escape room where one person searches, combines and deduces.' },
      { question: 'Are there hints in the game?', answer: 'No explicit hints. Progress comes from noticing small details and testing items on the surroundings.' },
    ],
    tips: [
      'Pick up every object you can, even dull ones, since inventory pieces combine into later answers.',
      'Zoom in on odd marks on the walls, because the puzzle often hides in the plainest surface.',
      'Try items on the door and the walls as soon as you get them rather than saving them.',
    ],
  },
  'crusader-of-centy-genesis-1994': {
    howToPlay: [
      'Swing Corona\'s sword at monsters, and hunt for the heart containers that raise how much damage he can take.',
      'Talk to the animals you meet and let them travel with you, since each grants a different special ability.',
      'Swap the equipped animal to match the obstacle ahead, freezing a foe or building a bridge when needed.',
      'Spend the rupees you collect on items from shops, saving a share for healing before tougher dungeons.',
    ],
    faq: [
      { question: 'What do the animal companions do?', answer: 'Each one gives Corona a power his sword cannot do, such as chilling a foe solid or raising a bridge over a gap.' },
      { question: 'Is this a familiar style of adventure?', answer: 'It borrows the overhead view and puzzle dungeons of old top-down quests, but the animal ability system is its own idea.' },
      { question: 'Is combat real time?', answer: 'It happens as you move. Sword swings are quick, so retreating and circling a monster is often safer than trading hits.' },
    ],
    tips: [
      'Equip the animal you need before leaving a room, since some passages only open for one companion.',
      'Sweep every screen for rupees, because shops are expensive and the money does not come back.',
      'Watch a boss pattern once before attacking, then hit it only after it finishes its swing.',
    ],
  },
  'crush-roller-ngpc-1999': {
    howToPlay: [
      'Guide the roller with the directional pad through the maze corridors.',
      'Roll over the floor to paint it, tracking how much of the maze is covered.',
      'Keep an escape route open so a patrolling enemy cannot corner you.',
      'Grab the power-ups that appear in the corridors and use them when blocked.',
    ],
    faq: [
      { question: 'How much of the maze do I need to paint?', answer: 'The target is around eighty percent of the floor, so a complete lap is rarely enough and you need to plan for the patches you skipped.' },
      { question: 'Do the enemies follow a fixed path?', answer: 'They patrol set routes through the corridors, which means you can learn where they come from and plan a path that avoids them.' },
      { question: 'Is this more puzzle or more action?', answer: 'It leans towards puzzle. The pressure from the enemies is real, but the thinking comes first from working out a route that covers the floor.' },
    ],
    tips: [
      'Paint the big open areas first; they fill your coverage far faster than the corridors.',
      'Corner an enemy against a wall if you can, then take the other path while it turns.',
      'Do not follow the same loop twice in a row; leave gaps to come back to later.',
    ],
  },
  'cyber-snake-html5': {
    howToPlay: [
      'Turn the snake with the arrow keys or a swipe, keeping its head pointed down an open lane.',
      'Collect the glowing energy orbs scattered around the grid, since each one makes the snake longer.',
      'Plan a route that always leaves you one way out, rather than boxing your own head in.',
      'Keep clear of the border and of your own tail, since either collision ends the run instantly.',
    ],
    faq: [
      { question: 'What makes the run end?', answer: 'Touching a wall, an obstacle or any part of your own tail ends the run straight away.' },
      { question: 'How does the snake get longer?', answer: 'Every energy orb it eats adds a segment to the tail, so length grows with every pickup.' },
      { question: 'Does Cyber Snake involve any chance or money?', answer: 'None. Every orb sits in a fixed place, and outcomes come only from how you steer.' },
    ],
    tips: [
      'Circle the arena border early to keep the middle open for when the tail gets long.',
      'Never chase an orb that sits just ahead of your own head in a tight spot.',
      'Take wider loops when the grid gets crowded, since tight corners are where snake runs die.',
    ],
  },
  'cybermorph-jaguar-1994': {
    howToPlay: [
      'Fly with the stick and morph between the fast shape and the hovering one as needed.',
      'Drop low over the terrain to find and rescue the stranded pilots.',
      'Fire your lasers at incoming ships and at turrets on the ground below.',
      'Collect power-ups as you fly to keep your shields and weapons working.',
    ],
    faq: [
      { question: 'What does the morph actually change?', answer: 'It changes how your craft handles: one form is built for speed over open ground, the other for hugging terrain and squeezing into tight spaces.' },
      { question: 'Do I have to rescue the pilots?', answer: 'Rescuing them is tied to your standing in the mission, so they are worth the detour even though the ground route is slower.' },
      { question: 'Is it hard to control?', answer: 'The controls take a little getting used to, mostly because you are constantly switching between two very different handling modes.' },
    ],
    tips: [
      'Morph before you reach the terrain, not after, so you arrive already steady.',
      'Fly low over the canyons; the good pickups sit down where the fast shape misses.',
      'Take the shields first when you find a power-up, then the weapon upgrade.',
    ],
  },
  'dark-arms-beast-buster-1999-ngpc-1999': {
    howToPlay: [
      'Move your character with the directional pad and engage monsters in real time.',
      'Collect the souls dropped by defeated enemies as you walk over them.',
      'Feed those souls to the Dark Arms to change its form and unlock new attacks.',
      'Explore the edges of each area, where hidden items and upgrades tend to sit.',
    ],
    faq: [
      { question: 'How does the weapon system work?', answer: 'You feed it souls taken from the monsters you defeat, and each combination shifts the weapon toward a different form with its own set of attacks.' },
      { question: 'Can I choose which form to end up with?', answer: 'The souls you collect decide it, so fighting the same group of monsters in a different order gives a different result.' },
      { question: 'Is there a story?', answer: 'The record mentions uncovering what caused the outbreak of monsters, so there is a narrative thread running under the dungeon crawling.' },
    ],
    tips: [
      'Check the weapon menu after every boss; a form change can open a much faster route.',
      'Feed souls in small batches early so you can see how each one shifts the form.',
      'Sweep the edges of a room before moving on; upgrades hide off the main path.',
    ],
  },
  'david-robinsons-supreme-court-genesis-1992': {
    howToPlay: [
      'Move your man with the D-pad and pass to a teammate standing open rather than forcing a shot.',
      'On defence, hold your position under the basket to block shots and cut out passing lanes.',
      'Crash the boards after a rebound and push the ball up court before the other side is set.',
      'Watch the shot clock and rotate your players, calling a timeout when a lead needs protecting.',
    ],
    faq: [
      { question: 'Do I control the whole team?', answer: 'No, you direct one player at a time and the computer handles the rest, so passing well matters more than dribbling.' },
      { question: 'What is the best way to score?', answer: 'Pass around until someone is free under the basket, then take the easy short shot rather than a forced long one.' },
      { question: 'Are there substitutions?', answer: 'Yes, and keeping tired players out is part of managing the match, along with using timeouts at the right moment.' },
    ],
    tips: [
      'Set up the half-court before shooting, since a quick pass beats a contested jumper most of the time.',
      'Call a timeout when the other side is building a run, not only when you are ahead.',
      'Keep your defender between the ball and the basket instead of chasing it around the court.',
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
  'decor-life-home-design-game-html5': {
    howToPlay: [
      'Read the client\'s brief and note the items and the style the room has to follow.',
      'Buy the required pieces first, since the happiness meter does not fill without them.',
      'Drag each item into the room and rotate it so the layout looks deliberate.',
      'Spend what is left on decoration, and watch the happiness meter and stars rise.',
    ],
    faq: [
      { question: 'What fills the happiness meter in Decor Life?', answer: 'The pieces the client asked for, and how close the room sits to the style in the brief. Extra decoration helps but costs coins.' },
      { question: 'What do the stars at the end of a room mean?', answer: 'They rate the finished room, and the total decides which commissions open up next.' },
      { question: 'Can I rearrange the furniture after placing it?', answer: 'Yes, pieces can be picked up, moved and rotated at any point, so a layout can be corrected before the room is judged.' },
    ],
    tips: [
      'Buy the required items before anything decorative, or the meter stays low.',
      'Turn each piece before you drop it, since a sideways chair reads as a mistake.',
      'Watch the coin count, because the prices in the catalog climb quickly.',
    ],
  },
  'deep-fear-saturn-1998': {
    howToPlay: [
      'Search each room for a canister of air before you commit to the next corridor.',
      'Use the harpoon at range and the blade up close, since neither wastes much noise.',
      'Seal doors behind you when a creature gets in, even if it costs time.',
      'Follow the station layout you learn, because backtracking without air is fatal.',
    ],
    faq: [
      { question: 'What is the main challenge?', answer: 'Air. The supply is finite and the station is long, so knowing where the next canister is matters more than how hard you fight.' },
      { question: 'Is it a first-person game?', answer: 'Mostly, with the camera close behind the character, which keeps the corridors claustrophobic and the creatures uncomfortably near.' },
      { question: 'Is it hard?', answer: 'Yes, and that is the design. It is a slow, punishing survival horror game where mistakes cost you the run.' },
    ],
    tips: [
      'Pick up every canister you pass, since there is no shop below.',
      'Save air for the stairs, because running out mid-journey ends the attempt.',
      'Learn one safe loop per floor before pushing towards the next exit.',
    ],
  },
  'defender-2000-jaguar-1996': {
    howToPlay: [
      'Move your ship left and right with the stick and fire with the button.',
      'Fly under a falling humanoid and catch it before it reaches the ground.',
      'Watch the scanner along the top to see what is approaching from either side.',
      'Use a smart bomb when several enemies converge and you are out of options.',
    ],
    faq: [
      { question: 'Are the humanoids worth the effort of catching them?', answer: 'Missing them is allowed but costly. A rescued one gives you an extra life, so the population is worth more to you than the points are.' },
      { question: 'What changes between the modes?', answer: 'The record lists Classic, Jaguar and Rogue variants. Classic keeps the original rules, while the others alter the enemies and the pressure on you.' },
      { question: 'How do the smart bombs work?', answer: 'They clear a crowded screen at once, which saves you when attackers arrive from both sides and you cannot shoot them all down.' },
    ],
    tips: [
      'Catch a humanoid the moment it starts to fall; it gives you room to breathe.',
      'Read the scanner before you commit to a direction rather than after.',
      'Save a bomb for a genuine pile-up, not for a single stray ship.',
    ],
  },
  'deliciously-dark-escape-html5': {
    howToPlay: [
      'Move the mouse around the room and click anything that looks as though it can be examined or picked up.',
      'Read every note and sign carefully, since the text usually carries the clue you need next.',
      'Try each item you carry on each interactive object, and change the order when a solution fails.',
      'Keep the inventory open and check what has already been used, so nothing useful is wasted.',
    ],
    faq: [
      { question: 'What controls do I need?', answer: 'Just the mouse. Everything is done by pointing and clicking, which makes it quick to pick up and easy to put down again.' },
      { question: 'Do the puzzles stump you often?', answer: 'They occasionally stall, but the answer is usually in the room rather than hidden away, so scanning the background beats guessing.' },
      { question: 'How long does it take?', answer: 'It is a short game with a handful of rooms, so an hour or two is usually enough to reach the end of it.' },
    ],
    tips: [
      'Examine the background, not only the furniture, because clues hide in plain wallpaper and floors.',
      'Try items on odd objects too, since a puzzle may want something used in an unusual place.',
      'Go back through earlier rooms after each solution, because a locked door often opens somewhere behind you.',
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
  'dicing-knight-wsc-1999': {
    howToPlay: [
      'Pick your dice combination in battle, since the throw decides the damage and the odds of a hit.',
      'Search every side room in a dungeon, because the better equipment rarely sits on the main path.',
      'Spend money in town on gear that improves your numbers before the next dungeon run.',
      'Keep a healing item in reserve, since a bad throw early in a fight can leave you short of options.',
    ],
    faq: [
      { question: 'How does the dice system work?', answer: 'Each action is tied to dice, and the result of the roll decides the strength of a hit or whether a blow connects at all, so the numbers on your character matter a lot.' },
      { question: 'Is the dungeon crawled in real time?', answer: 'Exploration moves through a map of connected rooms you clear of enemies, and combat resolves inside those rooms before you can move on to the next one.' },
      { question: 'Can you buy better gear?', answer: 'Towns along the route have shops, and the equipment you find in chests can be replaced by stronger pieces once you can afford them.' },
    ],
    tips: [
      'Roll for damage only when the target is nearly beaten, so a bad throw wastes nothing.',
      'Explore the side rooms, because they hold the items that make the deeper floors survivable.',
      'Rest and refill in town before a long descent rather than pushing on with low health.',
    ],
  },
  'dig-dug-other-1982': {
    howToPlay: [
      'Move through the soil and start carving a tunnel toward the nearest enemy.',
      'Pump an enemy twice to inflate it and burst it before it reaches you.',
      'Drop a rock from a pocket in the ground onto enemies that get close.',
      'Clear every enemy on the board before the round clock runs out.',
    ],
    faq: [
      { question: 'How do I defeat the enemies?', answer: 'You pump them with air until they swell up and burst, and a second pump finishes most of them off.' },
      { question: 'Can I block them instead?', answer: 'You can dig yourself into a pocket of soil and stay there, but that only buys a moment before they break through.' },
      { question: 'Do I have limited air?', answer: 'The pump needs refilling between shots, so you cannot keep a target inflated forever and must pick your moment.' },
    ],
    tips: [
      'Dig beside an enemy rather than in front of it, so its path closes off.',
      'Save pump shots for the moment a creature is right beside you.',
      'A rock dropped on a target spares you a pump shot entirely.',
    ],
  },
  'dj-max-emotional-sense-html5-2012': {
    howToPlay: [
      'Press the key for a lane as its note reaches the line near the bottom of the screen.',
      'Watch the falling notes rather than the audio, since timing is what the score measures.',
      'Play a track on an easy setting first, then repeat it at a harder level.',
      'Hold the combo going by keeping every judgement steady instead of rushing the busy passages.',
    ],
    faq: [
      { question: 'How do I score well in DJ Max Emotional Sense?', answer: 'Press each key as its note crosses the line. An early or late press lowers the judgement, and the multiplier depends on how steady you are.' },
      { question: 'Can I play this on a phone?', answer: 'The page is built for a keyboard, so it suits a desktop. A touch screen has no lanes to press.' },
      { question: 'What happens when I miss a lot of notes?', answer: 'The combo breaks and the multiplier drops, but the song keeps going, so you can still finish it and read the pattern.' },
    ],
    tips: [
      'Learn the note pattern of a song before you try to chase a perfect judgement.',
      'Keep the notes in sight and use the line as the only timing reference.',
      'Do not mash the keys early, since a rushed press lands before the note arrives.',
    ],
  },
  'doodle-shooter-html5-2020': {
    howToPlay: [
      'Move the ship with the mouse or a finger, and let the weapon fire on its own.',
      'Find the gap in an enemy\'s bullet pattern and hold your line through it.',
      'Collect the power-ups that widen your shot or speed up the firing rate.',
      'Stay low and central when the screen fills, since the edges crowd with enemies.',
    ],
    faq: [
      { question: 'How do you control the ship in Doodle Shooter?', answer: 'With the mouse or a finger on the screen. The craft moves to where you point, and the weapon fires by itself.' },
      { question: 'What do the power-ups change?', answer: 'They widen the spread of your shots or increase the rate of fire, which is what lets you clear the denser waves.' },
      { question: 'What ends a run in Doodle Shooter?', answer: 'The run ends when the ship is hit, because one collision costs a life and there are only a few of them.' },
    ],
    tips: [
      'Sit low and central when the screen gets busy, since that buys reading time.',
      'Take a power-up even in the middle of a wave, because the spread clears the cluster.',
      'Ignore the enemies at the edges and watch the middle gap, which is the safe lane.',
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
  'double-dragon-advance-gba-2003': {
    howToPlay: [
      'Move along the scrolling street and line up a combo with repeated punches and kicks.',
      'Fill the combo meter with consecutive hits to unlock the super move.',
      'Pick up a whip, a knife or a barrel when you need more reach than your fists give.',
      'Hold back on the first wave of thugs and save the super move for the boss.',
    ],
    faq: [
      { question: 'Is Double Dragon Advance the same game as the arcade Double Dragon?', answer: 'It is a remake of the 1987 arcade game with redrawn graphics, new stages, extra moves and added modes, published by Atlus for the GBA.' },
      { question: 'Can two people play Double Dragon Advance?', answer: 'Yes, a second player takes Jimmy Lee, and the two of you work through the stages together.' },
      { question: 'What does the combo meter give you?', answer: 'It fills as you land hits without being hit, and at full it releases the super move, the strongest attack available.' },
    ],
    tips: [
      'Throw an enemy into the others, since one throw clears a whole group.',
      'Save the super move for a boss, because the meter takes a while to fill.',
      'Step back when the screen fills up instead of trading hits in the middle.',
    ],
  },
  'double-dragon-ii-nes-1989': {
    howToPlay: [
      'Walk right and fight the groups that block the way, keeping your back to a wall where possible.',
      'Punch and kick in short combos, since enemies crowd in and long wind-ups leave you open.',
      'Grab a stunned enemy to throw them into the crowd or knee them, which breaks a group quickly.',
      'Hold back the big moves for bosses, and wait for an opening rather than charging in blind.',
    ],
    faq: [
      { question: 'Who are the brothers hunting?', answer: 'They are after the Shadow Warriors, the group responsible for Marian\'s death, and the stages walk through city streets to find them.' },
      { question: 'Can two people play?', answer: 'Yes, one player can take Billy and the other Jimmy, and covering both sides of the screen makes the crowds easier.' },
      { question: 'What is the grab used for?', answer: 'Grabbing a weakened enemy lets you throw them into the pack or strike them with a knee, which clears groups quickly.' },
    ],
    tips: [
      'Fight with your back to the screen edge, otherwise enemies grab you from behind in the crowd.',
      'Use a grab to finish a group, then move on before the next wave walks in from off-screen.',
      'Do not rush past a suspicious crate, because useful apples and extra lives sit in plain sight.',
    ],
  },
  'double-dragon-ii-the-revenge-arcade-1988': {
    howToPlay: [
      'Punch and kick the enemies that close in, and use the special move to break up a crowd.',
      'Grab a thug at close range to knee him, throw him or fling him into the others.',
      'Jump and spin to sweep several opponents at once when the street fills up.',
      'Watch your footing on the platforming sections, since a mistimed jump is fatal.',
    ],
    faq: [
      { question: 'What is the revenge in Double Dragon II about?', answer: 'Marian is killed by the Shadow Warriors, so Billy and Jimmy Lee go through the city looking for the men responsible.' },
      { question: 'What can I pick up and use in Double Dragon II?', answer: 'Later stages place weapons such as knives and dynamite, which are far more dangerous than your fists.' },
      { question: 'Is two-player co-op in Double Dragon II safe?', answer: 'Not entirely. The two players share the screen and can hit each other, so you have to keep out of your partner\'s reach.' },
    ],
    tips: [
      'Throw a thug into the crowd rather than punching him, since it clears both.',
      'Use the spinning jump kick when the screen is full, not on a single enemy.',
      'Save the knives and dynamite for the stage that resists your fists.',
    ],
  },
  'double-dragon-v-the-shadow-falls-jaguar-1994': {
    howToPlay: [
      'Walk forward and attack together to start a string that drains the opponent\'s health.',
      'Throw your opponent to the floor, then follow with a kick while he is down.',
      'Block the standing attacks and jump over the low ones, since they come from different heights.',
      'Spend the meter on a special move once your opponent is already hurt.',
    ],
    faq: [
      { question: 'How many opponents are there in the tournament?', answer: 'A run of named fighters, each with his own reach and speed, followed by the last opponent at the top of the ladder who the story is built around.' },
      { question: 'How does this differ from the earlier Double Dragon games?', answer: 'The earlier games were side-scrolling street brawls. This one is a one-on-one tournament fighter with a story standing behind the ladder of opponents.' },
      { question: 'How many buttons do I have on the Jaguar pad?', answer: 'Three action buttons, against the six of the old arcade cabinet, so the move list here is shorter than in the games the series began with.' },
    ],
    tips: [
      'Watch the wind-up before a special move, since that attack cannot be blocked late.',
      'Spend the meter on an opponent who is already hurt, not on one who is fresh.',
      'Keep the distance even, because a string that starts too far away never lands.',
    ],
  },
  'dragon-ball-advance-adventure-gba-2004': {
    howToPlay: [
      'Run through the platforming sections, jumping gaps and dodging the enemies that patrol the route.',
      'When a group surrounds you, work through them with basic attacks and save stronger techniques for later.',
      'Enter the tournament fights one-on-one, watching your opponent\'s pattern before committing to a combo.',
      'Collect the power-ups and new moves as you go, then practise them in the next battle.',
    ],
    faq: [
      { question: 'Which part of the story is it?', answer: 'It follows Goku\'s early adventures, from his childhood in the mountains to the tournament he enters as a young fighter.' },
      { question: 'Is there role-playing progress?', answer: 'Yes. New moves and power-ups are earned as the story advances, so the range of options grows steadily over the run.' },
      { question: 'How many players does it take?', answer: 'It is a solo adventure, so you are on your own with the training, the platforming and every tournament fight.' },
    ],
    tips: [
      'Practise a new technique in a tournament fight, where the slower pace lets you learn it.',
      'Clear crowds with basic attacks first, then use the special moves on whatever is left standing.',
      'Look for power-ups on the platforming routes, since they are easier to reach before the crowd scenes.',
    ],
  },
  'dragon-ball-gt-transformation-cn-gba-2005': {
    howToPlay: [
      'Pick the warrior whose reach and speed suit you, then walk into the first wave.',
      'Punch, kick and jump through the groups of enemies that block the screen.',
      'Hold the power meter until it fills, then release the ki attack on a tough target.',
      'Change fighter between stages when a different set of attacks fits the enemy better.',
    ],
    faq: [
      { question: 'Is this the Chinese release of the Game Boy Advance cartridge?', answer: 'Yes. The CN suffix in the catalogue name marks the Chinese release, and the rest of the game is the anime brawler Webfoot Technologies built for the handheld.' },
      { question: 'What happens when the power meter fills?', answer: 'The meter pays for a ki attack. Keep it charged for a boss, and remember that health and energy drain on separate gauges, so a hit hurts even a well-fuelled fighter.' },
      { question: 'Can you change character in the middle of a stage?', answer: 'Some stages let you swap to another warrior from the cast. Whoever is out decides the range and the strength of the moves you have available.' },
    ],
    tips: [
      'Learn the enemy pattern before you spend the power meter on an early wave.',
      'Hold the ki attack back for the boss instead of clearing early waves with it.',
      'Watch the stage before you jump in, since the groups arrive in fixed places.',
    ],
  },
  'dragon-the-bruce-lee-story-jaguar-1995': {
    howToPlay: [
      'Use the directional pad to move and the attack button to punch and kick.',
      'Press a direction together with the attack button to trigger a special move.',
      'Jump over enemies and obstacles, and time the landing to stay on the platform.',
      'Move along the edges of a group so they cannot surround you on both sides.',
    ],
    faq: [
      { question: 'Is it based on the film?', answer: 'Yes, it is tied to the 1993 Bruce Lee film and is a licensed game rather than an unrelated martial arts title.' },
      { question: 'Do I need to memorize special moves?', answer: 'Only lightly. The specials come from combining a direction with the attack button, so learning a few of them covers most situations.' },
      { question: 'Is it hard?', answer: 'It is a proper arcade brawler and it gets busy fast, but the controls are simple and the enemies follow predictable patterns.' },
    ],
    tips: [
      'Learn the direction-plus-attack combos early; they break a group faster than basics.',
      'Keep the jump in reserve to escape a surround instead of punching your way out.',
      'Watch the whole stage first, since later groups arrive fast and from both sides.',
    ],
  },
  'dragons-shadow-over-mystara-arcade-1996': {
    howToPlay: [
      'Pick a class from the six offered and learn which attacks and spells it gives you.',
      'Move through side-scrolling stages, striking enemies and jumping onto higher ledges.',
      'Chain directional inputs into the attack button for special moves that hit harder.',
      'Collect potions along the route and save them for the dragon and wizard encounters.',
    ],
    faq: [
      { question: 'Which class should I choose?', answer: 'Each of the six handles combat differently, from a Fighter\'s raw hits to a Magic User\'s spells. Pick one and learn what feels comfortable.' },
      { question: 'Can you play with friends?', answer: 'Co-operation is part of the design, letting a party share items and trigger combination attacks, and the arcade listing shows two-player support.' },
      { question: 'What are the potions for?', answer: 'They restore health and magic. Since magic has to last through a whole stage, drinking too early leaves you empty before a boss.' },
    ],
    tips: [
      'Learn one combo properly before adding more, because mashing attacks just gets you hit back.',
      'Explore the side paths, where treasure and power-ups hide rather than sitting on the main route.',
      'Save your magic for bosses, since ordinary enemies rarely need it.',
    ],
  },
  'dragons-tower-of-doom-arcade-1994': {
    howToPlay: [
      'Choose a class and learn what it can do, since Fighter, Cleric, Elf and Dwarf each cast in their own way.',
      'Fight through each level in real time, blocking incoming blows to save health for the boss.',
      'Loot the treasure you find and open the shops between stages to buy stronger gear and potions.',
      'Pick the branch you want before you enter, since the branch sets which levels and ending you meet.',
    ],
    faq: [
      { question: 'Is one adventurer enough?', answer: 'Yes. The game allows four adventurers at once, but a lone traveller is able to clear the whole tower with the right gear.' },
      { question: 'Why block so often?', answer: 'Blocking reduces the damage you take, which matters when a boss is landing heavy hits and your potions are running out.' },
      { question: 'Does the shopping matter?', answer: 'Yes. Treasure buys equipment and healing between stages, so how well you loot decides how the later levels treat you.' },
    ],
    tips: [
      'Block during boss combos instead of blocking every single hit, which leaves no opening to answer.',
      'Spend the treasure on healing before the final level, not on gear you will never use.',
      'Split the party roles if a friend joins, so one player casts while the others keep the boss busy.',
    ],
  },
  'dream-house-html5': {
    howToPlay: [
      'Take the brief, then set the flooring and wall covering before anything else goes down.',
      'Browse the catalogue and drag furniture into place, checking the budget counter as you go.',
      'Watch the client\'s reaction bubble and remove or replace any piece they dislike.',
      'Complete the room within budget to earn money and unlock further catalogue items.',
    ],
    faq: [
      { question: 'What do clients ask for?', answer: 'Every customer names a preferred style such as modern, classic or rustic, and reacts to whatever you place. Approval brings payment, and unlocks follow.' },
      { question: 'What happens if I overspend?', answer: 'Each room comes with a budget and every piece costs money. Buying past the limit eats into what the finished job is worth, so spend with a plan.' },
      { question: 'How many people can decorate at once?', answer: 'One at a time in this browser version, so the designer in front of the screen makes every choice about style and cost.' },
    ],
    tips: [
      'Lay down the flooring and colour scheme first; everything else looks tidier against a settled base.',
      'A cheaper matching set often pleases clients more than one expensive statement piece.',
      'Read the reaction bubbles as you place each item, and adjust before buying anything else.',
    ],
  },
  'earthworm-jim-segacd-1994': {
    howToPlay: [
      'Run and jump through the stage, firing in eight directions as you go.',
      'Use the head whip to swing across gaps and climb to high ledges.',
      'Search the edges of levels for hidden rooms and extra health.',
      'Hold the super launcher back for crowded groups and for bosses.',
    ],
    faq: [
      { question: 'How do I reach the higher platforms?', answer: 'The whip swing is the answer. It carries you over gaps and up to ledges that sit out of reach of an ordinary jump.' },
      { question: 'What changes in the underwater and zero-gravity stages?', answer: 'The physics change in both, so jumps carry further or fall differently, and the timing that works elsewhere has to be relearned for those sections.' },
      { question: 'Is the suit just decoration?', answer: 'It gives the worm the strength to move, fight and survive at all, and it is the reason he can face the things waiting in the levels.' },
    ],
    tips: [
      'Learn the whip swing early, since it opens routes through most of the levels.',
      'Keep the super launcher for enemy clusters and for boss fights.',
      'Shoot diagonally while jumping to cover more of the space ahead.',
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
  'eco-fighters-arcade-1993': {
    howToPlay: [
      'Steer the craft with the movement controls while the gun pod rotates separately underneath it.',
      'Fire into enemies from whichever angle the pod is pointing, including behind and above.',
      'Collect dropped power-ups such as spread shots and homing missiles to widen your options.',
      'Take on the stage leader by hanging back and reading the moves it repeats.',
    ],
    faq: [
      { question: 'How does the rotating gun work?', answer: 'The pod turns on its own axis while the craft keeps flying, so you can shoot in eight directions without swinging the whole ship round.' },
      { question: 'What is the aim of the shooting?', answer: 'Enemies stand in for eco-terrorists and pollution-based threats, so destroying them protects the places you fly through. Nothing is wagered here.' },
      { question: 'Can two people play together?', answer: 'The arcade original is listed for two players, so a second set of controls can be used alongside the first.' },
    ],
    tips: [
      'Rotate the pod before you need to fire; free aiming while flying is the whole advantage.',
      'Keep your homing missiles for the stage leader rather than emptying them into ordinary enemies.',
      'Keep drifting even while firing sideways, because stationary ships get surrounded quickly.',
    ],
  },
  'evolution-eternal-dungeons-ngpc-1999': {
    howToPlay: [
      'Choose your class from the roster screen, then pick a dungeon entry and start descending.',
      'Move one tile per turn with the direction pad, and open doors and chests where they sit.',
      'In battle, pick attack, skill or item with the buttons and watch the turn order resolve.',
      'Spend gold on gear in town before re-entering, since floors get harder every level.',
    ],
    faq: [
      { question: 'Is Evolution: Eternal Dungeons a port of another game?', answer: 'It is an original SNK release for the Neo Geo Pocket Color from 1999, not a port of an arcade or console title, and it was made for the handheld first.' },
      { question: 'Do the dungeons stay the same between playthroughs?', answer: 'The floors are generated, so the layout, treasure and enemy mix change from run to run, though the rules that govern them stay fixed.' },
      { question: 'Can I save in the middle of a dungeon?', answer: 'Progress is tied to the character you carry back between runs, so a failed dive usually costs you the items you brought in rather than a saved file.' },
    ],
    tips: [
      'Map a floor before you fight anything; knowing where the stairs sit saves turns and hits.',
      'Keep one escape item in your bag for the floor where the traps start stacking.',
      'Spend early levels on a single strong weapon rather than spreading points across every stat.',
    ],
  },
  'fancy-pants-adventures-world-4-flash-2011': {
    howToPlay: [
      'Hold an arrow key to run and build momentum before attempting a long jump.',
      'Press up or the jump key to leap over gaps and land on raised platforms.',
      'Press down as you run to slide under a hazard or shove an enemy aside.',
      'Collect coins and check for side routes before pushing deeper into the stage.',
    ],
    faq: [
      { question: 'Which keys control the character?', answer: 'Arrow keys move him, up or a dedicated jump key lifts him off the ground, and down while running puts him into a slide.' },
      { question: 'Are the coins needed to finish?', answer: 'The route carries you through the level. Coins are optional reward for exploring and for picking the longer path through a stage.' },
      { question: 'How do enemies get dealt with?', answer: 'A slide taken at the right moment knocks them away, and jumping clean over them works just as well when the timing is tidy.' },
    ],
    tips: [
      'Keep running between obstacles, because letting momentum die mid-level makes gaps twice as hard.',
      'Slide early rather than late, since a committed slide cannot be cancelled halfway.',
      'Look for side paths in the opening stretch, where the secrets are easiest to reach.',
    ],
  },
  'fantastic-night-dreams-cotton-ngpc-2000': {
    howToPlay: [
      'Hold the shot button to fire while you steer Cotton left and right across the screen.',
      'Press the bomb button to clear a crowded screen when your health is low.',
      'Collect the coloured crystals dropped by enemies to upgrade your shot type.',
      'Watch the pattern of a wave before moving in, since bullets fill the open lanes.',
    ],
    faq: [
      { question: 'Who developed Fantastic Night Dreams Cotton?', answer: 'Success, the Japanese studio behind the Cotton series, developed the Neo Geo Pocket Color version released in 2000.' },
      { question: 'Is the shooting hard to control on a handheld?', answer: 'Not really. One button fires and another drops a bomb, so the game stays readable even though the enemy formations get busier later on.' },
      { question: 'Can more than one player play this?', answer: 'The record does not list a multiplayer mode, so treat it as a solo game unless you find otherwise in the build you are playing.' },
    ],
    tips: [
      'Keep flying in the upper half where fewer ground shots can reach you.',
      'Bank the bomb for the end of a stage rather than spending it on small waves.',
      'Hold down the fire button and weave between bullets instead of tapping.',
    ],
  },
  'faselei-ngpc-2000': {
    howToPlay: [
      'Open the battle map and select a mech, then spend action points from its pool.',
      'Queue up every unit\'s orders, then confirm and let both sides resolve together.',
      'Check weapon range on the status screen before you commit a point to an attack.',
      'Swap parts in the garage between missions to match each mech\'s job.',
    ],
    faq: [
      { question: 'What is the action point system in Faselei!?', answer: 'Each mech has a small budget of points per turn. Moving, shooting and using abilities all draw from it, so you cannot do everything at once.' },
      { question: 'Is Faselei! a strategy RPG or an arcade shooter?', answer: 'It is a tactical role-playing game with mech combat. The shooting is grid based and turn based rather than a real time shooter.' },
      { question: 'Does the game have multiple player support?', answer: 'The catalogue record lists no multiplayer mode for this title, so it is best treated as a solo experience.' },
    ],
    tips: [
      'Damage one high value target instead of chipping away at a whole enemy line.',
      'Spend points on movement early so the range advantage comes for free.',
      'Give each mech a distinct job rather than building four identical machines.',
    ],
  },
  'fatal-fury-ngpc-1999': {
    howToPlay: [
      'Pick a fighter from the roster, then confirm and enter the first round.',
      'Learn one special move per character and use a direction plus an attack button.',
      'Hold back on the heavy button until your opponent commits to an approach.',
      'Win two rounds before your opponent does to take the whole match.',
    ],
    faq: [
      { question: 'How many buttons does Fatal Fury use on the Neo Geo Pocket Color?', answer: 'Two attack buttons plus a special button, with the D-pad feeding the directional inputs. That is the whole layout, so the moves stay learnable.' },
      { question: 'Is this the same as the arcade Fatal Fury?', answer: 'No. The 1999 Neo Geo Pocket Color release by SNK is a standalone handheld entry that borrows the series characters and simplifies the control scheme.' },
      { question: 'Does it support two players?', answer: 'The record does not mention a multiplayer mode, so whether a second player can join depends on the build you are playing rather than the game itself.' },
    ],
    tips: [
      'Learn the reach of your normal attacks before trying to land anything fancy.',
      'Use the evasion button to end a block string instead of eating a combo.',
      'Do not throw out your special on wake up; wait for the gap.',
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
  'final-fight-arcade-1989': {
    howToPlay: [
      'Choose Cody, Guy or Haggar before the stage starts, since each one fights differently.',
      'Move up and down the street to keep the gang on one side and open a path.',
      'Grab a pipe or a barrel from the ground when the screen empties and hit from range.',
      'Pick up the food that appears between waves, because it restores lost health.',
    ],
    faq: [
      { question: 'How do the three fighters in Final Fight differ?', answer: 'Cody and Guy move quickly, while Haggar hits harder, throws enemies further and swings a barrel, but he is the slowest of the three on foot.' },
      { question: 'Can two people play Final Fight in the browser?', answer: 'The arcade cabinet was built for two, and the browser build carries a second player option, so a second fighter can join the brawl.' },
      { question: 'What does Haggar\'s special attack cost him?', answer: 'His throw and his other special moves take a little of his own health, so they are an answer to a bad moment rather than something to use on every crowd.' },
    ],
    tips: [
      'Throw enemies instead of hitting them when the screen fills up.',
      'Take a weapon from the ground rather than trading punches with a full crowd.',
      'Watch the wind-up of the boss before you commit to an attack.',
    ],
  },
  'find-star-14-html5': {
    howToPlay: [
      'Look over the whole picture first, corner by corner, before clicking anywhere.',
      'Click or tap the star once you have spotted it, and the scene moves on.',
      'If you miss, check the edges and the places where similar shapes sit close together.',
    ],
    faq: [
      { question: 'Is there a timer running?', answer: 'No. Nothing counts down and no penalty applies, so you can look for as long as you like before clicking.' },
      { question: 'What happens if I click the wrong thing?', answer: 'Very little. You simply keep searching until you find the star, which is drawn to blend in with the shapes around it.' },
      { question: 'How many players can play?', answer: 'One at a time, since this browser puzzle is built for a single player working through a series of scenes.' },
    ],
    tips: [
      'Scan in a fixed pattern, left to right, so that no section of the picture gets skipped twice.',
      'Check corners and edges, where the eye tends to slide straight past.',
      'Squint at the picture from a distance, since the star often stands out when details blur.',
    ],
  },
  'fix-it-felix-jr-genesis-1994': {
    howToPlay: [
      'Move along platforms and climb ladders to reach each broken fitting.',
      'Swing the hammer at windows and railings to mend them.',
      'Pick up power-ups for short boosts as you work.',
      'Finish the repairs before the timer runs out on the level.',
    ],
    faq: [
      { question: 'What does the hammer actually fix?', answer: 'Cracked windows, bent railings and other damage scattered around the building. Each repair scores and restores that part of the structure.' },
      { question: 'Does Ralph interfere?', answer: 'Yes, and he can break fresh damage or create hazards while you are working, so keep an eye on where he is.' },
      { question: 'Is there a time limit?', answer: 'Each stage has a countdown, which tightens as the levels get busier. Run out of time and the attempt ends.' },
    ],
    tips: [
      'Repair the fittings nearest you before chasing the far side.',
      'Watch for debris before you jump across a gap.',
      'Grab power-ups while they are still on the floor.',
    ],
  },
  'flashback-the-quest-for-identity-jaguar-1995': {
    howToPlay: [
      'Move Conrad left and right and jump with the action button across platform gaps.',
      'Fire the phaser at mutants and robots, but save rounds when a puzzle guards the path.',
      'Press the roll button to duck under fire and cover ground quickly.',
      'Search each area for terminals and objects that unlock the next section.',
    ],
    faq: [
      { question: 'Why is Flashback so well known?', answer: 'Its backgrounds were drawn by hand and animated over filmed live action, a technique called rotoscoping, which gave 1995 players something that looked unlike other sprites.' },
      { question: 'Is the Jaguar version of Flashback a port?', answer: 'Yes. The adventure began on the Amiga and Atari ST and was later brought to the Jaguar, so the Jaguar release arrives with the finished look of the original.' },
      { question: 'Does the game have two player support?', answer: 'The record does not list a multiplayer mode, so this is a single player story that you work through on your own.' },
    ],
    tips: [
      'Watch the background animation before jumping; panels often reveal a safe route.',
      'Roll instead of walking when a corridor is lined with enemies.',
      'Explore every side passage, since items and ammunition sit off the main path.',
    ],
  },
  'fleabag-vs-mutt-flash-2008': {
    howToPlay: [
      'Set the angle of the shot with the cursor, then hold the mouse button to build the power.',
      'Read the wind gauge before releasing, since it pushes the throw left or right.',
      'Save the double item and the extra-large throw for the moment the wind is strongest.',
      'Take a health item when your own bar is low instead of going for another hit.',
    ],
    faq: [
      { question: 'How do you play Fleabag vs. Mutt in the browser?', answer: 'One player controls Fleabag the cat and the other Mutt the dog, taking turns to throw objects over the fence until one of the two health bars empties.' },
      { question: 'What do the special items do?', answer: 'Three items sit at the top of the screen: one throws two objects at once, one sends an oversized projectile across the yard, and one restores some of your own health.' },
      { question: 'Why does my throw keep missing?', answer: 'The wind indicator shifts between turns and pushes the arc sideways, so the power that worked last round needs a small adjustment this time.' },
    ],
    tips: [
      'Throw once with a plain object to measure the wind before committing a special item.',
      'Aim slightly into the wind to counter a strong gust.',
      'Watch where the opponent\'s last shot landed and use that spot as a reference.',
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
  'foosball-2018-html5': {
    howToPlay: [
      'Rotate the rods with the mouse or keyboard to line a row of figures up with the ball.',
      'Flick sideways to strike, watching the angle so the ball travels where you intend.',
      'Alternate between attacking rows and the goalkeeper, since chasing leaves the back open.',
      'Watch the score closely, because the match is won on goals rather than on possession.',
    ],
    faq: [
      { question: 'How do I control the rods?', answer: 'Each rod moves one row of figures. You can click and drag to spin it round, or use the keyboard to rotate and flick it.' },
      { question: 'What wins a match?', answer: 'More goals than your opponent scores. Possession and minutes played count for nothing; only the ball crossing the line matters.' },
      { question: 'Can two people play at once?', answer: 'A single player handles the entire table alone, working from the keyboard or the mouse.' },
    ],
    tips: [
      'Hold the ball on your midfield rod and let the defence settle before committing to a run.',
      'Rotate the keeper to cover the far side instead of lunging at every shot.',
      'A placed shot beats a powerful one, so aim into the gap rather than smashing it.',
    ],
  },
  'from-tv-animation-one-piece-grand-battle-swan-colosseum-wsc-2002': {
    howToPlay: [
      'Pick a fighter and learn the combination that ends in their special move.',
      'Grab the opponent after a long attack, when they have no time to block it.',
      'Vary the starting distance, because a fight won in the corner is harder to escape.',
      'Learn the stage layouts so a sudden change of background does not cost you a hit.',
    ],
    faq: [
      { question: 'How large is the roster?', answer: 'It covers a long list of characters from the anime, and the variety runs from sword fighters to grapplers, so two players can end up with very different fights.' },
      { question: 'Is there a story route to follow?', answer: 'A story route runs through a series of matches and scenes, while the arcade style ladder remains available for players who just want to fight.' },
      { question: 'What decides a round?', answer: 'Health bars drain as the two exchange hits, throws and specials, and a round ends when one side is emptied out or the timer runs down.' },
    ],
    tips: [
      'Learn one reliable combo per character instead of half of each roster.',
      'Throw the opponent into a corner to stop them running away from it.',
      'Match the character to the opponent rather than playing your favourite every time.',
    ],
  },
  'from-tv-animation-slam-dunk-2-snes-1995': {
    howToPlay: [
      'Pick a school from the Inter-High field and take it through the tournament.',
      'Move with the D-pad to get open, then pass to a team-mate nearer the basket.',
      'Tap the steal button when you are close to the player who has the ball.',
      'Use the turbo button for a short burst of speed, and save it for the break.',
    ],
    faq: [
      { question: 'Which teams can I pick in Slam Dunk 2?', answer: 'The schools that take part in the Inter-High in the anime, and the run you build depends on which of them you take through the tournament.' },
      { question: 'How do I win the ball back?', answer: 'Press the steal button when you are close to the player holding it. Taking the ball back is what creates the open shot on the other end of the court.' },
      { question: 'What fills the power meter?', answer: 'It fills as your team plays, and a full meter pays for a special move by the character you have on the court at the time.' },
    ],
    tips: [
      'Shoot from close to the basket when the lane is open, since long shots get blocked.',
      'Steal on the pass rather than after it, because the receiver has no way to react.',
      'Save the character special for the last minutes, when one play settles the score.',
    ],
  },
  'geometry-dash-hd-html5-2013': {
    howToPlay: [
      'Press the spacebar or click to jump, since the square moves on its own.',
      'Time the jump with the beat so the square clears the spike row on the downbeat.',
      'Use the practice mode to drop a checkpoint before the hardest stretch of the level.',
      'Collect the rings and the secret coins as you go, since they sit off the safe line.',
    ],
    faq: [
      { question: 'How do you control the square in Geometry Dash HD?', answer: 'You do not steer it. The square runs forward at a fixed speed and the single jump input is the only control, so the level is read rather than driven.' },
      { question: 'What do the jump pads and the portals change?', answer: 'A jump pad throws the square further than a normal jump allows, and a portal switches the form you are playing as, which changes how the jumps behave.' },
      { question: 'Is there a way to practise a hard level?', answer: 'Yes, the practice mode places a checkpoint wherever you want it, so a hard stretch can be repeated until the timing comes naturally.' },
    ],
    tips: [
      'Count the beats between obstacles instead of watching the square, and the timing comes easier.',
      'Keep one jump ahead of the spike row rather than reacting to it.',
      'Turn the music off for a while if it stops telling you where the obstacles are.',
    ],
  },
  'giga-wing-arcade-1999': {
    howToPlay: [
      'Hold the primary fire to raise the Reflect Force and let it catch the incoming bullets.',
      'Release the barrier as soon as it recharges, since the meter leaves you open while it is down.',
      'Fire the standard shot to clear the small enemies and to keep the multiplier climbing.',
      'Save a bomb for the wall of bullets that arrives just before the boss.',
    ],
    faq: [
      { question: 'What does the Reflect Force in Giga Wing do?', answer: 'It is a barrier that absorbs incoming bullets and returns them as homing missiles. Each reflected bullet becomes a medal, so the barrier raises the score multiplier instead of only keeping you alive.' },
      { question: 'How many aircraft can you choose from?', answer: 'Four of them, and each one has its own shot pattern, so the choice comes down to how you like to handle a busy screen.' },
      { question: 'What happens after you use a bomb?', answer: 'The screen is cleared and the ship is briefly safe, but the supply of bombs is limited, so each one has to be worth the situation it was saved for.' },
    ],
    tips: [
      'Keep the barrier up during the wide fan patterns, where there is no gap to fly through.',
      'Let the reflected missiles do the work and stay out of the way while they home in.',
      'Watch the recharge meter and leave a clear lane for the seconds it is down.',
    ],
  },
  'golden-axe-arcade-1989': {
    howToPlay: [
      'Choose Ax Battler, Tyris Flare or Gilius Thunderhead before the first stage begins.',
      'Work through the enemies with the weapon attack, and jump in to reach the ones on high ground.',
      'Cast the magic spell when the screen is full of bodies rather than one at a time.',
      'Take the blue potion the thief drops to fill the magic meter again.',
    ],
    faq: [
      { question: 'Which of the three heroes in Golden Axe is the strongest?', answer: 'They trade places. Tyris Flare has the best magic and the weakest defence, Gilius Thunderhead is slow but hits hard with his axe, and Ax Battler sits between them with his sword.' },
      { question: 'What are the mounts for?', answer: 'Certain stages put you on a chicken-leg beast or a dragon, and the mount carries you over gaps and attacks differently from the hero on foot.' },
      { question: 'How is the last stage different from the rest?', answer: 'It is the duel with Death Adder at the end of the run, one fight against the ruler who took over the land, rather than a street of ordinary soldiers.' },
    ],
    tips: [
      'Save the magic for the moment enemies arrive from both sides of the screen.',
      'Ride the mount through the pits instead of trying to jump them on foot.',
      'Pick up the blue potion as soon as a thief drops it, and the meter stays ready.',
    ],
  },
  'golden-sun-gba-2001': {
    howToPlay: [
      'Walk the party into towns, caves and ruins, talking to people who move the story along.',
      'Apply psynergy to walls, flames and floors to open routes and reveal secrets.',
      'Fight in turn-based battles, spending magic points on spells against monsters and rivals.',
      'Set Djinn to raise stats and alter a character\'s class, and call on them in battle when needed.',
    ],
    faq: [
      { question: 'What are Djinn used for?', answer: 'Set them to raise stats and change a character\'s class, or call on one in battle for a strong effect, then wait while it recovers.' },
      { question: 'Is anything wagered in this game?', answer: 'No. No money changes hands and nothing is staked, since outcomes come from the choices you make and the battles you fight.' },
      { question: 'Do I have to fight everything?', answer: 'Many areas open up through psynergy puzzles rather than combat, so exploring carefully often avoids a fight altogether.' },
    ],
    tips: [
      'Use psynergy on suspicious walls and floors, since many secrets are gated by a puzzle, not a battle.',
      'Keep an eye on recovery time before setting a Djinn you will want in a fight later.',
      'Explore every corner of a dungeon, because items found early carry you much further later.',
    ],
  },
  'golden-sun-ii-the-lost-age-gba-2002': {
    howToPlay: [
      'Lead the party through the new regions, checking with villagers who know local troubles.',
      'Cast psynergy on objects and terrain to clear the puzzles that block the route.',
      'Enter turn-based fights with monsters, choosing the right spell and watching your magic reserve.',
      'Watch Djinn recovery time before committing one to a battle you cannot lose.',
    ],
    faq: [
      { question: 'Do I need to have played the first game?', answer: 'Knowing the background helps, though the story starts afresh and the systems work in the same familiar way.' },
      { question: 'How does progress actually work?', answer: 'Exploration and psynergy puzzles open the path, and menu-driven battles resolve the threats that powers alone cannot shift.' },
      { question: 'Is there any betting involved?', answer: 'None at all. Nothing is staked or wagered anywhere in this adventure, and progress comes purely from puzzles and combat.' },
    ],
    tips: [
      'Try psynergy on anything that looks interactive, since many doors turn out to be puzzles.',
      'Keep magic points back for the tougher encounters, because spells cost more than you expect.',
      'Set Djinn during a safe stretch so they have recovered by the time trouble arrives.',
    ],
  },
  'gooby-flash': {
    howToPlay: [
      'Travel with the arrow keys and press the spacebar to leap, timing the arc so the landing stays soft.',
      'Dodge spikes and enemies, and watch for blocks that vanish once you have stood on them.',
      'Pick up stars to unlock abilities, then return to routes that were closed earlier.',
      'Search corners and secret rooms for the remaining stars before moving on.',
    ],
    faq: [
      { question: 'Is the jump awkward to control?', answer: 'It is floaty rather than twitchy, so jumps need planning and a little travel before you press the key.' },
      { question: 'Do I need to find every star?', answer: 'Not to finish a stage, but some abilities only open once you collect particular stars, and the secret areas hide more of them.' },
      { question: 'Can I return to earlier levels?', answer: 'Yes, and it is often necessary, since a newly found ability lets you reach the parts you previously had to skip.' },
    ],
    tips: [
      'Watch a platform\'s timing before committing, because vanishing blocks punish hesitation.',
      'Keep a slow pace over spikes, since a greedy long jump often overshoots them.',
      'Check the edges of each stage, where the extra stars tend to be hidden.',
    ],
  },
  'good-night-mr-snoozleberg-ep1-flash-2000': {
    howToPlay: [
      'Click an object to change what it does while Snoozleberg is walking towards it.',
      'Watch the direction he is facing before you move the thing in his path.',
      'Set a platform up early, because it only helps if it is in place before he arrives.',
      'Guide him onto the bed to clear the room and move to the next one.',
    ],
    faq: [
      { question: 'How do you control Mr. Snoozleberg?', answer: 'You do not control him. He walks on his own and the puzzle is in the objects, which you click to alter the path he takes or to clear an obstacle out of it.' },
      { question: 'What happens if he walks into a spike?', answer: 'The attempt ends and the room starts again. Nothing in the room can be undone, so the clicks have to come in the right order.' },
      { question: 'Is this the whole game or the first part of it?', answer: 'It is the first episode, marked EP1 in the title. Each room ends with Snoozleberg reaching his bed, and the episodes that follow add more of the same idea.' },
    ],
    tips: [
      'Plan the clicks in the order the room will happen, not the order they look useful.',
      'Work out where Snoozleberg walks next before you touch anything.',
      'Keep the object you need last in the chain away until he is close to it.',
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
  'grand-theft-auto-iii-html5-2001': {
    howToPlay: [
      'Take the job from the marker on the radar, and the route on the map tells you where to drive.',
      'Steal a car when you need to cover ground, since the streets are long on foot.',
      'Watch the wanted stars and use a respray shop or a hiding place to shake the police.',
      'Save the game at a safehouse after a job, and keep some health and armour for the next one.',
    ],
    faq: [
      { question: 'Is this the original Grand Theft Auto III or a remake?', answer: 'This is a browser build of Rockstar\'s 2001 game rather than a disc release, so the missions, the districts and the cars are the ones from the original.' },
      { question: 'How do you lose the police in Grand Theft Auto III?', answer: 'The wanted level drops when you break line of sight and stay out of sight for a while, and a respray shop changes the colour of the car so the trail goes cold.' },
      { question: 'Who gives the missions?', answer: 'The people who run the city do, and each job pays cash and opens the next piece of the story. Early deliveries and collections are a good way to build up money and weapons.' },
    ],
    tips: [
      'Learn the layout of Portland first, because the early jobs are all short trips inside it.',
      'Keep a weapon in the car for the ambush jobs, where you arrive already in a fight.',
      'Collect the hidden packages on the way to a job, since they pay on top of the mission.',
    ],
  },
  'grand-theft-auto-london-1969-ps1-1999': {
    howToPlay: [
      'Pick up work at a payphone, then drive to the marker that opens the mission.',
      'Steal the vehicle the job names, or use the one already parked nearby.',
      'Watch the wanted stars and change the car colour to lose the police.',
      'Take the taxi and bus runs to earn money while the syndicate work is locked.',
    ],
    faq: [
      { question: 'Is Grand Theft Auto: London 1969 the same game as the first Grand Theft Auto?', answer: 'No. It is the London setting that followed in 1999 and is listed here as an expansion, with its own map, its own jobs and its own vehicles.' },
      { question: 'How do I get rid of the police in London 1969?', answer: 'Bribe icons are hidden around the city, and picking one up takes stars off the wanted level. Staying out of sight for long enough brings them down as well.' },
      { question: 'Is the view the same as in the first Grand Theft Auto?', answer: 'Yes, it keeps the overhead camera the original used, so driving and shooting work the same way, and the London streets are simply a larger map of them.' },
    ],
    tips: [
      'Learn the street layout on foot first, so a chase does not end at the river.',
      'Take the simple syndicate jobs early, since they fund the better vehicles later.',
      'Keep a note of where the bribe icons are, because the stars come back quickly.',
    ],
  },
  'grand-theft-auto-ps1-1997': {
    howToPlay: [
      'Take a job from a payphone, then read the objectives before you start driving.',
      'Steal the vehicle the mission asks for, or use the one you parked nearby.',
      'Collect the weapons and cash lying in the streets between the syndicates\' requests.',
      'Watch the wanted stars and respray the car to shake the police off your trail.',
    ],
    faq: [
      { question: 'Which cities are in the original Grand Theft Auto?', answer: 'Three: Liberty City, Vice City and San Andreas. The story runs through them in that order, and each one has its own set of jobs and its own local gangs.' },
      { question: 'How do I lose the police in the first Grand Theft Auto?', answer: 'The stars fall when you keep out of sight for long enough, and a respray garage both changes the colour of the car and clears the heat.' },
      { question: 'Can you shoot people in the original Grand Theft Auto?', answer: 'Yes. Weapons are scattered around the streets, and several jobs need a target taken out rather than simply driven past.' },
    ],
    tips: [
      'Keep the car you stole, since every job costs more time on foot than at the wheel.',
      'Spend the cash on better weapons as soon as you can, because a job can turn ugly.',
      'Lose the stars in the back streets, where the patrol cars have to slow down.',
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
  'green-farm-3-java-2013': {
    howToPlay: [
      'Walk the estate to find plots, buildings and animals that still need attention.',
      'Sow fields and plant saplings, then water and tend them as they mature.',
      'Build fences and shelters so livestock can be kept, fed and harvested.',
      'Sell produce, reinvest the money in repairs, and expand the holding room by room.',
    ],
    faq: [
      { question: 'What does the farming run involve?', answer: 'The goal is to restore the inherited manor and its surroundings to a working state by farming, raising animals and funding repairs as the money allows.' },
      { question: 'How does the estate grow over time?', answer: 'Every improvement is bought and built by the player. Nothing is handed over by a random event that suddenly gives you a better field or a new animal.' },
      { question: 'Do I have to tend the holding every day?', answer: 'Progress runs on the in-game clock, so crops mature and animals produce on their own schedules and you can return when there is something to collect.' },
    ],
    tips: [
      'Plant in bulk early so that a whole season of harvest arrives at the same time.',
      'Repair the manor before buying animals, since space and storage limit what you keep.',
      'Keep animals fed on schedule, because produce stops accumulating when they are neglected.',
    ],
  },
  'grow-cinderella-flash': {
    howToPlay: [
      'Pick one object from the scene and use it to see how the tableau changes.',
      'Watch which combinations unlock a new step, and note the order they arrived in.',
      'Reset and replay the sequence from the start when a choice leads nowhere.',
    ],
    faq: [
      { question: 'What am I actually doing?', answer: 'Selecting the right props in the right order, so that Cinderella\'s story advances towards its ending instead of stalling where it is.' },
      { question: 'Is there a time limit?', answer: 'No clock counts down here, so you can think a move right through before committing to it.' },
      { question: 'Does it take long to finish?', answer: 'Each puzzle is short, which suits a quick break, though several attempts are usually needed before the order clicks into place.' },
    ],
    tips: [
      'Change one thing per attempt, so that you know exactly which move caused the change.',
      'Revisit earlier steps after a later change, because an item that did nothing may now matter.',
      'Reset rather than forcing a stuck scene, since the order often restarts much more cleanly.',
    ],
  },
  'grow-cube-flash-2005': {
    howToPlay: [
      'Choose one element from the panel and watch where it settles on the cube.',
      'Study the whole cube after an addition, since each new element changes the others.',
      'If an element stalls, start again and try it earlier in the sequence.',
      'Keep going until the cube is complete and every element is at full growth.',
    ],
    faq: [
      { question: 'How do I win Grow Cube?', answer: 'By reaching the fully evolved cube. Every element has to reach its finished form, and that only happens when the order behind it was right.' },
      { question: 'Is there a timer in Grow Cube?', answer: 'No. Nothing is timed, so you can place an element, sit with what it did to the shape and decide the next step carefully.' },
      { question: 'What happens if I choose the wrong element?', answer: 'The cube grows badly. That element stays undeveloped, and the whole sequence around it has to be rebuilt on a different footing.' },
    ],
    tips: [
      'Add one element at a time, because a chain of two mistakes is hard to unpick.',
      'Watch the whole cube after a click, not just the spot you touched.',
      'Restart often; a fresh cube teaches the order faster than forcing a bad chain.',
    ],
  },
  'grow-island-flash-2004': {
    howToPlay: [
      'Pick an item from the panel and place it on the island where it can develop.',
      'Give each placement time to grow through its stages before placing the next.',
      'Note which items came out stunted, since those belong earlier in the order.',
      'Start over when the island stops developing; the order is what has to change.',
    ],
    faq: [
      { question: 'What is the robot in Grow Island for?', answer: 'It is the character who moves around the island and reacts to what you build. It guides the puzzle rather than fighting anything.' },
      { question: 'Does an item that fails to develop come back later?', answer: 'Not on its own. A stunted item has to be placed again at the right moment, so a bad early choice can spoil the rest of the sequence.' },
      { question: 'Is Grow Island a timed game?', answer: 'No. The island develops at its own pace and nothing is counted down, so a session can be as long or as short as you want it to be.' },
    ],
    tips: [
      'Place the items the others depend on first, and the rest tend to follow.',
      'Let an item settle before you place another, since the island reads the order.',
      'Keep restarting rather than patching, because the order matters more than any single item.',
    ],
  },
  'grow-nano-flash-2008': {
    howToPlay: [
      'Study the chamber, its hazards and the goal before drawing anything at all.',
      'Click and drag to lay out a route for the nano to expand along.',
      'Guide every segment to the destination without trapping any part of it.',
      'Watch for moving obstacles that can block a path you have already drawn.',
    ],
    faq: [
      { question: 'What is the actual control here?', answer: 'Click and drag. The line you draw becomes a path, and the organism grows along it without needing any further input.' },
      { question: 'Can the organism die?', answer: 'Yes. If part of it reaches a hazard or gets boxed in, that section is lost and the level usually has to be restarted.' },
      { question: 'Are there any timers?', answer: 'No count-down runs here, since the pressure comes from planning a route that fits around whatever is moving.' },
    ],
    tips: [
      'Plan the full route first, because early strokes can seal the organism in.',
      'Work backwards from the goal when a chamber offers several possible entries.',
      'Keep growth points apart, since overlapping strands tend to collide.',
    ],
  },
  'grow-park-flash-2010': {
    howToPlay: [
      'Trade two neighbouring tiles to build a run of three matching pieces or more.',
      'Let the tiles fall and look for chain reactions that clear extra pieces for free.',
      'Fill the growth meter by clearing tiles until the level\'s park is complete.',
    ],
    faq: [
      { question: 'How do the tiles relate to the park?', answer: 'Each match removes seeds, flowers or animals from the board, and the park grows in the space behind as those tiles disappear.' },
      { question: 'What are the blocked tiles for?', answer: 'They clutter the grid and get in the way of the lines you want to make, so some matches have to be routed around them.' },
      { question: 'Can two players share this?', answer: 'This browser version is a single-player board, so the puzzle is worked through on your own from start to finish.' },
    ],
    tips: [
      'Match low down first, since falling tiles often set up matches on their own.',
      'Look for swaps that start a chain rather than merely clearing one group of tiles.',
      'Save your last few swaps for the pattern that completes the growth meter.',
    ],
  },
  'grow-rpg-flash-2005': {
    howToPlay: [
      'Click an object in the scene and watch how the character and the surroundings change.',
      'Work out which interactions must come first, since a wrong order can end the stage.',
      'Restart a stage that refuses to advance and try a different click sequence.',
      'Use an earlier growth step to reach objects that were out of reach a moment ago.',
    ],
    faq: [
      { question: 'What happens if I click in the wrong order?', answer: 'Some stages lock up with no route onward. Nothing is lost but time , the level resets and you can try the objects again in a different sequence.' },
      { question: 'Do I fight enemies in this game?', answer: 'Not really. The challenge is spatial and logical rather than combative, so there are no health bars to watch and no boss to grind down.' },
      { question: 'Is there anything random here?', answer: 'No. Every stage has a fixed intended order of clicks, so the same trial and error solves it every time.' },
    ],
    tips: [
      'Take one object at a time and note what changed after the click.',
      'Look for objects that a bigger hero could reach but a small one cannot.',
      'Plan two or three clicks ahead once a stage stops giving clues.',
    ],
  },
  'grow-tower-flash-2009': {
    howToPlay: [
      'Drop a block onto the stack and rotate it before it settles into place.',
      'Spread the early blocks widely so the base carries the weight above it.',
      'Counterbalance a leaning tower by placing the next block on the lighter side.',
      'Reach the marked line in the sky to finish the run, or watch it fall.',
    ],
    faq: [
      { question: 'What makes a tower collapse?', answer: 'A block landing too far to one side shifts the centre of mass past the edge, and the whole stack folds over. You can usually see it coming in the sway.' },
      { question: 'Can I rotate the blocks?', answer: 'Yes. Each piece can be turned before you set it, which is often the difference between a block that rests level and one that tips.' },
      { question: 'Does a fall cost anything?', answer: 'No money and no purchases. A collapse simply ends the attempt and you start the build again.' },
    ],
    tips: [
      'Flatten the first few blocks into a solid, wide base.',
      'Watch the sway before committing the next piece.',
      'Alternate sides so the weight stays centred.',
    ],
  },
  'guardian-heroes-saturn-1996': {
    howToPlay: [
      'Choose a fighter, then learn the basic combo and the special move that goes with it.',
      'Press up or down to change the depth you stand on and get behind an enemy.',
      'Spend the experience points on strength or magic between stages.',
      'Pick a branch when the route splits, because it decides the later stages and the ending.',
    ],
    faq: [
      { question: 'How many characters can I use in Guardian Heroes?', answer: 'You start with one and a second joins the party later, and you can switch between the pair at any time during a stage.' },
      { question: 'Does Guardian Heroes have more than one ending?', answer: 'Yes. The story forks at several points, and the branch you took earlier decides which of the endings you eventually meet.' },
      { question: 'Is this the Saturn version or the later PlayStation release?', answer: 'The catalogue lists this as the 1996 Sega Saturn release by Treasure, so the browser build plays that version and its story as it stands.' },
    ],
    tips: [
      'Save the super move for the boss, since it is the only attack that clears a crowd.',
      'Level one character for a while instead of spreading the points across the pair.',
      'Read the branching prompt properly, because it is easy to skip and hard to undo.',
    ],
  },
  'guardians-denjin-makai-ii-arcade-1995': {
    howToPlay: [
      'Pick a hero and work out how far the punches, kicks and specials reach.',
      'Chain light attacks together instead of mashing the same button.',
      'Move constantly so a crowd cannot pin you against the screen.',
      'Save special moves for the boss and use grabs to break up groups.',
    ],
    faq: [
      { question: 'Can two people play at once?', answer: 'Yes, the arcade original supports two players side by side. Each picks a hero and fights the same stages together.' },
      { question: 'Do I need to learn combos?', answer: 'The moves chain easily once you know them, and reliable combos are the fastest way through a mob that would otherwise surround you.' },
      { question: 'What are the hostages for?', answer: 'Freeing them is optional, but it gives you bonus points and interrupts the enemies that guard them.' },
    ],
    tips: [
      'Learn one combo per hero before switching characters.',
      'Walk away from a crowd rather than fighting in the middle.',
      'Keep a special attack in reserve for every boss.',
    ],
  },
  'guilty-gear-petit-2-wsc-2001': {
    howToPlay: [
      'Move through each stage on foot, jumping obstacles and sliding under attacks as you go.',
      'Chain a light attack into a heavy one to break through a group of enemies quickly.',
      'Save your special move for the named opponent of a stage, since it deals far more damage.',
      'Watch the short scenes between stages for the next objective, because they carry the story forward.',
    ],
    faq: [
      { question: 'Is this the same kind of match as a tournament fighter?', answer: 'Not quite. It is a side-scrolling adventure with a story, though the fights between the cast still use light, heavy and special attacks.' },
      { question: 'How many fighters can you pick from?', answer: 'The roster is drawn from the wider series, and each character has its own strengths, so the one you start with is not the only one worth learning.' },
      { question: 'Do I have to fight through a long ladder of opponents?', answer: 'Progress runs through stages and story scenes instead of a straight tournament ladder, though tougher opponents still guard the later stretches.' },
    ],
    tips: [
      'Use the heavy attack sparingly, because it leaves you open when several enemies close in.',
      'Learn the jumps in the first room of a stage before the pattern of attacks gets faster.',
      'Keep attacking until the screen clears, since stray enemies often drop behind you while you move on.',
    ],
  },
  'guilty-gear-petit-wsc-2000': {
    howToPlay: [
      'Pick a fighter and learn one combo before worrying about the rest of the roster.',
      'Walk forward and block low, then punish the gap when the opponent swings through.',
      'Save your super for a moment when the opponent has used a long string of attacks.',
      'Use the dash to close the gap and the jump to keep your head above a low hit.',
    ],
    faq: [
      { question: 'How does a match work?', answer: 'Two fighters face each other on one stage and the contest is normally a best of three rounds. The first player to take the required number of rounds wins.' },
      { question: 'Do the characters play normally?', answer: 'They fight with a standard set of controls, but they have been redrawn small and cute, which gives the whole thing a lighter look than the main series.' },
      { question: 'Does it include a story route?', answer: 'The focus is on the fights rather than a campaign, so the time goes into learning the roster and getting better with a character you enjoy.' },
    ],
    tips: [
      'Learn the full-screen super of one fighter before moving to the next.',
      'Save your super for the moment after the opponent has spent a long string of attacks.',
      'Keep to the corner when you are winning, because it limits the opponent\'s escape options.',
    ],
  },
  'harvest-moon-ds-grand-bazaar-nds-2008': {
    howToPlay: [
      'Buy stock at the start of the week and set a price on every item.',
      'Watch which goods sell fast and which sit on the shelf all round.',
      'Adjust prices as regulars show what they want instead of guessing.',
      'Compare your takings against the rival traders and cut where it matters.',
    ],
    faq: [
      { question: 'Is this a farming game?', answer: 'Not in the main. The emphasis is on the market, buying goods and pricing them, with the farm left in the background.' },
      { question: 'Is there any luck involved in my earnings?', answer: 'No. Sales follow from the prices you set and what your customers have learned to like, so steady management beats guesswork.' },
      { question: 'What do I do with the money I earn?', answer: 'It stays in your working capital, letting you buy better stock or hold out for a higher margin next round.' },
    ],
    tips: [
      'Mark up slow sellers early; fresh stock on an empty shelf earns nothing.',
      'Watch what regulars ask for and stock more of it next week.',
      'Do not undercut rivals on every item, or you will drain your capital.',
    ],
  },
  'hikaru-no-go-gba-2002': {
    howToPlay: [
      'Take a turn and place a stone on the board, choosing where it belongs.',
      'Surround an opponent\'s stones completely to capture the group and add them to your count.',
      'Give your own stones room to live, so they cannot be surrounded later.',
      'Use the hints when a position is tight, and study the board between matches.',
    ],
    faq: [
      { question: 'Do I need to know how to play go before I start?', answer: 'No. The early matches teach the rules as they go along, and the hints are there whenever a position runs past your understanding.' },
      { question: 'What happens when I win a match?', answer: 'The story moves on to the next part, and the opponent after that is harder, so the board gets less forgiving as the series goes along.' },
      { question: 'Is this the same story as the manga and the anime?', answer: 'Yes. The game adapts the same series by Konami, following the manga and the anime with the same cast of characters.' },
    ],
    tips: [
      'Play out the whole board before you move, because go punishes a greedy early stone.',
      'Capture only when a group is fully surrounded, or the counter-attack costs you more.',
      'Keep the hints for the genuinely hard positions and read the rest yourself.',
    ],
  },
  'hitman-blood-money-episode-1-vegas-java-2007': {
    howToPlay: [
      'Survey the map and mark guards, doors and objects before making any move.',
      'Move through cover and doorways so patrols cannot see your approach.',
      'Set up the room the way you need it arranged before the target arrives.',
      'Complete the contract as quietly as the plan allows, then take the next job.',
    ],
    faq: [
      { question: 'How are confrontations decided in this stealth game?', answer: 'Outcomes come from preparation: weapon choice, position, cover and distraction all change what happens, so there is no random element in a fight.' },
      { question: 'Does this cover the same ground as the larger stealth campaign?', answer: 'A phone edition with an angled camera and shorter contracts, not the full campaign with its many locations and long missions.' },
      { question: 'What do you do between contracts?', answer: 'Each finished job unlocks the next area and keeps the equipment and unlocks you have earned, so progress comes from working through the list of targets.' },
    ],
    tips: [
      'Tag guards and study their patrol loops before setting off along a route.',
      'Use doors and objects to shape sightlines instead of crossing open ground.',
      'Pick one method per target, since mixing methods tends to make a noisy mess.',
    ],
  },
  'hollow-knight-html5-2017': {
    howToPlay: [
      'Swing the nail in four directions and hold it down for a bounce off enemies.',
      'Collect the Geo dropped by enemies and spend it on charms, maps and upgrades.',
      'Rest on a bench to heal, save your progress and change your charms.',
      'Learn a boss\'s pattern before you try to win, and keep the cloak ready to move.',
    ],
    faq: [
      { question: 'What are Geo for in Hollow Knight?', answer: 'Geo is the currency of Hallownest. You pick it up from defeated enemies and spend it with the vendors on charms, map fragments and upgrades.' },
      { question: 'How do I open the areas that are locked?', answer: 'With the abilities that lie inside them. The dash, the wall jump and the double jump each open routes that could not be reached before.' },
      { question: 'Is this the official 2017 release?', answer: 'The catalogue files this entry under HTML5, so the browser plays a web build of Team Cherry\'s 2017 game rather than the console or the Steam edition.' },
    ],
    tips: [
      'Buy the map from the vendor early, since the side rooms hold most of the items.',
      'Hold focus to heal, but only while the soul meter is full.',
      'Save before each boss, because the first attempt teaches the pattern for you.',
    ],
  },
  'i-spy-html5-2012': {
    howToPlay: [
      'Read the item list first so you know what shapes to hunt for.',
      'Scan the picture methodically, working across it band by band.',
      'Click a candidate to confirm it and tick it off the list.',
      'Work the areas with heavy clutter last, once the obvious finds are gone.',
    ],
    faq: [
      { question: 'Do I lose if I miss something?', answer: 'There is no fail state. Take your time, and the scene keeps every item in place until you click it.' },
      { question: 'How do I find a disguised object?', answer: 'Match its shape and colour against the list wording, and check partial views near the edges where items hide in plain sight.' },
      { question: 'Is there a timer?', answer: 'No countdown in this version, so you can search at whatever pace suits you.' },
    ],
    tips: [
      'Look at outlines, not colours, when the list gives no colour.',
      'Check the top and bottom edges first for cropped items.',
      'Say the item name aloud to spot an unexpected match.',
    ],
  },
  'in-the-hunt-arcade-1993': {
    howToPlay: [
      'Pilot the Granvia freely, since the view only scrolls where you send it.',
      'Fire forward missiles for ground targets and angled shots for aircraft.',
      'Collect power-ups from wrecked enemy types to unlock heavier weapons.',
      'Weave clear of incoming fire and take the boss down to finish a stage.',
    ],
    faq: [
      { question: 'Does the screen scroll on its own?', answer: 'No. Movement is player-driven, so you choose how quickly the level advances and when you take on the next group of enemies.' },
      { question: 'Which weapons are worth keeping?', answer: 'The machine gun handles crowds, the wave cannon covers a wide arc, and the cracker shot throws out a dense bullet barrage.' },
      { question: 'What are the star-marked red orbs?', answer: 'They drop from certain enemies and are worth bonus points when you collect them, on top of the score for the kill.' },
    ],
    tips: [
      'Weave more than you shoot; the Granvia is nimble.',
      'Aim angled shots upward at planes and helicopters.',
      'Pick up orbs whenever the path ahead is clear of gunfire.',
    ],
  },
  'indiana-jones-and-the-kingdom-of-the-crystal-skull-java-2008': {
    howToPlay: [
      'Explore each location, checking corners and paths for the next stretch of the trail.',
      'Collect the artefacts and tools scattered along the route, because some open shortcuts.',
      'Dodge traps and ambushes, then use cover when the scenery turns hostile.',
      'Follow the trail of clues toward the carved relic the whole journey points at.',
    ],
    faq: [
      { question: 'Is this page the movie adaptation or a new story?', answer: 'It follows the 2008 film, borrowing its plot beats and characters, and it adds no original campaign of its own on top of that material.' },
      { question: 'What is the treasure hunt about?', answer: 'The goal is to track down a legendary carved relic by travelling through temple, desert and forest locations that the story passes through.' },
      { question: 'How does the action work on a small screen?', answer: 'Movement and attacks are handled with simple directional inputs, so positioning against an enemy matters more than quick reflexes.' },
    ],
    tips: [
      'Move the camera before you move the character, because many paths open from a new angle.',
      'Save your progress between chambers so that a trap does not undo a long climb.',
      'Deal with guards from cover, since a straight fight rarely ends well here.',
    ],
  },
  'initial-d-ps1-1998': {
    howToPlay: [
      'Stay close to the rival ahead of you and match their line down the pass.',
      'Brake and turn into the corner to start the slide, then hold it to the exit.',
      'Use the boost on the straights rather than in the middle of a corner.',
      'Watch the road for gravel and guardrails, because one touch of either ends the run.',
    ],
    faq: [
      { question: 'Is this the arcade Initial D or the console game?', answer: 'The console one. The catalogue lists it as the 1999 Sega PlayStation release, and it follows the series with story scenes between the battles.' },
      { question: 'How do I win a battle on a downhill pass?', answer: 'You do not have to have the fastest car. You have to arrive first, which usually means a faster drift through the corners than your rival manages.' },
      { question: 'Which cars are in the game?', answer: 'The cars of the series are all here, including the Toyota AE86 hatchback the anime is built around, and each one handles a slide differently.' },
    ],
    tips: [
      'Aim the drift early and let the car come back to you, instead of fighting the slide.',
      'Do not straighten up before the apex, because that is where the speed goes.',
      'Learn one pass properly before chasing the rival, since a clean lap beats a fast corner.',
    ],
  },
  'international-superstar-soccer-pro-ps1-1997': {
    howToPlay: [
      'Run your player onto the ball with the directional pad, then choose where the pass should go.',
      'Press the pass button for a short ground ball to a team-mate moving into space.',
      'Aim the shot with the directional pad and fire it with the shoot button.',
      'Set the formation on the team sheet before the whistle so the defence starts where you want it.',
    ],
    faq: [
      { question: 'How do I control all eleven players?', answer: 'You never control them all at once. The player holding the ball is the one you steer, and the others hold the shape set on the team sheet before kickoff.' },
      { question: 'How do I win the ball back when the other side has it?', answer: 'Close down the player with the ball and slide in to take it. The tackle leaves you on the ground for a moment, and a mistimed one gives away a foul in a dangerous place.' },
      { question: 'What are set pieces worth in this game?', answer: 'Corners and free kicks are often the only way to break a packed defence, so the delivery into the box matters more than the shot from outside it.' },
    ],
    tips: [
      'Sprint only with the ball, because a defender who runs off leaves the space behind him.',
      'Deliver corners into the middle of the box rather than out to the edge of it.',
      'Aim your shots for the corner of the goal, since the keeper covers the middle better.',
    ],
  },
  'international-superstar-soccer-snes-1995': {
    howToPlay: [
      'Hold the D-pad to run your player toward the ball and pick a passing angle.',
      'Tap the pass button for a short ground ball, or hold it to send a longer one.',
      'Press shoot while running to drill the ball past the keeper.',
      'Use the sliding tackle when a defender closes in, but you will be left lying down.',
    ],
    faq: [
      { question: 'Is this a simulation of real football or an arcade game?', answer: 'It is an arcade football game with an eleven-a-side pitch and a running clock, though its quick passing and running play feel closer to a broadcast match than to a management sim.' },
      { question: 'How do I control my whole team during a match?', answer: 'You steer a single player at a time. The others hold their positions and move when you pass, so control switches by sending the ball to a teammate.' },
      { question: 'Does the roster cover real international teams?', answer: 'National sides from around the world appear, each with its own colours and a short list of players rather than full club squads.' },
    ],
    tips: [
      'Keep the ball on the ground near the halfway line; long passes give the opposition a break.',
      'Watch the mini-map for where the defenders sit before you commit to a run.',
      'Attack down the wing rather than the middle, where the goalkeeper covers more ground.',
    ],
  },
  'iron-soldier-2-jaguar-1996': {
    howToPlay: [
      'Turn the torso with the aim controls and walk with the movement keys.',
      'Press the jump jet button to clear ridges and reposition above ground targets.',
      'Lock the reticle on a marked target and fire before your energy pool empties.',
      'Use buildings and hills as cover instead of standing out in the open.',
    ],
    faq: [
      { question: 'Is Iron Soldier 2 a first-person game?', answer: 'Yes, you see the world from the cockpit of the mech, with a targeting reticle and your own weapons drawn around the view.' },
      { question: 'How is it different from the first Iron Soldier?', answer: 'Rebellion took over development for this 1995 sequel and built it around mission objectives and jump jet movement over larger terrain.' },
      { question: 'Can two players share the mech?', answer: 'The catalogue entry lists no cooperative or versus mode, so it is a single pilot experience.' },
    ],
    tips: [
      'Keep the reticle on distant threats while you walk toward better cover.',
      'Save your heaviest gun for armour rather than spraying it at infantry.',
      'Use the jump jets as your escape button when aircraft start circling.',
    ],
  },
  'iron-soldier-jaguar-1994': {
    howToPlay: [
      'Use the keypad to walk and strafe, and a separate command to rotate the torso.',
      'Line the reticle up on a target and fire, watching the energy gauge as you go.',
      'Save the heavy gun for a large target lined up squarely in front of you.',
      'Break line of sight behind wreckage when your armour takes a hit.',
    ],
    faq: [
      { question: 'What controls does Iron Soldier use on the Jaguar?', answer: 'The Jaguar keypad handles walking and strafing, and a separate button rotates the torso independently so you can aim without turning the machine.' },
      { question: 'Is Iron Soldier a mission game or an arcade shooter?', answer: 'It is structured as mission based assignments on open battlefields, so objectives matter more than score chasing.' },
      { question: 'Does it have two player support?', answer: 'No multiplayer mode is listed in the record, so it is a single player pilot simulation.' },
    ],
    tips: [
      'Keep walking sideways while your torso stays trained on the target.',
      'Approach from cover, since the machine\'s armour does not last under fire.',
      'Let the energy gauge refill before you face the next wave.',
    ],
  },
  'jackal-nes-1988': {
    howToPlay: [
      'Drive the jeep with the D-pad and hold the fire button to spray the machine gun forward.',
      'Press the grenade button to lob a grenade at tanks, bunkers and vehicles ahead.',
      'Run over a prisoner of war to pick them up, then drive back to the helicopter.',
      'Keep the jeep moving; the gun only shoots in the direction the jeep faces.',
    ],
    faq: [
      { question: 'How do I get the prisoners back?', answer: 'Drive over a prisoner to load it, then return to the helicopter waiting at the top or bottom of the screen so the rescue counts.' },
      { question: 'What does the grenade button do?', answer: 'It throws a grenade forward in an arc, which is the quickest way to break a bunker or a parked tank before it starts shooting.' },
      { question: 'Is this the same as the arcade Jackal?', answer: 'It is a Famicom conversion of Konami\'s 1988 arcade original, keeping the jeep, the POW rescues and the helicopter but simplifying the stage layout.' },
    ],
    tips: [
      'Destroy bunkers with grenades first; the infantry around them keep the screen busy.',
      'Carry rescues in one trip and head for the helicopter before the area scrolls.',
      'Each prisoner you bring in raises the machine gun\'s firepower, so saves matter.',
    ],
  },
  'jammit-genesis-1994': {
    howToPlay: [
      'Pick Roxy for speed, Slash for range or Chill for power in the paint.',
      'Work the directional pad to drive, shoot, pass and fake.',
      'Time your jump for rebounds and blocks rather than guessing.',
      'Watch the stamina bar and space out your attacks to stay ahead.',
    ],
    faq: [
      { question: 'Is it one-on-one or team play?', answer: 'One-on-one on a half court. There is no teammate to pass to in a game, so every shot you take is one you create yourself.' },
      { question: 'What do pump fakes do?', answer: 'A fake makes your defender commit early and jump, which opens the lane for you to drive or shoot cleanly afterwards.' },
      { question: 'Does stamina matter?', answer: 'Yes. Running and jumping spend it, and a tired player jumps shorter and defends worse, so pacing your attacks pays off.' },
    ],
    tips: [
      'Fake before you shoot, not after the defender has moved.',
      'Save big dunks for when the defender is out of position.',
      'Keep stamina above half for blocks and rebounds.',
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
  'jojo-s-bizarre-adventure-ps1-1998': {
    howToPlay: [
      'Pick one of the manga fighters and confirm your selection before the round begins.',
      'Press the Stand button to summon your Stand, and press again to dismiss it.',
      'Use light and heavy attacks for pressure, then chain specials when the meter allows.',
      'Watch the Stand gauge; it empties while the Stand is out and refills over time.',
    ],
    faq: [
      { question: 'Which characters can I fight as in the PlayStation JoJo game?', answer: 'The roster comes from Part 3 of the manga, so the Stands and the fighting styles belong to the Stardust Crusaders rather than to the earlier parts.' },
      { question: 'What happens when the Stand gauge runs out?', answer: 'Your Stand breaks and you are left fighting on your own until the gauge refills, which is the moment to block and start over.' },
      { question: 'Is it the same as the arcade JoJo games?', answer: 'No. Capcom\'s PlayStation release is a standalone fighter built around the manga\'s Stand system with its own roster, not a conversion of the arcade titles.' },
    ],
    tips: [
      'Dismiss the Stand between exchanges so it does not drain while you are blocking.',
      'Learn one safe special per character before chasing the long combo routes.',
      'Punish a whiffed opponent move instead of guessing at the start of a round.',
    ],
  },
  'jungle-jump-html5': {
    howToPlay: [
      'Guide the character with the arrow keys, or drag on a touch screen.',
      'Press up or the spacebar to clear a gap.',
      'Collect banana bunches for bonus points as you cross a level.',
      'Watch for ledges that shift or vanish after you land on them.',
    ],
    faq: [
      { question: 'What causes a game over?', answer: 'Falling into a gap between platforms or touching an obstacle such as a vine or a rolling boulder ends the run.' },
      { question: 'Do I need more than one button?', answer: 'No, a jump and a direction are enough, so the controls stay simple while the level spacing carries the difficulty.' },
      { question: 'Do the bananas matter?', answer: 'They raise your score, and bunches are worth more than single ones, so grabbing them on the way is worth the detour.' },
    ],
    tips: [
      'Keep a steady rhythm instead of rushing each jump.',
      'Look ahead for ledges that disappear before committing.',
      'Chase bunches only when nothing blocks the way.',
    ],
  },
  'jurassic-park-genesis-1993': {
    howToPlay: [
      'Search each area for keycards, terminals and power nodes to advance.',
      'Use darts to stun small dinosaurs and save them for emergencies.',
      'Learn the attack patterns of raptors and the rex before you move on.',
      'Use tall grass and electrified fences to stay out of reach.',
    ],
    faq: [
      { question: 'Can darts kill a dinosaur?', answer: 'No, they only stun the smaller ones for a short while, so most encounters need evasion, timing or a clever detour.' },
      { question: 'What am I trying to achieve?', answer: 'Surviving the island and restoring power to the park\'s security systems, which opens the way through the later sections.' },
      { question: 'Do I need to go back through old areas?', answer: 'Often yes. Later sections unlock areas that need keycards or power nodes found earlier, so backtracking is part of the plan.' },
    ],
    tips: [
      'Save darts for the moment you are actually cornered.',
      'Explore side rooms before you leave an area.',
      'Read enemy routines before stepping into open ground.',
    ],
  },
  'kaze-no-klonoa-moonlight-museum-ws-2000': {
    howToPlay: [
      'Move and jump with the buttons, and press the Wind Bullet to grapple the nearest enemy.',
      'Hold the button after grabbing to lift the enemy over your head.',
      'Throw the lifted enemy at another monster or at a switch to clear the way.',
      'Double jump from the back of a thrown enemy to reach the higher platforms.',
    ],
    faq: [
      { question: 'What is the Wind Bullet?', answer: 'It is Klonoa\'s grapple, a short-range pull that catches a nearby enemy so you can pick it up and throw it somewhere useful.' },
      { question: 'How do the Dream Stones work?', answer: 'They sit along the route through each museum wing and are collected on the way, and the stage count is tied to the stones you find.' },
      { question: 'Is this a port of the Saturn Klonoa game?', answer: 'It shares the name and the grab-and-throw idea, but the WonderSwan release is a separate handheld design with its own stages and layout.' },
    ],
    tips: [
      'Throw an enemy downward to land on it and gain height for a high jump.',
      'Keep a spare enemy in reserve; some puzzles need a second throw.',
      'Collect the Dream Stones as you work through a wing, since they mark progress.',
    ],
  },
  'king-of-fighters-10th-anniversary-2005-other-2005': {
    howToPlay: [
      'Choose three fighters for your team, then confirm the order they will enter in.',
      'Learn light and heavy punch and kick strings before trying the Desperation Moves.',
      'Block on the spot and roll backwards to escape when you are cornered.',
      'Spend the Power Gauge on MAX mode when a round needs a decisive hit.',
    ],
    faq: [
      { question: 'Is this an official SNK release?', answer: 'No. It is a fan-made modified version of The King of Fighters 2002, changed for the tenth anniversary and not sold by SNK PLAYMORE.' },
      { question: 'How does the team system work?', answer: 'You pick three fighters and they fight one after another. Winning with the first two is safer, since a loss sends the next fighter in.' },
      { question: 'What is MAX mode?', answer: 'It is a Power Gauge super that turns the next team member into a stronger version of themselves, dealing far more damage for a limited time.' },
    ],
    tips: [
      'Poke with safe normals early to build the Power Gauge for a MAX combo.',
      'Save a fighter for last, since the match is decided by the third one standing.',
      'Roll through incoming pressure rather than blocking everything, which drains you.',
    ],
  },
  'king-of-fighters-r2-ngpc-1999': {
    howToPlay: [
      'Pick your fighter and confirm on the character select screen before the first round.',
      'Block with the back button and punish the recovery frames after a whiffed attack.',
      'Build the meter with safe hits, then cash it in with a super when you land first.',
      'Learn one anti air special so jumps do not become free damage for your opponent.',
    ],
    faq: [
      { question: 'How does King of Fighters R2 differ from the arcade games?', answer: 'The 1999 handheld release by SNK trims the command list and the roster down to what fits on a portable screen and a limited button set.' },
      { question: 'Does the R2 have team battles?', answer: 'The record does not spell out the match format, so treat the roster and the round structure as the safe description rather than promising a specific team setup.' },
      { question: 'Is two player support available?', answer: 'The catalogue entry mentions no multiplayer option, so whether a second player can join depends on the build you load.' },
    ],
    tips: [
      'Block low and high separately, because guarding one height is not enough.',
      'Spend meter on a combo starter, not on a flashy finish you will miss.',
      'Jump only when you know your opponent cannot punish it.',
    ],
  },
  'king-of-gladiator-arcade-2002': {
    howToPlay: [
      'Walk with the stick and use the light and heavy buttons to attack the nearest enemies.',
      'Jump in to start a combo, then hit again as the enemies fall to cut down a group.',
      'Press the special button to clear the screen or escape a corner, at the cost of health.',
      'Pick up weapons and health items from the ground and keep them for the harder fights.',
    ],
    faq: [
      { question: 'Is King of Gladiator a fighting game or a beat \'em up?', answer: 'It is a side-scrolling beat \'em up. You walk through stages and fight waves of enemies rather than duelling a single opponent.' },
      { question: 'Why does the special move cost health?', answer: 'The move is treated as a technique you spend rather than a free action, so the game charges a small amount of health each time you use it.' },
      { question: 'What are the dropped weapons for?', answer: 'They replace your punches with something that hits harder and reaches further, which matters against the larger enemies later in the stage.' },
    ],
    tips: [
      'Let the screen clear before advancing, so you are not surrounded at the same time.',
      'Take ranged enemies first; they are the ones that hurt while you are busy.',
      'Keep a health item in reserve for the boss rather than spending it in the crowd.',
    ],
  },
  'kingdom-rush-flash-2011': {
    howToPlay: [
      'Build towers along the route so their ranges cover the walking path.',
      'Start with a few archer towers to hold off the early weak enemies.',
      'Pour the gold you earn into upgrades rather than spreading it thin.',
      'Send your hero in and use abilities when a wave starts to break through.',
    ],
    faq: [
      { question: 'Which tower should I build first?', answer: 'Archers are the sensible opener because they cover the path cheaply, then barracks block ground units and mages slow what gets through.' },
      { question: 'How does the gold work?', answer: 'You start with a limited amount and earn more by killing enemies, so spending it all early leaves nothing for the tougher waves.' },
      { question: 'What is the hero for?', answer: 'Your hero walks into the action and can be sent to hold a gap or rescue a weak spot when the line is about to break.' },
    ],
    tips: [
      'Cover the tight bends where enemies bunch up.',
      'Keep one slot free for an emergency tower.',
      'Upgrade before you spread the line any wider.',
    ],
  },
  'kingdom-rush-frontiers-flash-2013': {
    howToPlay: [
      'Place barracks and archer towers where two sections of path come close together.',
      'Bank what you earn into upgrades before saving towards anything bigger.',
      'Add mages for armoured enemies and artillery once crowds start to bunch up.',
      'Send a hero onto the field when a wave is too tough for the towers alone.',
    ],
    faq: [
      { question: 'What is the difference between the tower types?', answer: 'Barracks slow enemies down, archers shoot them steadily, mages hit targets that shrug off arrows, and artillery covers a wide area against crowds.' },
      { question: 'Is the outcome random?', answer: 'No. Every wave follows a known path and every enemy has fixed numbers, so losing comes from poor placement or upgrades bought too late.' },
      { question: 'Do heroes matter?', answer: 'Yes. They enter the field on their own and can be moved, and their abilities often decide a wave that would otherwise overwhelm your towers.' },
    ],
    tips: [
      'Slowing enemies near a bend lets more of your towers hit the same target.',
      'Upgrade early in a stage; late money rarely buys back a broken run.',
      'Check which enemies resist magic before filling the map with mages.',
    ],
  },
  'kirby-and-the-amazing-mirror-gba-2004': {
    howToPlay: [
      'Move and jump with the D-pad, and inhale enemies to copy their abilities.',
      'Open the mobile phone on the lower screen to call another Kirby to your position.',
      'Send a Kirby to stand on a switch while you climb somewhere else.',
      'Enter warp mirrors to move between areas of the Mirror World.',
    ],
    faq: [
      { question: 'How does the mobile phone work?', answer: 'It opens a menu on the lower screen where you can call one of the other three Kirbys to wherever you are standing.' },
      { question: 'What are you looking for in the game?', answer: 'The shards of the shattered Amazing Mirror, scattered across a large map, with Dark Mind and Meta Knight both tied into the story.' },
      { question: 'Can you copy enemy powers?', answer: 'Yes. Kirby inhales an enemy to copy its ability, and powers such as Sword, Fighter and Cupid open routes the plain pink Kirby cannot reach.' },
    ],
    tips: [
      'Keep one Kirby free to run to a switch while the others hold a position.',
      'Copy a fighter ability early; several blocked paths need someone who can hit.',
      'Check the area map often to find secret rooms holding shards and food.',
    ],
  },
  'kirby-in-sonic-the-hedgehog-genesis': {
    howToPlay: [
      'Swallow an enemy to take on its ability, then turn that ability on whoever waits next.',
      'Build up speed and spin dash to cross wide gaps and steep slopes.',
      'Collect rings for protection and extra lives as you travel.',
      'Check side routes in each zone for bonuses and hidden areas.',
    ],
    faq: [
      { question: 'Do I play Kirby or Sonic?', answer: 'Kirby is the character you control, and Sonic\'s speed and spin dash shape how you move through each zone alongside him.' },
      { question: 'What does copying do for me?', answer: 'Copied powers open routes, defeat specific enemies and change how you handle certain sections, so experimenting is worth the time.' },
      { question: 'Are rings important?', answer: 'They protect you from a hit and add extra lives, so a good run collects plenty instead of racing straight for the exit.' },
    ],
    tips: [
      'Copy a power before entering the next enemy cluster.',
      'Look for side routes in every zone you finish.',
      'Spin dash into slopes rather than walking up them.',
    ],
  },
  'kirby-squeak-squad-nds-2006': {
    howToPlay: [
      'Inhale an enemy to copy its ability, and check the lower screen to see what Kirby holds.',
      'Drag an ability onto another one on the touch screen to combine them into a new attack.',
      'Pull health food from the stomach when a boss starts to hurt.',
      'Break blocks and barrels, since the Squeak Squad hides things inside them.',
    ],
    faq: [
      { question: 'What is the touch screen for?', answer: 'It displays Kirby\'s stomach as a tray of swallowed abilities and items, and you drag between them to use, store or combine powers.' },
      { question: 'Why does Kirby need to find food?', answer: 'Food restores health, and because abilities share the same stomach space, deciding what to keep and what to throw away matters in a fight.' },
      { question: 'What is the goal of the story?', answer: 'The Squeak Squad has stolen Kirby\'s strawberry shortcake, so the stages lead through themed worlds to recover it and defeat the squad.' },
    ],
    tips: [
      'Combine powers rather than carrying many separately, so the stomach stays roomy.',
      'Keep one food item in the stomach at all times for a hard boss.',
      'Explore the edges of each stage; secret rooms hold the best food.',
    ],
  },
  'knights-of-the-round-arcade-1991': {
    howToPlay: [
      'Pick Arthur, Lancelot or Percival and learn how they move.',
      'Chain punches and kicks, then use the special to clear a crowd.',
      'Hold back to block an incoming attack instead of taking the hit.',
      'Double-tap forward to dash across the screen and hit harder.',
    ],
    faq: [
      { question: 'How many players can join in?', answer: 'The arcade cabinet supports three, so a full team of knights can clear a stage together alongside you.' },
      { question: 'What does the special attack cost?', answer: 'A slice of your own life, which makes it a strong last resort rather than something to fire off in every scuffle.' },
      { question: 'How do the three knights differ?', answer: 'They differ in speed, power and reach, so the same crowds and bosses suit each of them differently.' },
    ],
    tips: [
      'Block rather than trade hits when you are out of health.',
      'Use the special when you are truly surrounded.',
      'Save health for boss fights by playing cleanly.',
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
  'kodingergoy-html5': {
    howToPlay: [
      'Drag a command block into the panel and place it where it belongs in the order.',
      'Press play to send the character through the level and follow the sequence it runs.',
      'Group repeated steps in a loop block when a path has to be taken more than once.',
      'Cut the block count down until the route still works with as few commands as possible.',
    ],
    faq: [
      { question: 'What commands can I use in Kodingergoy?', answer: 'The tray holds movement instructions such as move forward, turn left and jump. Later stages add a repeat block, which runs the commands inside it over and over.' },
      { question: 'Does the character move while I am building the sequence?', answer: 'No. Nothing happens until you press play, so you can rearrange the blocks as often as you like before the run.' },
      { question: 'Is reaching the end of a stage the only goal?', answer: 'Reaching the goal is what clears a stage, but the score rewards short command lists, so the cleanest solution uses the fewest blocks.' },
    ],
    tips: [
      'Plan the whole route on the map before you move a single block.',
      'Use one repeat block for a long straight run instead of copying the same command.',
      'Look at the scenery for a mark that hints where the path turns.',
    ],
  },
  'landstalker-genesis-1992': {
    howToPlay: [
      'Work out which pairs of directions move Nigel along each of the four isometric axes.',
      'Cut with the sword when a foe comes close, though jumping first lets you strike from above.',
      'Pull levers, press floor buttons and hunt down keys to open the way deeper into each dungeon.',
      'Carry a spare EkeEke root, so that a fall or a clumsy sword fight does not finish the run outright.',
    ],
    faq: [
      { question: 'How do I control Nigel in an isometric view?', answer: 'Movement is diagonal, so pressing two directions together shifts Nigel along one of four axes. Learn which pair means which way and the view soon stops feeling confusing.' },
      { question: 'What happens when Nigel runs out of health?', answer: 'His health drops to zero and he is revived automatically if you are carrying EkeEke roots. Without one the run ends, so a spare root in the bag matters more than taking on another enemy.' },
      { question: 'Is there any betting or chance involved in Landstalker?', answer: 'No. No money is at stake here, and the treasure is simply the point of the adventure rather than a wager. Progress comes entirely from your own movement, timing and puzzle solving.' },
    ],
    tips: [
      'Learn the corridor layouts so you stop retracing the same rooms over and over.',
      'Save your gold for better gear before you attempt the tougher late bosses.',
      'Practise diagonal jumps on flat ground before using them across gaps.',
    ],
  },
  'langrisser-iii-saturn-1996': {
    howToPlay: [
      'Issue orders while the field is moving, because waiting costs you ground and turns.',
      'Rush weak units forward to hold the enemy while your strongest stay back.',
      'Check the enemy order before committing, then pick a flank instead of the centre.',
      'Add recruits as the campaign opens up and keep the hero within reach of the line.',
    ],
    faq: [
      { question: 'What makes this different from the earlier entries?', answer: 'The battles run in real time. Units move continuously and you command them during the action rather than from a turn-based pause.' },
      { question: 'Who is the main character?', answer: 'A swordsman called Diehärte, a mercenary whose past catches up with him as the campaign moves through old artefacts.' },
      { question: 'Are there different story routes?', answer: 'There are, and they open up as you progress. Who fights alongside you changes which branch of the tale you end on.' },
    ],
    tips: [
      'Move your hero last, once the enemy line has shown where it wants to go.',
      'Use the terrain, because a narrow road can hold a crowd that a plain cannot.',
      'Save before the branching points, because routes diverge on the same map.',
    ],
  },
  'last-blade-beyond-destiny-ngpc-2000': {
    howToPlay: [
      'Choose Speed or Power style before a match and learn how that stance feels.',
      'Tap the deflect input as an attack lands to parry it and start a counter.',
      'Fill the power gauge with hits and save it for a Super Special Move.',
      'Start combos from a low hit or a jump in to get the most damage.',
    ],
    faq: [
      { question: 'What does the Deflect do in Last Blade: Beyond Destiny?', answer: 'It is a timed parry: catching an incoming strike at the right moment staggers the attacker and leaves them open for your counter.' },
      { question: 'Is Speed style or Power style better?', answer: 'Neither wins outright. Speed gives mobility and quick chains, Power breaks guards, and the better choice depends on the character you pick.' },
      { question: 'Does this version support two players?', answer: 'The record does not list a two player mode, so plan for a solo match and check your own build for extras.' },
    ],
    tips: [
      'Practise the parry window on the easiest character first.',
      'Do not hold guard forever, because guard crush punishes passivity.',
      'Bank the full gauge rather than spending it on extra strength specials.',
    ],
  },
  'leaf-me-alone-flash': {
    howToPlay: [
      'Run with the arrow keys, then hop across each gap with the up arrow or the spacebar.',
      'Press Z for a basic attack and use any special ability once it has been unlocked.',
      'Flip switches and watch for traps, then backtrack when the exit stays closed.',
      'Hunt for hidden collectibles that grant new powers or extra health.',
    ],
    faq: [
      { question: 'What controls does the leaf use?', answer: 'Left and right arrows move the leaf, and the up arrow or spacebar makes it jump. A press of Z handles the basic attack, and later stages add special moves you unlock by finding collectibles.' },
      { question: 'Is there anything random in Leaf Me Alone?', answer: 'No dice are thrown and no money changes hands. Whether you clear a stage depends on the jumps you time and the switches you manage to reach.' },
      { question: 'Why should I look for hidden collectibles?', answer: 'They sit away from the obvious route and pay out in abilities or extra health. A stage cleared without them still counts, but the leaf feels far more capable once the upgrades arrive.' },
    ],
    tips: [
      'Watch the timing of a bouncing enemy before you commit to the jump.',
      'Explore each screen before pushing on, since collectibles sit off the path.',
      'Backtrack often; several switches need a second visit to open.',
    ],
  },
  'left-4-dead-flash-flash': {
    howToPlay: [
      'Move with the arrow keys or WASD and steer the survivor around the infected.',
      'Aim with the mouse and click to fire at whatever is walking towards you.',
      'Reload and switch weapons with the keyboard when the magazine runs dry.',
      'Clear each area and reach the safe room or extraction point to continue.',
    ],
    faq: [
      { question: 'Is this the real Left 4 Dead from Valve?', answer: 'No. It is a fan-made Flash game from 2011 that follows the zombie survival idea, so it carries no campaign, co-op or online play from the commercial releases.' },
      { question: 'What does the health item do?', answer: 'It is a pickup that restores part of your health when you use it. They are scattered around, so pick one up before you take a bad hit.' },
      { question: 'How do I finish an area?', answer: 'You clear the infected out of the space and then get to the safe room or the extraction point marked for that area, which opens the way onward.' },
    ],
    tips: [
      'Keep an eye on the ammunition counter and reload between rooms, not during a swarm.',
      'Back into a doorway when several infected close in, so they come at you one at a time.',
      'Spend the health item only after a hit, since the drops are worth more on a bad run.',
    ],
  },
  'level-devil-html5-2015': {
    howToPlay: [
      'Steer with the cursor keys or with WASD, and keep every jump short until the timing starts to feel natural.',
      'Read the shape of each spike cluster before you commit, then wait for the gap you want.',
      'Use the brief calm between hazards to plan the next series of jumps.',
      'Restart fast and repeat the section that caught you out rather than rushing on.',
    ],
    faq: [
      { question: 'How difficult is Level Devil for a first-time player?', answer: 'It is hard, but the difficulty arrives in steps rather than all at once. New hazard types are introduced gradually, so a failed attempt usually means your timing slipped.' },
      { question: 'Can two people play at once?', answer: 'The catalogue records two players for this title, but how much of that you can actually use varies with the build you are given. Nothing here relies on a second player to make progress.' },
      { question: 'Is there any wagering or chance-based element?', answer: 'No. Every death comes from a mistimed jump, and neither money nor luck plays any part. Progress is entirely down to your own timing and patience.' },
    ],
    tips: [
      'Learn the rhythm of a hazard cluster before attempting it at full speed.',
      'Short controlled hops beat long jumps you cannot steer mid-air.',
      'Use the quiet patches to work out where the next jump has to land.',
    ],
  },
  'life-force-nes-1988': {
    howToPlay: [
      'Keep the life force meter in mind at all times, since it drains the whole time you are inside.',
      'Move through the side-on and top-down stages without assuming the screen scrolls the same way.',
      'Shoot the capsules in the scenery to widen the ship\'s firepower before a boss.',
      'Collect the option satellites, since they repeat every shot the ship fires.',
    ],
    faq: [
      { question: 'What happens when the life force meter runs out?', answer: 'The run ends. The meter drains while you are inside the creature, so it has to be kept up by moving onward rather than by hiding in a quiet corner.' },
      { question: 'Why is this game called Salamander in some places?', answer: 'Salamander is the Japanese name for the same game. Konami released the Famicom version in Japan first, and the western release carried the Life Force title.' },
      { question: 'Is there an easier way through than memorising every pattern?', answer: 'There is no easy way, since the game is famous for being unforgiving. What helps is collecting the upgrades early, because a wider shot clears the tight formations.' },
    ],
    tips: [
      'Collect the ripple laser early, since it reaches round the screen into places you cannot fly.',
      'Do not stop to shoot a formation you have already passed; keep moving and fire ahead.',
      'Take the option satellites even with a good gun, because the extra shots clear the bosses.',
    ],
  },
  'lightening-force-quest-for-the-darkstar-genesis-1995': {
    howToPlay: [
      'Clear the early waves and pick up the C power-up to strengthen your main shot.',
      'Grab the L icon for a laser that punches through more than one enemy at a time.',
      'Switch to homing missiles or the wide shot when a screen refuses to break.',
      'Study each boss pattern and dodge first, shooting only in the gaps it leaves.',
    ],
    faq: [
      { question: 'Which year does Lightening Force belong to?', answer: 'Both dates are defensible. The game reached Japan in 1992 on the Mega Drive and arrived in Europe in 1995 under this title, so catalogues split between the two years.' },
      { question: 'Which power-up should I chase first?', answer: 'The C icon is the sensible priority because it raises the power of your main shot, which you use all the way through. A laser from the L icon is a strong second choice when enemies arrive in rows.' },
      { question: 'How do the bosses usually defeat you?', answer: 'Bosses fill the screen with fire and punish a fixed routine of movement. Staying on the move and learning where their bullet patterns open is far safer than trying to out-damage them.' },
    ],
    tips: [
      'Collect power-ups early so the later stages are survivable from the start.',
      'Save secondary weapons for dense screens rather than the whole stage.',
      'Keep moving; staying still in a vertical shooter rarely ends well.',
    ],
  },
  'loco-roco-psp-2006': {
    howToPlay: [
      'Press the direction keys to tilt the ground, then watch your creature slide with the slope.',
      'Wake sleeping creatures by touching them, since some only move once they are disturbed.',
      'Use one creature\'s weight to hold a switch or a door open for another to pass.',
      'Follow the music; a faster roll brings a different tune, which hints at a hidden route.',
    ],
    faq: [
      { question: 'How do the puzzles work?', answer: 'You tilt the world and the landscape rolls, so the solution is usually about using one creature to hold something while another crosses.' },
      { question: 'What happens if I fall off?', answer: 'Nothing bad. The scenery scrolls back to the start of the room and you can try again, so a mistake costs only a little time.' },
      { question: 'Is there a story?', answer: 'A light one. The creatures are searching for their forest, and the ending follows from how many of them you manage to wake and guide home.' },
    ],
    tips: [
      'Learn which creature does what before you solve a room; half the difficulty is knowing the cast.',
      'Tilt in small steps when you need precision, since a hard roll sends everything flying.',
      'Listen for the tempo change; a new tune usually means a new route has opened up.',
    ],
  },
  'lode-runner-nes-1984': {
    howToPlay: [
      'Run and climb the ladders with the D-pad, and collect every piece of gold on the screen.',
      'Press the dig button to remove the brick to your left or right and open a trap.',
      'Stand near a hole so a chasing guard falls in and is stuck for a few seconds.',
      'Head for the escape ladder once the last gold is picked up, before the clock runs out.',
    ],
    faq: [
      { question: 'How does digging help in Lode Runner?', answer: 'A dug brick leaves a hole in the floor. A guard that walks into it falls and is stuck there for a while, which gives you the time to get past.' },
      { question: 'Do the holes stay open?', answer: 'No. The brick returns after a short delay, so a trap holds a guard for a few seconds only, and the floor is walkable again afterwards.' },
      { question: 'What happens if a guard touches you?', answer: 'You are caught and lose a life, and the screen starts over. Not every guard hunts you, but the ones that turn are faster than you are.' },
    ],
    tips: [
      'Dig the hole before the guard turns, not after it has started chasing you.',
      'Pick up the gold in one sweep so that the timer never gets near the end.',
      'Drop down a hole to reach a lower floor instead of walking the long way round.',
    ],
  },
  'lunar-eternal-blue-saturn-1995': {
    howToPlay: [
      'Travel the three-dimensional overworld on foot and talk to people in every town.',
      'Check each caster\'s element before choosing a spell, since elements must match.',
      'Fight on a grid, using the character whose affinity the enemy is weak to.',
      'Keep your party together and settle disagreements early to avoid losing a member.',
    ],
    faq: [
      { question: 'What changed most from the first game?', answer: 'The world moved from painted screens to full three-dimensional towns, and cutscenes gained voice acting, so the story lands harder.' },
      { question: 'How does magic work?', answer: 'Elements matter. A spell answers to the affinity of the character casting it, and the pairing has to suit the enemy you are facing.' },
      { question: 'Can companions leave your party?', answer: 'Yes, and they can stay gone. Relationships shift as you travel, so neglect a character for long enough and the roster shrinks.' },
    ],
    tips: [
      'Rotate your lead character often, since every element covers a different weakness.',
      'Backtrack through earlier towns, because some items are hidden behind late story beats.',
      'Save before the finale, since one choice can take a companion out of the party.',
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
  'maplestory-html5-2003': {
    howToPlay: [
      'Move with the arrow keys, jump with the space bar and swing with the attack key.',
      'Talk to the people in town to pick up quests, then clear the monsters they name.',
      'Advance your job at the right level and spend the skill points on attack and movement.',
      'Keep potions in the inventory and replace your gear as better pieces drop.',
    ],
    faq: [
      { question: 'What does a job advancement give me in MapleStory?', answer: 'Each job opens a different set of skills, so the character changes as you level. The first jobs are plain, and the later ones rely on skills you have to assign yourself.' },
      { question: 'Do I need the potions?', answer: 'They restore health and mana after a fight, and the tougher monsters take more of both than you can refill by waiting. Carry a small stock with you.' },
      { question: 'Can I play MapleStory with other people in the browser?', answer: 'The 2003 original was built around party play in a shared world. This entry is filed as an HTML5 build, so check what the player itself offers before planning around a group.' },
    ],
    tips: [
      'Clear the low-level quests first, because they teach the movement and the attack timing.',
      'Spend the skill points on one good skill at a time instead of spreading them thin.',
      'Train in the map that matches your level, not in the one you want to reach.',
    ],
  },
  'mappy-nes-1984': {
    howToPlay: [
      'Sweep each floor left to right and use the doors at the screen edges to reach the next room.',
      'Ride the trampolines between storeys instead of searching for a slower route.',
      'Watch cat patrol routes and slip through a door when one comes too close.',
      'Stun a cat by opening and closing a door on it, or by dropping an item from above.',
    ],
    faq: [
      { question: 'What is Mappy\'s job in the mansion?', answer: 'He is a policeman mouse, and every room in the mansion has had something stolen that he needs to pick back up. Recovering the goods on each floor is what moves you onwards.' },
      { question: 'How do I avoid the cats?', answer: 'Watch the patrol pattern before you move and use the doors when a cat gets close. If you are cornered, opening and closing a door on a cat stuns it and buys a moment.' },
      { question: 'Does the game involve luck or money?', answer: 'No. Nothing is random and nothing is wagered; the cats follow predictable routes. Clearing the mansion comes down to timing and knowing the building by heart.' },
    ],
    tips: [
      'Take one floor at a time and clear the goods before the cats close in.',
      'Keep the doors in mind as escape routes rather than as decoration.',
      'Bounce off trampolines to reach higher storeys quickly.',
    ],
  },
  'mario-clash-vb-1995': {
    howToPlay: [
      'Walk Mario around the spiral tower and find the enemies on the floor above you.',
      'Pick up a Koopa shell after an enemy drops it, before anything else grabs it.',
      'Throw the shell straight ahead to clear a group, or aim it upward at the next floor.',
      'Clear every enemy on a floor so that the climb to the next one opens up.',
    ],
    faq: [
      { question: 'How does the fighting work in Mario Clash?', answer: 'Enemies leave Koopa shells behind when they are knocked down. Pick the shell up and throw it, straight ahead along the floor or angled up at the level above.' },
      { question: 'Can I throw a shell at the floor above me?', answer: 'Yes. A shell thrown upward strikes an enemy on the floor above, which is often the only way to reach something set out of the way up there.' },
      { question: 'Why did the Virtual Boy version come out in 1995?', answer: 'The Virtual Boy was Nintendo\'s short-lived headset, and Mario Clash was one of the larger games made for it, with a 3D tower that the screen could show.' },
    ],
    tips: [
      'Clear the floor below before climbing, since a clear floor is your safe ground.',
      'Pick the shell up fast, because a shell left on the ground can be taken by an enemy.',
      'Angle the throw upward rather than straight ahead when the target is above the rail.',
    ],
  },
  'mario-kart-ds-nds-2005': {
    howToPlay: [
      'Steer with the D-pad and accelerate with the face buttons through the corners of the track.',
      'Hold the drift button while turning to charge a mini-turbo, then release it for speed.',
      'Take the item from a box and use it, whether it is a shell, a banana or a mushroom.',
      'Keep a defensive item behind your kart so that the racer behind cannot use one.',
    ],
    faq: [
      { question: 'How does the mini-turbo work in Mario Kart DS?', answer: 'Hold the drift button while you turn, and a charge builds on the kart. Release it at the right moment and the speed burst carries you down the straight.' },
      { question: 'What do the item boxes give you?', answer: 'A random item each time, drawn from shells, bananas, mushrooms and other tricks. You cannot choose which one you get, so take what comes and save it.' },
      { question: 'Can I race against another person?', answer: 'The DS release supports multiplayer on the hardware. A browser build depends on the player it uses, so check the menu for a second-player option before planning around one.' },
    ],
    tips: [
      'Charge the mini-turbo on the long corners and release it where the road straightens.',
      'Drop the banana early in the lap, since a late trap catches nobody behind you.',
      'Save the strongest item for the last stretch, when the field is bunched together.',
    ],
  },
  'mario-s-tennis-vb-1995': {
    howToPlay: [
      'Move left and right along the baseline to get under the ball before it bounces.',
      'Press the swing button as the ball reaches you to send it back over the net.',
      'Hold the other button on contact for a lob that drops near your opponent\'s feet.',
      'Aim for the open side of the far court and keep the rally going with steady returns.',
    ],
    faq: [
      { question: 'Does the 3D make the ball easier to track?', answer: 'Yes, the court is drawn in stereoscopic 3D, so you can judge the height and the landing spot before the ball arrives.' },
      { question: 'How do I hit a smash?', answer: 'Press the smash button at the moment of contact with the ball; mistime it and the shot goes long.' },
      { question: 'How are sets won?', answer: 'You win games by taking more points than your opponent, and the set by taking more games than they do.' },
    ],
    tips: [
      'Return the ball deep and often; forcing errors is easier than trying to win every point outright.',
      'Move early to the ball instead of swinging late, since late contact sends the shot out.',
      'Use lobs to push your opponent back, then look for the smash when they are off balance.',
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
  'max-payne-html5-2001': {
    howToPlay: [
      'Move with the directional controls and aim with the mouse before you fire.',
      'Drop into Bullet Time to slow a burst of fire and pick the targets carefully.',
      'Roll out of the way of a shooter and answer from a new angle.',
      'Collect the painkillers in the levels, because the health bar does not refill itself.',
    ],
    faq: [
      { question: 'What is Bullet Time in Max Payne?', answer: 'It is a slow-motion state you trigger yourself. The world slows while it lasts, which gives you time to move out of a line of fire and aim at whoever is shooting at you.' },
      { question: 'How do I regain health?', answer: 'With the painkillers you find around the levels. They raise the health bar a step at a time, so the route you take through a building decides how well stocked you are.' },
      { question: 'Is this the 2001 original running in the browser?', answer: 'The catalogue lists this entry as an HTML5 release of Remedy\'s 2001 game, so what runs on the page is a browser build of that original rather than a new title.' },
    ],
    tips: [
      'Use Bullet Time to step out of the firing line, not to shoot faster than you need to.',
      'Look for the painkillers before you clear a room, since a fight may cost a whole bar.',
      'Keep moving between cover, because the camera swing gives the shooters a clear line.',
    ],
  },
  'mcdonalds-treasure-land-adventure-genesis-1993': {
    howToPlay: [
      'Run and jump through each environment, firing magic sparkles at the enemies in your path.',
      'Hook the scarf onto hanging rings to swing yourself up to higher platforms.',
      'Collect gold jewels to restore health and keep other colours for spending later.',
      'Trade spare jewels at shops for extra lives and longer health bars.',
    ],
    faq: [
      { question: 'What is the scarf actually for?', answer: 'It works as a grappling hook. When you fire it at a ring hanging above the stage, Ronald catches hold and swings up to the platform beyond, reaching routes that plain jumping cannot.' },
      { question: 'What do the coloured jewels do?', answer: 'They serve two purposes at once. Gold restores your health, and the other colours are currency you can spend in shops on extra lives and extensions to your health bar.' },
      { question: 'How do I beat the bosses?', answer: 'Stay back and watch the pattern for a few seconds before you commit. Striking from a distance after the boss moves into its recovery moment is safer than trading blows at close range.' },
    ],
    tips: [
      'Look for rings above every gap; the scarf often beats a risky jump.',
      'Keep gold jewels for emergencies rather than spending them as you go.',
      'Watch a whole boss pattern before you risk approaching it.',
    ],
  },
  'metal-gear-2030-cn-gbc': {
    howToPlay: [
      'Pick the name language you prefer in the settings before you start.',
      'Read the translated story and radio conversations as you play through.',
      'Use the VR training and the special training sections to learn the systems.',
      'Link with or trade a save file against the western release.',
    ],
    faq: [
      { question: 'Is this an official release?', answer: 'It is a fan translation made by a translation team, and nothing in it was published or approved by the company named in the title.' },
      { question: 'What has actually been translated?', answer: 'The story, the radio conversations, the VR training and the special training are all in Chinese, and character names can be shown in either language.' },
      { question: 'Can I trade saves with the western release?', answer: 'Yes. Save files can be traded, and the game can be linked for a battle with the Japanese, European and western versions.' },
    ],
    tips: [
      'Look for the hidden radio drama content, which the western release had left out.',
      'Check the settings for the character name toggle before starting a new file.',
      'Link with someone on the western release to trade files or battle.',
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
  'metal-slug-1st-mission-ngpc-1999': {
    howToPlay: [
      'Move with the directional pad, jump over the incoming fire and shoot with the primary weapon.',
      'Open the weapon crates for the heavy machine gun or the rocket launcher when one appears.',
      'Cut the prisoners of war free and keep moving, since they pay at the end of the stage.',
      'Reach the boss at the end of the stage and hold your own against its attacks.',
    ],
    faq: [
      { question: 'Is this an arcade Metal Slug?', answer: 'No. It is the 1999 Neo Geo Pocket Color adaptation, so the stages and the weapons follow the arcade series, but the game is built for the handheld screen.' },
      { question: 'Why do I need to rescue the prisoners?', answer: 'They are tied up along the stage, and each one you carry out pays a bonus at the end. Leaving them is the faster route and the cheaper score.' },
      { question: 'Which weapon should I take?', answer: 'The heavy machine gun for a long stretch of soldiers, and the rocket launcher for armoured vehicles and the boss, since its shells cost you nothing but time.' },
    ],
    tips: [
      'Take the weapon crate early, since the first half of a stage rarely needs it and the second half does.',
      'Dodge the boss attack rather than trading hits, because the health bar does not refill.',
      'Keep running while you shoot, because the soldiers are easier to hit from the side.',
    ],
  },
  'metal-slug-2-arcade-1998': {
    howToPlay: [
      'Run and jump across the stage while the pistol fires in eight directions, including behind you.',
      'Open the weapon crates and take the Heavy Machine Gun or the Rocket Launcher for the next fight.',
      'Break open the prison cells to free the POWs and pick up the bonus item they leave behind.',
      'Spend a grenade on a crowded screen instead of on the tank you only need to damage once.',
    ],
    faq: [
      { question: 'How many characters can play Metal Slug 2 in the browser?', answer: 'Two. Marco and Tarma of the Peregrine Falcon Squad can share a credit, and both have the same moves and the same weapons.' },
      { question: 'Do I need to insert a coin to start a game?', answer: 'No. The browser build runs the arcade original without the credit counter, so a session starts straight from the page.' },
      { question: 'What does rescuing a prisoner of war give me?', answer: 'Each POW adds to your score, and some of them hand over a weapon that lasts for the rest of the stage.' },
    ],
    tips: [
      'Jumping while you shoot keeps the fire off you and keeps the pressure on, which is the whole trick.',
      'Save the Rocket Launcher for the boss waiting at the end of a mission.',
      'Do not stand still when the screen fills with soldiers; keep moving and the pistol does the rest.',
    ],
  },
  'metal-slug-2nd-mission-ngpc-1999': {
    howToPlay: [
      'Hold the fire button to keep shooting while you jump over incoming fire.',
      'Touch a weapon crate to swap to a heavier gun for the section ahead.',
      'Rescue tied prisoners for extra lives and a bigger score.',
      'Get into the Slug tank when one appears and use it on the boss.',
    ],
    faq: [
      { question: 'Is Metal Slug - 2nd Mission a port of the arcade game?', answer: 'It is a separate handheld entry by SNK for the Neo Geo Pocket Color, released in 1999, built for the portable screen rather than a straight arcade conversion.' },
      { question: 'Is a second player able to join in?', answer: 'The catalogue entry mentions cooperative play for the series, but it does not spell out modes, so check the build you load before assuming co op.' },
      { question: 'Why do I keep losing my special weapons?', answer: 'Heavy weapons run on limited ammunition and many are lost when you take a hit, so treat them as spending money on a tough moment.' },
    ],
    tips: [
      'Never stop moving, because standing still is what gets you killed.',
      'Bank the tank for boss stages instead of clearing trash with it.',
      'Rescue prisoners early to build a cushion of extra lives.',
    ],
  },
  'metal-slug-3-arcade-2000': {
    howToPlay: [
      'Push to the right and jump the gaps while the pistol covers the direction you are facing.',
      'Choose a route at the fork in the stage, since each branch holds different enemies and pickups.',
      'Take the enemy machine and drive it, using the turning rather than the shooting to survive.',
      'Open the POW cells as you pass them for score, extra lives and a heavier weapon.',
    ],
    faq: [
      { question: 'What is different about Metal Slug 3 compared with the earlier games?', answer: 'Most stages split into two paths, so the route you choose changes the enemies, the pickups and the ending of the mission.' },
      { question: 'Can more than two people play at once?', answer: 'Three players can share the machine, and Metal Slug 3 was the first of the series to allow it, with a third slot joining the run.' },
      { question: 'Who are the playable characters?', answer: 'Ralf Jones and Clark Still, the soldiers from SNK\'s Ikari Warriors arcade series, take the lead here.' },
    ],
    tips: [
      'Check both routes before committing, since a branch that looks empty often hides a heavy weapon.',
      'In the vehicle sections the enemy fire is aimed at the front of the machine, so turn away from it.',
      'Keep the grenades for the pairs of bosses rather than for the ranks of soldiers.',
    ],
  },
  'metal-slug-7-nds-2008': {
    howToPlay: [
      'Pick a character on the touch screen and check which special weapon that character carries.',
      'Move with the D-pad, jump over the debris and shoot with the other button while you advance.',
      'Open the crates that hold the Heavy Machine Gun and the Rocket Launcher for tougher enemies.',
      'Keep the special weapon back for the boss at the end of the mission.',
    ],
    faq: [
      { question: 'What is the difference between the characters on Metal Slug 7?', answer: 'Each one has a different special weapon with a limited number of uses, so the choice is about which extra attack you want in a fight.' },
      { question: 'How do I use the touch screen while playing?', answer: 'The screen handles the character and mission selection, while the D-pad and the buttons stay on the action, so both thumbs work.' },
      { question: 'Do the prisoners of war still matter in this entry?', answer: 'They do. Freeing them adds points and gives you items, and they sit along the route in each stage.' },
    ],
    tips: [
      'Learn the range of the character special early, because it covers more ground than the standard gun.',
      'Rescue the POWs as you pass them; the reward is usually a weapon for the next stage.',
      'On a small screen the enemies arrive early, so do not stop to fight at the edge of the view.',
    ],
  },
  'metal-slug-advance-gba-2004': {
    howToPlay: [
      'Run right, jump the pits and shoot with the pistol, which fires in eight directions.',
      'Take the Heavy Machine Gun or the Rocket Launcher from a crate and watch the ammunition counter.',
      'Throw a grenade at a tank or at a dense group of soldiers before they close in.',
      'Search the stage for the hidden cards, which open artwork and bonuses in the collection.',
    ],
    faq: [
      { question: 'What do the cards do in Metal Slug Advance?', answer: 'They are collectibles hidden in the stages. Finding them opens artwork and bonuses in the card collection.' },
      { question: 'Does the Game Boy Advance version keep the arcade weapons?', answer: 'It keeps the Heavy Machine Gun, the Rocket Launcher and the shotgun, and each one has a limited amount of ammunition.' },
      { question: 'Can I shoot behind me?', answer: 'The standard pistol fires in eight directions, so a shot behind you is always available while you retreat.' },
    ],
    tips: [
      'The pistol covers eight directions, so point down and behind when enemies swarm from two sides.',
      'Save the shotgun for the armoured vehicle rather than for the infantry.',
      'Check the top of the stages, since the card that hides hardest is usually off the main line.',
    ],
  },
  'michael-jackson-s-moonwalker-sms-1990': {
    howToPlay: [
      'Move right through the stage and throw the energy blast at the soldiers blocking the way.',
      'Collect the special items so the dance move is ready when the screen is crowded.',
      'Reach the children in each level to score points and recover some of your health.',
      'Jump the pits and the moving hazards on the way, because a fall costs you a life.',
    ],
    faq: [
      { question: 'What does the dance move do?', answer: 'It is Michael Jackson\'s special attack: for a short moment it stops every enemy on the screen, which gives you room to move.' },
      { question: 'Is this the arcade game or a separate console title?', answer: 'It is the Master System conversion of the 1990 arcade original, with the film and the music as the basis for both.' },
      { question: 'What happens when I find the children?', answer: 'Each child you free adds to the score and gives some of your health back, so searching the stage is worth the detour.' },
    ],
    tips: [
      'Save the dance for the moment the screen is full, because the pause buys more there than anywhere.',
      'Look for the children before you move on, since they are often just off the main path.',
      'The health you get back from a rescued child is worth more than a short detour to the next crate.',
    ],
  },
  'micro-waver-html5': {
    howToPlay: [
      'Tap or click to raise the wave, and tap again to let it fall towards the gap.',
      'Anticipate the next obstacle rather than reacting once it is on top of you.',
      'Start with small adjustments until the wave responds at the pace you expect.',
      'Stay calm as the speed increases, because smooth inputs score longer runs.',
    ],
    faq: [
      { question: 'How many buttons do I need to play Micro Waver?', answer: 'Only one. Tapping or clicking raises the wave and another tap drops it, and every input after that is simply a question of when to press. Keyboard and mouse both work.' },
      { question: 'Is there anything random or any money involved?', answer: 'No random number decides the outcome and no wager of any kind is involved. The distance you travel is the sum of your own timing and nothing else.' },
      { question: 'Why do my runs end so early?', answer: 'Usually the wave is already in a bad shape when the obstacle arrives. If you keep it centred between hazards, you have room to correct yourself instead of scrambling.' },
    ],
    tips: [
      'Look ahead at the obstacles rather than staring at the wave itself.',
      'Hold the wave near the middle of the picture wherever you can.',
      'Smooth and small taps travel further than large panicked ones.',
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
  'missile-command-3d-jaguar-1995': {
    howToPlay: [
      'Slide the crosshair with the joystick and fire to launch an interceptor.',
      'Aim above the incoming trail, since your missile takes time to reach it.',
      'Destroy satellites early, since they break into extra warheads on impact.',
      'Spend your last rounds on the trails closest to your surviving cities.',
    ],
    faq: [
      { question: 'Is Missile Command 3D the same as the arcade original?', answer: 'It is a 1995 remake by Atari Corporation for the Jaguar that keeps the city defence formula while presenting the battlefield with depth.' },
      { question: 'How many cities do you defend?', answer: 'Six, lined up across the bottom of the screen, and the game ends when the last one is hit.' },
      { question: 'Can two players play Missile Command 3D?', answer: 'The record does not mention multiplayer, so treat it as a solo game.' },
    ],
    tips: [
      'Lead your shots, because interceptors always arrive after the target.',
      'Clear the satellites before they start splitting.',
      'Save a couple of rounds for the last seconds of a wave.',
    ],
  },
  'mortal-kombat-ii-32x-1995': {
    howToPlay: [
      'Pick a fighter and learn the two special moves that come with the character.',
      'Block low and high, and punish the recovery when an attack misses.',
      'Spend the super meter on a combo that empties a full bar of health.',
      'After the last round, type the Fatality sequence while the opponent is on the ground.',
    ],
    faq: [
      { question: 'How do I perform a Fatality?', answer: 'Win the last round of the match and, while your opponent lies on the ground, type the button sequence that belongs to your character.' },
      { question: 'Is the 32X version the same as the arcade game?', answer: 'It is a conversion of the 1994 arcade release, with the same roster, the same rounds and the same finishing sequences.' },
      { question: 'Which fighters are in the game?', answer: 'Fourteen of them, including Liu Kang, Johnny Cage, Jax, Sub-Zero, Scorpion, Kitana, Mileena, Sonya Blade and Shang Tsung.' },
    ],
    tips: [
      'Learn one reliable combo for the character you use most; it is worth more than a dozen random hits.',
      'Keep the super meter in reserve, since a full bar decides the round in one sequence.',
      'Do not throw out a special move at low health; blocking until the opening comes is safer.',
    ],
  },
  'mother-2-deluxe-snes-1994': {
    howToPlay: [
      'Talk to the people in town and read the request before you take it on.',
      'Choose Fight, PSI, Item or Run from the battle menu when the fight starts.',
      'Hit the enemy before it reaches you, so the battle ends without a menu.',
      'Save at a telephone before a dungeon, since the walk back is a long one.',
    ],
    faq: [
      { question: 'What is PSI and what is it used for?', answer: 'It is the psychic magic the characters use. Each spell has to be learned first, and some of them heal while others do far more damage than an ordinary attack.' },
      { question: 'Can I get out of a battle without fighting?', answer: 'You can try to run, and the odds are not always against you. A fight can also be won without the menu, by defeating the enemy with a standard attack before it reaches you.' },
      { question: 'Where do I save my progress?', answer: 'At the pay telephones found in towns and on the road. The calls are the only save points, so one is worth using before a difficult stretch rather than after it.' },
    ],
    tips: [
      'Learn the PSI spells as they come, since a menu without magic is a menu of punches.',
      'Buy food before you leave town, because an empty shop turns a dungeon into a gamble.',
      'Finish the enemies on the field when you can, since a battle won that way costs nothing.',
    ],
  },
  'mu-online-html5-2001': {
    howToPlay: [
      'Create a character from the class list and start in Lorencia with the beginner gear.',
      'Accept a quest from an NPC, then walk to the map it names and clear the monsters there.',
      'Spend the earned zen on potions and equipment before the next hunting trip.',
      'Set the skills you use most on the quick slots so they can be used without opening a menu.',
    ],
    faq: [
      { question: 'Which class should a new character pick?', answer: 'The Dark Knight is the straightforward choice for close fights, the Dark Wizard stays at range, and the Elf moves quickly and brings support skills.' },
      { question: 'Where do I start playing?', answer: 'You begin in Lorencia, the village for new characters, and the first quests there take you into the fields outside the village walls.' },
      { question: 'What does the browser version include?', answer: 'The same world, quests and classes as the original game, running in a browser tab with no separate client to install.' },
    ],
    tips: [
      'Keep a stack of health and mana potions, because running out in a dungeon costs more than the potions do.',
      'Set the skills you use most on the quick bar, so a fight does not stop for a menu.',
      'Repair your gear when you can, because a broken weapon changes how a hunt ends.',
    ],
  },
  'mugen-html5-1999': {
    howToPlay: [
      'Pick a fighter from the character list and check which special moves that fighter has.',
      'Move with the direction keys, block with the back button and attack with the strike buttons.',
      'Build the super meter with hits and take the meter down with a super move when it is full.',
      'Set the engine difficulty lower for a first run, since the default computer is quick.',
    ],
    faq: [
      { question: 'Is MUGEN a game or an engine?', answer: 'It is an engine. The characters and stages are made by other people and loaded into it, so what you play depends on the files that come with the browser build.' },
      { question: 'How do I perform a special move?', answer: 'Each fighter has its own inputs, usually a directional combination followed by an attack button, so read the move list for the character you picked.' },
      { question: 'Why do the characters look different from the arcade originals?', answer: 'The artwork and the sprites come from the people who built the fighter file, so the look varies from file to file rather than matching one release.' },
    ],
    tips: [
      'Read the move list of the fighter before the match, since the specials are the fast way to end one.',
      'Learn one combo that works and use it, rather than throwing every button in the order.',
      'Watch what the opponent does after a whiffed attack, because the recovery is where the free hits are.',
    ],
  },
  'my-friend-pedro-flash-2014': {
    howToPlay: [
      'Move with the arrow keys and fire at the targets that Pedro points out.',
      'Jump, then use the action key in mid-air to flip, which sprays shots in every direction.',
      'Use the dive in the air for a slow-motion drop that shoots at whatever is below you.',
      'Clear every target in the stage, since the next room only opens when the stage is empty.',
    ],
    faq: [
      { question: 'Who is Pedro?', answer: 'Pedro is the talking banana who comments on your run and names the moves. You play the gunman he is coaching, and the stage moves on when you do what he asks.' },
      { question: 'Is My Friend Pedro a Flash game?', answer: 'The 2014 original was built in Adobe Flash as a free browser release, and this page runs that browser build rather than a console version.' },
      { question: 'How long does a session take?', answer: 'The stages are short and the whole game is compact, so a run takes a handful of minutes and still leaves room for another attempt at the same room.' },
    ],
    tips: [
      'Answer Pedro straight away, because his orders set the pace of the whole stage.',
      'Use the dive to cross hazards slowly instead of risking a fast jump.',
      'Shoot the marked targets first, since the room opens only once they are gone.',
    ],
  },
  'naruto-shippuden-ninja-council-4-nds-2009': {
    howToPlay: [
      'Move with the D-pad, jump with one button and attack with the other.',
      'Swap characters mid-stage to bring in the fighter that suits the enemy in front of you.',
      'Collect scrolls to raise the power of the characters you already have.',
      'Break crates and vases to find items that restore health before the next room.',
    ],
    faq: [
      { question: 'Who can you play as in Ninja Council 4?', answer: 'The roster covers Naruto and a group of allies and rivals from the series, including Sasuke and Sakura, and each fighter carries its own techniques.' },
      { question: 'How do the other characters become available?', answer: 'They arrive as the story moves along, while the scrolls you pick up strengthen the characters you already control rather than adding new ones.' },
      { question: 'Is this a fighting game?', answer: 'It is a side-scrolling action game. Fights are short exchanges inside a stage rather than separate rounds between two fighters.' },
    ],
    tips: [
      'Learn the habits of the two characters you use most, then swap only when needed.',
      'Save a jutsu for the boss, since the last stretch of a stage is where the damage counts.',
      'Take the items from breakable scenery, because the next room rarely gives you time to stop.',
    ],
  },
  'naruto-shippuden-ultimate-impact-psp-2011': {
    howToPlay: [
      'Learn the dash and the jump first, because movement is what makes the combo strings land.',
      'Chain light into heavy to build a combo, and keep the pressure on from the start.',
      'Read the opponent\'s guard before you commit to a heavy attack, and punish the gap.',
      'Clear the story fights in order, since the roster unlocks as the mode progresses.',
    ],
    faq: [
      { question: 'Is it an official game?', answer: 'Yes, it is a licensed release based on the anime, made by a studio that built other games in the same franchise.' },
      { question: 'How is the winner decided?', answer: 'By the fight itself. Damage comes from what you land and what your opponent blocks, so a better read decides the match and no randomness is involved.' },
      { question: 'Can I play it one on one?', answer: 'The campaign is the main course and runs through several story arcs. Whether the browser build carries the versus and team battles depends on the player you use.' },
    ],
    tips: [
      'Approach with dashes rather than walking, since the forward input is where most combos start.',
      'Save your heavy finish for the moment the opponent is already reeling.',
      'Spend a little time on the roster screen; knowing each fighter\'s best string pays off fast.',
    ],
  },
  'nba-jam-tournament-edition-jaguar-1995': {
    howToPlay: [
      'Tap pass to send the ball to your teammate cutting toward the basket.',
      'Hold the shoot button to charge a dunk, then release for the slam.',
      'Press turbo to sprint on offense or on defense when a steal looks possible.',
      'Bank consecutive scores to ignite a fire rating and boost your shooting.',
    ],
    faq: [
      { question: 'Is NBA Jam Tournament Edition the same as the arcade original?', answer: 'No. This is the Atari Jaguar version from 1995, built by Iguana Entertainment, and it carries a larger set of teams and players than the Midway arcade board.' },
      { question: 'How many players do I control on the court?', answer: 'Two, one per side, and you switch between them freely so that one of them is always near the ball and the other is somewhere useful.' },
      { question: 'Is it a basketball simulation?', answer: 'Not at all. It is an arcade game with exaggerated physics, oversized players and no foul system, so expect spectacular dunks rather than set plays.' },
    ],
    tips: [
      'Charge the dunk fully for the big finish, but release early when a defender is in the way.',
      'Let the fire state run its course instead of forcing another shot and losing the rhythm.',
      'Block at the rim on defense, since a stop is worth more than a risky three at the other end.',
    ],
  },
  'need-for-speed-most-wanted-nds-2005': {
    howToPlay: [
      'Pick a car, then race sprints, circuits and drags to earn cash and move up the Blacklist.',
      'Spend the cash on performance parts before spending it on looks.',
      'Trigger the nitrous on the straights and save it for the last corner.',
      'Break the line of sight and duck into a hiding spot to drop the police heat level.',
    ],
    faq: [
      { question: 'How do you climb the Blacklist?', answer: 'You race the rivals on the list and each win moves you up, so the field gets faster and the police get less forgiving as you climb.' },
      { question: 'Can the police catch you?', answer: 'Yes. If a pursuit ends with them on you, the run is over, so breaking their line of sight and cooling the heat level is part of every race.' },
      { question: 'Does the DS version differ from the console game?', answer: 'It is a smaller handheld game with its own short structure and simpler handling, built on the same street-racing idea as the 2005 console release.' },
    ],
    tips: [
      'Learn each circuit before chasing a rival, since a clean lap beats a reckless one.',
      'Trigger nitrous on the straight rather than mid-corner, where it only slows the car.',
      'Use the speed breakers and hiding spots as soon as the heat bar fills.',
    ],
  },
  'need-for-speed-prostreet-nds-2007': {
    howToPlay: [
      'Enter a grip, drag or speed event and pick the car that suits the course.',
      'Steer with the D-pad and use the face buttons for the accelerator and the brake.',
      'Spend the money from a win on the parts that matter for that event type.',
      'Stay close behind a rival on a straight to slip into the slipstream and gain speed.',
    ],
    faq: [
      { question: 'Is there police in ProStreet?', answer: 'None. The DS version runs sanctioned events rather than illegal street races, so the pressure comes from the course and from the other drivers.' },
      { question: 'How do drag races work?', answer: 'You line the car up and hold the accelerator, and shifting at the right moment keeps the launch clean, so timing matters more than steering.' },
      { question: 'Does tuning change the handling much?', answer: 'It does, and the parts pull in different directions, so grip, drag and speed events each want a different setup.' },
    ],
    tips: [
      'Buy the parts for one event type before chasing a car that suits all three.',
      'Brake earlier than feels right, since grip courses reward a tidy entry.',
      'Time the nitrous for the straight, because the course does not wait for you.',
    ],
  },
  'nekketsu-kakutou-densetsu-nes-1992': {
    howToPlay: [
      'Choose a fighter and learn the reach of their light strike, jump attack and special move.',
      'Charge the special move by holding the button, then release it at the right distance.',
      'Block and step back after a blocked hit, since a counter often decides the bout.',
      'Watch how the opponent walks before committing to an approach.',
    ],
    faq: [
      { question: 'Is this the Kunio-kun game about getting home?', answer: 'Not that one. The series also has a beat-em-up about making it home after a beating, and this Famicom title is the separate one-on-one fighter with the same cast.' },
      { question: 'How long is a bout?', answer: 'Short. A clean hit takes a noticeable piece of the health bar, so a match is settled in a few exchanges rather than a long trading of blows.' },
      { question: 'What does the special move do?', answer: 'It is a charged attack that hits far harder than the normal strikes, which is why the timing of the charge decides a great many bouts.' },
    ],
    tips: [
      'Pick one character and learn that matchup first, since the styles do not transfer.',
      'Do not walk into a punch you can already see, the gap closes faster than it looks.',
      'Save the special move for an opening, because it is easy to waste on a block.',
    ],
  },
  'nekketsu-koukou-soccer-bu-world-cup-hen-nes-1990': {
    howToPlay: [
      'Move your players around the pitch, pass the ball and shoot for goal.',
      'Draw defenders out of position with short passes before going for the net.',
      'Close down the ball carrier early and tackle rather than chasing hopelessly.',
      'Learn which of your players finishes best and feed them the ball.',
    ],
    faq: [
      { question: 'Is this football game realistic at all?', answer: 'Not in the slightest. The rules are familiar but the ball behaves like it has a mind of its own, and the tackling is closer to roughhousing than anything you would see on a Sunday pitch.' },
      { question: 'Can I play against another person?', answer: 'Yes, the game is built with two players in mind and both can share the screen. It also works for a single player, so you can take on the computer side if you are on your own.' },
      { question: 'Does the stadium make a difference?', answer: 'Some pitches introduce their own quirks that change how the ball behaves around them. It is worth spending a match learning a stadium before you rely on a favourite attacking move.' },
    ],
    tips: [
      'Keep the ball moving; a stalled attack invites a counterattack.',
      'Use the special shot when you have a clear sight of the goal.',
      'Identify your best finisher and build the attack around that player.',
    ],
  },
  'neo-bomber-man-arcade-1997': {
    howToPlay: [
      'Plant bombs to break the destructible blocks and open up paths through the grid.',
      'Collect power-ups for a bigger blast radius, more bombs and faster movement.',
      'Pick up remote detonation and set traps you can trigger from a safer spot.',
      'Watch for an approaching opponent and keep an escape route behind you.',
    ],
    faq: [
      { question: 'How many players can NEO Bomber Man take?', answer: 'The catalogue lists two, and multiplayer matches pit you against another person on the screen. Solo play against the enemies works as well if you would rather go it alone.' },
      { question: 'Which power-up should I look for first?', answer: 'A larger blast radius changes your positioning most, since you clear walls and reach new routes from further away. More bombs at once and remote detonation then make traps easier to place safely.' },
      { question: 'Is there any chance or gambling in this game?', answer: 'None at all, and nothing is wagered either. Every bomb, every power-up and every elimination comes from what you and your opponent actually do on the grid.' },
    ],
    tips: [
      'Always leave yourself a gap of space to walk back through.',
      'Clear the centre of the map early to open up room to move.',
      'Hide around a corner before you place a bomb where someone else may be.',
    ],
  },
  'neo-turf-masters-ngpc-1999': {
    howToPlay: [
      'Choose a golfer and a club, then aim the line against the on-screen wind.',
      'Press once for power, again for the curve, then a third time to lock accuracy.',
      'Watch the meter needle and release each press on the marked value.',
      'Read the slope of the green before putting so the ball breaks toward the hole.',
    ],
    faq: [
      { question: 'Is Neo Turf Masters a full golf simulation?', answer: 'It borrows golf\'s club and hole structure but plays on arcade timing meters, so a round is quick rather than a slow study of a real course.' },
      { question: 'How many golfers can I pick?', answer: 'Several international golfers are available, and they differ in attributes, so each one plays a little differently on the same course.' },
      { question: 'Does the wind affect the ball?', answer: 'Yes. Wind is shown before you swing and pushes the flight of the ball, so you have to adjust both your aim and your chosen club to compensate.' },
    ],
    tips: [
      'Play the opening shots short and safe, then attack the green once your position is good.',
      'Practise the three-press swing until you can stop the meter without watching it closely.',
      'Try a second golfer before settling, since the stronger ones suit the tighter layouts.',
    ],
  },
  'nettou-the-king-of-fighters-96-gb-1997': {
    howToPlay: [
      'Pick a team of three, since the match continues until one side has no fighter left.',
      'Press the action buttons for a light strike and hold one for the heavy attack.',
      'Hold away from the opponent to block, and use the dodge to slip a blow that gets through.',
      'Charge the power gauge and spend it on a Desperation Move when a bout turns.',
    ],
    faq: [
      { question: 'Is this the arcade King of Fighters?', answer: 'It is the 1997 Game Boy version of the 1996 game, and the layout differs: the team of three fights in sequence rather than all three sharing the screen.' },
      { question: 'What is a Desperation Move?', answer: 'It is the strongest attack in the game and it costs the whole power gauge, so it can only be used once in a bout until the gauge refills.' },
      { question: 'How many buttons are there?', answer: 'Two. They cover the light and heavy attacks, the D-pad handles moving and blocking, and holding both buttons together charges the power gauge.' },
    ],
    tips: [
      'Block by holding away, and dodge the throws that a block will not stop.',
      'Save the Desperation Move for the moment the health bar is low.',
      'Pick three fighters with different speeds, since a slow fighter covers the gap a fast one leaves.',
    ],
  },
  'new-adventure-island-pce-1992': {
    howToPlay: [
      'Run right, jumping the gaps and throwing axes at the enemies ahead.',
      'Grab the fruit that beaten enemies drop and use it to change your throw.',
      'Keep an eye on the timer and never settle on one platform.',
      'Watch the boss pattern through one full cycle, then strike.',
    ],
    faq: [
      { question: 'What does the fruit actually change?', answer: 'Different fruit upgrades your axes or swaps them briefly for a boomerang or a fireball, so one fight can be handled in more than one way.' },
      { question: 'Do bad jumps cost me a life?', answer: 'Falls and enemy hits both take a life away, and you only get a handful of them to spend across the whole stage.' },
      { question: 'How do I get past a boss?', answer: 'Each boss repeats a set pattern, and it can only be hurt during the short window when it stops and recovers.' },
    ],
    tips: [
      'Collect fruit early, so the stronger weapon is ready for the harder later stages.',
      'Throw axes from a distance instead of walking into an enemy to reach it.',
      'Stand still and watch a boss for one whole cycle before you commit.',
    ],
  },
  'new-super-mario-bros-nds-2006': {
    howToPlay: [
      'Run and jump through the level, stomping the enemies that stand in your way.',
      'Keep a spare mushroom in the slot on the lower screen and take it when a hit is likely.',
      'Shrink with the Mini Mushroom to squeeze into a pipe the big Mario cannot use.',
      'Look for the secret exit at the end of a level, since it skips a stretch of the route.',
    ],
    faq: [
      { question: 'What does the touch screen do in New Super Mario Bros.?', answer: 'It holds the reserve power-up, so you can carry a mushroom through a level and use it only at the moment the extra size is worth having.' },
      { question: 'How does the second player join in?', answer: 'On one DS the other player takes a character who can be picked up and thrown, and the wireless connection also allows play between nearby systems.' },
      { question: 'How are the levels organised?', answer: 'They are numbered on a map between the worlds, so the route through each world is a set of levels you clear one after another rather than a single long stage.' },
    ],
    tips: [
      'Shrink before the pipe rather than afterwards, since only the small Mario fits inside.',
      'Keep the reserve mushroom for the second half of a level, when the enemies are heavier.',
      'Try the secret exit at the end of a level, because it often skips the hardest stretch.',
    ],
  },
  'ninja-gaiden-gg-1991': {
    howToPlay: [
      'Use the jump and attack buttons together to clear a whole row of enemies in one swing.',
      'Watch the next screen before you jump, because the gaps are placed to punish blind leaps.',
      'Grab the food pickups to refill the health bar, since a single hit takes a large chunk.',
      'Learn the moving platforms first, since most of the hard jumps come down to timing.',
    ],
    faq: [
      { question: 'Is it the same game as the larger console versions?', answer: 'It is a separate handheld entry with its own stage design, built around short screens and a smaller health bar rather than a port of the arcade board.' },
      { question: 'What are the enemies like?', answer: 'They are ordinary soldiers in most stages, but the difference is the count and the spacing, so one careless leap can land you in a crowd.' },
      { question: 'How hard does it get?', answer: 'It is one of the harder games in the series, and death is common early on. The stages are short enough to learn one screen at a time.' },
    ],
    tips: [
      'Practise the first screen of a stage until it is automatic, because the rest builds on it.',
      'Take food even on a safe run; you will want the health later in the same stage.',
      'Slash on the way down rather than on the way up, and you clear enemies you would otherwise miss.',
    ],
  },
  'ninja-ryuuken-den-pce-1990': {
    howToPlay: [
      'Move with the directional pad and jump to clear the pits and the crates in the way.',
      'Strike with the sword button and time the hits so the enemy is not recovering yet.',
      'Fill the power meter to use a ninja art on a group of soldiers at once.',
      'Pick up the health items as you go, since the bar does not refill between stages.',
    ],
    faq: [
      { question: 'Is this the arcade Ninja Gaiden?', answer: 'Not the arcade release. It is the PC Engine version of the NES game, published by Hudson Soft, and it plays the console stages.' },
      { question: 'What does the power meter do?', answer: 'It fills as you fight and lets you use ninja arts, which clear a screen of enemies or turn an incoming attack away.' },
      { question: 'Does the health bar refill between stages?', answer: 'It does not. Health carries over from one stage to the next, so the items you pick up decide how much punishment you can take later on.' },
    ],
    tips: [
      'Take the health items early, because a stage that starts at half health becomes a fight.',
      'Use a ninja art on a group of soldiers rather than on one you can already hit.',
      'Push on instead of clearing every soldier, since the path forward is the real objective.',
    ],
  },
  'nintendogs-labrador-friends-nds-2005': {
    howToPlay: [
      'Brush, feed and wash the puppy on the touch screen, since his condition drops when you skip the routine.',
      'Say his name and a spoken command into the microphone until he answers to it.',
      'Practise sit and stay before a competition, because the trials score what he has learned.',
      'Take him to the park for a walk and use the disc to hold his attention during the agility test.',
    ],
    faq: [
      { question: 'Does the browser version need a microphone?', answer: 'Voice training belongs to the original DS software, so it depends on whether the page and your device pass microphone input. The touch-screen care actions work with a mouse or a finger.' },
      { question: 'What does the Labrador have that other breeds do not?', answer: 'Each breed is a separate puppy with its own look and its own leaning, so the Labrador is a choice of dog rather than a different set of rules.' },
      { question: 'Do the competitions matter?', answer: 'They do. The obedience and agility trials are where the training shows, and the prize money is what buys better food and the new places to walk.' },
    ],
    tips: [
      'Pet him with the stylus in long strokes, since his reaction to being touched is visible.',
      'Train a little every day, because the obedience trial rewards consistency.',
      'Bring the disc to the park, as the agility events give more chances to earn money.',
    ],
  },
  'ouigo-pinball-html5': {
    howToPlay: [
      'Tap the flippers rather than holding them down, so you keep control of the ball.',
      'Aim for the bumpers and ramps to build a score while keeping the ball alive.',
      'Watch where the ball tends to fall and set your flippers early.',
      'Chase the lit special shots for bigger rewards when the table opens up.',
    ],
    faq: [
      { question: 'How do I control the ball in OUIGO Pinball?', answer: 'A pair of flippers guards the foot of the table, worked by the keyboard or the mouse. A tap gives a short flick while holding keeps the flipper up, and a tap is usually the better tool for aiming.' },
      { question: 'Is there any betting or chance involved in the table?', answer: 'No. No random number decides the result, and no money can be staked. Every point is the result of where you send the ball.' },
      { question: 'Who is this table suited for?', answer: 'It is a light, colourful introduction to pinball with no complicated rules, which suits short breaks and younger players. Experienced players will still enjoy chasing the special shots.' },
    ],
    tips: [
      'Let the ball settle before you strike so you can aim properly.',
      'Position your flippers early instead of reacting at the last moment.',
      'Keep the ball in the upper table longer for more scoring chances.',
    ],
  },
  'out-zone-arcade-1990': {
    howToPlay: [
      'Walk the scrolling floor and shoot every soldier and craft that comes at you.',
      'Break the generator units to push the draining energy meter back up.',
      'Collect the colored capsules to turn the pistol into a spread gun, a laser or missiles.',
      'Set off the bomb when the floor fills up and dodging is no longer possible.',
    ],
    faq: [
      { question: 'Why does the energy meter keep dropping in Out Zone?', answer: 'It falls steadily during every stage, and it doubles as a timer. Shoot the generators placed around the stages to fill it back up before it empties.' },
      { question: 'What weapons can you pick up in Out Zone?', answer: 'Colored capsules upgrade the starting single shot into a spread gun, a laser or homing missiles, and the choice changes how crowded a room you can clear.' },
      { question: 'Can two people play Out Zone in the browser?', answer: 'Yes, the cabinet build supports two players, so one person can take the soldier and the other can cover the opposite side of the screen.' },
    ],
    tips: [
      'Break generators early in a stage, because the meter never stops draining.',
      'Save the bomb for the rooms where enemies arrive from two directions.',
      'Keep moving along the screen, standing still hands the meter to the game.',
    ],
  },
  'parasite-eve-ps1-1998': {
    howToPlay: [
      'Walk the streets and interiors on foot, and talk to people for the items the case needs.',
      'Back away while the targeting reticle charges, so the shot lands from a safer distance.',
      'Watch the Parasite Energy gauge and spend it on healing or a buff once it fills.',
      'Upgrade the weapon at a terminal before a long stretch, since the starting stock is thin.',
    ],
    faq: [
      { question: 'What is a Combustible?', answer: 'A person who has caught the condition and can burst into flames at any moment. It spreads through the city, and most of the story is about finding where it began.' },
      { question: 'How do the fights work in Parasite Eve?', answer: 'The fight is fought on an open floor. You move freely and you can dodge, and the reticle has to charge before a shot, so backing away costs you the attack.' },
      { question: 'How often should I save?', answer: 'Save whenever the game offers it, because the city is long and a stretch of hard fights is worth keeping. The points are scattered through the streets and the interiors.' },
    ],
    tips: [
      'Dodge around a creature instead of trading hits, since the floor is open and health does not refill.',
      'Keep the healing items for a boss, because the city is long enough to find more before the end.',
      'Upgrade at a terminal while you are in the area, since the next one may be a long way off.',
    ],
  },
  'patapon-2-don-chaka-psp-2009': {
    howToPlay: [
      'Tap the buttons in time with the drum; each tap is one order for the army to carry out.',
      'Chain the same order several times to build a stronger version of that move.',
      'Watch the beat meter closely, since a broken rhythm makes the tribe stumble and lose ground.',
      'Pick your route on the map before the march, because a detour costs many steps.',
    ],
    faq: [
      { question: 'Do I need to be musical?', answer: 'Timing is what matters, not musical skill. The beat is clear and steady, so anyone who can follow a rhythm can keep the chain going.' },
      { question: 'How does the map work?', answer: 'Between fights you move a short distance at a time and pick your direction, so the campaign is a chain of small routing decisions.' },
      { question: 'What is the goal?', answer: 'Reach the end of the world by marching there, and the score at the finish reflects how much of the chain you kept clean.' },
    ],
    tips: [
      'Play the tutorial first; the order of the buttons matters more than it looks written down.',
      'Save a long chain for the moment you need one, and do not waste it early.',
      'Keep the rhythm even when the screen gets busy; the beat, not the action, decides the fight.',
    ],
  },
  'patapon-psp-2007': {
    howToPlay: [
      'Press the four face buttons in the order of the chant to send the tribe forward.',
      'Match the on-screen beat indicator so a command lands while the music plays.',
      'Use the defensive pattern when an enemy closes in and the tribe is exposed.',
      'Keep a clean streak going to hold Fever mode through the harder stages.',
    ],
    faq: [
      { question: 'What do the face buttons do in PATAPON?', answer: 'Each one stands for a command: attack, defend, advance and charge. The game reads the order you play them in, so a sequence that matches the music produces the effect.' },
      { question: 'How do you enter Fever mode?', answer: 'Play commands in time with the beat without making a mistake. A full Fever meter makes your tribe hit harder and push back more effectively.' },
      { question: 'What is the goal of a PATAPON run?', answer: 'To lead the tribe from one end of the land to the other and reach Earthend, and the last stretch of every run is a boss that the rhythm decides.' },
    ],
    tips: [
      'Watch the beat marker rather than the enemy, since the enemy moves to the same music.',
      'Do not panic when a command slips, the tribe waits for the next correct chant.',
      'Spend Fever on a boss rather than on ordinary soldiers.',
    ],
  },
  'pepsiman-ps1-1999': {
    howToPlay: [
      'Steer with the directional pad, since the stage scrolls forward without your input.',
      'Jump over cars, barriers and gaps before they reach the mascot.',
      'Collect the Pepsi cans on the street, they return a life you lost.',
      'Learn the obstacle order of a short stage, then run it again from the start.',
    ],
    faq: [
      { question: 'Do you control the scrolling in Pepsiman?', answer: 'No. The street moves at a set speed and the mascot can only steer and jump, so a stage is a chain of timed obstacles rather than a route you plan.' },
      { question: 'What do the Pepsi cans give you?', answer: 'An extra life. They are scattered along the road, and collecting one is what turns a mistake into another attempt.' },
      { question: 'Can you attack the obstacles in Pepsiman?', answer: 'There is no attack. Cars and barriers can only be avoided or jumped over, so a stage that ends badly usually ends on a collision.' },
    ],
    tips: [
      'Look at the top of the screen for the next obstacle, the street hides little.',
      'Jump early on long gaps, a late jump lands on the far edge.',
      'Do not chase the cans while a truck is close, the life is not worth it.',
    ],
  },
  'phoenix-wright-ace-attorney-case-1-java-2007': {
    howToPlay: [
      'Read each witness statement closely and note anything that cannot be true.',
      'Select evidence from the court record that proves the statement is wrong.',
      'Press the contradiction hard, then choose the objection that fits the moment.',
      'Keep the defence\'s credibility up, since a wrong guess weakens your standing.',
    ],
    faq: [
      { question: 'How do you win a case in this courtroom contest?', answer: 'You win by exposing a contradiction in the testimony: present evidence that makes one statement impossible, then press the point until the witness has to admit it.' },
      { question: 'What happens if you accuse a witness wrongly?', answer: 'The defence loses credibility for that exchange, and the attorney in the story becomes less convincing to the panel, which makes the rest of the case harder to argue.' },
      { question: 'Is this the complete courtroom adventure or a shorter edition?', answer: 'The phone build of a much longer courtroom series, condensed so that one case takes a single sitting rather than a whole campaign.' },
    ],
    tips: [
      'Collect proof before you accuse, since an unsupported press rarely moves the panel.',
      'Read the witness\'s nervous habits, because flustered testimony often contradicts itself.',
      'Keep a note of every date and time mentioned; contradictions hide in the details.',
    ],
  },
  'photo-y2k-arcade-1999': {
    howToPlay: [
      'Rotate each falling sticker piece so that it fits the shape of the picture below.',
      'Drop pieces into the middle of the page first to create space for later work.',
      'Finish smaller pictures early to free up room and bank the points.',
      'Place quick completions when the album fills, rather than perfecting layouts.',
    ],
    faq: [
      { question: 'How do the pieces get fitted together?', answer: 'Each sticker piece drops from above and you rotate it before setting it down. Matching the edges of neighbouring pieces completes the image they belong to.' },
      { question: 'What happens when an album page fills up?', answer: 'It becomes very hard to place anything further, and there is no room left to manoeuvre pieces around. Clearing pictures as you go is what keeps the page workable.' },
      { question: 'Is any of this decided by chance?', answer: 'The pieces and their order are fixed, and no money is involved anywhere. Your score simply reflects how much you managed to complete before the album crowded.' },
    ],
    tips: [
      'Open up the centre of the page before you try to fill the edges.',
      'Bank smaller pictures early to keep free space in the album.',
      'Accept rough placement when the page gets tight.',
    ],
  },
  'pinball-fds-1983': {
    howToPlay: [
      'Pull the plunger to send the ball up the table and start the rally.',
      'Flip with the left or right button to keep the ball from falling into the drain.',
      'Aim for the lit targets above the bumpers, they pay more than the bumpers.',
      'Keep the ball in the middle of the table, where both flippers can reach it.',
    ],
    faq: [
      { question: 'Is this the arcade Pinball or the Famicom version?', answer: 'It is the Famicom Disk System release of 1983, so the table is smaller and the ball falls faster than on a full-size machine.' },
      { question: 'How do you lose a ball in Pinball?', answer: 'When it passes between the two flippers and drops out at the bottom. A drained ball costs one of your lives.' },
      { question: 'What scores points on this table?', answer: 'The bumpers and the targets above them. The lit targets pay the larger amount, so the score comes from aiming rather than from keeping the ball alive.' },
    ],
    tips: [
      'Set the ball up with the flippers before it reaches the bottom drain.',
      'Hit the same lit target repeatedly, the table keeps it lit for a while.',
      'A gentle nudge beats a hard flip when the ball is nearly over the flipper.',
    ],
  },
  'pitfall-the-mayan-adventure-jaguar-1994': {
    howToPlay: [
      'Run with the joystick and jump gaps by tapping the jump button at the right moment.',
      'Grab a vine or rope overhead to climb or swing across a wide chasm.',
      'Crack the whip toward nearby enemies and swap to a spear for distant ones.',
      'Collect gold bars and gems for points and extra lives before pressing on.',
    ],
    faq: [
      { question: 'Who is Pitfall Harry Jr.?', answer: 'He is the son of the original Pitfall Harry, and this 1994 Jaguar release from Activision follows him into Mayan ruins to find his father.' },
      { question: 'What weapons can I use?', answer: 'A whip is the standard weapon, and boomerangs and spears are available for enemies that stand further away from you than the whip reaches.' },
      { question: 'Are the levels hard?', answer: 'They can be. Falling ledges, swinging traps and enemies that hit back demand careful timing, and the number of lives you hold is limited.' },
    ],
    tips: [
      'Study a trap\'s rhythm before you cross it, since most of them repeat on a cycle.',
      'Use the boomerang when a swarm blocks a corridor, and save the whip for close work.',
      'Check the ceiling before you jump, because some ledges crumble the moment you land.',
    ],
  },
  'pocket-tennis-color-ngpc-1999': {
    howToPlay: [
      'Slide with the stick to reach the ball early and stay balanced behind your shots.',
      'Press A for a firm drive and B for a softer lob or slice.',
      'Aim for the open side of the court when your opponent is out of position.',
      'Win games by keeping your errors low, because the set is decided on points.',
    ],
    faq: [
      { question: 'How do the shot buttons work?', answer: 'A and B give you two different strokes, a harder drive and a softer one, and both can be aimed at different parts of the court.' },
      { question: 'Can two people play on it?', answer: 'The catalogue record does not state a two player mode, so local multiplayer support is uncertain and it may well be single player only.' },
      { question: 'How long is a match?', answer: 'Sets are short and sized for a handheld session, with points counted in the usual tennis fashion until one side wins the set.' },
    ],
    tips: [
      'Recover to the centre after every shot, since that covers both sides of the court.',
      'Slice the ball when your opponent is standing deep, and lob when they crowd the net.',
      'Read the first two games of a set to learn the tempo before you try a risky winner.',
    ],
  },
  'pokemon-gold-gbc-1999': {
    howToPlay: [
      'Pick a starter and catch creatures in the grass to fill the six slots of your party.',
      'Earn the eight badges from the Gym Leaders in order, and the Elite Four opens after them.',
      'Visit a Pokemon Center between battles, the healing there is free.',
      'Use the type chart before a Gym fight and bring a creature that resists it.',
    ],
    faq: [
      { question: 'How many badges does Pokemon Gold ask for?', answer: 'Eight, one from each Gym in Johto, and the Elite Four and the Champion come after the eighth one.' },
      { question: 'What does the clock in Pokemon Gold change?', answer: 'The hour of the real day follows the cartridge, and wild creatures appear on a route at different times, so the same patch of grass is not the same all day.' },
      { question: 'Is there a legendary Pokemon to find in Pokemon Gold?', answer: 'Yes. Ho-Oh belongs to the region, and the games hide it behind a scripted encounter that most players meet late in a run.' },
    ],
    tips: [
      'Keep a type spread in the party, six of the same idea loses to one Gym Leader.',
      'Heal at the Center rather than carrying a stack of Potions for the whole route.',
      'Check the hour before you pick a route, some creatures only appear at night.',
    ],
  },
  'pokemon-silver-gbc-1999': {
    howToPlay: [
      'Read the town guide before you leave, since many creatures only appear at night or in water.',
      'Weaken a wild creature first, then throw a ball when its health bar is nearly empty.',
      'Pick the right type for each gym leader by checking the chart in the menu.',
      'Keep a capture-ready team in the first slot and swap when a type matchup turns bad.',
    ],
    faq: [
      { question: 'Is this the first game in the series?', answer: 'Not the first one. It is the second generation entry, and the new region, the new creature families and the darker styling show that later step.' },
      { question: 'Do I need to trade to finish it?', answer: 'The eight badges can be earned without trading, though a few creatures appear only in one version, so a complete chart needs another copy.' },
      { question: 'How long does a full run take?', answer: 'A first playthrough runs to roughly thirty hours if you explore most of the routes and catch what you meet along the way.' },
    ],
    tips: [
      'Stock up on potions before a gym; those fights are tuned tighter than anything on the route.',
      'Trade only after you have the eight badges, so a gap in the chart never stalls the main quest.',
      'Level a second team deliberately, since the late gyms punish a roster carried at one level throughout.',
    ],
  },
  'pokemon-unbound-gba-2020': {
    howToPlay: [
      'Choose a starter and raise a party of six from the wild creatures along the routes.',
      'Take the badges from the Gym Leaders in order and prepare a type spread before each.',
      'Use the difficulty setting to soften the early gyms if the fights are too sharp.',
      'Follow the story in Borrius, since the curse behind Darkrai explains the region.',
    ],
    faq: [
      { question: 'Is Pokemon Unbound an official Nintendo game?', answer: 'No, it is a fan-made project by SKELI, built for the Game Boy Advance and released by nobody official. The page plays that fan version.' },
      { question: 'What is the Darkrai curse in Pokemon Unbound?', answer: 'It is the thread through the Borrius story, a darkness that spread over the region, and the game keeps it running past the point where a standard adventure would end.' },
      { question: 'How long does Pokemon Unbound take to finish?', answer: 'Longer than the official entries, since Borrius is a full region with its own gyms and a story that continues past the league.' },
    ],
    tips: [
      'Lower the difficulty before the first gym, the region punishes a rushed party.',
      'Keep two types in the party, the Borrius leaders are built to punish a specialist.',
      'Explore the side routes for items, the extra paths carry the useful things.',
    ],
  },
  'pokemon-white-2-nds-2012': {
    howToPlay: [
      'Take a starter at the start and fill the party from the wild creatures on the new routes.',
      'Collect the badges in order, the League waits behind the eighth one.',
      'Switch creatures in battle and use their types, one good matchup beats three bad ones.',
      'Open the world map to travel, the second screen shows what is near the marker.',
    ],
    faq: [
      { question: 'Do I need to have played Pokemon Black and White first?', answer: 'No. The sequel carries its own story and repeats the starter choice, so it works as a first Unova game even though it continues the first one.' },
      { question: 'What is new in Pokemon White 2?', answer: 'New areas to the south of Unova, new gym leaders and trainers in them, a wider move set, and a story that deals with what Team Plasma left behind.' },
      { question: 'How many Pokemon can you carry?', answer: 'Six, as in the earlier games, and you can switch any of them into a battle to take on the type being used against you.' },
    ],
    tips: [
      'Cover two types in the party, Unova gyms are built around a single weakness.',
      'Use the world map to move between towns, it saves the long walks.',
      'Try the seasonal routes, the weather changes which creatures are out.',
    ],
  },
  'poker-battle-html5': {
    howToPlay: [
      'Draw cards at the start of the turn and pick the ones that form a hand.',
      'Confirm the selection and the combination resolves as an attack or a block.',
      'Hold on to a strong hand for a later turn if the opponent is not close.',
      'Watch the opponent\'s remaining health, a block is often worth more than a hit.',
    ],
    faq: [
      { question: 'How does a poker hand become an attack?', answer: 'The combination you confirm is ranked the usual way and the rank sets the damage it deals, so a stronger hand hits much harder than a pair.' },
      { question: 'Can you block instead of attacking?', answer: 'Yes, a hand can be played as a defence, which absorbs the incoming attack instead of dealing damage of its own.' },
      { question: 'What happens when I run out of cards?', answer: 'You draw again from the deck and rebuild your hand, so the round keeps moving until one side\'s health is gone.' },
    ],
    tips: [
      'Play small pairs early, they chip away without spending your best cards.',
      'Keep a straight or a flush in reserve for the turn the health is low.',
      'Do not build a hand out of cards that will not complete it, throw those away.',
    ],
  },
  'pool-battle-html5': {
    howToPlay: [
      'Drag the cue to line the shot up, then pull back to set the strength of the strike.',
      'Pocket every ball of your own group before you touch the black eight ball.',
      'Use the cushions to plan a bank shot when the direct line to a pot is blocked.',
      'Check where the cue ball stops, because a scratch hands the table to your opponent.',
    ],
    faq: [
      { question: 'Does Pool Battle use the standard eight-ball rules?', answer: 'Yes. Each player is given a group of balls, the eight ball is pocketed last, and a round ends when the black ball goes down in the right order.' },
      { question: 'How do I take a shot in Pool Battle?', answer: 'You drag the cue to aim, set the power of the stroke and release to hit the white ball, and the shot is played out on the table from there.' },
      { question: 'Can I play Pool Battle with a mouse alone?', answer: 'The table is played with pointer drags, so aiming, powering and striking all work with a mouse on a desktop without any keyboard input.' },
    ],
    tips: [
      'Look at the line of the cue ball before you strike, since a scratch gives the table away.',
      'Bank off a cushion when the pot is blocked, rather than forcing a thin cut.',
      'Take the easy balls first and leave the cue ball in the middle of the table.',
    ],
  },
  'populous-dos-1989': {
    howToPlay: [
      'Raise and flatten land to create buildable ground for your followers to settle.',
      'Let settlements spread and grow the population that funds your powers.',
      'Spend mana on earthquakes, volcanoes and swamps to break up the rival tribe.',
      'Hold reserves for the final push and watch their stronghold before you commit.',
    ],
    faq: [
      { question: 'What am I actually doing in Populous?', answer: 'You guide a tribe rather than control one character directly. Shaping the terrain and spending power to grow the population are the two levers that everything else depends on.' },
      { question: 'How do I win against the other tribe?', answer: 'By outgrowing them and then dismantling what they have built. Mana spent on spells at the wrong moment leaves you unable to finish, so timing the attacks matters as much as choosing them.' },
      { question: 'Is there luck or gambling involved?', answer: 'None at all. Outcomes come from the terrain you build and the power you spend, with no money involved and no dice deciding your fate.' },
    ],
    tips: [
      'Level ground before you expect followers to start settling there.',
      'Grow the population first, then spend the mana it produces.',
      'Hold power back for the final assault on their stronghold.',
    ],
  },
  'populous-ii-dos-1993': {
    howToPlay: [
      'Start by raising flat ground where your followers can settle, since huts need room to spread.',
      'Spend faith slowly, and hold power back for the moment an enemy village appears.',
      'Join scattered islands with a land bridge so one population supports the whole map.',
      'Finish an opponent by flooding their terrain until their followers have nowhere to go.',
    ],
    faq: [
      { question: 'How do I win against the other god?', answer: 'You outgrow your rival. Fill their land with followers until no space is left for them to build, and their population cannot gather the divine power needed to fight back.' },
      { question: 'Do my followers do anything on their own?', answer: 'Yes. Once you have given them land they build huts by themselves, and those huts produce new followers, which in turn generate the faith that powers your spells.' },
      { question: 'Is there any gambling in this game?', answer: 'No. Nothing is wagered here, and the result comes entirely from how you shape the land and spend your power.' },
    ],
    tips: [
      'Level the ground before you flood anything, so your own followers never drown.',
      'Keep a power reserve for enemy raids rather than spending every point immediately.',
      'A land bridge joining two islands often beats building on scattered patches.',
    ],
  },
  'portal-the-flash-version-flash-2006': {
    howToPlay: [
      'Shoot two portals onto flat, pale surfaces, keeping the pair linked across the room.',
      'Walk into one opening to appear instantly at the other, wherever you placed it.',
      'Use a fall through a pair to build up speed for a longer jump across a gap.',
      'Reach the exit door in every chamber, dodging the energy balls and sweeping turrets.',
    ],
    faq: [
      { question: 'What surfaces can I put portals on?', answer: 'Only flat white wall panels in the chambers accept a portal. Shooting a slope, a floor edge or a coloured object simply will not fire, so look for the pale panels before committing.' },
      { question: 'Can I shoot a portal on a moving object?', answer: 'No. Portals only stick to flat, still surfaces, which means falling crates and swinging platforms cannot carry one.' },
      { question: 'How do I get across the long gaps?', answer: 'Drop through a linked pair so that you leave one opening at speed, and the momentum carries you out of the other and further than an ordinary jump would.' },
    ],
    tips: [
      'Always fire both portals before you think about where you are going next.',
      'A portal on the ceiling can turn a fall into a shortcut across the room.',
      'Do not rush a chamber; turrets keep firing even while you plan your route.',
    ],
  },
  'power-drive-rally-jaguar-1995': {
    howToPlay: [
      'Steer with the stick and hold accelerate to keep momentum through long straights.',
      'Tap the handbrake before a tight corner to rotate the car and hold the slide.',
      'Collect the upgrade pickups lying along the track to raise speed, tyres or armour.',
      'Watch the position indicator to judge whether a pass is worth the risk on ice.',
    ],
    faq: [
      { question: 'Is there split-screen play?', answer: 'Yes. The game supports two players on one screen, so you can line up against a friend on the same stage instead of the computer.' },
      { question: 'How do the upgrades work?', answer: 'Pickups placed around the track add to your speed, tyres or armour as you drive over them, and the improvement holds for the rest of the race.' },
      { question: 'Do the different surfaces drive differently?', answer: 'Yes, and that is the point of the game. Snow, desert and forest each ask for a different balance of speed, braking and slide.' },
    ],
    tips: [
      'Brake before the apex of a hairpin and power out of it rather than coasting through.',
      'On snow, use short taps of the handbrake to keep the car pointed where you want.',
      'Take a wide line around obstacles, since a detour often beats a damaged car.',
    ],
  },
  'prince-of-persia-the-two-thrones-java-2005': {
    howToPlay: [
      'Run, jump, climb the walls and swing from the poles to cross each stage.',
      'Fight with the sword, block the strikes that land on you and time your own attacks.',
      'Use the Dagger of Time to rewind a mistake before the enemy finishes you.',
      'Collect sand vessels so the change into the Dark Prince can be held long enough.',
    ],
    faq: [
      { question: 'Is this the same as the console version of The Two Thrones?', answer: 'Not exactly. This is the 2005 Gameloft mobile adaptation, a two-dimensional side-scrolling version of the console game rather than the release itself.' },
      { question: 'What does the Dark Prince change?', answer: 'He moves faster and hits harder, but the change is limited by the sand vessels you pick up, and it drains away while it lasts.' },
      { question: 'How does the Dagger of Time help?', answer: 'It rewinds the last few seconds, so a missed jump or a bad encounter can be replayed from the same point instead of from the stage.' },
    ],
    tips: [
      'Keep the sand vessels for the bosses, since the change matters most there.',
      'Rewind early rather than late, because the window for the rewind does not last.',
      'Learn the wall climb and the pole swing, since the gaps get wider later on.',
    ],
  },
  'princess-crown-saturn-1997': {
    howToPlay: [
      'Walk the side-scrolling stages and talk to villagers who point you at the next errand.',
      'Open the command menu when a fight starts and pick attack, magic or defence.',
      'Keep an eye on the heroine\'s condition, since losing a duel can cost progress.',
      'Make your picks deliberately, since the ending follows the company you keep.',
    ],
    faq: [
      { question: 'Can I name the princess?', answer: 'Yes, and it is part of the charm. The game lets you choose her name and treats it as hers for the whole journey.' },
      { question: 'How does the combat work?', answer: 'It is real-time action with a pause. When an enemy appears the game stops and offers you a menu of commands.' },
      { question: 'Is there more than one ending?', answer: 'There are several, and which one you reach depends on the people you spent the story with.' },
    ],
    tips: [
      'Use the command menu instead of mashing, since each option has its own recovery.',
      'Explore the edges of each stage, because a side road often holds a useful item.',
      'Give presents to the people you like early, since endings remember who you favoured.',
    ],
  },
  'pro-wrestling-sms-1986': {
    howToPlay: [
      'Choose one of the four wrestlers and spend a moment learning which moves they do best.',
      'Watch the stamina bar and keep your wrestler out of the ropes when it runs low.',
      'Time a grapple so your opponent is caught flat-footed instead of countering it.',
      'Keep the action inside the ring, since the judges penalise a wrestler who bails out.',
    ],
    faq: [
      { question: 'Does the winner depend on luck?', answer: 'No. The match is decided by the moves you choose and the timing of your inputs, so one mistimed grab costs you the bout.' },
      { question: 'Is there any money or betting involved?', answer: 'None at all. No stake is placed, no currency changes hands, and the site takes nothing from the play.' },
      { question: 'How do I beat a tougher wrestler?', answer: 'Watch what they do in the first exchange, then block the move that beat you and punish the recovery right after.' },
    ],
    tips: [
      'Save your strongest holds for when the opponent\'s stamina meter is already running low.',
      'Grabbing a fighter who is mid-move gives you the cleanest throw in the ring.',
      'Referees penalise cowardly conduct, so fighting outside the ropes can lose you points.',
    ],
  },
  'protector-special-edition-jaguar-2020': {
    howToPlay: [
      'Hold the fire button to pour shots into the nearest wave of incoming craft.',
      'Slide sideways and up to thread through the denser enemy fire patterns.',
      'Grab power-ups between waves to upgrade the gun and your shielding.',
      'Save a special attack for the boss, where the screen fills fastest.',
    ],
    faq: [
      { question: 'Is Special Edition the same as the original Protector?', answer: 'It is the revised version of Rebellion\'s Jaguar shoot \'em up, keeping the same core defending gameplay and adding extra content on top of it.' },
      { question: 'What happens if the enemies get through?', answer: 'They move down toward the ground, and enough of them arriving ends the run, so the pressure to clear every wave stays high.' },
      { question: 'Does this one have power-ups?', answer: 'Yes. They appear as you clear waves and they upgrade your main weapon or hand you stronger attacks for the tougher stretches.' },
    ],
    tips: [
      'Circle constantly rather than flying straight, since straight lines cross bullet paths.',
      'Clear the ships that shoot first, because their projectiles fill the screen fastest.',
      'Bank the power-ups early, as a stronger gun makes the later waves far calmer.',
    ],
  },
  'puzzle-link-2-ngpc-2000': {
    howToPlay: [
      'Move the cursor to a marble and swap it with the neighbour above, below or beside.',
      'Line up three or more of one colour to clear them and let the stack fall.',
      'Aim your swaps near the bottom of the board so the drop triggers bigger chains.',
      'Check the target counter or the timer so you never run out of legal moves.',
    ],
    faq: [
      { question: 'How do you clear the marbles?', answer: 'Swap two neighbouring marbles so that three or more of the same colour line up, and they disappear while the pieces above fall down.' },
      { question: 'How is this different from the first Puzzle Link?', answer: 'The sequel uses a swap-based board of marbles with longer chains and extra stages, while the first game used gems that you moved into empty spaces.' },
      { question: 'Do you have to clear the whole board?', answer: 'Not always. Some stages set a goal such as a number of marbles or a score to reach inside the time limit.' },
    ],
    tips: [
      'Clear from the bottom upward, because the drop from above creates matches for free.',
      'Set up the second match before you make the first, and the pair pays out twice.',
      'When the timer runs low, take the biggest chain you can see instead of a safe small one.',
    ],
  },
  'puzzle-link-ngpc-1999': {
    howToPlay: [
      'Move the cursor to a gem, pick it up and slide it into an empty adjacent square.',
      'Match two gems of the same colour to make them link up and disappear.',
      'Watch the gems above drop, since a falling piece can complete a fresh link.',
      'Work from the bottom of the grid upward, where drops trigger the longest chains.',
    ],
    faq: [
      { question: 'How does linking work in this one?', answer: 'You move a gem into a free square beside a gem of the same colour, and the pair links up and disappears from the board.' },
      { question: 'Can the board fill up completely?', answer: 'Yes, and that is where the pressure comes from. A crowded board offers fewer empty squares, so a careless placement can leave you without a legal link.' },
      { question: 'Do the stages change the conditions?', answer: 'They introduce new colours and layouts as you progress, and each one asks for a different way of arranging the pieces to build a chain.' },
    ],
    tips: [
      'Keep two empty squares side by side, since a single gap rarely gives you a link.',
      'Work one colour at a time and let the gravity after each clear set up the next.',
      'Read the fall before you commit, because a drop can open or close a spot entirely.',
    ],
  },
  'q-jiang-shui-hu-ta-fang-wu-shuang-hd-java-2012': {
    howToPlay: [
      'Study the fixed road the attackers will walk and mark where they slow down.',
      'Place fighters on the bends so that their range covers the longest stretch.',
      'Spend the gold earned each wave on upgrades instead of crowding one point.',
      'Hold every lane that the wave reaches, since a single leak can cost the run.',
    ],
    faq: [
      { question: 'Is this an official game release?', answer: 'No. It is a Chinese release that adapts a public-domain classical novel, and it is not an official game from a game company.' },
      { question: 'What kind of characters stand on the field?', answer: 'The defenders are rounded, big-headed chibi figures taken from the story, and each one holds a lane with its own small advantage.' },
      { question: 'What decides whether a wave is held?', answer: 'Placement and upgrades decide it. Fighters cover the road you cover, so a lane with a gap costs gold and can lose the run.' },
    ],
    tips: [
      'Spread fighters across the route so that one leak does not end the wave.',
      'Upgrade a strong position before adding a second one on the same bend.',
      'Watch for groups that split, because a corner handles them better than a straight.',
    ],
  },
  'quackshot-starring-donald-duck-genesis-1991': {
    howToPlay: [
      'Move Donald through each themed stage, jumping gaps and dodging enemy fire on the way.',
      'Fire plungers at walls to create temporary steps and open blocked routes.',
      'Collect the items each stage demands, then return to the map to reach the next stop.',
      'Fill the chilli meter by grabbing peppers, then use the rage to smash through enemies.',
    ],
    faq: [
      { question: 'What do the different plunger colours do?', answer: 'Yellow plungers stick to walls and work as temporary steps, while red and green versions let Donald reach higher places and interact with specific objects in the stage.' },
      { question: 'Why do I need to return to earlier stages?', answer: 'Some stages hold items that other locations need in order to open, so the world map often sends you back to a place you have already visited once the right object is in hand.' },
      { question: 'What is the chilli meter for?', answer: 'Each pepper you collect fills the meter, and a full meter sends Donald into a short invincible rage where he can charge straight through enemies.' },
    ],
    tips: [
      'Slide under gaps and past fire; sliding is faster than walking and takes less room.',
      'Carry spare items from each stop, since the map gate rarely opens on the first try.',
      'Watch boss patterns from a distance and use the slide to keep your footing safe.',
    ],
  },
  'raiden-arcade-1990': {
    howToPlay: [
      'Move the jet in eight directions and hold the Vulcan cannon down for a steady stream.',
      'Charge the laser for the heavier shots and release it when a boss is in front of you.',
      'Destroy the enemy carriers to release the power-up icons into the scroll.',
      'Spend the Mega Bomb to clear the screen of bullets when the pattern closes in.',
    ],
    faq: [
      { question: 'What weapons does the Raiden fighter carry?', answer: 'A rapid Vulcan cannon that fires while the button is held, and a laser that has to be charged up before it fires at all.' },
      { question: 'What do the drones that follow the jet do?', answer: 'They are the Option power-ups. Each one flies beside the ship and repeats your shots at the same rate, which doubles the fire you have.' },
      { question: 'How do I reach the stronger weapon levels?', answer: 'Pick up the same power-up icon several times and that weapon steps up in power, so what you take in the early waves decides how the later ones go.' },
    ],
    tips: [
      'Take the power-up from the carrier first, since the extra weapon pays for the stage.',
      'Save the Mega Bomb for a bullet pattern you cannot weave through.',
      'Keep moving near the top of the screen, where the enemies arrive fastest.',
    ],
  },
  'rainbow-six-rogue-spear-gba-2002': {
    howToPlay: [
      'Select a squad member and send him through the door you have chosen.',
      'Mark positions on the map so the team moves in cover rather than in a line.',
      'Work the objective first, whether that is a hostage or a bomb to disarm.',
      'Hold the corridor when an ambush starts, and let the team fire from cover.',
    ],
    faq: [
      { question: 'Is this the PC Rainbow Six or the handheld release?', answer: 'It is the Game Boy Advance release by SAFFIRE, built in 2002. It keeps the squad command and the counter-terrorism missions, compressed into a screen a handheld can hold.' },
      { question: 'What can the squad do that a single soldier cannot?', answer: 'Each operative has a skill of his own, and the team can hold a room while one of them works on the objective. Splitting the job is the point of the thing.' },
      { question: 'How do the enemies behave?', answer: 'They patrol and react to noise and to open sight lines, so a careless step or a lucky ambush for them can end the mission rather than just the guard.' },
    ],
    tips: [
      'Send one member forward and keep the others at the door behind him.',
      'Quiet a guard before you open the next room, since the noise spreads.',
      'Read the patrol pattern on the map before you commit a whole squad.',
    ],
  },
  'rambo-first-blood-part-ii-sms-1986': {
    howToPlay: [
      'Move through the treeline in a crouch to stay out of the patrol\'s line of sight.',
      'Use the knife for close work, since the rifle attracts every nearby soldier to the shot.',
      'Pick up food to restore health, given that a single burst can take a large share.',
      'Move inward until the section ends at a checkpoint, then continue on toward the prisoners.',
    ],
    faq: [
      { question: 'Is it based on the film?', answer: 'Yes, it follows the second film of the series, with the jungle camp setting and the mission to reach the prisoners the soldiers have captured.' },
      { question: 'How do I stay alive?', answer: 'Move between bursts of fire, hide in the grass when a patrol turns your way, and take the food you find to keep the health bar full.' },
      { question: 'Is there a boss fight?', answer: 'Not really. The sections end at checkpoints, so the difficulty comes from the number of soldiers you meet rather than from one large enemy.' },
    ],
    tips: [
      'Stay in the grass and move only when the patrol passes; the quiet route costs less health.',
      'Save the rifle for enemies you cannot reach on foot, because the noise brings company.',
      'Take the food on the way out rather than the way back, since the return trip is the harder one.',
    ],
  },
  'rambo-iii-sms-1989': {
    howToPlay: [
      'Move with the scrolling screen and duck into cover whenever a soldier opens fire.',
      'Use thrown grenades on groups of enemies rather than spending rifle rounds one at a time.',
      'Grab ammunition and health packs as soon as they appear, since supplies stay scarce.',
      'Hold your fire during the vehicle sections until the road ahead is clear of hazards.',
    ],
    faq: [
      { question: 'How do I deal with so many enemies at once?', answer: 'Clustered soldiers are best handled with a thrown grenade, which clears a whole group in one shot and saves ammunition.' },
      { question: 'Is each mission a straight corridor?', answer: 'Not quite. Every area mixes open stretches with shelter, and the vehicle segments change the rhythm of the run.' },
      { question: 'Can I win by running past everyone?', answer: 'No. A stage only ends when you reach the far side, and reaching it with health to spare is the real goal.' },
    ],
    tips: [
      'Collect every ammunition box you can see; a dry rifle turns a fair fight into a retreat.',
      'Save grenades for soldiers bunched near a wall, where the blast has nowhere to spread.',
      'Approach doors with a grenade instead of bullets, since shells will not open them.',
    ],
  },
  'rayman-jaguar-1995': {
    howToPlay: [
      'Run and jump through the side-scrolling stages of the Glade and the zones beyond it.',
      'Throw your hands at an enemy to knock it out, and let the hands fly back to you.',
      'Use the Helicopter Hair to float over gaps that are too wide to jump.',
      'Search the stage for the Electoons you have not found yet, and defeat the boss at the end.',
    ],
    faq: [
      { question: 'Who is Rayman and what happened to his arms and legs?', answer: 'He is Ubisoft\'s limbless hero. His hands and feet are detached pieces that he throws ahead of himself and pulls back in, and the same motion is how he attacks.' },
      { question: 'What are the Electoons?', answer: 'They are the small creatures Mr. Dark has taken, and finding them is the reason for exploring the stage rather than only running through it.' },
      { question: 'Does the Jaguar version of Rayman match the other releases?', answer: 'It is the 1995 Atari Jaguar release, which keeps the thrown-hand combat and the collected creatures but is its own conversion rather than a port of the SNES game.' },
    ],
    tips: [
      'Throw your hands at enemies from a distance rather than walking into them.',
      'Look high and behind the scenery, because the Electoons are rarely in plain sight.',
      'Keep the Helicopter Hair for the drops, since falling costs a life.',
    ],
  },
  'resident-evil-3-nemesis-ps1-1999': {
    howToPlay: [
      'Explore the streets and the shops of Raccoon City and pick up the keys that open the way.',
      'Dodge with the dodge button when a zombie closes in, rather than letting it swing first.',
      'Fire the grenade launcher at the Nemesis, since a handgun will not slow it down.',
      'Save at a typewriter with an ink ribbon, and carry a ribbon to every one you find.',
    ],
    faq: [
      { question: 'What makes Resident Evil 3 different from the first Resident Evil?', answer: 'The camera follows Jill from behind instead of showing fixed rooms, and the story is a race out of the city rather than a search inside a mansion.' },
      { question: 'Can I escape the Nemesis?', answer: 'Only for a while. The rocket launcher and the grenade launcher can bring it down, but it comes back and it hunts you through the streets.' },
      { question: 'What do the typewriters do?', answer: 'They save the game, and every save costs an ink ribbon. Ribbons are limited, so saving has to be a decision rather than something automatic.' },
    ],
    tips: [
      'Save at every typewriter you pass, since an unwinnable chase means the whole run again.',
      'Keep the shells for the shotgun, because the handgun alone will not clear a crowd.',
      'Dodge around a zombie instead of shooting it, and save the rounds for the Nemesis.',
    ],
  },
  'rhythm-heaven-nds-2008': {
    howToPlay: [
      'Read the spoken instruction at the start of each scene, since it names the action wanted.',
      'Tap the screen on the beat of the music, in time with the character on the display.',
      'Hold or slide the stylus when the scene calls for it, and release on the last beat.',
      'Play a scene a second time after a miss, since the pulse of that scene is what changes.',
    ],
    faq: [
      { question: 'How is Rhythm Heaven related to Rhythm Tengoku Gold?', answer: 'It is the western release of the same 2008 Japanese handheld game, with the same scenes and the same rating system under the new name.' },
      { question: 'What do the ratings after a scene mean?', answer: 'Each scene ends with a mark from the lowest one up to Superb, decided by how close your taps fell to the beat of the track.' },
      { question: 'Do I need the stylus for every scene?', answer: 'No. Some scenes ask for button presses, and the page maps the keyboard and the touch input for the ones that need a tap or a hold.' },
    ],
    tips: [
      'Listen to the music before you look at the screen, since the beat is the real prompt.',
      'Do not tap early out of nervousness, because a late tap costs less than a rushed one.',
      'Replay the scene that caught you out, since each one has its own steady pulse.',
    ],
  },
  'rhythm-tengoku-gold-nds-2008': {
    howToPlay: [
      'Let each scene show what it wants, then answer with a tap, a hold or a slide of the stylus.',
      'Follow the beat of the track rather than the movement of the figure on screen.',
      'Press the face buttons when a scene asks for a button, since some tasks are not touch ones.',
      'Keep the score bar in mind, because a Superb mark needs the timing of every note.',
    ],
    faq: [
      { question: 'Is this the same game as Rhythm Heaven?', answer: 'Yes, this is the Japanese release that came out in 2008, and the western release a year later was published under the name Rhythm Heaven.' },
      { question: 'What do the scenes look like?', answer: 'They are short comic situations, such as a training routine for a wrestler or a choir that needs conducting, and each one arrives with its own track.' },
      { question: 'How is the score judged?', answer: 'The bar at the side of the screen fills with the notes you hit, and the rank at the end runs from a poor mark up to Superb.' },
    ],
    tips: [
      'Watch the beat in the music rather than the character, since the figure often moves early.',
      'A missed note is better than an extra note, so do not tap to fill a silence.',
      'Work through the harder scenes after the first few, when your ear has settled.',
    ],
  },
  'rhythm-tengoku-japan-gba-2006': {
    howToPlay: [
      'Press the A button on the beat when a scene asks for a tap.',
      'Hold the A button for the length of the note when a scene asks for a hold.',
      'Wait for the sound cue, since the music gives the timing before the screen does.',
      'Keep a steady tap for a long run of notes instead of hitting one note at a time.',
    ],
    faq: [
      { question: 'Which buttons do the scenes of the GBA Rhythm Tengoku use?', answer: 'The A button for the taps and holds that most scenes ask for, with the d-pad and the other buttons taking part in a few of them.' },
      { question: 'Is this the first game of the series?', answer: 'It is the 2006 Game Boy Advance entry, which came after the Game Boy version and well before the Nintendo DS one.' },
      { question: 'Why is the title marked as a Japanese release?', answer: 'The Game Boy Advance game came out in Japan first, and the western releases of the series carried different names, so check the title screen before you start.' },
    ],
    tips: [
      'Nod your head with the beat, since the scenes run on the music more than on the screen.',
      'Hold the button for the whole note, because letting go early breaks the chain.',
      'Learn the sound that opens each scene, it is your warning before the first tap.',
    ],
  },
  'richman-4-java-2005': {
    howToPlay: [
      'Roll the dice with the action button to move your piece around the board.',
      'Buy the land you land on and add houses to raise what the others pay.',
      'Pay rent when you stop on a property that belongs to another player.',
      'Play a card from your hand to turn a rival around before it costs you.',
    ],
    faq: [
      { question: 'How does a round of Richman 4 end?', answer: 'When every opponent has been driven into bankruptcy. The player who still holds cash and property at that point is the one left standing.' },
      { question: 'What do the cards in Richman 4 do?', answer: 'They interrupt a turn rather than move you. A Stop card holds a rival in place, a Robbery card takes cash from him, and others alter what happens on the board.' },
      { question: 'Are the Fortune God and Misfortune God part of the rules?', answer: 'They are random events rather than a fixed rule, so they can appear on a turn and swing the balance of the game in either direction without warning.' },
    ],
    tips: [
      'Do not buy every square you land on, because the cash is what builds houses.',
      'Save the Stop card for the turn when a rival stands next to your best land.',
      'Keep a large bankroll, since the Misfortune God can take a lot out of it.',
    ],
  },
  'ride-tales-html5-2026': {
    howToPlay: [
      'Choose a motorcycle or a vehicle, then pick the track you want to learn first.',
      'Hold the throttle to build speed and brake before the tighter corners of the course.',
      'Spend a boost on the straight sections, where the extra speed carries you further.',
      'Use the shortcuts once you know the layout, they cut whole sections off the lap.',
    ],
    faq: [
      { question: 'Do I need to install anything to play Ride Tales?', answer: 'No. It is an HTML5 release, so the game runs inside the browser page with keyboard or touch controls and no download at all.' },
      { question: 'What is the difference between the motorcycles and the other vehicles in Ride Tales?', answer: 'The motorcycles lean and turn sharply, which suits tight corners, while the heavier vehicles hold their line better and carry more speed along the straights.' },
      { question: 'How do I beat the other riders in Ride Tales?', answer: 'Position matters more than raw pace. Save the boosts for the straights and take the shortcuts when they are open, because the rival riders lose more time in traffic than you do.' },
    ],
    tips: [
      'Learn one track before chasing a rival, the corners catch you out early on.',
      'Spend boosts on the straights and save braking for the bends that follow.',
      'Take a shortcut at the cost of a wide line, it is often the shorter route.',
    ],
  },
  'roadster-rush-html5-2020': {
    howToPlay: [
      'Steer with the left and right arrow keys, or with a swipe on a touch screen.',
      'Keep the car in a lane with clear space ahead, not in the gap beside you.',
      'Collect the bonuses that sit along the road before the traffic covers them.',
      'Watch for cars that change lanes, a gap that looks open can close in a second.',
    ],
    faq: [
      { question: 'How do I score in Roadster Rush?', answer: 'The score counts the distance you survive and the rewards you pick up on the way, so staying alive longer and collecting the bonuses are the two things that matter.' },
      { question: 'Can I play Roadster Rush on a phone?', answer: 'Yes. The page offers simple touch controls, so a swipe moves the car between lanes and the game needs no keyboard at all.' },
      { question: 'What ends a run in Roadster Rush?', answer: 'A crash. The traffic keeps arriving and the road keeps tightening, so the run continues until a vehicle you could not get around hits you.' },
    ],
    tips: [
      'Look further up the road than you think you need to, the cars move late.',
      'Take the wider gap rather than the near miss, near misses end the run.',
      'Keep a steady speed, sudden bursts of speed carry you into the traffic.',
    ],
  },
  'rockman-battle-fighters-ngpc-1999': {
    howToPlay: [
      'Fire the arm cannon with the attack button while you hold your distance.',
      'Jump over ground-hugging projectiles and back off before the overhead attacks.',
      'Watch for the boss\'s tell, then move in and hit during the recovery.',
      'Take one boss at a time, since every one of them has a distinct pattern.',
    ],
    faq: [
      { question: 'Which Mega Man games are represented?', answer: 'The record points to the first six Mega Man titles for the Game Boy, and their Robot Masters make up the list of opponents.' },
      { question: 'Is there a story mode?', answer: 'Not really. It is a versus format built around boss battles, so the appeal is pattern recognition rather than a narrative.' },
      { question: 'How hard is it?', answer: 'It asks for patience. The bosses hit hard, but their patterns are consistent, so learning them one by one is enough to move onward.' },
    ],
    tips: [
      'Learn the pause before anything else, since that pause is your only safe window to hit.',
      'Keep your jumps short, because a long leap often lands you inside a projectile.',
      'Do not trade hits, since most bosses out-damage a plain shot from the arm cannon.',
    ],
  },
  'rockman-exe-ws-wsc-2003': {
    howToPlay: [
      'Pick the chip that solves the current problem, since a spread shot crowds enemies out of the field.',
      'Dash to the square you want before you fire, because position decides who gets the first hit.',
      'Block with a placed chip when a strong enemy is closing in on your field.',
      'Collect new chips after each victory, because the deck you carry decides how the later fights feel.',
    ],
    faq: [
      { question: 'How does combat work?', answer: 'Battles happen on a small square grid. You move and attack in quick succession, and the chip you choose fires from your deck while the enemy works the same board.' },
      { question: 'Do I manage my own deck?', answer: 'Chips are found during the adventure and you carry a limited set into each battle, so collecting the right ones matters more than the number of them.' },
      { question: 'Are there helpers in the battles?', answer: 'Partners from the network appear alongside you, and some of them can be told to step in during a fight, which changes how a crowded board plays out.' },
    ],
    tips: [
      'Keep one chip in reserve for the moment a fight turns against you.',
      'Walk into the corner of the grid to give yourself room to dodge.',
      'Upgrade a chip you rely on rather than spreading upgrades across everything you own.',
    ],
  },
  'rockman-forte-challenger-from-the-future-wsc-1999': {
    howToPlay: [
      'Pick the smaller fighter for tight corridors with quick enemies in them.',
      'Switch to the bigger fighter when a stage opens up and heavy shots pay off.',
      'Watch for armoured enemies that shrug off plain shots, because charge shots break them faster.',
      'Take the high route when you can, since many gaps below lead to damage rather than progress.',
    ],
    faq: [
      { question: 'Can I change character during a stage?', answer: 'Both fighters are available at once, and swapping between them at any point lets you match the body to whatever the stage demands.' },
      { question: 'How do the two fighters differ?', answer: 'One is quick and light on its feet, the other trades mobility for heavier attacks and a different jump. Neither wins every kind of room.' },
      { question: 'Do the stages carry a story between them?', answer: 'Short scenes carry the plot forward, and they explain why the two are running these futuristic areas together rather than apart.' },
    ],
    tips: [
      'Choose the fighter that suits the room before you commit to a stage.',
      'Charge shots take time to set up, so fire them when the enemy has nowhere to go.',
      'Remember which body you were last using, because switching by accident costs a moment.',
    ],
  },
  'rolling-thunder-other-1986': {
    howToPlay: [
      'Advance carefully, checking doorways and ledges before you step into them.',
      'Punch enemies you cannot shoot cleanly, especially at close range.',
      'Collect ammunition and the hostages held in the rooms along the route.',
      'Keep climbing, since every cleared section leads further up into the building.',
    ],
    faq: [
      { question: 'Is there enough ammunition to win?', answer: 'Not always. Bullets are limited and scattered around, so punching is a genuine alternative to firing at every soldier.' },
      { question: 'Who am I rescuing?', answer: 'A captured colleague, plus other people being held by the gang. Freeing them opens shortcuts and clears out guards.' },
      { question: 'Does the mission change over the course of a run?', answer: 'Yes. Later sections scroll faster and mix in tougher soldiers, so the quiet scouting of the opening no longer works.' },
    ],
    tips: [
      'Punch rather than shoot when an enemy closes the distance; bullets are scarce.',
      'Free the people you pass, since a released hostage removes a guard.',
      'Check the ground for dropped bullets before moving into the next corridor.',
    ],
  },
  'rusty-lake-roots-flash-2016': {
    howToPlay: [
      'Pick a portrait on the Vanderboom family tree to open the life of that character.',
      'Click on people, objects and the corners of the room to search for items.',
      'Drag an item from the inventory onto the element it belongs to in the scene.',
      'Read the numbers and symbols in the background, they connect one chapter to the next.',
    ],
    faq: [
      { question: 'Is Rusty Lake: ROOTS the first game of the series?', answer: 'It is the opening chapter of the Rusty Lake series, and it introduces the seed, the family and the point-and-click puzzles that the later games carry on with.' },
      { question: 'How do I solve the puzzles in Rusty Lake: ROOTS?', answer: 'Search the scene for items, read the numbers and symbols in the background, and try dragging each item onto the people and objects of the room until something happens.' },
      { question: 'Do I have to play the chapters in order?', answer: 'The tree lets you open any portrait, but the chapters make more sense in order, since an object found in one life explains what happens in the next.' },
    ],
    tips: [
      'Click on everything, including the parts of the room that look like background.',
      'Read the symbols on the wall before you move anything, they are the hints.',
      'Try one item on one object at a time, that way you see which pair worked.',
    ],
  },
  'saint-seiya-ougon-densetsu-hen-perfect-edition-wsc-2003': {
    howToPlay: [
      'Pick one of the Bronze Saints before the stage starts and learn his moves.',
      'Fight through the waves of lesser enemies to build the Cosmo meter.',
      'Spend the Cosmo on the signature technique when a tougher enemy appears.',
      'Jump between the platforms and dodge whatever the enemy at the end throws.',
    ],
    faq: [
      { question: 'What does the Cosmo meter do?', answer: 'It fills as you fight and pays for the special techniques. A technique that needs a full meter stays out of reach until the lesser enemies have been beaten.' },
      { question: 'Which Saints can I play as?', answer: 'The roster is drawn from the Bronze Saints of the anime, and each of them fights a little differently in speed and in the reach of his attacks.' },
      { question: 'What happens at the end of a stage?', answer: 'A named enemy waits there with a pattern of attacks, so the fight comes down to dodging what you have already seen and striking in the gaps.' },
    ],
    tips: [
      'Let the meter fill on the smaller enemies rather than pressing a special early.',
      'Stay close when a boss swings, since the heavy attacks have a long reach.',
      'Learn the move set of one Saint before you try a second one.',
    ],
  },
  'saiyuki-journey-west-ps1-1999': {
    howToPlay: [
      'Watch the morale gauge before you commit to an attack, because a discouraged character fights badly.',
      'Use a group technique when the enemies are bunched together, since it hits several at once.',
      'Choose your route on the travel map, because the road decides which episodes you meet.',
      'Keep the party together when a boss appears, since split characters are easier to pick off.',
    ],
    faq: [
      { question: 'What does the morale system change?', answer: 'A battlefield read on how the characters feel. When it is high someone can unleash a stronger technique, and when it is low even simple orders go badly.' },
      { question: 'Is this a straight retelling of the novel?', answer: 'It borrows the pilgrimage and the companions, but the chapters are new episodes, and the story spends much of its time on the party arguing and separating.' },
      { question: 'How are the battles fought?', answer: 'On a field of positions where each character acts on your order, and the outcome depends on their stats, the terrain and the state of the party.' },
    ],
    tips: [
      'Raise morale in a dialogue choice rather than waiting for it to recover on its own.',
      'Keep a healer at the back of the formation, because the front line will not survive without it.',
      'Fights you can walk around often cost more than the ones you choose to take.',
    ],
  },
  'saiyuuki-world-nes-1991': {
    howToPlay: [
      'Walk Goku to the right through the themed stages, jumping the gaps and the pits.',
      'Swing the extendable staff to hit the demons, including the ones above you.',
      'Pick up the magic items, including the cloud that lets Goku fly for a while.',
      'Reach the end of each stage and defeat the boss that waits there.',
    ],
    faq: [
      { question: 'What does the staff do in Saiyuuki World?', answer: 'It is Goku\'s weapon and it extends as he swings, so a hit reaches above his head and across the ledge in front of him, which many of the enemies need.' },
      { question: 'Is this the same game as the NES Journey to the West?', answer: 'It is Jaleco\'s 1991 Famicom release, based on the novel, and the browser build plays that cartridge version, so the title screen and the button labels are worth checking.' },
      { question: 'How do I rescue the princess in Saiyuuki World?', answer: 'The story sends Goku through the stages to defeat the demons that hold her, and each stage boss has to be beaten before the chapter moves on.' },
    ],
    tips: [
      'Learn the enemy patterns in the first stages, the later ones reuse them faster.',
      'Keep the cloud for the stage with the widest gaps, it saves a life.',
      'Hit a boss when it recovers from a swing, that is the open moment.',
    ],
  },
  'sakura-wars-2-thou-shalt-not-die-saturn-1998': {
    howToPlay: [
      'Move through the year one chapter at a time, choosing how to spend your days off.',
      'Cover performances and take side jobs to raise funds for gear and repairs.',
      'Recruit from two units and keep an eye on who your performers actually trust.',
      'Fight the night battles with whoever has the morale to handle a machine.',
    ],
    faq: [
      { question: 'What does this chapter add to the first one?', answer: 'It covers a longer history, splits the action between two units, and adds a year-by-year structure where the cast and the map both change.' },
      { question: 'Do I lose characters permanently?', answer: 'In places, yes. Members can be discharged, fall in battle or drift away, so the roster you finish with is shaped by the earlier chapters.' },
      { question: 'Are the battles the same as before?', answer: 'The squad tactics are familiar, but the units and the stage change constantly, so the same orders produce different results in later years.' },
    ],
    tips: [
      'Save your strongest morale for the final chapter, since the later raids punish mistakes.',
      'Keep an eye on affection early, because it decides who is still with you years later.',
      'Spend surplus money on the whole company\'s needs rather than on one hero\'s kit.',
    ],
  },
  'sakura-wars-hanagumi-taisen-columns-saturn-1997': {
    howToPlay: [
      'Rotate and drop pieces so three or more of a colour line up and clear.',
      'Chase the combo counter, because longer chains deal more damage in the fight.',
      'Use cleared rows to shrink the enemy turn and end the stage sooner.',
      'Answer the character scenes between stages to build the group you want with you.',
    ],
    faq: [
      { question: 'Is the puzzle the whole game?', answer: 'Not quite. The blocks are how you fight, but the story scenes between stages decide who stands with you later.' },
      { question: 'What kind of blocks do I use?', answer: 'Coloured pieces fall in threes and clear in groups, the familiar matching rule that gives the series its name in the title.' },
      { question: 'Do the romance scenes change the gameplay?', answer: 'They do affect it. The conversations set up who appears in later stages, so the cast you finish with is the one you talked to.' },
    ],
    tips: [
      'Set up a bigger chain instead of clearing one row at a time.',
      'Look at the enemy panel before you drop, since the board is your only attack.',
      'Read the scenes, because they decide which partners show up later.',
    ],
  },
  'sakura-wars-saturn-1996': {
    howToPlay: [
      'Spend the daylight phase running rehearsals and picking plays that suit the performers you like.',
      'Walk the streets for money, items and favours before each night raid begins.',
      'Talk to your troupe during free time, since affection raises morale and therefore combat stats.',
      'Assign your strongest morale to the mecha squad and clear the incursions before the month ends.',
    ],
    faq: [
      { question: 'Do conversations actually change the battles?', answer: 'They do. Kind words raise a performer\'s morale, and morale is what drives her numbers in the mecha fights, so the social side is not decoration.' },
      { question: 'Is this a tactics game or a romance game?', answer: 'Both halves work. Daylight is theatre management and romance, night is squad combat, and neither one plays well on its own.' },
      { question: 'What does the city look like?', answer: 'An alternate Taisho capital full of steam-driven machinery, wooden theatres, and a shadow that moves through the streets after dark.' },
    ],
    tips: [
      'Check morale before every raid, because a sulking performer takes her unit in weaker.',
      'Bank coin in the daytime, since repairs and replacements cost more than you expect.',
      'Rehearse the same play twice when morale is low; it is the cheapest way to recover.',
    ],
  },
  'samurai-shodown-ii-arcade': {
    howToPlay: [
      'Insert a coin and press start, then pick the fighter you want to use.',
      'Attack at the right distance, since the weapons of Samurai Shodown II reach further than most fighters.',
      'Block and step back when the opponent presses, then punish the recovery of their swing.',
      'Spend the Super Special Move once the rage gauge is full and the opponent is open.',
    ],
    faq: [
      { question: 'What is the rage gauge in Samurai Shodown II?', answer: 'It fills as you take damage, and when it is full the Super Special Move becomes available, which deals enough damage to end a round in a single hit.' },
      { question: 'Why does Samurai Shodown II feel slower than most arcade fighters?', answer: 'Because the weapons hit hard and reach far. Both fighters keep their distance and wait for an opening, so the pressure comes from the decision to attack rather than from speed.' },
      { question: 'Can two people play Samurai Shodown II in the browser?', answer: 'The arcade original was built for two players, with a second set of controls, and the browser build keeps that same two-player setup.' },
    ],
    tips: [
      'Learn the reach of your weapon first, it decides where you can safely stand.',
      'Watch the opponent recover from a swing, that pause is the only safe opening.',
      'Hold the Super Special for the last round, it decides rounds rather than damage.',
    ],
  },
  'samurai-showdown-2-ngpc-2000': {
    howToPlay: [
      'Pick a fighter, then learn how far their weapon reaches before you trade blows.',
      'Step in with a normal attack and back out again before the counter arrives.',
      'Watch the Rage Gauge fill from damage and release the special at the right moment.',
      'Disarm your opponent when you can, because that opening lasts only a moment.',
    ],
    faq: [
      { question: 'Is this the arcade Samurai Shodown?', answer: 'It is the handheld version of the SNK series, adapted for the Neo Geo Pocket Color rather than the arcade and Neo Geo boards.' },
      { question: 'What does the Rage Gauge do?', answer: 'It builds as you take damage and stores a special attack, so a bad stretch can be turned around with one well-timed release.' },
      { question: 'Can weapons be taken away?', answer: 'Yes. Disarming an opponent is part of the combat, and a fighter left without a weapon is vulnerable for a moment.' },
    ],
    tips: [
      'Learn the reach of your own weapon, then stop throwing it from further out.',
      'Hold the Rage move for when you are being cornered rather than for the opening.',
      'Jump over a slow swing and step back afterwards instead of chasing forward.',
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
  'sephora-pinball-html5': {
    howToPlay: [
      'Fire the plunger to start, then track the ball as it finds its way across the layout.',
      'Use both flippers to knock the ball up into bumpers, ramps and the side lanes.',
      'Aim for the product-shaped targets, which pay far more than the plain bumpers.',
      'Hold a long rally and cash the multiplier whenever the table offers one.',
    ],
    faq: [
      { question: 'Is this a gambling game?', answer: 'No. There is no stake and no chance-based payout; every point you score comes from where you send the ball with the flippers.' },
      { question: 'How do I get a bigger score?', answer: 'Long rallies beat quick flailing. Keeping the ball alive feeds the bumpers and ramps repeatedly, and the product-themed targets are worth far more per hit than the bumpers.' },
      { question: 'What are the side lanes for?', answer: 'They sit along the edges of the table and tend to pay out consistently, so they are a safe source of points when a risky ramp shot would lose the ball.' },
    ],
    tips: [
      'Learn the flipper timing first; a loose ball costs more than a slow rally.',
      'Use the ramps on the left before anything else, since they feed the bumpers.',
      'Keep the ball away from the centre drain and let side lanes pay for the session.',
    ],
  },
  'shining-force-iii-saturn-1998': {
    howToPlay: [
      'Walk the world map and enter towns to shop, recruit and hear what the rumours say.',
      'Line your fighters up on the grid and use height to gain the attack advantage.',
      'Speak to soldiers after each battle, since many will offer to join your party.',
      'Manage gold between campaigns, because better steel makes the late fights survivable.',
    ],
    faq: [
      { question: 'Do I need to play the other two scenarios?', answer: 'No. Each one carries its own cast and its own story, so this campaign makes sense as a complete game on its own.' },
      { question: 'What makes the battles interesting?', answer: 'Zones of movement, height differences and spells that cost magic points, all of which turn positioning into the deciding factor.' },
      { question: 'Is this the hardest of the three?', answer: 'Difficulty is a known trap here. The series is demanding, so expect lost units and slow progress until you learn the spacing rules.' },
    ],
    tips: [
      'Move a scout ahead and check for ambushes before you commit the main force.',
      'Recruit healers early, because attrition decides more battles than raw damage does.',
      'Save before every big map, since a wiped party means replaying the chapter.',
    ],
  },
  'shining-force-iii-scenario-2-target-child-of-god-saturn-1998': {
    howToPlay: [
      'Explore the towers and villages of the ancient clan and read what people say about it.',
      'Talk to everyone you can, since the route of the campaign changes with the answers.',
      'Fight on the grid with spells that cost magic points, and keep a healer nearby.',
      'Decide early who to trust, because the same question returns later with worse stakes.',
    ],
    faq: [
      { question: 'How does the branching work?', answer: 'Choices in conversations open separate paths. The story, the companions and the final stretch all differ depending on what you decide.' },
      { question: 'Who do you command in this chapter?', answer: 'A young cleric of the ancient clan, notable because he fights without sight and relies on what he has been taught.' },
      { question: 'Is the battle system the same as in the other two?', answer: 'Broadly, yes. Tiles, zones and magic points, with the difference lying in who you are commanding and how the story routes you.' },
    ],
    tips: [
      'Save before every dialogue that offers a choice, since one line can close a path.',
      'Ask the same question in different towns to compare what people tell you.',
      'Keep magic points for the enemy that matters, not for the first scout you meet.',
    ],
  },
  'shining-force-iii-scenario-3-bulzome-rising-saturn-1998': {
    howToPlay: [
      'Push north through towns that have changed hands and recruit what you find on the way.',
      'Hold a defensive line while the cult pushes back, using zones to slow the advance.',
      'Bring more than one front-line fighter, since the last maps expect repeated losses.',
      'Read the optional conversations, which explain what the cult actually wants.',
    ],
    faq: [
      { question: 'Is this the end of the series?', answer: 'It closes the trilogy\'s main conflict, and it does so on a larger scale than the two campaigns that came before it.' },
      { question: 'Why is it harder than the others?', answer: 'The final maps are wide and the enemy arrives in numbers, so a party that worked in the earlier scenarios can still be worn down.' },
      { question: 'Do I need the first two campaigns?', answer: 'You can read it alone, though knowing who the surviving characters are makes the last battles easier to follow.' },
    ],
    tips: [
      'Recruit from the villages you pass, because the roster thins fast near the end.',
      'Do not push a single unit forward, because the cult punishes lone attackers hard.',
      'Save before the siege maps, where one lost battle can undo an hour.',
    ],
  },
  'shining-soul-ii-gba': {
    howToPlay: [
      'Choose a hero class, then use the D-pad to move through each dungeon room.',
      'Clear the enemies in a room before the door will let you go deeper.',
      'Spend magic points on your class skill rather than on basic attacks.',
      'Equip the loot you collect so the next floor starts with a stronger character.',
    ],
    faq: [
      { question: 'Do I have to play the same class every time?', answer: 'No. There are eight classes to choose from, and their skills suit very different fights, with a close-range warrior and a long-range archer among the options.' },
      { question: 'How are the dungeons different each run?', answer: 'Floors are generated as you descend, so the layout of rooms, the traps you meet and the treasure inside shift from one expedition to the next.' },
      { question: 'What happens when I run out of magic?', answer: 'Your skills stop working, which usually means falling back on slower basic attacks. Holding magic back for tougher enemies is what gets you through the deeper levels.' },
    ],
    tips: [
      'Learn one class properly before switching; muscle memory beats raw stats here.',
      'Keep items for the floors below rather than spending them in the first room.',
      'Bosses telegraph their attacks, so watch a full pattern before you commit.',
    ],
  },
  'shinobi-ii-silent-fury-gg-1992': {
    howToPlay: [
      'Keep moving forward, since the stage scrolls on without waiting for you.',
      'Use the sword on close enemies and thrown stars on the ones further away.',
      'Climb trees and walls to slip past a crowd instead of fighting through it.',
      'Hold the attack button to charge the energy release and wipe out what is chasing you.',
    ],
    faq: [
      { question: 'Does this one have multiple stages?', answer: 'There is a single long stage split into themed sections, and it loops with the enemies getting tougher each time through.' },
      { question: 'How do I deal with enemies from behind?', answer: 'Turn around quickly and use the sword in a wide arc, or charge the energy release to clear the space behind you.' },
      { question: 'What happens when I get hit?', answer: 'You lose a life and restart the run from the beginning, so the progress you had made is gone.' },
    ],
    tips: [
      'Never stop walking; standing still lets the enemies at both edges close in on you.',
      'Charge the special attack early so it is ready when a crowd surrounds you.',
      'Use climbing to skip a whole group rather than clearing it one enemy at a time.',
    ],
  },
  'shinobi-legions-saturn-1995': {
    howToPlay: [
      'Pick a ninja before each stage, since each one moves and attacks differently.',
      'Choose your route at every fork, as each path leads to different enemies.',
      'Throw one enemy into another to chain hits and build a big bonus.',
      'Use the special attack to break groups open instead of mashing the normal strike.',
    ],
    faq: [
      { question: 'How many ninjas can I play?', answer: 'Several, and they differ in speed, reach and their special move, so the roster rewards being retried in different hands.' },
      { question: 'What is the chain system?', answer: 'You can pick up one enemy and throw it into others. Each extra collision adds to the chain and to your score.' },
      { question: 'Do the levels change between playthroughs?', answer: 'They branch. A choice at each fork sends you down different routes with different encounters, so no two runs look the same.' },
    ],
    tips: [
      'Learn one ninja properly before switching, since each has its own range.',
      'Save your special move for crowds rather than for the last enemy of a stage.',
      'Read the end-of-stage totals, because they show which route pays better.',
    ],
  },
  'shock-troopers-2nd-squad-arcade-1998': {
    howToPlay: [
      'Move with the joystick; your soldier fires on its own in the direction you face.',
      'Switch between lone, team attack and team surround formations as the screen fills.',
      'Bomb the screen when enemies close in from more than one direction at once.',
      'Free hostages where you find them, since each rescue adds a life.',
    ],
    faq: [
      { question: 'Can two people play this together?', answer: 'The arcade original put two players on one cabinet, so whether you can team up here turns on the build you are given.' },
      { question: 'Do I need to aim manually?', answer: 'No. Firing is automatic and follows the direction you are facing, so your job is to pick a direction and keep moving through the stage.' },
      { question: 'What are bombs good for?', answer: 'They clear a crowded screen in one go, which is worth using when enemies surround you or when a vehicle is closing in from off screen.' },
    ],
    tips: [
      'Never stand still; a moving target is much harder for enemies to track.',
      'Pick up weapon power-ups early, since a stronger gun saves bombs.',
      'Hostages sit off the main route, so check the edges before moving on.',
    ],
  },
  'shopify-pinball-html5': {
    howToPlay: [
      'Press space to launch the ball from the plunger and let it drop into play.',
      'Hold the left or right arrow key to swing that flipper and keep the ball alive.',
      'Aim for the ramps and the lit targets rather than the plain bumpers.',
      'Look for the target sequences that unlock a bonus mode before the ball drains.',
    ],
    faq: [
      { question: 'Which keys do I use?', answer: 'Arrow keys left and right work the flippers, and the space bar launches the ball at the start of a game.' },
      { question: 'What are the puzzle parts of the table?', answer: 'Some targets only pay out or multiply your score once you hit them in the right order, so routing the ball through the right lanes matters more than raw hits.' },
      { question: 'Do the rules of chance apply here?', answer: 'No. There is no wager and no prize drawn at random; the score reflects how well you aim and how well you keep the ball on the table.' },
    ],
    tips: [
      'Tap the flippers instead of holding them, since a held flipper flicks the ball.',
      'Send the ball up the side ramps early to score before the table speeds up.',
      'Watch the lower corners; a drained ball there is often a poor angle.',
    ],
  },
  'simon-says-html5': {
    howToPlay: [
      'Watch the sequence play through, taking in each colour and its sound.',
      'Repeat the pattern by clicking the panels in the same order you saw.',
      'Press through the whole sequence without a mistake to reach the next round.',
      'Expect one extra step each time, and pause before your final click.',
    ],
    faq: [
      { question: 'How do I lose?', answer: 'One wrong panel ends the game immediately, so the length of your run is decided entirely by how accurately you repeat each sequence.' },
      { question: 'Is the sequence random every time?', answer: 'No. It follows a fixed order that grows by one step each round, which is why chunking the pattern into small groups works so well.' },
      { question: 'Does sound help?', answer: 'Yes. Each colour has its own tone, and using that sound as a second memory cue makes long sequences easier to hold.' },
    ],
    tips: [
      'Group the sequence in pairs as it plays instead of storing it as one run.',
      'Repeat the pattern silently in your head before you click the first panel.',
      'Stay unhurried; a wrong click ends the round faster than hesitation does.',
    ],
  },
  'sims-2-gba-2005': {
    howToPlay: [
      'Move your Sim across the grid to the object that meets the need you want to fill.',
      'Eat at the refrigerator, sleep in the bed and use the shower before the mood drops.',
      'Complete the wants in the Aspiration panel to earn points and spend them on rewards.',
      'Take a job later on and use the Simoleons you earn to furnish the house.',
    ],
    faq: [
      { question: 'How do the Aspiration points work in The Sims 2 on Game Boy Advance?', answer: 'Each want has its own meter. Fill the want and the meter rises, and once it is full the points can be exchanged for a reward that changes how the Sim lives.' },
      { question: 'What happens if I ignore the needs of my Sim?', answer: 'Moodlets turn negative and the Sim starts to suffer, so the daily routine of eating, washing and sleeping has to be fitted in around the clock.' },
      { question: 'Is this the same game as the PC version of The Sims 2?', answer: 'It is the 2005 Game Boy Advance release by Griptonite Games, so the map is much smaller and the systems are trimmed to what fits on a handheld.' },
    ],
    tips: [
      'Set a routine for eating and sleeping, that keeps the moodlets off you.',
      'Watch the clock in the corner, the day moves on while you plan.',
      'Fill one want at a time, the meter only moves when the want is met.',
    ],
  },
  'ski-safari-flash-2012': {
    howToPlay: [
      'Click or tap to jump the rocks, the cabins and the other obstacles on the slope.',
      'Hold the click while you are in the air to throw a backflip and gain speed.',
      'Click quickly after a crash, so Sven gets up before the avalanche reaches him.',
      'Take a ride on a penguin, a yeti or a snowmobile whenever one appears.',
    ],
    faq: [
      { question: 'How do I get Sven back up after a crash in Ski Safari?', answer: 'Keep clicking or tapping as fast as you can. The animation of getting back on his feet is short, and the avalanche catches you if it runs out first.' },
      { question: 'What do the animals do in Ski Safari?', answer: 'A penguin glides, a yeti smashes through obstacles, an eagle carries Sven through the air and a snowmobile gives the most speed, so each ride suits a different part of the slope.' },
      { question: 'Is Ski Safari a fixed level game or an endless one?', answer: 'It is endless. There is no finish line, the score counts how far you got and what you collected, and the run ends when the avalanche does.' },
    ],
    tips: [
      'Land a flip cleanly, a broken one costs you the speed it should give.',
      'Save the animals for the rough sections, they are faster than skiing.',
      'Take the coin routes while a ride is active, the multiplier runs then.',
    ],
  },
  'slay-the-spire-html5-2017': {
    howToPlay: [
      'Choose a character and then pick a route on the map, since the path sets the run up.',
      'Play cards from your hand by spending Energy, and keep some back for the turn after.',
      'Take a card after each fight, but only the ones that fit the deck you are building.',
      'Heal or upgrade at a rest site, and cut a useless card at a merchant.',
    ],
    faq: [
      { question: 'Why does Block not carry over between turns in Slay the Spire?', answer: 'It is reset at the start of every turn, so block has to be rebuilt each time. That is why a turn often needs a card for defence as well as one for damage.' },
      { question: 'Should I take every card reward in Slay the Spire?', answer: 'Leave them out when they do not fit. A reward that does not suit the deck makes the fights harder, because the cards you want to draw get buried.' },
      { question: 'What do the relics do in Slay the Spire?', answer: 'They are passive bonuses found in chests and from elite fights, and they change how the deck works, such as making a card stronger or giving energy back every turn.' },
    ],
    tips: [
      'Keep the deck lean, every weak card you hold is one you can be dealt.',
      'Save the potions for the fight where the plan has broken down.',
      'Upgrade a card you already play, that improves every fight to come.',
    ],
  },
  'snk-gals-s-fighters-ngpc-2000': {
    howToPlay: [
      'Choose a fighter and note her speed, since the roster moves at different paces.',
      'Use the two attack buttons for quick strikes and for heavier hits.',
      'Hold the directional stick while pressing a button to trigger a special move.',
      'Block and watch the meter, then spend the super when an opening appears.',
    ],
    faq: [
      { question: 'How many buttons does it take to play?', answer: 'Four, with two attacks and two specials, plus the stick for movement and the directional inputs that unlock the larger moves.' },
      { question: 'Is this an SNK crossover?', answer: 'Yes. The roster is drawn from female characters in several SNK series, which is where the title of the game comes from.' },
      { question: 'Does it have deep combo systems?', answer: 'No. The mechanics are deliberately simple, and the depth comes from learning the roster and the spacing rather than from long move lists.' },
    ],
    tips: [
      'Learn your character\'s fastest attack, since it is the safest way to open a fight.',
      'Keep the super meter in reserve until the opponent is low on health.',
      'Block first and counter afterwards instead of starting every exchange with a heavy hit.',
    ],
  },
  'snk-vs-capcom-card-fighters-2-expand-edtion-ngpc-2001': {
    howToPlay: [
      'Draw a hand at the start of each turn and spend SP to place character cards onto your side of the grid.',
      'Line fighters up so their attack paths reach an opposing card or the rival\'s health bar.',
      'Hold action cards for healing or boosts until a battle turns against you.',
      'Reduce the opponent\'s health to zero before they empty yours.',
    ],
    faq: [
      { question: 'Is this the same card game as the 1999 Card Fighters release?', answer: 'The 2001 Expand Edition is the larger revision, adding characters, cards and a bigger board to the first Neo Geo Pocket Color version.' },
      { question: 'Do I need an original cartridge to try it?', answer: 'No. The page runs an emulated build in the browser, so the game can be played without the handheld or a physical copy.' },
      { question: 'How do I win a match?', answer: 'Cut the other player\'s health down to nothing with attacks from your own cards, while blocking and removing their fighters buys you time.' },
    ],
    tips: [
      'Keep a couple of low-cost characters in reserve so you always have something playable.',
      'Group fighters that boost each other in the same line to raise their damage.',
      'Save a counter card for the moment your opponent commits a big unit.',
    ],
  },
  'snk-vs-capcom-card-fighters-ngpc-1999': {
    howToPlay: [
      'Begin a match with a starting hand and a fixed number of energy points to spend.',
      'Spend energy to place character cards on your field, then choose a target to attack.',
      'Use action cards to defend, heal or apply a special effect when the board turns.',
      'Win by driving the opposing player\'s life total down to zero.',
    ],
    faq: [
      { question: 'How does this differ from the Expand Edition of Card Fighters?', answer: 'This 1999 release is the earlier, leaner design, and the 2001 Expand Edition adds characters, cards and a larger field on top of it.' },
      { question: 'Is there any wager or chance element involved?', answer: 'None at all. The result comes from deck building and the cards you choose to play, so a loss is always down to the plan.' },
      { question: 'Does it need two players?', answer: 'It is built around two-player matches, so you will want someone to test your deck against rather than playing it alone.' },
    ],
    tips: [
      'Mix cheap early fighters with a few costly finishers in the same deck.',
      'Save energy instead of spending it all in the first two turns.',
      'Clear the opponent\'s small fighters before they build a board.',
    ],
  },
  'snk-vs-capcom-match-the-millennium-ngpc-1999': {
    howToPlay: [
      'Pick a fighter from the roster of SNK and Capcom characters.',
      'Use the two punch and two kick buttons for your normal attacks.',
      'Combine a direction with an attack button to fire a special move.',
      'Empty your opponent\'s health bar before the round timer runs out.',
    ],
    faq: [
      { question: 'How many buttons do I need to play?', answer: 'Four attack buttons cover the basics, and the specials come from pressing a direction together with one of those attack buttons.' },
      { question: 'Is it a full arcade fighter or a simplified handheld one?', answer: 'It is a simplified pocket fighter. Real specials and supers are there, but the moveset is trimmed to suit the small control pad.' },
      { question: 'Can one person test it?', answer: 'The challenge comes from facing another player who knows your patterns, so it is worth learning the button commands before you compete.' },
    ],
    tips: [
      'Learn two specials per character instead of trying to master the whole moveset.',
      'Use jabs at range to find out how your opponent reacts.',
      'Save the super move until the opponent\'s health is low.',
    ],
  },
  'snow-bros-arcade-1990': {
    howToPlay: [
      'Throw snow at one enemy at a time until it is wrapped into a ball on the floor.',
      'Kick the ball along the ground so it rolls into the rest of the enemies.',
      'Pick up a potion when it drops, since it raises your speed or your throwing range.',
      'Keep moving along the lane, since a ball left on the ground can be kicked back at you.',
    ],
    faq: [
      { question: 'How do you defeat the enemies in Snow Bros?', answer: 'Snow cannot kill anything on its own. An enemy has to be hit with snow until it becomes a ball, and a kick is what sends that ball into the others.' },
      { question: 'Can two people play Snow Bros at once?', answer: 'It can. The cabinet has two players, Nick and Tom, and in a two-player game each snowman can throw snow and kick the balls.' },
      { question: 'What do the potions do?', answer: 'They are temporary upgrades. One potion speeds up your walking, and another sends your snow further across the screen before it lands.' },
    ],
    tips: [
      'Save a ball for a crowded group instead of kicking it at the first enemy in the way.',
      'A kicked ball keeps going, so aim at the line of enemies rather than the nearest one.',
      'Let a ball sit on the ground a moment, since the enemy you aimed at has usually walked past it by then.',
    ],
  },
  'sonic-blast-gg-1996': {
    howToPlay: [
      'Run through each zone and gather rings, because a hundred of them adds a life.',
      'Slide under the low barriers and jump the pits that split the platforms apart.',
      'Break a monitor for a shield or a spell of invincibility before the zone boss appears.',
      'Learn the layout of the first zone, since later zones reuse the same jumps in harder arrangements.',
    ],
    faq: [
      { question: 'Is Sonic Blast the last Sonic game for the Game Gear?', answer: 'Yes, it is the final Sonic release on the handheld. Aspect Co. developed it for Sega in 1996, and no other Sonic game was made for the Game Gear.' },
      { question: 'How does Sonic Blast differ from the older Game Gear games?', answer: 'The graphics were made in a pre-rendered 3D style, so the stages look like painted backgrounds with sprites on them rather than flat pixel art.' },
      { question: 'Do rings matter in Sonic Blast?', answer: 'They decide how long you last. A hit taken while you hold no rings costs a life, and collecting a hundred rings gives an extra one.' },
    ],
    tips: [
      'Take rings on the way past rather than doubling back, since the counter is what keeps you alive.',
      'Save a monitor for the boss and let the shield take the hit a missed jump would have cost.',
      'Try Knuckles on stages you have already cleared, since the two characters handle obstacles differently.',
    ],
  },
  'sonic-the-hedgehog-pocket-adventure-ngpc-1999': {
    howToPlay: [
      'Hold the action button to run and press it again to jump over gaps and enemies.',
      'Collect rings as you go, since taking a hit with none costs a life.',
      'Use the spin attack to clear badniks that stand in your path.',
      'Reach the goal marker at the end of each stage to finish it.',
    ],
    faq: [
      { question: 'Is this the same Sonic game as the console versions?', answer: 'It is a separate handheld title with its own stage design, built around short loops rather than the longer zones of the home console.' },
      { question: 'What happens if I get hit with no rings?', answer: 'You lose a life, so the rings you gather along the way are what keep you in the stage and alive.' },
      { question: 'Are there special stages?', answer: 'There are extra routes and secrets to find in the stages, and clearing them can lead to bonus areas rather than simply more of the same.' },
    ],
    tips: [
      'Keep a ring in reserve before you enter a section full of spikes and enemies.',
      'Hold the run button to build speed and clear wider gaps.',
      'Explore each stage twice, since secrets rarely sit on the main path.',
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
  'space-is-key-flash-2011': {
    howToPlay: [
      'Press the spacebar to make the square jump, and time the press just before it meets a hazard.',
      'Watch the whole level first, since each obstacle pattern repeats at its own tempo.',
      'Land in gaps that leave room for the next jump, rather than clipping the edge of a wall.',
      'Learn the rhythm of a stage before chasing speed, because patterns get faster as you go.',
    ],
    faq: [
      { question: 'What is the only control in the game?', answer: 'The spacebar, which makes the square jump. Movement is automatic, so everything depends on timing.' },
      { question: 'Does this game involve luck or money?', answer: 'No. Every level is fixed, and success depends entirely on when you press the key.' },
      { question: 'How many levels are there?', answer: 'The catalogue does not give a count, but each one is a short, self-contained timing test.' },
    ],
    tips: [
      'Count a beat in your head for repeating patterns instead of reacting to the last frame.',
      'Restart instantly when a run ends, since the levels are short enough to run again.',
      'Keep your eyes on the pattern ahead, not on the square\'s current position.',
    ],
  },
  'spider-man-2-nds-2004': {
    howToPlay: [
      'Hook a web line and swing between the buildings to cross Manhattan quickly.',
      'Use the touch screen for the web shots and the prompts during a fight.',
      'Run down the small crimes that light up on the city map as you travel.',
      'Follow the story marker on the map, since the missions follow the film.',
    ],
    faq: [
      { question: 'Is Spider-Man 2 on the DS the same as the film?', answer: 'It is built on the 2004 movie, and the story missions follow the plot and the cast of the film, though the free-roaming city is the game\'s own addition.' },
      { question: 'What does the crime system do?', answer: 'Small street crimes appear around the map, and stopping them keeps the hero reputation up and brings a reward for the detour.' },
      { question: 'Do I need the touch screen to swing?', answer: 'No. Swinging works with the buttons, while the touch screen is used for the web shots and for the quick-time prompts that come up during a boss encounter.' },
    ],
    tips: [
      'Drop to the street before a boss, since the rooftops leave you nowhere to dodge.',
      'Clear the crimes on your way to the marker rather than detouring later.',
      'Answer the prompt as soon as it appears, because the fight does not wait.',
    ],
  },
  'spin-master-arcade-1993': {
    howToPlay: [
      'Walk Joe forward and swing the yo-yo to clear the enemies in the room.',
      'Jump while you swing to add the spin attack to the hit.',
      'Hold the attack button to throw Poochy at a target out of reach.',
      'Collect the strength items before the boss at the end of the world.',
    ],
    faq: [
      { question: 'How does the yo-yo attack work?', answer: 'It sweeps a full circle around Joe, so it reaches enemies beside and behind him. A jump turned into a spin gives the swing more force.' },
      { question: 'What is Poochy for?', answer: 'The dog follows Joe and can be thrown at an enemy that is too far away for the yo-yo. He returns afterwards, so he is not thrown for nothing.' },
      { question: 'Is Spin Master an arcade game or a console conversion?', answer: 'It is the 1993 Data East arcade platformer, and the browser build plays that machine version rather than a home conversion of it.' },
    ],
    tips: [
      'Throw Poochy at the enemy on the far ledge instead of walking over to him.',
      'Swing the yo-yo while jumping when a group closes in around you.',
      'Read the boss wind-up before you swing, since the pattern repeats.',
    ],
  },
  'starcraft-brood-war-html5-1998': {
    howToPlay: [
      'Send your workers to mine minerals first, since nothing else can be built before the income starts.',
      'Raise supply structures ahead of production, or a large army will stop at the population limit.',
      'Scout the opponent\'s base early with a cheap unit, since the map decides the opening.',
      'Bind your army to control groups, so you can move it and check the map in one motion.',
    ],
    faq: [
      { question: 'Is StarCraft: Brood War a separate game from StarCraft?', answer: 'It is the expansion. It adds campaigns for the three races, new units and new maps, and it is the version that made the series a competitive standard.' },
      { question: 'Do the three races play differently in Brood War?', answer: 'They do. Terran, Zerg and Protoss each start from a different base building and build their units and their defences in their own way, so the opening differs by race.' },
      { question: 'What does the browser version of Brood War run?', answer: 'The page runs an HTML5 adaptation of the DOS release, so the campaigns and the unit rosters are the ones from the 1998 expansion rather than a modern remake.' },
    ],
    tips: [
      'Start mining vespene gas as soon as the geyser is finished, since it pays for the next tier.',
      'Watch the production tab rather than the base, because a unit you never queued is a mistake.',
      'Do not attack before your supply and your tech are ready, since a timing push without them ends the game.',
    ],
  },
  'street-fight-iii-new-generation-arcade-1997': {
    howToPlay: [
      'Learn one special for your fighter and use it to space the opponent, since the inputs are short.',
      'Block low and high as the hits come, then punish the recovery of a whiffed special.',
      'Throw when your opponent is in a corner and blocking, because a throw beats a block.',
      'Watch the super meter and spend it on a combo that has already landed two hits.',
    ],
    faq: [
      { question: 'What separates New Generation from Street Fighter II?', answer: 'The inputs are simplified and the roster is much wider. The four bosses can be picked from the start and Akuma joins the cast, and every special comes from a short motion plus one button.' },
      { question: 'Can the bosses be played in New Generation?', answer: 'Balrog, Vega, Sagat and M. Bison stood at the end of the earlier tournament as bosses, and here they are ordinary fighters with their own strengths and their own movesets.' },
      { question: 'Which version does this page run?', answer: 'The arcade release of 1997, the cabinet version the series was built around, so the matches behave as they did on the arcade board.' },
    ],
    tips: [
      'Link a light hit into a special, since the game counts the follow-up as part of the same combo.',
      'Push your opponent towards a corner early, because the wall takes away the room they need to escape.',
      'Spend the super meter on a long combo rather than a single hit, since it does not come back quickly.',
    ],
  },
  'street-fighter-arcade-1987': {
    howToPlay: [
      'Throw a Hadouken with a quarter circle forward and punch, to keep a rushing opponent away.',
      'Use the Shoryuken when your opponent jumps towards you, since it lifts them out of the jump.',
      'Hold back to block, and step away from the corner when the round clock gets low.',
      'Watch the health bar rather than the opponent, since a punch does not reach far enough to trade freely.',
    ],
    faq: [
      { question: 'How many characters are in the first Street Fighter?', answer: 'Only two, Ryu and Ken, and they fight with identical moves. The game puts them through the same series of opponents and then turns the pair against each other.' },
      { question: 'What buttons does the arcade Street Fighter have?', answer: 'A joystick and a pair of action buttons. Every special in the game comes from a joystick motion combined with one of those buttons.' },
      { question: 'Can the original Street Fighter still be played?', answer: 'Yes, this page runs the 1987 arcade release in the browser, with its two-character roster and its motion inputs unchanged.' },
    ],
    tips: [
      'Learn the Hadouken motion until it comes out without thinking, since it controls the whole screen.',
      'Save the Shoryuken for a jumping opponent, because it hits harder than an ordinary punch.',
      'Keep the distance and wait for the mistake, because Ryu cannot win a close trade.',
    ],
  },
  'street-fighter-ii-champion-edition-arcade-1992': {
    howToPlay: [
      'Pick a fighter and learn its quarter-circle specials, since the projectiles decide the first half of a round.',
      'Block by holding away from the opponent, and use the guard to start a counter.',
      'Walk your opponent into a corner, where there is no room left for a jump-in.',
      'Study your own character in a mirror match, because you will fight its habits as well as its moves.',
    ],
    faq: [
      { question: 'Which fighters can you choose in Champion Edition?', answer: 'Ryu, Ken, Chun-Li and Zangief, plus the four Grand Masters Balrog, Vega, Sagat and M. Bison, who became selectable instead of acting only as the final boss.' },
      { question: 'What is a mirror match?', answer: 'It is a fight against the same character you picked, so you know its reach and its weaknesses in advance. It is a good way to find the holes in your own game.' },
      { question: 'How does Champion Edition differ from the original Street Fighter II?', answer: 'The four bosses became playable, Zangief joined the list, mirror matches were added, and the characters were given new colour schemes.' },
    ],
    tips: [
      'Learn one projectile and one anti-air special for your fighter, and you can handle most of the roster.',
      'Save a super for the end of the round, since the meter fills slowly enough to waste.',
      'Block low and high separately, because a sweep is the usual way a round opens.',
    ],
  },
  'street-fighter-ii-the-world-warrior-other-1991': {
    howToPlay: [
      'Throw a projectile with a quarter circle forward, so your opponent has to walk into it.',
      'Hold back to charge a special, then press forward to release it on your opponent.',
      'Use the Flash Kick against a jump, since it covers the ground the jump leaves open.',
      'Watch the corner, because a blocked jump there has nowhere left to land.',
    ],
    faq: [
      { question: 'Who is new in The World Warrior?', answer: 'Guile, E. Honda, Dhalsim and Blanka join Ryu, Ken and Chun-Li, and each of the newcomers has a fighting style of his own.' },
      { question: 'What is a charge move?', answer: 'It is a special that needs a direction held for a few seconds and then the opposite direction pressed, such as Guile\'s Sonic Boom. It takes time to set up, so it is easy to lose.' },
      { question: 'How does this differ from the later Champion Edition?', answer: 'Champion Edition replaced part of this roster with the four bosses, added Zangief and brought in the mirror match, so the two boards hold different fighters.' },
    ],
    tips: [
      'Pick one charge move and learn it before you learn anything else, since it beats a plain approach.',
      'Block with the low guard as well as the high one, because the sweep is the usual opener.',
      'Use the corner to your advantage, because the jump-in that works in the middle fails there.',
    ],
  },
  'streets-of-rage-genesis-1991': {
    howToPlay: [
      'Walk to the right and clear every enemy on the screen before the stage moves on.',
      'Grab a thug and throw him into the group, so one throw handles several at once.',
      'Pick up a pipe or a knife from the floor and swing it at the crowd.',
      'Save a food item for the boss, because the health bar does not refill on its own.',
    ],
    faq: [
      { question: 'Who can you play as in Streets of Rage?', answer: 'Axel and Blaze, and they share the same three stages and the same enemies. Axel hits harder, Blaze moves faster, and the route through the city is the same for both.' },
      { question: 'How do the special attacks work?', answer: 'Each character has one special that costs a small amount of your own health. It is meant for a crowded screen, where a normal punch cannot reach every enemy at once.' },
      { question: 'Are there weapons in Streets of Rage?', answer: 'Yes. Pipes and knives lie around the stages and can be picked up and swung or thrown, though a weapon only lasts for a while before it is spent.' },
    ],
    tips: [
      'Throw a thug into the others instead of punching him, since the crowd is the real problem.',
      'Pick up the weapon whenever one appears, because a bare fist is a slow way to clear a screen.',
      'Save the special for the moment the screen is full, since it costs health to use.',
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
  'suma-flash-2006': {
    howToPlay: [
      'Aim the launcher with the mouse so it points at the part of the chain you want to hit.',
      'Click to fire the loaded ball into the chain and match three of the same colour.',
      'Watch the ball waiting in the launcher, since the next shot is decided by its colour.',
      'Use the slowing, reversing and exploding balls when the chain bunches near the end.',
    ],
    faq: [
      { question: 'Is Suma the same game as Zuma?', answer: 'No. Suma is a 2006 Flash puzzle game inspired by Zuma, with its own stages and its own launcher handling, rather than a port of the arcade original.' },
      { question: 'What do the special balls do?', answer: 'One slows the chain down, one reverses its direction, and one explodes and clears the marbles around it, so a group of the same colour can be taken in one go.' },
      { question: 'How do I lose a stage in Suma?', answer: 'The chain keeps moving towards the danger zone at the end of the track, and once marbles reach that zone the stage is over.' },
    ],
    tips: [
      'Fire into the middle of a group of three, because the pull-back can set off a second match.',
      'Save the slowing ball for the moment when the chain is close to the danger zone.',
      'Shoot the pair of same-coloured marbles at the head of the chain to thin it out.',
    ],
  },
  'sunset-riders-arcade': {
    howToPlay: [
      'Move right through the stage, shooting outlaws as they appear on screen.',
      'Jump over incoming fire and any obstacle blocking the dusty ground.',
      'Collect gold dropped by defeated enemies and pick up weapon upgrades.',
      'Get to know the stage leader and never stop walking while the fight runs.',
    ],
    faq: [
      { question: 'How many players can play?', answer: 'The arcade original supports up to four players working together on one cabinet, so what you get here rests on the browser build you are given.' },
      { question: 'Is anything in this game decided by luck?', answer: 'No. There is no money, no wager and no random payout; every point is earned by shooting the right enemy before it shoots you.' },
      { question: 'What do the pickups do?', answer: 'They upgrade your gun, either into something that fires faster or into a shotgun with more punch, and both make the later stages far easier to clear.' },
    ],
    tips: [
      'Keep moving; the timer will not wait for you to finish a fight.',
      'Aim at the enemies that throw projectiles before the ones that walk.',
      'Take the gold drops when they appear, since they add up over a stage.',
    ],
  },
  'super-burnout-jaguar-1994': {
    howToPlay: [
      'Hold the accelerate button from the start to keep the throttle open down the straight.',
      'Lean into corners with the direction control to hold your line through the bend.',
      'Save turbo for the stretches where the road opens up.',
      'Cross the finish line ahead of the other riders to take the race.',
    ],
    faq: [
      { question: 'Is there any wager or random element in the races?', answer: 'No. Every result comes from your own throttle work, your line through the corners and the moments you choose to spend the turbo.' },
      { question: 'How many tracks are there?', answer: 'There are several tracks to race through, and the catalogue record does not spell out an exact count for them.' },
      { question: 'How does the turbo work?', answer: 'It gives you a short burst of extra speed, and the charge is limited, so spending it early leaves you slow later in the race.' },
    ],
    tips: [
      'Set the bike up straight before a corner so you can lean early.',
      'Do not tap the turbo on every straight, save it for one long pass.',
      'Brake slightly before tight bends instead of carrying full speed in.',
    ],
  },
  'super-contra-nes-1988': {
    howToPlay: [
      'Move with the D-pad, jump to clear gaps, and shoot in the direction you are facing.',
      'Open the floating capsules to pick up the Spread Gun and the Laser.',
      'Push up the screen in the pseudo-3D stages and dodge what fires from the foreground.',
      'Reach the end of each of the eight stages and take down the boss waiting there.',
    ],
    faq: [
      { question: 'How is Super Contra different from Contra?', answer: 'Contra was built from side-scrolling and vertical scrolling stages. Super Contra adds pseudo-3D sections where you move into the screen, and it also brings in more enemy types.' },
      { question: 'What is the difference between the Spread Gun and the Laser?', answer: 'The Spread Gun fires in five directions at once and covers a crowd. The Laser is a narrow beam that hits harder along one line, which suits a corridor or a boss.' },
      { question: 'Is this the arcade Super Contra or the Famicom version?', answer: 'It is the Famicom release of the 1988 game, the one sold in Japan as Super C, with a stage layout of its own rather than a straight copy of the arcade board.' },
    ],
    tips: [
      'Keep jumping as you shoot, since many soldiers fire along the floor of the walkway.',
      'Take the Spread Gun early, because the groups of soldiers grow as the stages go on.',
      'Watch the boss pattern for a full round before you commit a life to it.',
    ],
  },
  'super-double-dragon-snes-1992': {
    howToPlay: [
      'Choose Billy or Jimmy Lee, and take the fight from left to right through each street.',
      'Hold the L or R button to block an attack instead of losing health.',
      'Chain punches and kicks, and add a jump attack to knock a crowd down.',
      'Pick up the knives and the bats that fall from the gang members you defeat.',
    ],
    faq: [
      { question: 'What does the block button do?', answer: 'It stops a blow that would otherwise land, so you can block a combination and answer with a counter once the enemy has finished it.' },
      { question: 'Which two brothers do you pick?', answer: 'Billy and Jimmy Lee, the two brothers from the series. They have their own strengths and their own special moves.' },
      { question: 'Can two people play Super Double Dragon?', answer: 'Yes, two players can share the screen, each taking one brother and working through the same stages at the same time.' },
    ],
    tips: [
      'Block the first hit of a combination, then counter while the enemy is still recovering.',
      'Save the super move for a crowded stage rather than for a single enemy.',
      'Use the knife when you are surrounded, since it reaches further than a punch.',
    ],
  },
  'super-fighters-99-gbc-1999': {
    howToPlay: [
      'Choose a fighter from the roster and read their stat bars before you commit to a fight.',
      'Learn the special move input for that character; it triggers from a motion plus a button.',
      'Drain the opponent\'s health bar, or take the round on points when the timer expires.',
      'Work through the single-player ladder one opponent at a time to unlock the next.',
    ],
    faq: [
      { question: 'Was this put out by the rights holders?', answer: 'Not at all. It is an unlicensed fan release assembled from characters owned by other companies and sold without permission from any of them.' },
      { question: 'How is a winner decided?', answer: 'Purely by what happens in the ring. Health bars drain with each landed hit and the round goes to whoever is still standing, so luck plays no part.' },
      { question: 'Can two players fight?', answer: 'The single-player ladder is the main mode. Whether the browser build carries a versus mode depends on the player you use.' },
    ],
    tips: [
      'Memorise one combo per character rather than all of them; a single reliable move wins rounds.',
      'Keep the round timer in mind; points can carry you a match you were losing on health.',
      'Expect rough edges, since an unlicensed release rarely carries the polish of the games it borrows from.',
    ],
  },
  'super-mario-3d-world-64-n64-2017': {
    howToPlay: [
      'Choose a character on the file select or act select screen with the D-pad.',
      'Use that character\'s own jump and special move to reach the stars in each course.',
      'Jump into the paintings inside the castle to open the course you want to play.',
      'Switch characters when a course resists you, since each one reaches differently.',
    ],
    faq: [
      { question: 'Is Super Mario 3D World 64 an official Nintendo game?', answer: 'No. It is a modification of Super Mario 64 built by Kaze Emanuar in 2017, so the browser build runs a community hack rather than a retail release.' },
      { question: 'How many characters can I play?', answer: 'Five, and each one has its own skills and its own voice, so the same course plays differently depending on who is selected.' },
      { question: 'What does each character bring?', answer: 'Mario spins through the air, Luigi jumps higher than the rest but is slippery, Toad is quick but weak at vertical leaps, and Peach floats briefly.' },
    ],
    tips: [
      'Try a second character on the first course, because their reach differs a lot.',
      'Read the voice lines, since the cast talks to each other during a course.',
      'Use the spin jump on the wide gaps and the float for the narrow ledges.',
    ],
  },
  'super-mario-64-n64-1996': {
    howToPlay: [
      'Move Mario around the castle grounds and step into a painting to enter a course.',
      'Finish the task in each course, such as beating a boss or winning a race.',
      'Bring the Power Stars back to the castle, since the count opens the next door.',
      'Learn the long jump and the wall jump, because both open routes to hidden stars.',
    ],
    faq: [
      { question: 'How do I open the locked doors in the castle?', answer: 'Each door asks for a certain number of Power Stars, and some also require a specific star to be found first, so the courses have to be cleared in a rough order.' },
      { question: 'What do the stars in each course ask for?', answer: 'They differ from course to course: some are a boss fight, some a race against a clock, some a timed coin hunt, and some a hidden spot that has to be found.' },
      { question: 'Where does Bowser appear in Super Mario 64?', answer: 'He waits at the top of the castle, and the path to him opens only after enough Power Stars have been collected across the whole castle.' },
    ],
    tips: [
      'Collect the stars in the easier courses first, because the count is what unlocks the rest.',
      'Look for the ground pound and the wall jump, since many stars sit above a ledge.',
      'Check the paintings in the halls, since a course can be missed for a long time.',
    ],
  },
  'super-mario-advance-gba-2001': {
    howToPlay: [
      'Pick Mario, Luigi, Toad or Princess Peach before the stage starts.',
      'Pull a vegetable or an object out of the ground to pick it up.',
      'Throw what you are carrying at an enemy, since most of them cannot be stomped.',
      'Use the turnip or the fire flower on the boss at the end of the stage.',
    ],
    faq: [
      { question: 'Which Super Mario game is this a remake of?', answer: 'It is the Game Boy Advance remake of Super Mario Bros. 2, the NES game where Mario pulls things out of the ground and throws them instead of jumping on enemies.' },
      { question: 'Do the four characters play the same stages differently?', answer: 'Yes, in the sense that each of them can lift a different set of objects, so what a level expects you to carry depends on who you chose.' },
      { question: 'What can you throw at the enemies?', answer: 'Vegetables and other objects found in the ground, among them turnips, fire flowers and berries, and some of them do more than a plain hit.' },
    ],
    tips: [
      'Try the turnip on a group of enemies, because it falls on them from above.',
      'Pick up a mushroom early, since it makes your character large enough to carry more.',
      'Lose a life on purpose when you are stuck, so the stage restarts with full health.',
    ],
  },
  'super-mario-bros-3-nes-1988': {
    howToPlay: [
      'Move Mario with the D-pad, run with the button held down, and jump over the enemies.',
      'Break the blocks for coins and for the power-ups that are hidden inside them.',
      'Use the Super Leaf to fly over the parts of a stage that cannot be walked.',
      'Beat the Koopaling in the fortress or the airship at the end of each world.',
    ],
    faq: [
      { question: 'How many worlds are in Super Mario Bros 3?', answer: 'Eight, and the last of them is where Bowser holds the princess. Each of the others closes with a Koopaling waiting in a fortress or an airship.' },
      { question: 'What does the Super Leaf do?', answer: 'It turns Mario into a raccoon with a tail, which lets him fly and reach the secret areas that a plain jump cannot.' },
      { question: 'What are the Toad Houses for?', answer: 'They are the mushroom shops that sit between the stages, and they sell the item that the stage you have just finished did not give you.' },
    ],
    tips: [
      'Spend the coins on extra lives before you reach the later worlds.',
      'Carry the Super Leaf into a stage, since flight opens the high routes.',
      'Look for the Frog Suit in the water stages, where jumps alone are not enough.',
    ],
  },
  'super-mario-bros-crossover-flash-2010': {
    howToPlay: [
      'Choose a hero from the roster at the start of a level and again after losing a life.',
      'Run and jump through the stages with the movement of the character you picked.',
      'Use the hero\'s own weapon, such as Link\'s sword or Samus\'s arm cannon.',
      'Reach the flagpole at the end of the level to finish the stage.',
    ],
    faq: [
      { question: 'Is this an official Nintendo game?', answer: 'No. It is a fan-made crossover built in 2010 with Adobe Flash, so the roster, the stages and the music are a community production rather than a Nintendo release.' },
      { question: 'Which characters can I play?', answer: 'Mario, Link, Mega Man, Samus, Simon Belmont and Bill Rizer, each with the abilities and the physics of his own NES game.' },
      { question: 'Do the levels follow the original Super Mario Bros.?', answer: 'They are a recreation of the original stages, which means the layout stays familiar even when the hero running through it is not.' },
    ],
    tips: [
      'Learn the jumps of the hero you pick, since the physics are not the same for all.',
      'Use the character ability for the wide gaps, because a plain jump is short.',
      'Swap heroes after a life is lost, when a stage is not going your way.',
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
  'super-mario-world-snes-1990': {
    howToPlay: [
      'Pick Mario or Luigi, then start from the map and choose a level of Dinosaur Land.',
      'Jump on Goombas and Koopa Troopas, and let Yoshi eat the enemies you reach first.',
      'Hold the run button and glide with the cape feather to reach the high ledges.',
      'Look for keyholes and secret exits, since they open the stages you cannot reach normally.',
    ],
    faq: [
      { question: 'What does Yoshi do that Mario cannot?', answer: 'Yoshi swallows enemies whole, and a coloured shell he eats gives him a special move of its own, such as breathing fire or kicking the shell forward.' },
      { question: 'What is the cape feather for?', answer: 'It lets you glide across wide gaps and spin through enemies, and several of the hidden rooms in the game can only be entered that way.' },
      { question: 'How do you reach Star Road?', answer: 'Collect the hidden key coins in the levels and carry them to the keyholes, which open the door to the secret world of tougher stages.' },
    ],
    tips: [
      'Ride Yoshi over a group of enemies instead of jumping on them one by one.',
      'Check the map for the stages you have not cleared, because Star Road hides behind them.',
      'Hold on to the mushroom for the castle stages, where the floors are full of spikes.',
    ],
  },
  'super-puzzle-fighter-ii-turbo-arcade-1996': {
    howToPlay: [
      'Move and rotate the falling pair, then drop it into the well on your side.',
      'Set three matching gems or more in a row to sweep them away.',
      'Send crash gems in to break a whole group and push junk at your opponent.',
      'Keep your own stack low, because a full screen ends the round against you.',
    ],
    faq: [
      { question: 'How do you actually win a round?', answer: 'Your opponent loses when their side fills up and no piece can be dropped. Sending them large heaps of leftover gems is the fastest route there.' },
      { question: 'Is the result decided by chance?', answer: 'No. Nothing is drawn at random and there is no wager; the round goes to whoever reads the board and places their pieces better.' },
      { question: 'Which characters can I pick?', answer: 'The roster comes from Street Fighter and Darkstalkers, and each fighter brings their own special moves into the puzzle.' },
    ],
    tips: [
      'Stack big groups before using a crash gem, since larger clears send more junk.',
      'Leave yourself space at the top or your next pair will not fit.',
      'Watch your opponent\'s board; a full side there wins the round for you.',
    ],
  },
  'super-robot-taisen-compact-2-wsc-2000': {
    howToPlay: [
      'Open a battle by checking which enemy units sit on high ground and how their range reaches you.',
      'Spend your turn moving a mecha into firing position instead of trading hits from where it started.',
      'Use terrain and unit support: a protected square and a covering ally both cut incoming damage.',
      'After the fight, spend the rewards on the machine you plan to field rather than spreading them thin.',
    ],
    faq: [
      { question: 'How are the battles decided?', answer: 'Every exchange is turn-based. You order a unit to attack, move or defend, and the game resolves the numbers from both sides\' stats and the ground the units stand on.' },
      { question: 'Can you swap mecha as the campaign goes on?', answer: 'The roster changes as the story advances, and your pilots carry different machines with different strengths, so the best unit in one arc may be wrong in the next.' },
      { question: 'Do the battles come with a story?', answer: 'Short scenes between battles push the plot along and introduce pilots and rival machines that later appear on the battlefield.' },
    ],
    tips: [
      'Check enemy range before you commit, because some mecha hit across half the map.',
      'Bank experience for one machine rather than spreading it across the whole roster.',
      'Attack into cover when a rival unit is blocked in, since the terrain bonus decides ties.',
    ],
  },
  'super-robot-taisen-compact-3-wsc-2001': {
    howToPlay: [
      'Read the map before committing, since the range of enemy units decides which squares are safe to occupy.',
      'Bring a unit that can survive the first exchange, then improve its armour before chasing damage.',
      'Use the story conversations to pick up new pilots, because a fresh machine can unlock a different battle plan.',
      'Turn a losing position by attacking from high ground, where the terrain bonus favours your machine.',
    ],
    faq: [
      { question: 'How is this different from the earlier robot-battler entry?', answer: 'The roster is larger, the campaign runs longer, and the story between battles plays a bigger part in deciding which pilots join your side.' },
      { question: 'Do the fights happen in real time?', answer: 'Combat is turn-based on a grid, so you can think through your orders before anything moves and there is no penalty for pausing.' },
      { question: 'What happens after a battle is won?', answer: 'You return to the story, take part in conversations, and are given the chance to develop the machines and pilots you picked up along the way.' },
    ],
    tips: [
      'Give a new pilot one good machine before splitting resources across the whole roster.',
      'Check elevation and cover before you move, because the ground bonus can flip a close match.',
      'Save a strong unit for the closing battles, since later enemies arrive in tougher combinations.',
    ],
  },
  'super-street-fighter-ii-arcade-1993': {
    howToPlay: [
      'Choose a fighter and learn their special motion, such as a quarter-circle forward for a Hadoken.',
      'Open with light pokes and low kicks to test how your opponent defends.',
      'Throw projectiles to hold space, and use anti-air moves to punish a jumping attack.',
      'Block high, then take the round with combos once their health bar is nearly empty.',
    ],
    faq: [
      { question: 'How many rounds do I need to win?', answer: 'Two rounds out of three, with each round ending when one vitality bar empties or the timer runs out.' },
      { question: 'Which buttons do I need?', answer: 'Six in total, three punch strengths and three kick strengths, so you can pick a fast weak option or a slow strong one.' },
      { question: 'Can two people play?', answer: 'Yes, it is built as a head-to-head versus game for two players, one against the other on the same cabinet.' },
    ],
    tips: [
      'Test the block with a light kick before you commit to anything heavy.',
      'Hold the space with projectiles rather than walking into a corner.',
      'Save your heavy attacks for when your opponent is already blocking high.',
    ],
  },
  'sword-and-sandals-2-flash-2002': {
    howToPlay: [
      'Create a gladiator and put your points into strength, accuracy and agility before the first fight.',
      'On your turn, choose a plain attack, a special move or a guard, and watch the energy bar.',
      'Spend the gold you win on weapons and armour in the shop between opponents.',
      'Keep some energy in reserve, since a fighter with an empty bar has nothing left to defend with.',
    ],
    faq: [
      { question: 'Is Sword and Sandals 2 a browser game?', answer: 'That is right. Oliver Joyce wrote it in Flash for the browser, so the version on this site runs without a cartridge, a console or an install.' },
      { question: 'How do the attributes change the fights?', answer: 'Strength raises the damage you deal, accuracy changes how often you hit, and agility changes how often the opponent misses you.' },
      { question: 'What is the energy bar for?', answer: 'The special moves cost energy, so a fighter that spends it on every attack has nothing left to defend with when the opponent answers back.' },
    ],
    tips: [
      'Spread the first points across all three attributes instead of pouring them into strength.',
      'Guard on the turn after a heavy hit, since a special move costs more energy than a plain swing.',
      'Buy the weapon before the armour when the gold is short, because it changes the damage most.',
    ],
  },
  'tails-adventures-gg-1995': {
    howToPlay: [
      'Fly over wide gaps and long drops, since the ground under you is not always safe.',
      'Spin your tails into an enemy to break it quickly without spending anything.',
      'Sweep through each area for items that open up new moves and shortcuts.',
      'Save a good hit for the machine that waits at the end of the area.',
    ],
    faq: [
      { question: 'What can the fox protagonist do that others cannot?', answer: 'He is the only one who can fly, and he attacks by spinning his two tails into enemies instead of throwing punches.' },
      { question: 'Are the areas long?', answer: 'Somewhat. A marker partway through each area saves your progress, so a hard section does not cost you the whole run.' },
      { question: 'Is there a story about the island?', answer: 'Yes. An armed force of mechanical birds has taken over the island, and each area ends with one of their machines.' },
    ],
    tips: [
      'Air jumps are free; use them to skip whole stretches of ground enemies.',
      'Take the flight route over the walk route whenever a gap looks manageable.',
      'Keep moving between the marker and the end, since the enemy mix grows.',
    ],
  },
  'tamaweb-html5-2026': {
    howToPlay: [
      'Feed your pet the food it asks for, then check what it wants next.',
      'Use the bath and the toilet options to keep the care rating up through the day.',
      'Play the mini-games and cook a meal with the camera to raise its happiness.',
      'Visit the hub to meet other players\' pets and collect likes for your own.',
    ],
    faq: [
      { question: 'Is Tamaweb based on the Tamagotchi?', answer: 'It is inspired by the modern Tamagotchi devices and keeps the same idea of a small creature whose wants have to be answered, but it runs in a browser.' },
      { question: 'How many characters can the pet become?', answer: 'More than 300 are in the game, and the stage your pet grows into depends on how it is fed, cleaned and played with over the days.' },
      { question: 'Does Tamaweb need a connection to play?', answer: 'The care part works on its own. The hubchi hub, where you meet other players\' pets and go on dates, is the part that needs the network.' },
    ],
    tips: [
      'Answer the specific wants first, since a fulfilled want is what the care rating counts.',
      'Cook a meal with the camera early in the day, while the light is good enough for it.',
      'Look at the room at night, since the lighting and the weather change as the cycle turns.',
    ],
  },
  'teenage-mutant-ninja-turtles-shredder-s-re-revenge-genesis-1993': {
    howToPlay: [
      'Pick a turtle whose strengths suit you, then learn the reach of their basic attacks.',
      'Chain light and heavy attacks to juggle Foot Clan goons, jumping to hit enemies in the air.',
      'Roll out of trouble when a group closes in, and let the special meter fill.',
      'Save charged supers for bosses and for moments when the screen is packed with enemies.',
    ],
    faq: [
      { question: 'Which turtle suits me best?', answer: 'Donatello\'s long reach lets him hit from outside a crowd, while Michelangelo\'s speed suits players who like to dart in and out of trouble.' },
      { question: 'Can you play with a friend?', answer: 'The game\'s own manual mentions playing together, so look through the menus in your browser build to see how many players are offered.' },
      { question: 'Are there super moves?', answer: 'Yes, and they are charged rather than triggered instantly, so you hold the input to build the attack before releasing it.' },
    ],
    tips: [
      'Practise the dodge roll early; it is the difference between a clean stage and a restart.',
      'Trade a sliver of health for a special attack only when surrounded.',
      'Watch for enemy tells instead of swinging at random, especially before a boss.',
    ],
  },
  'teenage-mutant-ninja-turtles-tournament-fighters-nes-1993': {
    howToPlay: [
      'Pick Leonardo, Raphael, Michelangelo or Donatello, and learn the specials of that one first.',
      'Read the movement of the opponent and block the attacks you cannot answer.',
      'Spend the super meter on a finishing move when the opponent is one hit from losing.',
      'Keep the opponent away from the corner, since a cornered fighter has nowhere to retreat to.',
    ],
    faq: [
      { question: 'What is different from the earlier Konami TMNT arcade games?', answer: 'Those let you change into another turtle as you lost health. Here the fighter stays as it was picked, and the game is a straight fight.' },
      { question: 'Who is on the roster?', answer: 'The four turtles fight Shredder and the Foot Clan, and allies such as April O\'Neil and Casey Jones are playable on their own terms.' },
      { question: 'How long does a round last?', answer: 'Each round runs against a clock, so when the time is up the fighter with more health wins, and the round count decides the match.' },
    ],
    tips: [
      'Pick a turtle whose reach suits you and stay with it rather than trying all four.',
      'Block the low sweeps rather than trying to jump over them.',
      'Save the super for the last round of the match, when the damage is needed most.',
    ],
  },
  'teenage-mutant-ninja-turtles-turtles-in-time-arcade-1990': {
    howToPlay: [
      'Choose one of the four turtles, then work through each wave before advancing to the next area.',
      'Jump and attack from above so enemies cannot block, and watch for the stun you can grab.',
      'Grab a stunned enemy and throw it, which clears space without spending your own health.',
      'In four-player games, stay around the centre of the frame and cover each other\'s side.',
    ],
    faq: [
      { question: 'How many players can join a game?', answer: 'Up to four at once, with each player taking one turtle on the shared screen.' },
      { question: 'What is the best way to deal with a crowd?', answer: 'Throw stunned enemies to make room, rather than standing and trading punches with several at once.' },
      { question: 'Do the stages change from one area to the next?', answer: 'They do. Each area has its own theme and set pieces, from jungle ruins to ships and futuristic streets.' },
    ],
    tips: [
      'Keep off the screen edge, where enemies can pin you and cut off your escape.',
      'Save health pickups for the boss, since the screens ahead will not give you more.',
      'Jump attacks cost no health and work where a ground punch would be blocked.',
    ],
  },
  'tekken-3-ps1-1997': {
    howToPlay: [
      'Walk the opponent to the wall, where a jump-in is hard to defend against.',
      'Sidestep away from a punch, then counter while they are still recovering.',
      'Use a launcher to send them into the air and follow it with a combo.',
      'Throw from close range when the guard is holding, since a throw beats a block.',
    ],
    faq: [
      { question: 'What is new in Tekken 3?', answer: 'Sidestepping. Every character can slip sideways out of an attack, and that movement is what creates the openings a combo needs.' },
      { question: 'How do you beat a blocking opponent?', answer: 'Break the guard with a throw or a low kick, then take the free hits while the opponent is still blocking.' },
      { question: 'Does Tekken 3 have a super meter?', answer: 'Not one meter for everyone. Some fighters get stronger as their health drops, and others have no meter at all, so the movelist is worth reading.' },
    ],
    tips: [
      'Sidestep the low kick, since it is harder to block than it looks.',
      'Learn one launcher and one follow-up for each character you use.',
      'Throw at the corner, where the opponent has no room to back off.',
    ],
  },
  'tempest-2000-jaguar-1994': {
    howToPlay: [
      'Move the Blaster along the rim of the web with the stick.',
      'Fire down the lanes to destroy enemies crawling toward you.',
      'Save the Superzapper jump for enemies you cannot shoot down.',
      'Grab power-ups as they appear to gain rapid fire or a screen bomb.',
    ],
    faq: [
      { question: 'Is this an arcade original or a remake?', answer: 'It is Llamasoft\'s 1994 remake of the 1981 arcade tube shooter, rebuilt with new visuals and sound for the Jaguar.' },
      { question: 'What does the Superzapper do?', answer: 'It makes your Blaster jump over an enemy in the lane, which is the answer to foes that survive ordinary shots.' },
      { question: 'How do I get past the tougher enemies?', answer: 'Some of them take several hits, so keep firing until they break, or use the jump or a bomb power-up instead.' },
    ],
    tips: [
      'Work the rim methodically so that no lane is left unshot.',
      'Save the bomb power-up for a wave that is going badly.',
      'Watch the spawn points and pre-aim at the next lane.',
    ],
  },
  'tennis-no-oji-sama-genius-boys-academy-gba-2002': {
    howToPlay: [
      'Choose a member of the academy roster and check which of their techniques you have unlocked.',
      'Return the ball inside the court lines, aiming for the corners to leave your opponent no room.',
      'Work through each tournament round, saving the special technique for the points that decide it.',
      'Read your opponent\'s position early in the rally and move before the shot arrives.',
    ],
    faq: [
      { question: 'Is this a realistic tennis sim?', answer: 'Not really. It is a character game built on anime logic, where signature techniques and rivalries matter as much as shot placement.' },
      { question: 'How do the special moves work?', answer: 'They are triggered during a rally by pressing the technique command at the right moment, and they carry risk as well as reward.' },
      { question: 'Can two people play?', answer: 'The game does not spell out how many players it supports, so check the match options in your browser build for a second player.' },
    ],
    tips: [
      'Aim for the corners; placement wins points faster than power in most matches.',
      'Practise the timing of the technique command, since mistimed specials cost rallies.',
      'Watch where your opponent drifts before you choose the direction of your shot.',
    ],
  },
  'terranigma-snes': {
    howToPlay: [
      'Explore the overworld, enter each dungeon and defeat the guardian guarding the way onward.',
      'Thrust to attack, cast magic when enemies bunch up, and roll out of a hit before it lands.',
      'Study the puzzles in each area; the scenery often hides the switch or lever you need.',
      'Spend money in town on healing and a stronger weapon before you take on a boss.',
    ],
    faq: [
      { question: 'Is this a menu-heavy RPG?', answer: 'It is an action role-playing game, so exploration and real-time fighting carry more weight than stat building on a menu.' },
      { question: 'What happens as I play?', answer: 'Each area you clear changes the world around you, and the narrative of a dead Earth being restored carries the story forward.' },
      { question: 'Is it hard for a beginner?', answer: 'The early dungeons are forgiving, so learn the dodge-roll first and pick up healing items before the enemy groups get large.' },
    ],
    tips: [
      'Learn the dodge-roll early; it turns most enemy patterns into harmless-looking swings.',
      'Keep healing items for the back half of a dungeon rather than the front.',
      'Read the walls of each chamber; many puzzles hide in plain sight.',
    ],
  },
  'the-king-of-fighters-95-arcade-1995': {
    howToPlay: [
      'Choose three fighters and set the order they will enter in before the match starts.',
      'Guard a standing strike by holding the stick back, and roll under a projectile.',
      'Cancel a normal attack into a special to build the combo and fill the gauge.',
      'Hold the Desperation Move for a round that is going against you.',
    ],
    faq: [
      { question: 'Which characters are new in The King of Fighters \'95?', answer: 'Iori Yagami, who uses purple flame, and Hwoarang, who fights from a taegeuk stance that switches the way his attacks come out.' },
      { question: 'How does the team fight work?', answer: 'Three fighters from each side, one at a time. A fighter who loses is out of the match, so the third one inherits whatever the first two left behind.' },
      { question: 'What does the power gauge do?', answer: 'It fills as hits land on either side and pays for the super moves, including the Desperation Move that clears the screen.' },
    ],
    tips: [
      'Set the team order on the select screen, since it decides who inherits the pressure.',
      'Roll under the fireballs, because a standing guard will not stop them.',
      'Save the Desperation Move for the last fighter of the team.',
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
  'the-king-of-fighters-99-arcade-1999': {
    howToPlay: [
      'Pick three main fighters and a striker, then set the order they will appear in.',
      'Call the striker for a quick attack when a combo needs to be extended.',
      'Call the striker when you are being pressured, since it can push the opponent away.',
      'Guard the low attacks by holding down and back, and use the gauge for a super.',
    ],
    faq: [
      { question: 'What is a striker?', answer: 'A fourth character on the team screen who does not fight one on one. You call it in for a single attack, or to interrupt an opponent who is pressuring your fighter.' },
      { question: 'Who is K\'?', answer: 'The new fighter introduced in \'99, standing at the front of the NESTS story and built for fast movement rather than for staying put.' },
      { question: 'How many characters are in a match?', answer: 'Each side sends in three fighters who meet one opponent at a time. The striker only steps in for a moment and never takes a turn of its own.' },
    ],
    tips: [
      'Call the striker to extend a combo, since it lands while the opponent is still falling.',
      'Keep the striker for defence when the opponent starts a long string of hits.',
      'Watch who the striker belongs to, since a defeated fighter takes the helper down as well.',
    ],
  },
  'the-king-of-fighters-kyo-ps1-1998': {
    howToPlay: [
      'Walk the world map and talk to the fighters, since the answers you give decide who joins you.',
      'Enter a battle and pick a command, then choose the special move that answers the enemy\'s plan.',
      'Fill the power gauge during the fight and spend it on a desperation move when health is low.',
      'Watch the health of all three team members, because a bad round carries into the next.',
    ],
    faq: [
      { question: 'Is this a fighting game?', answer: 'Not in the usual sense. The battles are turn-based and grid-based, with commands chosen one after another, while the rest of the game is an adventure.' },
      { question: 'How do you recruit the team?', answer: 'Through the conversations on the map. The choices you make in those talks influence who agrees to fight beside Kyo in the tournament.' },
      { question: 'What is the power gauge for?', answer: 'It fills as the rounds go by and pays for the desperation moves, which are the strongest attacks the characters have.' },
    ],
    tips: [
      'Talk to everyone on the map before the tournament, since the team decides the later rounds.',
      'Choose the move that answers the enemy\'s plan rather than the one that looks strongest.',
      'Watch the whole team\'s health, not only Kyo\'s, before you spend the gauge.',
    ],
  },
  'the-last-blade-2-arcade': {
    howToPlay: [
      'Pick one of fifteen fighters and learn how their weapon changes the range of their attacks.',
      'Move in with the directional inputs, then combine them with an attack button for a special.',
      'Parry a blow at the last moment to turn an incoming hit into a counter.',
      'Save EX specials for the moments when a round is already going your way.',
    ],
    faq: [
      { question: 'How many characters can I fight as?', answer: 'Fifteen in total, split between returning names and newcomers, with each one carrying its own strengths and weaknesses.' },
      { question: 'What does EX mode do?', answer: 'It blends speed and power, giving you a faster, harder-hitting variant of the moveset at the cost of some reach.' },
      { question: 'Can two people fight?', answer: 'Yes, it is a head-to-head versus game built for two players sharing the same cabinet.' },
    ],
    tips: [
      'Learn the parry timing before you memorise any special move inputs.',
      'Keep to the reach your weapon gives you; stepping in too close loses rounds.',
      'Watch the darker stage lighting for cues, and hold EX moves back for finishing.',
    ],
  },
  'the-last-door-flash': {
    howToPlay: [
      'Click on anything that looks significant; the world reacts to objects you have not examined.',
      'Pick up an item when you find one, then try it against doors, locks and other objects.',
      'Combine clues from different rooms, since a single page of notes rarely solves a puzzle alone.',
      'Read the environment for hidden passages rather than assuming every corridor ends in a door.',
    ],
    faq: [
      { question: 'Is there any action in this game?', answer: 'No fighting and no jumping; the game is built entirely on looking, collecting and combining items with the world around you.' },
      { question: 'Can I get stuck?', answer: 'There is no timer and no death, so try a different room when a puzzle stops making sense and come back to it later.' },
      { question: 'How long does it take to finish?', answer: 'Expect a slow burn, since the pleasure is in the atmosphere and the gradual uncovering of the story rather than in pace.' },
    ],
    tips: [
      'Examine everything, even the scenery; clickable details hide in plain sight.',
      'Read any note fully before you move on, as puzzle answers sit in the wording.',
      'Combine two items in your inventory to open paths you cannot force open.',
    ],
  },
  'the-legend-of-the-condor-heroes-ps1-2000': {
    howToPlay: [
      'Read the opponent\'s stance and pick the attack family that counters it, since that decides the damage.',
      'Gather internal energy during a fight and spend it on the stronger techniques you have learned.',
      'Talk to the people in each town, because masters, items and the next chapter of the story are found there.',
      'Carry remedies into the harder encounters, since a lost battle can empty your stock of healing items.',
    ],
    faq: [
      { question: 'How do the battles work in The Legend of the Condor Heroes?', answer: 'They are fought in turns, and every technique belongs to a family that counters another. Reading the stance the enemy has taken and choosing the right attack is worth more than striking at random.' },
      { question: 'Can Guo Jing learn new martial arts along the way?', answer: 'He can. Masters met in the towns and on the road teach further techniques, and the stronger ones draw on your internal energy when you use them.' },
      { question: 'Does the browser version need an install?', answer: 'Nothing has to be installed. The page runs the 2000 PlayStation release in an embedded player, so the game opens in the page itself without a download.' },
    ],
    tips: [
      'Watch the opponent\'s stance before you commit, because the counter is worth more than the extra damage.',
      'Hold your internal energy for a boss rather than spending it on the first opponents of the fight.',
      'Take a technique from every master you meet, since the story keeps the useful ones for the later duels.',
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
  'the-legend-of-zelda-ocarina-of-time-n64-1998': {
    howToPlay: [
      'Explore the fields and the villages, and talk to the people who point you towards the next goal.',
      'Find the item hidden in each dungeon, since the puzzle and the boss both answer to it.',
      'Play the songs on the ocarina to open doors, raise the sun or cross the water.',
      'Grow Link from a child into an adult, because the second half opens only after the sword is set.',
    ],
    faq: [
      { question: 'How does the change in Link\'s age affect the game?', answer: 'The story is played as a child and then as an adult. The Master Sword is what carries you from one to the other, and the map and the enemies change along with it.' },
      { question: 'What are the ocarina songs used for?', answer: 'They solve things the sword cannot, such as opening a locked door, waking the sun for a gate or carrying a Deku Baba across a gap of water.' },
      { question: 'Is the Nintendo 64 version playable in a browser?', answer: 'The page runs the 1998 Nintendo 64 release in an embedded player, so it opens inside the page and needs no install on your own machine.' },
    ],
    tips: [
      'Learn Saria\'s Song early, since it opens the way through the forest and the meadow.',
      'Lock on with the targeting button, which makes the sword land where you expect it to.',
      'Look at the map on every floor of a dungeon, because the stairs are easy to walk past.',
    ],
  },
  'the-legend-of-zelda-the-minish-cap-gba-2004': {
    howToPlay: [
      'Put on the Minish Cap when a path is too small for Link, and take the routes only the tiny size opens.',
      'Collect the elemental blades and carry them to the Picori Blade as you find them.',
      'Search each region for Kinstones and hand them to the characters who ask for them.',
      'Use the tool found in each dungeon on its puzzle and then on the boss waiting at the end.',
    ],
    faq: [
      { question: 'What does the Minish Cap change about the game?', answer: 'It shrinks Link to the size of the Picori, which opens passages under roots and lets him speak to the tiny people who live in Hyrule.' },
      { question: 'What are Kinstones used for?', answer: 'They are hidden stones you carry to characters. In exchange for the right one, a character opens a secret, hands over an item or passes on news of what has happened.' },
      { question: 'Which tools matter most in the dungeons?', answer: 'The Gust Jar empties sand and the Cane of Pacci puts out flames, and each dungeon adds a tool of its own for a puzzle the boss is built around.' },
    ],
    tips: [
      'Look down in every town, because the small paths hide Kinstones and other secrets.',
      'Come back to a character with a Kinstone whenever one asks, since the reward is often a shortcut.',
      'Keep the item you found in a dungeon, because the boss usually answers to that tool.',
    ],
  },
  'the-lion-king-genesis-1994': {
    howToPlay: [
      'Run and jump as the cub, using the weak roar to stun a hyena long enough to hit it.',
      'Collect the hidden bugs and bonus items scattered through each level for extra lives.',
      'Once Simba grows, use the pounce to clear enemies and the full roar to defeat them.',
      'Watch your footing around lava and spikes, especially in the graveyard stages.',
    ],
    faq: [
      { question: 'Does Simba change as the game goes on?', answer: 'Yes, he starts as a cub with a weak roar and gains a pounce attack and a full roar later on.' },
      { question: 'What are the bugs for?', answer: 'They are hidden collectibles that grant extra lives or continues when you gather enough of them in a level.' },
      { question: 'Is this the film brought to life?', answer: 'It is a platformer built on the film rather than a cutscene-heavy adaptation, with levels inspired by scenes from the story.' },
    ],
    tips: [
      'Check the skies and tree tops; most of the collectibles sit away from the path.',
      'Use the roar before you commit to a jump, so the enemy is stunned on arrival.',
      'Do not rush the graveyard levels, where the ground disappears between platforms.',
    ],
  },
  'the-lucky-dime-caper-starring-donald-duck-sms-1991': {
    howToPlay: [
      'Run right, jump over pits and low obstacles, and keep your momentum going.',
      'Grab coins, gems, and goods as you sweep through each stretch of the route.',
      'Watch the ground for traps and holes that cost you a life if you land wrong.',
      'Push on to the end of the route, since there is no checkpoint to restart from.',
    ],
    faq: [
      { question: 'What is the object of the chase?', answer: 'A famous coin belonging to a rich old duck has been stolen by masked thieves, and the player has to track it down.' },
      { question: 'Do I get to keep what I collect along the way?', answer: 'Yes. Coins, gems and other goods are picked up along the route and count toward the final score at the end of a run.' },
      { question: 'Is the route random?', answer: 'No. Every stretch of the journey is fixed, so once you know where the traps and gaps sit you can master them.' },
    ],
    tips: [
      'Collect a full row of coins before the clock counts down, since a clear row pays more.',
      'Watch where the ground changes colour; holes tend to sit right after a colour shift.',
      'Keep the jump arc short in crowded areas, or you will land on an enemy.',
    ],
  },
  'the-punisher-arcade-2005': {
    howToPlay: [
      'Pick Frank Castle or Nick Fury, then punch, kick and grapple your way down the scrolling street.',
      'Grab dropped weapons as you advance, since a machine gun clears a crowd faster than any punch.',
      'Jump over enemies and use aerial attacks to hit from an angle they cannot block.',
      'Throw a grenade when several thugs surround you and the screen becomes unreadable.',
    ],
    faq: [
      { question: 'Which characters can you play?', answer: 'Frank Castle, known as the Punisher, and Nick Fury, with a second player able to take the other.' },
      { question: 'Do weapons run out or break?', answer: 'Yes, ammunition is limited for the heavier guns, so pick them up when you actually need them.' },
      { question: 'Are the streets dangerous in other ways?', answer: 'Enemies attack from both sides, and the later stages add industrial and base areas with new hazards.' },
    ],
    tips: [
      'Move right before the crowd reaches you, since enemies also close in from behind.',
      'Save grenades for the moments when the screen fills, not for the first tough wave.',
      'Collect a weapon on each stage, so you are never fighting a boss with your fists.',
    ],
  },
  'tiny-toon-adventures-acme-all-stars-genesis-1994': {
    howToPlay: [
      'Pick a Tiny Toon, then work through the events one at a time and keep your score.',
      'Build speed on the D-pad before you press the action button in the running events.',
      'Hold a direction for power moves and learn each event\'s own combination of presses.',
      'Watch for visual cues, since the timing window tells you when to jump or strike.',
    ],
    faq: [
      { question: 'What kind of game is this?', answer: 'A sports party game with a cartoon roster, built around short Olympic-style events rather than a single long match.' },
      { question: 'Do the events use the same controls?', answer: 'No. Each event has its own requirement, from a simple timed press to alternating button taps or a held direction.' },
      { question: 'Can I play against someone?', answer: 'One player only, with some events putting you against computer-controlled rivals rather than a second person.' },
    ],
    tips: [
      'Practise each event separately; the rhythm changes completely from sprint to jump.',
      'Tap the buttons in rhythm during the alternating-button events to keep your speed.',
      'Bump your opponent where the rules allow it; it is cheaper than a clean run.',
    ],
  },
  'tiny-toon-adventures-busters-hidden-treasure-genesis-1993': {
    howToPlay: [
      'Run before you jump, since the speed turns into a higher leap over the gaps.',
      'Slide down a slope to knock out the enemies standing in the way.',
      'Gather carrots as you go, because a full basket calls in a helper for the stage.',
      'Search the scenery of each area, because the secrets hide behind it.',
    ],
    faq: [
      { question: 'Can I play as Babs as well as Buster?', answer: 'Both of them are playable. Babs Bunny moves differently from Buster, so each of the stages can be cleared with either of the two characters.' },
      { question: 'What does a full basket of carrots do?', answer: 'At fifty carrots you can call in a helper such as Gogo Dodo, who clears the enemies off the screen for a moment.' },
      { question: 'Who are the bosses in this game?', answer: 'They are friends of the toons who have been turned around, so each one has a pattern of moves you can watch and then punish.' },
    ],
    tips: [
      'Build up speed before a long jump, otherwise you land short of the ledge.',
      'Slide down a slope into a group of enemies rather than jumping on them one at a time.',
      'Search the walls of each stage, since that is where the secrets are put.',
    ],
  },
  'tmnt-return-of-the-shredder-genesis-1993': {
    howToPlay: [
      'Choose a turtle and try the basic attacks, since each one reaches and hits differently.',
      'Clear Foot Clan ranks with normal attacks and save the special move for when you are surrounded.',
      'Time your jumps across pits and gaps in the platforming stretches between fights.',
      'Watch how the stage leader moves, then hit it while it is still recovering.',
    ],
    faq: [
      { question: 'How does the special attack work?', answer: 'It takes a little of your own life, so it is best held back for crowds rather than used on every enemy.' },
      { question: 'Do the turtles play differently?', answer: 'Yes, each one has its own weapon and slightly different attack properties, so try more than one before settling.' },
      { question: 'Is it one player or two?', answer: 'A solo run, with the action spread across side-scrolling stages and a stage leader waiting at the finish.' },
    ],
    tips: [
      'Trade hits and keep moving; standing still in a crowd is how a life bar empties.',
      'Keep your health for the stage leader instead of using it on the last two goons.',
      'Practise the jumping sections, since a fall usually costs more than a hit.',
    ],
  },
  'tmnt-the-hyper-stone-heist-genesis-1992': {
    howToPlay: [
      'Choose a turtle and find out how far its attacks reach before you fight anything.',
      'Link normal attacks into combos and dash between targets to keep the group off you.',
      'Jump into airborne enemies, and save the health-draining special for a surrounded moment.',
      'Grab pizza and health supplies as you travel, since the later stages do not forgive a thin bar.',
    ],
    faq: [
      { question: 'How many stages are there?', answer: 'Six in total, and each one closes with a leader that must fall before the next area opens up.' },
      { question: 'Why avoid the special attack?', answer: 'Because it costs health to use, so firing it off early leaves you weak for whatever comes next.' },
      { question: 'Do the turtles differ much?', answer: 'Each one has a different weapon and a different special attack, which changes both the reach and the timing of your fighting.' },
    ],
    tips: [
      'Use hit-and-run tactics early on instead of standing and trading blows.',
      'Keep the health bar in mind before every special; bosses punish a low one.',
      'Learn the boss patterns before the sixth stage rather than during it.',
    ],
  },
  'tmnt-tournament-fighters-genesis-1993': {
    howToPlay: [
      'Pick a fighter and work out the special motion that triggers their strongest move.',
      'Open with safe pokes and keep your distance until you have read your opponent\'s habits.',
      'Chain normal attacks into a special once you know the range it covers.',
      'Hold the super move until a round hangs in the balance, then spend the meter.',
    ],
    faq: [
      { question: 'How is a match won?', answer: 'By depleting your opponent\'s life bar before they deplete yours, with each round won on a best-of-three basis.' },
      { question: 'Is there a comeback move?', answer: 'Yes. A super meter fills as you deal and receive damage, and once it is charged you can unleash a super for heavy damage.' },
      { question: 'Can two people play this?', answer: 'One player only, so see whether the build you are given offers a second fighter.' },
    ],
    tips: [
      'Block when your opponent is low on health; rushing then is how you lose.',
      'Learn the special motions by practising, not by guessing in a real match.',
      'Keep your distance early, since the heavy attacks reach further than they look.',
    ],
  },
  'tom-and-jerry-in-house-trap-ps1-2000': {
    howToPlay: [
      'Run Jerry across the floor and climb the furniture to reach the high cheese.',
      'Collect the cheese and the other items the room asks for before you leave.',
      'Set a trap when Tom closes in, so the cat is held while you work.',
      'Switch to Nibbles or Tuffy when the stage needs a different way through.',
    ],
    faq: [
      { question: 'Who can I play as in House Trap?', answer: 'Jerry the mouse is the main character, and Nibbles and Tuffy are playable too. Each of them has abilities that fit a different part of a stage.' },
      { question: 'How do the traps work against Tom?', answer: 'A trap holds the cat for a short time once he runs into it, and that pause is what gives you the chance to gather what the room needs.' },
      { question: 'What do I collect in each level?', answer: 'Cheese pieces are the main pickup, and a stage asks for other items as well, so a room often has to be searched rather than crossed quickly.' },
    ],
    tips: [
      'Set the trap before Tom notices you, since he only runs into it once.',
      'Look for the cheese on the shelves, since the floor holds only part of it.',
      'Keep one trap in reserve, because the room usually needs a second one later.',
    ],
  },
  'tom-and-jerry-in-refriger-raiders-flash-2006': {
    howToPlay: [
      'Choose Jerry to raid the shelves, or Tom to stop the mice and throw the water balloons.',
      'Move Jerry along the shelf and drop the food into the basket that Nibbles carries below.',
      'Move Tom across the top of the screen and aim the balloons at the mice.',
      'Keep the deliveries coming, because a missed basket or a stray hit will end the round.',
    ],
    faq: [
      { question: 'Can I play as Tom as well as Jerry?', answer: 'Both sides are open to you. The game opens with a choice, and the two play differently, with Jerry collecting and delivering and Tom throwing water balloons from the top.' },
      { question: 'How does Jerry get the food down to Nibbles?', answer: 'He carries it to the edge of the shelf and drops it, and the food only counts when it lands inside the basket Nibbles is holding.' },
      { question: 'What brings a run to an end?', answer: 'Too many hits end it. On the mice\'s side that means missing the basket or being caught by what Tom throws, and the score counts what was delivered.' },
    ],
    tips: [
      'Watch the basket before you drop, since the food only counts when it lands inside.',
      'Throw the balloons early, because the pace of the round increases as it goes on.',
      'Take the food from the far end of the shelf while the mice are busy below.',
    ],
  },
  'tom-clancy-s-rainbow-six-vegas-java-2006': {
    howToPlay: [
      'Look over the room from the planning view and mark enemies, doors and cover.',
      'Position the team so that every operator has a clear sightline into the space.',
      'Open one door at a time and move in behind the point squad.',
      'Clear the room before pushing on, and keep the team out of open ground.',
    ],
    faq: [
      { question: 'How do I approach a room in this tactical shooter?', answer: 'You look over it first, mark what is inside, then send the team through one entrance with every operator already in position behind it.' },
      { question: 'Can I win by shooting my way through every mission?', answer: 'Not easily. Bodies block sightlines and a dead guard is poor cover, so a careful entry survives longer than a loud one.' },
      { question: 'How long is a mission?', answer: 'Missions are deliberately short, often only a handful of rooms, so the whole set of them can be cleared in a few minutes.' },
    ],
    tips: [
      'Advance one doorway at a time, because two open doors mean crossfire you cannot answer.',
      'Use corners and crates rather than the middle of a room.',
      'Watch each operator\'s health, since a wounded member covers less of the space.',
    ],
  },
  'tomb-raider-dos-1996': {
    howToPlay: [
      'Walk Lara through each chamber and press the action key on doors, levers and switches to open the way on.',
      'Collect keys, artefacts and health packs from side rooms, since the main route rarely provides them.',
      'Line up every running jump before you commit, because a mistimed leap drops Lara into a pit.',
      'Take out patrolling guards with pistols from range, then save often before attempting the next puzzle.',
    ],
    faq: [
      { question: 'Is this the original DOS version?', answer: 'Yes. This is Core Design\'s 1996 DOS release, the version that defined Lara Croft\'s climbing, jumping and puzzle-solving.' },
      { question: 'Does Tomb Raider have a two-player mode?', answer: 'No, this entry is a single-player adventure, so one person at a time explores each tomb.' },
      { question: 'Do you have to fight every enemy?', answer: 'Not always. Many guards can be avoided entirely, and pistols usually settle a fight before anything closes in.' },
    ],
    tips: [
      'Backtrack through rooms you have already cleared, since switch and key puzzles often loop back on themselves.',
      'Turn the camera in safe spots to spot ledges, gaps and passages that are easy to walk past.',
      'Save before every risky jump, because a single bad landing can cost an hour of progress.',
    ],
  },
  'tomodachi-collection-nds-2009': {
    howToPlay: [
      'Name the island and make your own Mii, then design the Miis who move into the apartments.',
      'Answer the problems the Miis bring you, such as hunger, illness, quarrels or a want for clothes.',
      'Fill a happiness bar to level a Mii up and give a reward of a song, a gift, an interior or a catchphrase.',
      'Edit the profiles in city hall, since a name, a birthday or a colour can be changed there.',
    ],
    faq: [
      { question: 'Is Tomodachi Collection available outside Japan?', answer: 'The game was released for the Nintendo DS in Japan only, and this catalogue entry plays that version inside the browser.' },
      { question: 'How does a Mii reach the next level?', answer: 'Solving their problems raises the happiness bar. When it is full the Mii levels up and you choose a reward, and each kind of reward can only be given once.' },
      { question: 'Can I bring in a Mii made on a Wii?', answer: 'That is possible. The game can take a Mii across the wireless link from the Mii Channel on a Wii, and it also has a smaller maker of its own for new characters.' },
    ],
    tips: [
      'Give a hungry Mii food they love rather than food they only like, since the two pay differently.',
      'Sing a Mii a song and edit the lyrics yourself, because the text of the song is yours to write.',
      'Answer even the small questions a Mii asks, since a refused request turns the happiness down.',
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
  'towerbloxx-mycity-java-2006': {
    howToPlay: [
      'Let the crane swing and release the floor when it hangs over the middle of the tower.',
      'Watch the base, because the lowest floors carry the weight of everything built above them.',
      'Open the next district as you finish the current one and keep its building types in mind.',
      'Allow for wind in the later districts, since a gust moves the floor while it falls.',
    ],
    faq: [
      { question: 'What is different about TowerBloxx MyCity?', answer: 'The city spreads over several districts with their own buildings and colours, where the earlier game asked you to raise one tower at a time.' },
      { question: 'How does a bad placement show up?', answer: 'The floor hangs over the edge and the section underneath turns unstable, and the tower then loses the storeys that were resting on it.' },
      { question: 'Does the Java edition need an install?', answer: 'There is nothing to install. This is the mobile edition of the game, and the page runs it in an embedded player that opens inside the browser.' },
    ],
    tips: [
      'Count the swing of the crane rather than watching the block, since the fall has to begin from above the tower.',
      'Settle the bottom of a tower before adding more floors, because everything above rests on it.',
      'Start the drop a little earlier in a windy district, so the gust has less time to push the floor.',
    ],
  },
  'toy-story-2-buzz-lightyear-ps1-1996': {
    howToPlay: [
      'Move with the analogue stick and jump with the button, since the controls stay simple throughout.',
      'Search each area for the small pickups hidden off the main path.',
      'Use cover when a guard spots you, because a chase is harder to win than a fight.',
      'Push forward through the themed areas until you reach the rooms where the story happens.',
    ],
    faq: [
      { question: 'What is the player trying to do?', answer: 'The main goal is a rescue. A friend has been sold to a collector, and Buzz has to work his way through the store to get to him.' },
      { question: 'Is the action platforming or role-playing?', answer: 'It sits between the two. Buzz moves freely through 3D areas, collects items and meets characters, while the story advances scene by scene.' },
      { question: 'Are there fights to win?', answer: 'There are encounters with enemies and guards, but they are usually better handled by running and hiding than by standing and trading blows.' },
    ],
    tips: [
      'Look behind shop displays, because the pickups are rarely on the straight path.',
      'Save a jump for the gaps you cannot walk across, and check the floor first.',
      'Follow the story markers when you get lost in a larger room.',
    ],
  },
  'trombone-champ-switch-2022': {
    howToPlay: [
      'Move the slide to the position the incoming note asks for before you press to sound it.',
      'Hold a note for its full length, because a note cut short breaks the combo.',
      'Watch the meter, since filling it is what a long clean run is for.',
      'Use the honk button between the phrases, where it will not disturb the notes you need.',
    ],
    faq: [
      { question: 'Which controls does Trombone Champ use?', answer: 'The slide moves with the mouse, a gamepad stick or a swipe on a touch screen, and the note is sounded with a click, a button or a tap.' },
      { question: 'What does the honk button do?', answer: 'It adds a braying note on top of the music. It can be used at any time, so it suits the gaps between the phrases of a track.' },
      { question: 'How is the rank at the end of a song worked out?', answer: 'The score and the combo decide it, and holding the combo together through the whole track is what puts the best rank within reach.' },
    ],
    tips: [
      'Move the slide early, because a late correction breaks the note you are aiming at.',
      'Keep the slide steady on a long note, since a held tone is worth more than a quick tap.',
      'Practise the opening bars of a track, because the tempo changes later catch you out.',
    ],
  },
  'tsukihime-html5-2000': {
    howToPlay: [
      'Click to advance the dialogue and read the scene that follows your last choice.',
      'Watch for the timer that appears in some sections and pick an option before it runs out.',
      'Pick a choice when the text asks you to, since each answer opens or closes a route.',
      'Replay the first chapter after an ending to reach the character paths you did not see.',
    ],
    faq: [
      { question: 'Is Tsukihime a game or a novel?', answer: 'It is a visual novel from TYPE-MOON, released in 2000, so a session is reading text, watching scenes and making choices rather than steering a character around a map.' },
      { question: 'How many endings does Tsukihime have?', answer: 'Several. Which one you get depends on the choices you make, and some routes only open on a second run after you have already seen one ending.' },
      { question: 'Does the browser version need a download?', answer: 'The page runs in the browser itself, so there is nothing to install and no disc image to mount before you start reading.' },
    ],
    tips: [
      'Read the whole scene before choosing; many options depend on details from earlier lines.',
      'Save at chapter breaks so a wrong early decision does not cost a long run.',
      'Keep an eye on the clock, since a few choices in Tsukihime are only fair if you read fast.',
    ],
  },
  'tv-animation-slam-dunk-super-slams-arcade-1995': {
    howToPlay: [
      'Choose one of the two characters on your side, and the computer handles the other one throughout.',
      'Move with the stick, pass into open space and time your release so the shot lands as the defender arrives.',
      'Press the shoot button at the right moment near the hoop to land a special slam dunk.',
      'Steal the ball and block shots in the middle of a match to break the other side\'s rhythm.',
    ],
    faq: [
      { question: 'How many players does this basketball game support?', answer: 'Two, one human on each team, with the remaining player on each side handled by the computer.' },
      { question: 'What does the shot button do near the basket?', answer: 'Pressed close to the hoop with the right timing, it triggers a powerful special dunk instead of a normal jump shot.' },
      { question: 'Is there any money or betting in this game?', answer: 'No. It is a straight arcade sports game where points are scored on court and nothing is wagered.' },
    ],
    tips: [
      'Pass first and look for an open lane, because forced shots rarely convert against a tight defence.',
      'Save the special dunk for a clear path to the rim rather than attempting it on every drive.',
      'Watch the clock in the final stretch and take the safe basket when the score is tight.',
    ],
  },
  'ultra-vortek-jaguar-1995': {
    howToPlay: [
      'Choose one fighter from the roster before the match starts.',
      'Move around the plane with the stick and attack with the buttons.',
      'Input a direction plus an attack button to trigger a special move.',
      'Reduce the opponent\'s health bar to zero before they reduce yours.',
    ],
    faq: [
      { question: 'Is Ultra Vortek a street fighter style game?', answer: 'It is a one-on-one fighter, but it does not use a standard roster or the familiar cast of rival series.' },
      { question: 'Does it have finishers?', answer: 'Each fighter comes with its own special moves and fatalities, so expect a violent ending once a match has been decided.' },
      { question: 'How long does a match last?', answer: 'Rounds are brief, and a whole match can be over inside a few minutes once both fighters know each other.' },
    ],
    tips: [
      'Learn one character\'s normal attacks before you try to memorise the roster.',
      'Block instead of mashing when the opponent starts a combo.',
      'Watch the meter bar and build it deliberately rather than rushing.',
    ],
  },
  'ultraman-messenger-of-the-land-of-light-wsc-2000': {
    howToPlay: [
      'Run along the stage and jump the gaps, using the elevated ground to reach the next monster.',
      'Punch and kick the smaller enemies until they drop, keeping your distance from the bigger ones.',
      'Spend your special attack on tough monsters and let the energy bar refill between fights.',
      'Clear each room before the stage moves on; the boss waits at the end of the run.',
    ],
    faq: [
      { question: 'Which platform was this Ultraman game made for?', answer: 'The game was released for the WonderSwan Color in 2001, Bandai\'s colour handheld, and this page runs that version in the browser.' },
      { question: 'Do you fight as Ultraman or as the monsters?', answer: 'You control Ultraman. The objective is to clear each stage by defeating the monsters in it and reaching the end of the run.' },
      { question: 'Is the action side-scrolling?', answer: 'Yes. The stages scroll sideways as you advance, with platforming sections placed between the fights.' },
    ],
    tips: [
      'Punch first and save the special attack for the enemy that survives light hits.',
      'Watch the enemy sprite before it strikes, since the bigger monsters telegraph their swing.',
      'Keep moving while a monster winds up, because the hit arrives with the animation.',
    ],
  },
  'urban-strike-genesis-1994': {
    howToPlay: [
      'Read the objective list, then scout the area from altitude to find targets before you fly into fire.',
      'Sweep the machine gun over infantry and light vehicles to clear the ground around your targets.',
      'Hold missiles back for tanks and bunkers, which shrug off bullets and need a proper hit.',
      'Keep moving and climb away when anti-aircraft fire starts tracking you, or the run ends early.',
    ],
    faq: [
      { question: 'What kinds of missions does Urban Strike include?', answer: 'Destroying key targets, rescuing hostages and collecting intelligence, usually two or three objectives per sortie.' },
      { question: 'Does the helicopter run out of weapons?', answer: 'Missiles are limited, so firing one at soft targets wastes it. Machine gun ammunition is far more generous.' },
      { question: 'Can two players share a mission?', answer: 'No, this is a single-player flight combat game with one helicopter per mission.' },
    ],
    tips: [
      'Circle wide before attacking so the whole target is lined up without flying straight into a turret.',
      'Kill anti-aircraft emplacements first, since they turn a short mission into a very short one.',
      'Gather any bonus pickups on your way out rather than abandoning them for a faster exit.',
    ],
  },
  'val-d-is-re-skiing-and-snowboarding-jaguar-1994': {
    howToPlay: [
      'Pick a ski or snowboard event and start from the top of the course.',
      'Hold accelerate to build speed, then lean to steer through the gates.',
      'Brake before tight turns so you keep control instead of crashing.',
      'Reach the finish with the shortest combined time including gate penalties.',
    ],
    faq: [
      { question: 'Is this an arcade racer or a simulation?', answer: 'It sits in between: the record lists sports and simulation, and the play is a timed descent rather than an arcade chase.' },
      { question: 'What happens if I miss a gate?', answer: 'A missed gate adds a time penalty, so a tidy line beats a fast one that cuts corners badly.' },
      { question: 'Can I ski and snowboard in the same game?', answer: 'Both appear in the title, so the events cover skiing and snowboarding rather than a single discipline.' },
    ],
    tips: [
      'Run the course once at low speed to learn where the gates sit.',
      'Straighten the board before a turn, then carve through it.',
      'Compare times on the same course to see where you lose seconds.',
    ],
  },
  'vapor-trail-genesis-1991': {
    howToPlay: [
      'Slide the fighter left and right, and up and down, to slip through gaps in the incoming fire.',
      'Hold the primary fire button to keep the nose gun spitting shells at whatever is closest.',
      'Collect power-ups as they appear, since they upgrade the gun rather than simply adding points.',
      'Spend a bomb only when a pattern is too dense to dodge through on your own.',
    ],
    faq: [
      { question: 'What direction does the fighter travel?', answer: 'Upwards, in a shoot \'em up where enemies and hazards come down from above.' },
      { question: 'What do the bombs in the game do?', answer: 'A bomb clears standard enemies and bullets from the screen, useful when a pattern gets too dense to dodge.' },
      { question: 'Is Vapor Trail a one-player game?', answer: 'Yes, it is a solo arcade shooter built around your own reflexes and a single jet.' },
    ],
    tips: [
      'Take the narrow gap early rather than the wide lane, since the safe route usually closes behind you.',
      'Watch the upper edge so you meet incoming craft already turning.',
      'Grind out the big enemy at stage end with continuous fire instead of chasing smaller targets.',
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
  'virtual-boy-wario-land-vb-1995': {
    howToPlay: [
      'Run and jump across the stage, using the shoulder-bash to smash blocks and stun enemies.',
      'Collect keys on the way and open the doors that lead deeper into the area.',
      'Search the edges of each screen for coins and power-ups before you head for the exit.',
      'Beat the mini-boss or solve the puzzle at the end to open the way onward.',
    ],
    faq: [
      { question: 'How do I break blocks?', answer: 'Walk into them with a shoulder-bash, which also knocks down any enemy standing close enough.' },
      { question: 'What does the jet hat do?', answer: 'It raises your jump height while it lasts, which clears some of the higher gaps in the later stages.' },
      { question: 'How do I fight the bosses?', answer: 'Watch for the sign of an incoming attack and strike with a ground pound or a dash when the boss opens up.' },
    ],
    tips: [
      'Explore the sides of each screen; coins and power-ups are usually tucked just off the main path.',
      'Hold the extra power-up for the final boss rather than spending it on ordinary enemies.',
      'Watch for a boss\'s tell before it attacks, then move in only after it has committed to the blow.',
    ],
  },
  'vs-mahjong-otome-ryouran-arcade-1998': {
    howToPlay: [
      'Take your drawn tile and discard from the hand you want to keep, watching the pond as you go.',
      'Call chi, pon or kan when a discard completes a set for you, unless you want a closed hand.',
      'Declare riichi when your hand is one tile from a win and the bonus is worth it.',
      'Win with ron on an opponent\'s discard or tsumo on your own completed hand.',
    ],
    faq: [
      { question: 'Does VS Mahjong Otome Ryouran use riichi rules?', answer: 'It does. The table follows Japanese riichi mahjong, so a hand is four sets and a pair, and riichi, chi, pon and kan all apply.' },
      { question: 'What is the difference between ron and tsumo?', answer: 'Ron completes your hand with a tile another player discarded, while tsumo completes it with a tile you drew yourself.' },
      { question: 'How do I know what my opponent is waiting on?', answer: 'You read the pond in front of her. The tiles she keeps discarding tell you which shapes she is close to finishing.' },
    ],
    tips: [
      'A closed hand scores higher, so call tiles only when the set really is missing.',
      'Read the pond before you discard; a safe tile is worth more than a fast one.',
      'Declare riichi early with a good hand; the extra value is not worth a late call.',
    ],
  },
  'warriors-of-fate-ii-arcade-1992': {
    howToPlay: [
      'Choose one of the five generals and learn the basic string of attacks.',
      'Jump into a group and grab a soldier so you can throw him into the others.',
      'Spend a special move when the crowd closes, since it costs a little health.',
      'Pick up the food and the weapons that lie on the road to the next area.',
    ],
    faq: [
      { question: 'How many players can play Warriors of Fate II?', answer: 'Two. The cabinet has a second player option, and the pair can combine their attacks into a move that neither of them has on their own.' },
      { question: 'Why does my health drop when I use a special?', answer: 'The special moves are paid for with a slice of your own health. They are meant for a crowded screen rather than for every exchange.' },
      { question: 'What do the weapons found in the stages do?', answer: 'A weapon picked up along the way adds reach and damage while it lasts, and food lying on the ground puts back the health you have lost.' },
    ],
    tips: [
      'Throw a soldier into the group rather than hitting him one at a time.',
      'Keep a full health bar for the boss, since the specials cost health.',
      'Move up and down the road, because enemies arrive from both sides.',
    ],
  },
  'warriors-of-fate-ii-sanjiansheng-arcade-1993': {
    howToPlay: [
      'Pick a general and walk into the first group of soldiers on the street.',
      'Swing the glowing sword, since every hit leaves a light aura behind.',
      'Bring out a special when the soldiers close in from either side of the road.',
      'Take the food on the ground to put back the health a special move costs.',
    ],
    faq: [
      { question: 'What is different about this version?', answer: 'Every sword blow now leaves a light aura on the screen, and the soldiers give up much faster than they do in the original Capcom board.' },
      { question: 'Is it the same game as Capcom\'s Warriors of Fate II?', answer: 'It is a modification of that board rather than a separate Capcom release, and it keeps the five generals and the warlord stages of the original.' },
      { question: 'Does it need an arcade cabinet?', answer: 'Nothing is needed beyond a browser. The stages, the fighters and the light effects all play without any arcade hardware.' },
    ],
    tips: [
      'Press on with the crowds, since the soldiers here fall in a couple of hits.',
      'Do not hoard the special moves, because the cost in health is small here.',
      'Walk to the right early, because enemies come from both directions.',
    ],
  },
  'watch-out-your-behind-hunter-flash': {
    howToPlay: [
      'Aim with the mouse or the keyboard and fire at the enemy that is closing on you.',
      'Turn often to check the sides, since the threats arrive from more than one direction.',
      'Clear the closest enemy first, because it is the one that reaches you fastest.',
      'Watch the ammunition count and pick your shots carefully before the next wave starts.',
    ],
    faq: [
      { question: 'What do you actually do in Watch Out Your Behind Hunter?', answer: 'You aim and shoot at enemies that approach from different sides, trying to clear each wave before too many of them arrive at once.' },
      { question: 'Is ammunition limited?', answer: 'It is. Shots are not free, so wasting one on a distant target leaves you short later in the wave.' },
      { question: 'Is it a browser game?', answer: 'The play page runs it in the browser window, so there is nothing to download before you start a run.' },
    ],
    tips: [
      'Turn to check behind you on a timer, since threats from the back are the whole point.',
      'Spend accurate shots on the nearest enemy and let the distant ones come to you.',
      'Keep a steady rate of fire rather than bursts, since waves arrive in groups.',
    ],
  },
  'wolfenstein-3d-jaguar-1994': {
    howToPlay: [
      'Move with the controls and find coloured keys that unlock the matching doors.',
      'Take door keys from officers and keep them for the locked exits.',
      'Swap from knife to pistol to machine gun as your ammunition allows.',
      'Search the walls for secret pushwalls that hide treasure and weapons.',
    ],
    faq: [
      { question: 'Is the Jaguar version the same as the 1991 DOS original?', answer: 'It is id Software\'s own conversion of the original shooter, keeping the same rooms, keys and enemies for the console.' },
      { question: 'What am I trying to do in each level?', answer: 'Collect the key for the level, find the lift or the exit, and reach it alive while clearing the guards in the way.' },
      { question: 'Does the difficulty change as you advance?', answer: 'It does, with tougher and more aggressive opposition further into the game, plus hidden rooms that hold the better weapons.' },
    ],
    tips: [
      'Take the knife out for a lone dog you would rather not shoot.',
      'Check the wall texture of every corridor for a secret panel.',
      'Sweep a room from a corner so that nothing sits behind you.',
    ],
  },
  'worms-jaguar-1995': {
    howToPlay: [
      'Select one of your worms at the start of the turn, then move it if you need to.',
      'Set the firing angle and power with the aim controls before you release.',
      'Watch the wind gauge, since it pushes every shot off its line.',
      'Destroy every enemy worm to win, or push them into the water.',
    ],
    faq: [
      { question: 'Is there a random element in the aim?', answer: 'The wind changes from turn to turn and the terrain is generated, but your angle and power are what actually decide where a shot lands.' },
      { question: 'How do you win a round?', answer: 'By removing the opposing worms, either with damage or by knocking them off the edge into the water.' },
      { question: 'Can two players play on one console?', answer: 'The game is a turn-based contest between two squads, so it works best with two people taking turns.' },
    ],
    tips: [
      'Fire high and let the arc fall, since a flat shot barely travels.',
      'Dig a ditch on the high ground and make your opponents climb it.',
      'Save the heavy weapons for a shot that can end the round.',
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
  'wwf-wrestlemania-32x-1995': {
    howToPlay: [
      'Move around the ring with the D-pad until you are close enough to attack.',
      'Land punches and kicks to drain the health bar above your opponent.',
      'Grab from close range, then press a direction and an attack button to slam.',
      'Build momentum with repeated hits, then enter the button combination for a special move.',
    ],
    faq: [
      { question: 'How do I win a match?', answer: 'Empty your opponent\'s health bar and then pin them, holding them down while the referee counts to three.' },
      { question: 'How do I reverse a grapple?', answer: 'Press the right button at the moment your opponent grabs you, and the hold turns around in your favour.' },
      { question: 'How do special moves happen?', answer: 'They need the exact button combination, plus the momentum you build by landing several hits in a row.' },
    ],
    tips: [
      'Keep throwing punches in short bursts; the momentum you build is what unlocks the special attacks.',
      'Grapples need close range, so close the gap before you try a direction plus an attack button.',
      'When the health bar is nearly empty, stop trading blows and go for the pin instead.',
    ],
  },
  'x-men-arcade-1992': {
    howToPlay: [
      'Pick one of the six mutants and learn its normal attack range before moving to a later stage.',
      'Steer with the stick and press the attack button to clear the waves of Brotherhood soldiers.',
      'Press both attack buttons together to fire your mutant power, which costs a slice of health.',
      'On boss stages, trap enemies near the edges instead of letting them surround you from behind.',
    ],
    faq: [
      { question: 'Which characters can you choose?', answer: 'Cyclops, Wolverine, Storm, Colossus, Nightcrawler and Dazzler, each with its own powers and reach.' },
      { question: 'Do mutant powers cost anything?', answer: 'Yes, a special attack takes a portion of your health, so use it when the timing is right.' },
      { question: 'How many people can play together?', answer: 'Several players can share one screen, and how many fit depends on the machine you play on.' },
    ],
    tips: [
      'Learn one mutant properly rather than switching between all six, since each has its own spacing.',
      'Save special attacks for crowds that would otherwise swallow you from both sides.',
      'Watch the floor before advancing, since environmental hazards can hurt as easily as a Brotherhood gun.',
    ],
  },
  'x-men-mojo-world-gg-1996': {
    howToPlay: [
      'Pick a fighter and spend a moment on his special attack before the first wave.',
      'Chain light punches on one enemy instead of spreading them across the whole crowd.',
      'Save charged energy for the bigger opponents at the end of an area.',
      'Move constantly, because standing still lets enemies close in from both sides.',
    ],
    faq: [
      { question: 'Can I change fighter during a match?', answer: 'No. Your fighter is chosen at the start, so look at the specials before you commit to one.' },
      { question: 'What are the special attacks for?', answer: 'They deal heavy damage to a single enemy and cost energy, so they work best against the tougher opponents.' },
      { question: 'Is it difficult?', answer: 'It gets busy later on, when several opponents attack together. Learning one combo and one special makes it manageable.' },
    ],
    tips: [
      'Learn your chosen fighter\'s special early; it makes the later battles far shorter.',
      'Keep enemies in front of you instead of letting them surround your character.',
      'Save energy in the opening waves and empty it when the tougher foe arrives.',
    ],
  },
  'xiangqi-traveler-html5-2026': {
    howToPlay: [
      'Roll the die to move your traveller across the seasonal map and choose which fork to take.',
      'Pick up strategies, pouches and treasure as you go, and sell what no longer fits your build.',
      'Play xiangqi on the full board, where every stratagem you hold changes the rules of the game.',
      'Beat a boss in the match and then solve the endgame puzzle it sets you.',
    ],
    faq: [
      { question: 'Is this a full game or a demo?', answer: 'It is the trial build of XiangQi Traveler, so the roguelike run and the smaller modes are playable, but the release is not finished.' },
      { question: 'Do I need to know xiangqi to play?', answer: 'It helps. The run uses the real board and the real rules, and a tutorial plus five levels of computer opponent let you learn as you go.' },
      { question: 'Does it need an internet connection?', answer: 'There is no need for one. It is a single player title that runs offline, with no ads and no in-app purchases of any kind.' },
    ],
    tips: [
      'Order your stratagems carefully, since they settle from left to right when you move.',
      'Spend energy on fights and routes only, because a lost position costs a whole run.',
      'Save undo pills for the boss endgame puzzles, which are harder than the fight before them.',
    ],
  },
  'yeti-sport-pingu-throw-flash-2004': {
    howToPlay: [
      'Wait for the penguin to reach the yeti, then click to swing the club at the right moment.',
      'Read the bird\'s pace, since a faster walk gives a different window for the swing.',
      'Watch the landing distance at the end of the flight to judge how close your timing was.',
      'Try again straight away and adjust the timing of your click by a fraction of a second.',
    ],
    faq: [
      { question: 'What do I control in Yeti Sport - Pingu Throw?', answer: 'Only the timing of one click. The strength of the swing follows from it, and everything after the launch is the penguin\'s flight.' },
      { question: 'Why does the penguin land so short?', answer: 'The swing was released at the wrong moment, so the club met the bird late or missed it entirely. Watch the walk cycle and click as it reaches the yeti.' },
      { question: 'Can I do better than a single throw?', answer: 'Every attempt is scored on distance, and the game keeps a record of the longest flight so you can chase it.' },
    ],
    tips: [
      'Use the same click timing every attempt, since changing it each time makes the arc unreadable.',
      'Judge the bird\'s stride, because the window shifts with how fast it walks.',
      'Ignore the first throw of a session and use it to find the swing rhythm.',
    ],
  },
  'yie-ar-kung-fu-nes-1985': {
    howToPlay: [
      'Move left and right to line up your fighter, and jump over or crouch under the incoming attack.',
      'Chain punches and kicks into a combo, and time the jump-in to land as the master steps back.',
      'Read the opponent\'s rhythm first, since every master in the tournament fights differently.',
      'Keep your distance after a blocked move and attack the opening it leaves.',
    ],
    faq: [
      { question: 'How many opponents are in Yie Ar Kung-Fu?', answer: 'Eleven masters, fought in order on a single screen each. The tournament is over when the last of them falls.' },
      { question: 'What is the fighting system like?', answer: 'Left and right movement, jumps, crouching, punches and kicks. A landed hit opens a short chain, so one clean approach can take most of a health bar.' },
      { question: 'Is it based on a manga?', answer: 'Konami based the fighters on Hokuto no Ken, the Fist of the North Star manga, and the tournament is that series\' martial arts contest.' },
    ],
    tips: [
      'Learn the first master properly, because his timing sets the rhythm for the rest.',
      'Use the jump-in after a block rather than walking into a punch.',
      'Save a full combo for when the opponent is already off balance.',
    ],
  },
  'yoshi-s-island-ds-nds-2006': {
    howToPlay: [
      'Guide the dinosaur through the stage, using jumps to clear gaps and enemies.',
      'Hold the action to swallow an egg, then throw it in the direction you aim.',
      'Collect the hidden eggs in each area before you reach the exit.',
      'Keep the passenger safe, since a hit makes you lose the run.',
    ],
    faq: [
      { question: 'What do the eggs in each level do?', answer: 'Each stage hides a set number of them, and the number you carry out decides the score you are given.' },
      { question: 'What happens if an enemy catches me?', answer: 'The passenger is knocked off and you lose a life, so the stage restarts and the eggs you gathered go with it.' },
      { question: 'Can I throw eggs at enemies?', answer: 'Yes. Eggs are the main way to deal with opponents, and they can also be caught and thrown back at whoever threw them.' },
    ],
    tips: [
      'Tap the throw button for a quick egg and hold it for a longer arc.',
      'Search the background of each small stage; the hidden eggs sit off the main path.',
      'Do not rush past a hazard; a hit costs the whole stage, not one life.',
    ],
  },
  'yuu-yuu-hakusho-makyo-toitsusen-sega-genesis': {
    howToPlay: [
      'Choose a fighter and spend the first few rounds on the basic punch, kick and block.',
      'Learn one or two special moves that start from a directional input plus a button press.',
      'Block incoming strikes, but keep an eye on the spirit gauge that blocking and specials share.',
      'Save a super move for a clean opening rather than spending it the moment the gauge fills.',
    ],
    faq: [
      { question: 'How do you perform a special move?', answer: 'Each fighter has a set of moves triggered by a directional input combined with a button, plus stronger supers.' },
      { question: 'What is the spirit gauge for?', answer: 'It grows as the fight runs on and pays for super attacks, and blocking spends it as well.' },
      { question: 'Can two people play this fighting game?', answer: 'Yes, it is a two-player versus fighter, so a friend can take the other half of the bout.' },
    ],
    tips: [
      'Know the range of your fighter before choosing one, since close and long fighters feel very different.',
      'Keep a short blocking habit, because taking every hit open drains the health bar twice as fast.',
      'Watch for opponent flinches, since a whiffed move leaves them wide open for a counter.',
    ],
  },
  'zool-2-jaguar-1995': {
    howToPlay: [
      'Run and jump through the side-scrolling stages, landing on the platforms.',
      'Press the attack button to spin and knock enemies out of the way.',
      'Shoot an energy projectile at enemies that sit beyond your reach.',
      'Collect the power-ups along the route to strengthen your attacks.',
    ],
    faq: [
      { question: 'Is ZOOL 2 a sequel to Zool on the Amiga?', answer: 'It continues the Gremlin platformer series, keeping Zool as the ninja hero and Krool as the enemy he is after.' },
      { question: 'How do I fight enemies?', answer: 'Zool spins to knock them back and can throw an energy projectile at targets that he cannot reach with a spin.' },
      { question: 'Is it a hard game?', answer: 'The jumps are tight and the boss patterns need learning, but nothing in it is punishing once you know the routes.' },
    ],
    tips: [
      'Learn the boss pattern before you dash in, waiting is cheaper than a life.',
      'Collect every power-up on the first pass through a stage.',
      'Keep your jumps short until you know exactly where the platforms sit.',
    ],
  },
}
