// scenes.js — the five Twin Lanterns levels: painter, time limit, and the
// differences hidden in the right-hand picture (x, y in 560x420 scene space,
// r = click radius). Difficulty rises: more differences, subtler changes,
// busier scenes.
import { drawMarket } from './scene-market.js';
import { drawWindowsill } from './scene-windowsill.js';
import { drawForest } from './scene-forest.js';
import { drawHarbor } from './scene-harbor.js';
import { drawWizard } from './scene-wizard.js';

const diff = (id, x, y, r, label) => ({ id, x, y, r, label });

export const LEVELS = [
  {
    name: 'Lantern Night Market',
    subtitle: 'Steam, sweet jars and a very smug cat',
    time: 180,
    hints: 3,
    paint: drawMarket,
    accent: '#f2762e',
    differences: [
      diff('lantern-colour', 114, 64, 32, 'A lantern changed colour'),
      diff('shooting-star', 430, 52, 34, 'A shooting star appeared'),
      diff('sign-emblem', 280, 158, 36, 'The arch sign swapped its emblem'),
      diff('missing-jar', 104, 272, 34, 'A sweet jar vanished'),
      diff('plum-fruit', 468, 262, 32, 'One orange turned plum-purple'),
      diff('cat-tail', 107, 328, 32, 'The cat grew a white tail-tip'),
      diff('lane-flower', 238, 378, 34, 'A flower sprouted in the lane'),
    ],
  },
  {
    name: "The Cat's Sunny Windowsill",
    subtitle: 'Sunshine, houseplants and one sleepy cat',
    time: 190,
    hints: 3,
    paint: drawWindowsill,
    accent: '#e88ca0',
    differences: [
      diff('extra-butterfly', 252, 176, 34, 'A blue butterfly fluttered in'),
      diff('curtain-tie', 42, 198, 32, 'A curtain tie changed colour'),
      diff('missing-bloom', 200, 214, 34, 'A pink bloom went missing'),
      diff('clock-hands', 388, 76, 38, 'The clock hands jumped'),
      diff('book-spine', 492, 138, 34, 'A book spine turned cream'),
      diff('hanging-flower', 498, 96, 34, 'The hanging plant bloomed'),
      diff('cup-stripe', 140, 332, 32, 'The teacup lost its stripe'),
      diff('cat-bell', 427, 352, 32, "The cat's bell went missing"),
    ],
  },
  {
    name: 'Forest Tea Party',
    subtitle: 'Cake, fireflies and very polite wildlife',
    time: 210,
    hints: 3,
    paint: drawForest,
    accent: '#5aa85e',
    differences: [
      diff('missing-lantern', 334, 173, 36, 'A lantern vanished from the string'),
      diff('owl-awake', 448, 138, 38, 'The owl woke up'),
      diff('cake-cherry', 200, 230, 34, 'The cake lost its cherry'),
      diff('teapot-stripe', 300, 260, 38, 'The teapot stripe turned pink'),
      diff('extra-cup', 404, 280, 34, 'An extra teacup appeared'),
      diff('rabbit-bow', 181, 374, 34, 'The rabbit gained a bow'),
      diff('mushroom-spots', 76, 368, 38, 'The big mushroom lost its spots'),
      diff('path-flower', 352, 378, 34, 'A path flower turned blue'),
      diff('trunk-heart', 46, 246, 36, 'A heart was carved in the trunk'),
    ],
  },
  {
    name: 'Harbor at Dusk',
    subtitle: 'Gulls, glittering water and a lighthouse',
    time: 220,
    hints: 3,
    paint: drawHarbor,
    accent: '#e86a6b',
    differences: [
      diff('evening-star', 84, 52, 34, 'The evening star came out'),
      diff('missing-gull', 404, 122, 36, 'A gull flew away'),
      diff('dark-window', 117, 204, 34, 'A cottage window went dark'),
      diff('sail-stripe', 146, 260, 38, 'The sail stripe turned teal'),
      diff('boat-flag', 137, 219, 34, 'The sailboat lost its flag'),
      diff('buoy-colour', 252, 342, 36, 'The buoy changed colour'),
      diff('lighthouse-stripe', 508, 281, 38, 'A lighthouse stripe slid down'),
      diff('lighthouse-lamp', 508, 179, 38, 'The lighthouse lamp went out'),
      diff('barrel-star', 66, 383, 34, 'The barrel lost its painted star'),
      diff('extra-fish', 208, 362, 34, 'A golden fish joined the crate'),
    ],
  },
  {
    name: "The Wizard's Desk",
    subtitle: 'Potions, runes and a familiar in a hat',
    time: 240,
    hints: 3,
    paint: drawWizard,
    accent: '#9a7ae8',
    differences: [
      diff('constellation-star', 106, 76, 34, 'A constellation star vanished'),
      diff('shelf-book', 410, 97, 36, 'A spellbook turned cream'),
      diff('jar-contents', 492, 102, 36, 'A jar changed its contents'),
      diff('brass-key', 322, 80, 38, 'The brass key vanished'),
      diff('potion-colour', 84, 282, 38, 'A potion turned purple'),
      diff('book-rune', 225, 352, 36, 'The spellbook rune changed'),
      diff('candle-flame', 366, 296, 34, 'A candle flame turned blue'),
      diff('crystal-star', 455, 334, 42, 'The crystal ball lost its star'),
      diff('hourglass-sand', 519, 334, 38, 'The hourglass sand ran through'),
      diff('scroll-ribbon', 102, 384, 32, 'A scroll ribbon changed colour'),
      diff('quill-colour', 404, 358, 38, 'The quill turned teal'),
    ],
  },
];

export const TOTAL_DIFFERENCES = LEVELS.reduce((n, l) => n + l.differences.length, 0);
