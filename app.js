/* ============================================================
   WeKids — letters, numbers and first words on a fridge door.
   A WEFIK product. No dependencies; Vite only hashes and ships it.
   ============================================================ */

/* ---------- Content: the alphabets ---------------------------
   One row per letter — the letter, the word it starts, and a picture
   of that word. Every language on this board is a list of that shape
   and nothing else, which is what makes "add a language" something you
   do to the data rather than a screen somebody has to build.
   -------------------------------------------------------------- */

const ALPHABETS = {};

ALPHABETS.en = [
  ['A', 'Apple',      '🍎'], ['B', 'Ball',       '⚽'],
  ['C', 'Cat',        '🐱'], ['D', 'Dog',        '🐶'],
  ['E', 'Elephant',   '🐘'], ['F', 'Fish',       '🐟'],
  ['G', 'Goat',       '🐐'], ['H', 'Hat',        '🎩'],
  ['I', 'Ice cream',  '🍦'], ['J', 'Juice',      '🧃'],
  ['K', 'Kite',       '🪁'], ['L', 'Lion',       '🦁'],
  ['M', 'Moon',       '🌙'], ['N', 'Nest',       '🪺'],
  ['O', 'Orange',     '🍊'], ['P', 'Panda',      '🐼'],
  ['Q', 'Queen',      '👸'], ['R', 'Rainbow',    '🌈'],
  ['S', 'Sun',        '☀️'], ['T', 'Tree',       '🌳'],
  ['U', 'Umbrella',   '☂️'], ['V', 'Violin',     '🎻'],
  ['W', 'Watermelon', '🍉'], ['X', 'Xylophone',  '🎵'],
  ['Y', 'Yo-yo',      '🪀'], ['Z', 'Zebra',      '🦓'],
];

/* বর্ণমালা — eleven স্বরবর্ণ, then the ব্যঞ্জনবর্ণ in chart order. The
   second column is the word the letter starts, the way A is for Apple,
   and both the letter and the word are recorded: see
   sounds/bangla/letters/.

   Two absences are deliberate. ং, ঃ and ঁ are on the wall chart but are
   marks, not letters — none of them starts a word, none can be said on
   its own, and there is no recording of one anywhere, because there is
   nothing to record. And eight letters here never begin a word a small
   child meets: ঙ, ঞ, ণ, য, ড়, ঢ়, য় and ৎ sit inside words, so they
   carry no second column and the panel gives the letter alone rather
   than a word no child will meet. Making one up would teach the wrong
   thing more confidently. */
ALPHABETS.bn = [
  ['অ', 'অজগর', '🐍'], ['আ', 'আম',    '🥭'], ['ই', 'ইঁদুর',  '🐭'],
  ['ঈ', 'ঈগল',  '🦅'], ['উ', 'উট',    '🐫'], ['ঊ', 'ঊষা',    '🌅'],
  ['ঋ', 'ঋষি',  '🧘'], ['এ', 'একতারা', '🪕'], ['ঐ', 'ঐরাবত',  '🐘'],
  ['ও', 'ওল',   '🍠'], ['ঔ', 'ঔষধ',   '💊'],

  ['ক', 'কলা',   '🍌'], ['খ', 'খরগোশ', '🐰'], ['গ', 'গরু',   '🐄'],
  ['ঘ', 'ঘড়ি',  '⏰'], ['ঙ'],
  ['চ', 'চাঁদ',  '🌙'], ['ছ', 'ছাতা',  '☂️'], ['জ', 'জাহাজ', '🚢'],
  ['ঝ', 'ঝুড়ি', '🧺'], ['ঞ'],
  ['ট', 'টমেটো', '🍅'], ['ঠ', 'ঠোঁট',  '👄'], ['ড', 'ডিম',   '🥚'],
  ['ঢ', 'ঢোল',  '🥁'], ['ণ'],
  ['ত', 'তারা',  '⭐'], ['থ', 'থালা',  '🍽️'], ['দ', 'দরজা',  '🚪'],
  ['ধ', 'ধান',  '🌾'], ['ন', 'নৌকা',  '🛶'],
  ['প', 'পাখি',  '🐦'], ['ফ', 'ফুল',   '🌸'], ['ব', 'বই',    '📕'],
  ['ভ', 'ভালুক', '🐻'], ['ম', 'মাছ',   '🐟'],
  ['য'],
  ['র', 'রাজা',  '🤴'], ['ল', 'লেবু',  '🍋'], ['শ', 'শিয়াল', '🦊'],
  ['ষ', 'ষাঁড়', '🐂'], ['স', 'সূর্য',  '☀️'], ['হ', 'হাতি',  '🐘'],
  ['ড়'], ['ঢ়'], ['য়'], ['ৎ'],
];

/* Twenty-seven letters: the Latin twenty-six with Ñ after N, which is
   how the Real Academia has counted them since 2010 — CH and LL came
   out of the alphabet, Ñ stayed in it. W is a borrowed letter in
   Spanish and every chart has to reach for a foreign word; "wifi" is
   at least a foreign word a child hears in this house. */
ALPHABETS.es = [
  ['A', 'Abeja',     '🐝'], ['B', 'Barco',     '🚢'],
  ['C', 'Casa',      '🏠'], ['D', 'Dado',      '🎲'],
  ['E', 'Elefante',  '🐘'], ['F', 'Flor',      '🌸'],
  ['G', 'Gato',      '🐱'], ['H', 'Helado',    '🍦'],
  ['I', 'Isla',      '🏝️'], ['J', 'Jirafa',    '🦒'],
  ['K', 'Koala',     '🐨'], ['L', 'León',      '🦁'],
  ['M', 'Mano',      '✋'], ['N', 'Nube',      '☁️'],
  ['Ñ', 'Ñu',        '🐃'], ['O', 'Oso',       '🐻'],
  ['P', 'Pez',       '🐟'], ['Q', 'Queso',     '🧀'],
  ['R', 'Rana',      '🐸'], ['S', 'Sol',       '☀️'],
  ['T', 'Tren',      '🚂'], ['U', 'Uvas',      '🍇'],
  ['V', 'Vaca',      '🐄'], ['W', 'Wifi',      '📶'],
  ['X', 'Xilófono',  '🎵'], ['Y', 'Yoyó',      '🪀'],
  ['Z', 'Zapato',    '👟'],
];

/* Twenty-six, the same set as English. Q and U are the two letters
   every French chart has to work at: a quille is a skittle and a usine
   a factory, both of them things a finger can point at, which is the
   rule the rest of this list follows too. */
ALPHABETS.fr = [
  ['A', 'Avion',     '✈️'], ['B', 'Ballon',    '⚽'],
  ['C', 'Chat',      '🐱'], ['D', 'Dauphin',   '🐬'],
  ['E', 'Éléphant',  '🐘'], ['F', 'Fleur',     '🌸'],
  ['G', 'Gâteau',    '🎂'], ['H', 'Hibou',     '🦉'],
  ['I', 'Île',       '🏝️'], ['J', 'Jardin',    '🌷'],
  ['K', 'Koala',     '🐨'], ['L', 'Lion',      '🦁'],
  ['M', 'Maison',    '🏠'], ['N', 'Nuage',     '☁️'],
  ['O', 'Oiseau',    '🐦'], ['P', 'Poisson',   '🐟'],
  ['Q', 'Quille',    '🎳'], ['R', 'Renard',    '🦊'],
  ['S', 'Soleil',    '☀️'], ['T', 'Tortue',    '🐢'],
  ['U', 'Usine',     '🏭'], ['V', 'Vache',     '🐄'],
  ['W', 'Wagon',     '🚃'], ['X', 'Xylophone', '🎵'],
  ['Y', 'Yaourt',    '🥛'], ['Z', 'Zèbre',     '🦓'],
];

/* Twenty-eight letters in dictionary order, أ to ي. A tile shows the
   isolated form, and the second column is the letter's name — ألف,
   باء, تاء — not a word it starts. Arabic TTS reading أ as a glottal
   stop teaches nothing; the name is the lesson. */
ALPHABETS.ar = [
  ['أ', 'ألف'],  ['ب', 'باء'],
  ['ت', 'تاء'],  ['ث', 'ثاء'],
  ['ج', 'جيم'],  ['ح', 'حاء'],
  ['خ', 'خاء'],  ['د', 'دال'],
  ['ذ', 'ذال'],  ['ر', 'راء'],
  ['ز', 'زاي'],  ['س', 'سين'],
  ['ش', 'شين'],  ['ص', 'صاد'],
  ['ض', 'ضاد'],  ['ط', 'طاء'],
  ['ظ', 'ظاء'],  ['ع', 'عين'],
  ['غ', 'غين'],  ['ف', 'فاء'],
  ['ق', 'قاف'],  ['ك', 'كاف'],
  ['ل', 'لام'],  ['م', 'ميم'],
  ['ن', 'نون'],  ['ه', 'هاء'],
  ['و', 'واو'],  ['ي', 'ياء'],
];

/* The same 28 names in English letters, for the grown-up reading over
   his shoulder. Plain spellings a parent can say. The two pairs that
   would otherwise read the same carry a dot: ت is Ta and ط is Ṭa, ه is
   Ha and ح is Ḥa — the dot marks the heavier, deeper sound. Kept beside
   ALPHABETS.ar rather than as a third column there, because a third
   column on an alphabet row is its emoji. */
const ARABIC_LATIN = [
  'Alif', 'Ba', 'Ta', 'Tha', 'Jeem', 'Ḥa', 'Kha', 'Dal',
  'Dhal', 'Ra', 'Zay', 'Seen', 'Sheen', 'Sad', 'Dad', 'Ṭa',
  'Dha', 'Ain', 'Ghain', 'Fa', 'Qaf', 'Kaf', 'Lam', 'Meem',
  'Noon', 'Ha', 'Waw', 'Ya',
];

/* ---------- Content: the numbers ------------------------------
   One to twenty, named. The numerals themselves are built rather than
   listed — every script here writes them with the same positional
   system, and twenty hand-typed strings is twenty chances to mistype ৯
   for ৮. The names have to be listed: they aren't derivable, since
   এগারো through আঠারো, and eleven through nineteen, are their own words.
   -------------------------------------------------------------- */

const NUMBER_NAMES = {
  en: [
    '', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
    'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen',
    'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty',
  ],
  bn: [
    '', 'এক', 'দুই', 'তিন', 'চার', 'পাঁচ', 'ছয়', 'সাত', 'আট', 'নয়',
    'দশ', 'এগারো', 'বারো', 'তেরো', 'চৌদ্দ', 'পনেরো',
    'ষোলো', 'সতেরো', 'আঠারো', 'উনিশ', 'বিশ',
  ],
  es: [
    '', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve',
    'diez', 'once', 'doce', 'trece', 'catorce', 'quince',
    'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte',
  ],
  fr: [
    '', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf',
    'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze',
    'seize', 'dix-sept', 'dix-huit', 'dix-neuf', 'vingt',
  ],
  ar: [
    '', 'واحد', 'اثنان', 'ثلاثة', 'أربعة', 'خمسة', 'ستة', 'سبعة', 'ثمانية', 'تسعة',
    'عشرة', 'أحد عشر', 'اثنا عشر', 'ثلاثة عشر', 'أربعة عشر', 'خمسة عشر',
    'ستة عشر', 'سبعة عشر', 'ثمانية عشر', 'تسعة عشر', 'عشرون',
  ],
};

/* What gets counted out under a numeral. Deliberately the same in every
   language: quantity is the part that does not change between scripts,
   so it should not look like it has. */
const NUMBER_EMOJI = [
  '', '🍎', '🐝', '🐟', '🌸', '⭐', '🍓', '🦋', '🐧', '🍇', '🐢',
  '🌵', '🥕', '🍄', '🐬', '🍋', '🐞', '🌻', '🐙', '🍒', '🎈',
];

/* One row of digit faces per script that has its own. Both of these
   write numbers with the same positional system as Latin, so ১৭ and
   ١٧ are derived from 17 rather than listed — twenty hand-typed
   strings per script is twenty chances to mistype ৯ for ৮. */
const SCRIPT_DIGITS = {
  bangla: '০১২৩৪৫৬৭৮৯',
  arabic: '٠١٢٣٤٥٦٧٨٩',
};

const numeralIn = (script, n) =>
  String(n).replace(/\d/g, (d) => SCRIPT_DIGITS[script][+d]);

/* The name is the whole lesson here — he is collecting the word, and a
   sentence after it is one more thing to sit through before the next tap. */
const FRUITS = [
  ['Apple',       '🍎'], ['Banana',      '🍌'],
  ['Orange',      '🍊'], ['Grapes',      '🍇'],
  ['Strawberry',  '🍓'], ['Watermelon',  '🍉'],
  ['Pineapple',   '🍍'], ['Mango',       '🥭'],
  ['Peach',       '🍑'], ['Pear',        '🍐'],
  ['Cherries',    '🍒'], ['Lemon',       '🍋'],
  ['Kiwi',        '🥝'], ['Coconut',     '🥥'],
  ['Melon',       '🍈'], ['Blueberries', '🫐'],
  ['Avocado',     '🥑'], ['Tomato',      '🍅'],
  ['Guava',        '🍏'], ['Pomegranate', '🟠'],
  ['Pumpkin',      '🎃'],
  /* Same rule as the pumpkin: append only. Inserting would recolour
     every fruit after the new one, and he knows those tiles by colour. */
  ['Jackfruit',    '🟡'],
  ['Papaya',       '🧡'],
  ['Lychee',       '🔴'],
];

/* Bangladeshi kitchen vegetables. English name + emoji stay the photo
   slug and the game's ask-word; the third entry is the Bangla kitchen
   name shown and spoken when the board is set to বাংলা. Append-only if
   this list grows — same colour rule as fruit. */
const VEGETABLES = [
  ['Eggplant',       '🍆', { bn: 'বেগুন' }],
  ['Okra',           '🟢', { bn: 'ঢেঁড়স' }],
  ['Potato',         '🥔', { bn: 'আলু' }],
  ['Cauliflower',    '🤍', { bn: 'ফুলকপি' }],
  ['Cabbage',        '🥬', { bn: 'বাঁধাকপি' }],
  ['Cucumber',       '🥒', { bn: 'শসা' }],
  ['Carrot',         '🥕', { bn: 'গাজর' }],
  ['Radish',         '⚪', { bn: 'মুলা' }],
  ['Bottle Gourd',   '🍈', { bn: 'লাউ' }],
  ['Bitter Gourd',   '🟢', { bn: 'করলা' }],
  ['Green Chili',    '🌶️', { bn: 'কাঁচা মরিচ' }],
  ['Bean',           '🫛', { bn: 'শিম' }],
];

/* Everyday kids' clothes, English names. Same board language as fruit
   and vegetables. Append-only if the shelf grows. */
const CLOTHES = [
  ['T-shirt',  '👕'],
  ['Shirt',    '👔'],
  ['Pants',    '👖'],
  ['Shorts',   '🩳'],
  ['Dress',    '👗'],
  ['Cap',      '🧢'],
  ['Hat',      '👒'],
  ['Shoe',     '👟'],
  ['Sandal',   '👡'],
  ['Sock',     '🧦'],
  ['Jacket',   '🧥'],
  ['Sweater',  '🧶'],
];

/* Transport and vehicles kids see every day, English names. Same board
   language as fruit, vegetables and clothes. */
const VEHICLES = [
  ['Car',          '🚗'],
  ['Bus',          '🚌'],
  ['Truck',        '🚚'],
  ['Van',          '🚐'],
  ['Bike',         '🚲'],
  ['Motorbike',    '🏍️'],
  ['Rickshaw',     '🛺'],
  ['Train',        '🚆'],
  ['Plane',        '✈️'],
  ['Boat',         '⛵'],
  ['Ship',         '🚢'],
  ['Helicopter',   '🚁'],
  ['Ambulance',    '🚑'],
  ['Fire Truck',   '🚒'],
  ['Tractor',      '🚜'],
  ['Scooter',      '🛴'],
];

/* The third column is the noise itself, not a sentence about it. Where a
   real recording exists it plays that instead — the written noise is for
   the panel, and is only spoken by the ones with no recording. The ones
   that make no noise a child can say leave it empty. */
const ANIMALS = [
  ['Cat',      '🐱', 'Meow.'],
  ['Dog',      '🐶', 'Woof woof.'],
  ['Cow',      '🐮', 'Moo.'],
  ['Sheep',    '🐑', 'Baa.'],
  ['Goat',     '🐐', 'Maa.'],
  ['Pig',      '🐷', 'Oink oink.'],
  ['Horse',    '🐴', 'Neigh.'],
  ['Frog',     '🐸', 'Ribbit.'],
  ['Bee',      '🐝', 'Buzz.'],
  ['Mouse',    '🐭', 'Squeak.'],
  ['Snake',    '🐍', 'Hiss.'],
  ['Lion',     '🦁', 'Roar!'],
  ['Tiger',    '🐯', 'Grrr!'],
  ['Elephant', '🐘', 'Pawoo!'],
  ['Monkey',   '🐵', 'Ooh ooh aah aah.'],
  ['Rabbit',   '🐰'],
  ['Turtle',   '🐢'],
  /* P is for Panda on the letter board, F is for Fish and Z is for Zebra, and
     a child who meets an animal on one screen should find it on the shelf
     where the animals live. Appended rather than slotted in beside the other
     wild ones: `seedFor` is the position in this list, so inserting in the
     middle would repaint and re-tilt every animal after it, and he knows
     these tiles by colour. The panda and the zebra now have recordings;
     the fish still has none a child says back. */
  ['Panda',    '🐼'],
  ['Zebra',    '🦓'],
  ['Fish',     '🐟'],
  /* Same rule: append only. A donkey, a bear and a fox keep the colours
     he already knows on the tiles above them. */
  ['Donkey',   '🫏', 'Hee-haw.'],
  ['Bear',     '🐻', 'Grrr.'],
  ['Fox',      '🦊', 'Yip yip.'],
];

/* Birds get their own shelf, and the duck, the chicken, the owl and the
   penguin moved onto it — a shelf a child browses has to mean what it says,
   and the four of them were the only birds on the animal one. Their three
   recordings came with them; nothing about a duck changed except which tab
   it sits behind.

   Same third column, same rule: the noise itself, and only where a child can
   say it back. A peacock's scream and an eagle's cry are not sounds a
   three-year-old repeats, so those birds give their name and stop. */
const BIRDS = [
  ['Crow',       '🐦‍⬛', 'Caw caw.'],
  ['Pigeon',     '🕊️', 'Coo coo.'],
  ['Sparrow',    '🐦', 'Chirp chirp.'],
  ['Duck',       '🦆', 'Quack quack.'],
  ['Chicken',    '🐔', 'Cluck cluck.'],
  ['Parrot',     '🦜'],
  ['Myna',       '🐦'],
  ['Owl',        '🦉', 'Hoot hoot.'],
  ['Cuckoo',     '🐦', 'Cuckoo! Cuckoo!'],
  ['Woodpecker', '🐦', 'Tap tap tap.'],
  ['Kingfisher', '🐦'],
  ['Peacock',    '🦚'],
  ['Eagle',      '🦅'],
  ['Swan',       '🦢'],
  ['Flamingo',   '🦩'],
  ['Penguin',    '🐧'],
  ['Ostrich',    '🐦'],
  ['Goose',      '🪿', 'Honk honk.'],
  ['Turkey',     '🦃', 'Gobble gobble.'],
];

/* Things in the house. A chair is just a chair, and it has nothing to say
   for itself — the voice gives the name and stops. */
const HOUSEHOLD = [
  ['Chair',      '🪑'], ['Table',      '🍽️'],
  ['Bed',        '🛏️'], ['Pillow',     '🛌'],
  ['Sofa',       '🛋️'], ['Lamp',       '💡'],
  ['Clock',      '⏰'], ['Door',       '🚪'],
  ['Window',     '🪟'], ['Mirror',     '🪞'],
  ['Television', '📺'], ['Fan',        '🌀'],
  ['Spoon',      '🥄'], ['Fork',       '🍴'],
  ['Plate',      '🍽️'], ['Cup',        '☕'],
  ['Bowl',       '🥣'], ['Bottle',     '🧴'],
  ['Kettle',     '🫖'], ['Fridge',     '🧊'],
  ['Toothbrush', '🪥'], ['Soap',       '🧼'],
  ['Towel',      '🧖'], ['Comb',       '🪮'],
  ['Broom',      '🧹'], ['Bucket',     '🪣'],
  ['Key',        '🔑'], ['Scissors',   '✂️'],
  ['Book',       '📕'], ['Shoe',       '👟'],
  ['Umbrella',   '☂️'], ['Basket',     '🧺'],
];

/* Flowers earn their own shelf because a child meets them by name and
   nothing else — he is not going to check the petal count, he is going to
   point at the red one in the garden and say hibiscus. */
const FLOWERS = [
  ['Rose',      '🌹'], ['Sunflower', '🌻'],
  ['Tulip',     '🌷'], ['Daisy',     '🌼'],
  ['Lily',      '🪷'], ['Lotus',     '🪷'],
  ['Marigold',  '🌼'], ['Hibiscus',  '🌺'],
  ['Jasmine',   '🤍'], ['Orchid',    '🌸'],
  ['Daffodil',  '🌼'], ['Lavender',  '💜'],
];

/* People with jobs — the shelf he asked for, because a three-year-old
   meets these before he meets a flamingo: the doctor who looks in his
   ear, the man on the ladder outside, the woman driving the fire engine.

   The third column earns its place here in a way it doesn't on the fruit
   shelf. "Plumber" is a sound, not a picture; what makes it stick is what
   a plumber does, said in one short sentence a child can repeat. Every
   line is the job, not the person — no "he", no "she", because the
   photograph is one plumber and the word is all of them. */
const PROFESSIONS = [
  ['Doctor',         '🩺', 'A doctor helps you get better.'],
  ['Nurse',          '💉', 'A nurse takes care of you.'],
  ['Teacher',        '🍎', 'A teacher shows you how to read.'],
  ['Dentist',        '🦷', 'A dentist looks after your teeth.'],
  ['Firefighter',    '🚒', 'A firefighter puts out fires.'],
  ['Police Officer', '🚓', 'A police officer keeps us safe.'],
  ['Pilot',          '✈️', 'A pilot flies the aeroplane.'],
  ['Farmer',         '🚜', 'A farmer grows our food.'],
  ['Chef',           '🍳', 'A chef cooks the food.'],
  ['Engineer',       '⚙️', 'An engineer builds machines and bridges.'],
  ['Plumber',        '🔧', 'A plumber mends the pipes.'],
  ['Carpenter',      '🪚', 'A carpenter makes things out of wood.'],
  ['Electrician',    '💡', 'An electrician mends the wires.'],
  ['Mechanic',       '🔩', 'A mechanic fixes the car.'],
  ['Painter',        '🖌️', 'A painter paints the walls.'],
  ['Barber',         '✂️', 'A barber cuts your hair.'],
  ['Fisherman',      '🎣', 'A fisherman catches the fish.'],
  ['Scientist',      '🔬', 'A scientist finds out how things work.'],
  ['Astronaut',      '🚀', 'An astronaut flies up into space.'],
];

/* Each colour carries two values. `hex` is the true colour and fills the
   swatch — no gradient over it, or the child learns the wrong colour.
   `ink` is a darkened version used for the name, which has to stay
   readable on a cream card. `on` says whether the tile's own label
   should be light or dark. Examples lean on the fruit he already knows. */
const COLORS = [
  { name: 'Red',    hex: '#E23B32', ink: '#BF241C', on: 'light', pics: ['🍓', '🚒', '🍎'],
    line: 'Like a strawberry, a fire engine and an apple.' },
  { name: 'Orange', hex: '#F58220', ink: '#B85E06', on: 'light', pics: ['🍊', '🥕', '🏀'],
    line: 'Like an orange, a carrot and a basketball.' },
  { name: 'Yellow', hex: '#F7CE2B', ink: '#96700A', on: 'dark',  pics: ['🍋', '☀️', '🐥'],
    line: 'Like a lemon, the sun and a baby chick.' },
  { name: 'Green',  hex: '#34A05B', ink: '#20733F', on: 'light', pics: ['🥑', '🐸', '🌳'],
    line: 'Like an avocado, a frog and a tree.' },
  { name: 'Blue',   hex: '#2E6BD4', ink: '#2352A6', on: 'light', pics: ['🫐', '🌊', '🐳'],
    line: 'Like blueberries, the sea and a whale.' },
  { name: 'Purple', hex: '#8B4FCF', ink: '#6832A8', on: 'light', pics: ['🍇', '🍆', '💜'],
    line: 'Like grapes and an aubergine.' },
  { name: 'Pink',   hex: '#F27FB2', ink: '#C13B79', on: 'dark',  pics: ['🌸', '🐷', '🩰'],
    line: 'Like a blossom, a pig and ballet shoes.' },
  { name: 'Brown',  hex: '#8B5A2B', ink: '#6B4520', on: 'light', pics: ['🐻', '🍫', '🥥'],
    line: 'Like a bear, chocolate and a coconut.' },
  { name: 'Black',  hex: '#22252B', ink: '#22252B', on: 'light', pics: ['🐧', '🎩', '🌑'],
    line: 'Like a penguin, a top hat and the night sky.' },
  { name: 'White',  hex: '#FFFFFF', ink: '#78828F', on: 'dark',  pics: ['☁️', '🥛', '⛄'],
    line: 'Like a cloud, milk and a snowman.' },
  { name: 'Grey',   hex: '#9AA3AF', ink: '#5A6472', on: 'dark',  pics: ['🐘', '🪨', '🐺'],
    line: 'Like an elephant, a rock and a wolf.' },
];

/* Shapes are drawn, not photographed and not emoji — a real triangle has
   to be a real triangle, sharp at any size, and it has to give up its
   corners so they can be counted. Everything lives in a 100×100 box:
   `pts` for the straight-sided ones (which doubles as the list of corners
   to dot), `d` for the curved ones. `note` is the geometry a child can
   check; `line` is where it lives in the real world. */
const SHAPES = [
  { name: 'Circle', corners: 0,
    note: 'No corners at all — round the whole way round.',
    line: 'Like a ball, a cookie and a big wheel.', pics: ['⚽', '🍪', '🎡'],
    d: 'M 6 50 A 44 44 0 1 0 94 50 A 44 44 0 1 0 6 50 Z' },

  { name: 'Triangle', corners: 3,
    note: 'Three corners and three sides.',
    line: 'Like a slice of pizza, a mountain and a tent.', pics: ['🍕', '⛰️', '🎪'],
    pts: [[50, 8], [92, 88], [8, 88]] },

  { name: 'Square', corners: 4,
    note: 'Four corners, and all four sides are the same.',
    line: 'Like a waffle, a window and a box.', pics: ['🧇', '🪟', '📦'],
    pts: [[13, 13], [87, 13], [87, 87], [13, 87]] },

  { name: 'Rectangle', corners: 4,
    note: 'Four corners, two long sides and two short ones.',
    line: 'Like a door, a book and a phone.', pics: ['🚪', '📕', '📱'],
    pts: [[6, 26], [94, 26], [94, 74], [6, 74]] },

  { name: 'Oval', corners: 0,
    note: 'No corners — it is a circle that got squashed.',
    line: 'Like an egg, a rugby ball and a potato.', pics: ['🥚', '🏉', '🥔'],
    d: 'M 5 50 A 45 31 0 1 0 95 50 A 45 31 0 1 0 5 50 Z' },

  { name: 'Star', corners: 5, unit: 'points', dotEvery: 2,
    note: 'Five sharp points.',
    line: 'Like the stars up in the night sky.', pics: ['⭐', '🌟', '✨'],
    pts: [[50, 7], [60.6, 37.4], [92.8, 38.1], [67.1, 57.6], [76.5, 88.4],
          [50, 70], [23.5, 88.4], [32.9, 57.6], [7.2, 38.1], [39.4, 37.4]] },

  { name: 'Heart', corners: 0,
    note: 'Two bumps on top and one point at the bottom.',
    line: 'Like a card you give someone you love.', pics: ['❤️', '💌', '🎈'],
    d: 'M 50 91 C 20 69 7 51 7 34 C 7 18 19 9 31 9 C 40 9 47 14 50 21 '
     + 'C 53 14 60 9 69 9 C 81 9 93 18 93 34 C 93 51 80 69 50 91 Z' },

  { name: 'Diamond', corners: 4,
    note: 'Four corners, standing up on its tip.',
    line: 'Like a kite in the sky and a road sign.', pics: ['🪁', '💎', '⚠️'],
    pts: [[50, 6], [92, 50], [50, 94], [8, 50]] },

  { name: 'Pentagon', corners: 5,
    note: 'Five corners and five sides.',
    line: 'Like the black patches on a football.', pics: ['⚽', '🏠', '🛡️'],
    pts: [[50, 8], [91.9, 38.4], [75.9, 87.6], [24.1, 87.6], [8.1, 38.4]] },

  { name: 'Hexagon', corners: 6,
    note: 'Six corners and six sides.',
    line: 'Like a honeycomb and a snowflake.', pics: ['🍯', '🐝', '❄️'],
    pts: [[94, 50], [72, 88.1], [28, 88.1], [6, 50], [28, 11.9], [72, 11.9]] },

  { name: 'Crescent', corners: 0,
    note: 'A big curve with two sharp tips.',
    line: 'Like the moon at night and a croissant.', pics: ['🌙', '🥐', '🌛'],
    d: 'M 62 9.75 A 42 42 0 1 0 62 90.25 A 46 46 0 0 1 62 9.75 Z' },

  { name: 'Arrow', corners: 7,
    note: 'Seven corners, and it points the way to go.',
    line: 'Like a sign showing you where to turn.', pics: ['➡️', '🏹', '🧭'],
    pts: [[6, 38], [56, 38], [56, 16], [95, 50], [56, 84], [56, 62], [6, 62]] },
];

/* ---------- The body -----------------------------------------
   A boy, standing there to be poked. Tap his nose and he says "nose";
   tap his knee and he says "knee". That is the whole screen, and it is
   the only way this section was ever going to work — a close-up of an
   ear teaches you what an ear looks like, which he already knows. What
   he's after is where it is, and only a whole body pointed at with a
   finger can say that.

   `FIGURE` is the child, ordered back to front, and every piece names
   the part it belongs to (or none, for the shorts). `BODY` is the list
   of parts and where to ring them. Everything lives in a 240×450 box.
   -------------------------------------------------------------- */

/* Wider than the boy and taller than him by a little: the rings drawn
   round his hair and his toes reach past his outline, and a ring with
   its top sliced off stops looking like a ring. */
const BODY_BOX = '0 0 240 450';

const HAIR_PATH =
  'M 60 86 A 60 60 0 0 1 180 86 C 176 76 172 62 120 62 C 68 62 64 76 60 86 Z';
const NOSE_PATH = 'M 120 88 L 129 104 Q 120 110 111 104 Z';
const MOUTH_PATH = 'M 98 116 Q 120 142 142 116 Q 120 126 98 116 Z';
const TEETH_PATH = 'M 101 118 Q 120 128 141 118 Q 120 136 101 118 Z';
const SHORTS_PATH = 'M 74 244 Q 74 238 80 238 L 160 238 Q 166 238 166 244 '
                  + 'L 171 294 Q 172 302 164 302 L 133 302 Q 127 302 126 296 '
                  + 'L 120 266 L 114 296 Q 113 302 107 302 L 76 302 '
                  + 'Q 68 302 69 294 Z';

const FIGURE = [
  { part: 'legs',      tag: 'line', cls: 'bd-limb bd-leg', at: { x1: 102, y1: 274, x2: 98, y2: 396 } },
  { part: 'legs',      tag: 'line', cls: 'bd-limb bd-leg', at: { x1: 138, y1: 274, x2: 142, y2: 396 } },
  { part: 'arms',      tag: 'line', cls: 'bd-limb bd-arm', at: { x1: 88, y1: 186, x2: 54, y2: 262 } },
  { part: 'arms',      tag: 'line', cls: 'bd-limb bd-arm', at: { x1: 152, y1: 186, x2: 186, y2: 262 } },
  { part: 'tummy',     tag: 'rect', cls: 'bd-skin', at: { x: 78, y: 162, width: 84, height: 124, rx: 32 } },
  { part: 'shoulders', tag: 'circle', cls: 'bd-skin', at: { cx: 86, cy: 182, r: 19 } },
  { part: 'shoulders', tag: 'circle', cls: 'bd-skin', at: { cx: 154, cy: 182, r: 19 } },
  { part: null,        tag: 'path', cls: 'bd-shorts', at: { d: SHORTS_PATH } },
  { part: 'elbows',    tag: 'circle', cls: 'bd-joint', at: { cx: 71, cy: 224, r: 12 } },
  { part: 'elbows',    tag: 'circle', cls: 'bd-joint', at: { cx: 169, cy: 224, r: 12 } },
  { part: 'knees',     tag: 'circle', cls: 'bd-joint', at: { cx: 99, cy: 340, r: 14 } },
  { part: 'knees',     tag: 'circle', cls: 'bd-joint', at: { cx: 141, cy: 340, r: 14 } },
  { part: 'feet',      tag: 'ellipse', cls: 'bd-skin', at: { cx: 90, cy: 410, rx: 26, ry: 16 } },
  { part: 'feet',      tag: 'ellipse', cls: 'bd-skin', at: { cx: 150, cy: 410, rx: 26, ry: 16 } },
  { part: 'toes',      tag: 'circle', cls: 'bd-bump', at: { cx: 71, cy: 415, r: 5 } },
  { part: 'toes',      tag: 'circle', cls: 'bd-bump', at: { cx: 82, cy: 421, r: 5 } },
  { part: 'toes',      tag: 'circle', cls: 'bd-bump', at: { cx: 94, cy: 422, r: 5 } },
  { part: 'toes',      tag: 'circle', cls: 'bd-bump', at: { cx: 105, cy: 418, r: 4.5 } },
  { part: 'toes',      tag: 'circle', cls: 'bd-bump', at: { cx: 169, cy: 415, r: 5 } },
  { part: 'toes',      tag: 'circle', cls: 'bd-bump', at: { cx: 158, cy: 421, r: 5 } },
  { part: 'toes',      tag: 'circle', cls: 'bd-bump', at: { cx: 146, cy: 422, r: 5 } },
  { part: 'toes',      tag: 'circle', cls: 'bd-bump', at: { cx: 135, cy: 418, r: 4.5 } },
  { part: 'hands',     tag: 'circle', cls: 'bd-skin', at: { cx: 50, cy: 268, r: 19 } },
  { part: 'hands',     tag: 'circle', cls: 'bd-skin', at: { cx: 190, cy: 268, r: 19 } },
  { part: 'fingers',   tag: 'line', cls: 'bd-finger', at: { x1: 42, y1: 282, x2: 33, y2: 300 } },
  { part: 'fingers',   tag: 'line', cls: 'bd-finger', at: { x1: 52, y1: 285, x2: 49, y2: 305 } },
  { part: 'fingers',   tag: 'line', cls: 'bd-finger', at: { x1: 62, y1: 282, x2: 64, y2: 301 } },
  { part: 'fingers',   tag: 'line', cls: 'bd-finger', at: { x1: 198, y1: 282, x2: 207, y2: 300 } },
  { part: 'fingers',   tag: 'line', cls: 'bd-finger', at: { x1: 188, y1: 285, x2: 191, y2: 305 } },
  { part: 'fingers',   tag: 'line', cls: 'bd-finger', at: { x1: 178, y1: 282, x2: 176, y2: 301 } },
  { part: 'neck',      tag: 'rect', cls: 'bd-skin', at: { x: 105, y: 132, width: 30, height: 36, rx: 11 } },
  { part: 'ears',      tag: 'ellipse', cls: 'bd-ear', at: { cx: 60, cy: 94, rx: 11, ry: 16 } },
  { part: 'ears',      tag: 'ellipse', cls: 'bd-ear', at: { cx: 180, cy: 94, rx: 11, ry: 16 } },
  { part: 'head',      tag: 'circle', cls: 'bd-skin', at: { cx: 120, cy: 86, r: 60 } },
  { part: 'hair',      tag: 'path', cls: 'bd-hair', at: { d: HAIR_PATH } },
  { part: 'eyes',      tag: 'circle', cls: 'bd-eye', at: { cx: 99, cy: 84, r: 8 } },
  { part: 'eyes',      tag: 'circle', cls: 'bd-eye', at: { cx: 141, cy: 84, r: 8 } },
  { part: 'nose',      tag: 'path', cls: 'bd-nose', at: { d: NOSE_PATH } },
  { part: 'mouth',     tag: 'path', cls: 'bd-mouth', at: { d: MOUTH_PATH } },
  { part: 'teeth',     tag: 'path', cls: 'bd-teeth', at: { d: TEETH_PATH } },
];

/* Where the tapping happens. The drawing can't be its own target: a
   nose is nine pixels of path, an arm is a stroke with no fill at all,
   and a toe is smaller than the finger reaching for it. So the parts
   get a second, invisible set of shapes — round, generous, bigger than
   what they cover — laid over the child.

   Order is the whole trick. These are hit-tested front to back, so the
   list runs back to front: the tummy first and the teeth last. A knee
   sits on a leg, a finger on a hand, a tooth in a mouth, and every
   time the smaller thing has to win the tap, because the child who
   reaches for a knee is not reaching for a leg. */
const HITS = [
  { part: 'tummy',     tag: 'rect',    at: { x: 74, y: 156, width: 92, height: 96, rx: 30 } },
  { part: 'legs',      tag: 'rect',    at: { x: 74, y: 268, width: 50, height: 132, rx: 22 } },
  { part: 'legs',      tag: 'rect',    at: { x: 116, y: 268, width: 50, height: 132, rx: 22 } },
  { part: 'arms',      tag: 'line',    at: { x1: 88, y1: 186, x2: 54, y2: 262, 'stroke-width': 42 } },
  { part: 'arms',      tag: 'line',    at: { x1: 152, y1: 186, x2: 186, y2: 262, 'stroke-width': 42 } },
  { part: 'shoulders', tag: 'circle',  at: { cx: 84, cy: 180, r: 24 } },
  { part: 'shoulders', tag: 'circle',  at: { cx: 156, cy: 180, r: 24 } },
  { part: 'head',      tag: 'circle',  at: { cx: 120, cy: 86, r: 60 } },
  { part: 'hair',      tag: 'path',    at: { d: HAIR_PATH } },
  { part: 'neck',      tag: 'rect',    at: { x: 101, y: 130, width: 38, height: 40, rx: 14 } },
  { part: 'feet',      tag: 'ellipse', at: { cx: 90, cy: 406, rx: 32, ry: 20 } },
  { part: 'feet',      tag: 'ellipse', at: { cx: 150, cy: 406, rx: 32, ry: 20 } },
  { part: 'hands',     tag: 'circle',  at: { cx: 50, cy: 268, r: 24 } },
  { part: 'hands',     tag: 'circle',  at: { cx: 190, cy: 268, r: 24 } },
  { part: 'knees',     tag: 'circle',  at: { cx: 99, cy: 340, r: 19 } },
  { part: 'knees',     tag: 'circle',  at: { cx: 141, cy: 340, r: 19 } },
  { part: 'elbows',    tag: 'circle',  at: { cx: 71, cy: 224, r: 18 } },
  { part: 'elbows',    tag: 'circle',  at: { cx: 169, cy: 224, r: 18 } },
  { part: 'toes',      tag: 'ellipse', at: { cx: 88, cy: 420, rx: 24, ry: 12 } },
  { part: 'toes',      tag: 'ellipse', at: { cx: 152, cy: 420, rx: 24, ry: 12 } },
  { part: 'fingers',   tag: 'ellipse', at: { cx: 48, cy: 295, rx: 23, ry: 16 } },
  { part: 'fingers',   tag: 'ellipse', at: { cx: 192, cy: 295, rx: 23, ry: 16 } },
  { part: 'ears',      tag: 'ellipse', at: { cx: 59, cy: 94, rx: 16, ry: 21 } },
  { part: 'ears',      tag: 'ellipse', at: { cx: 181, cy: 94, rx: 16, ry: 21 } },
  { part: 'eyes',      tag: 'circle',  at: { cx: 99, cy: 84, r: 15 } },
  { part: 'eyes',      tag: 'circle',  at: { cx: 141, cy: 84, r: 15 } },
  { part: 'nose',      tag: 'circle',  at: { cx: 120, cy: 99, r: 13 } },
  { part: 'mouth',     tag: 'ellipse', at: { cx: 120, cy: 123, rx: 27, ry: 15 } },
  { part: 'teeth',     tag: 'ellipse', at: { cx: 120, cy: 124, rx: 13, ry: 7 } },
];

/* Plural where a grown-up would say it out loud — nobody asks a child
   to point at their eye. `ring` is where the marker lands, twice over
   for the parts there are two of, and it is the same in every language:
   a nose is in the same place in Dhaka and in Madrid, which is why this
   screen switches language rather than having one screen per language.

   `names` carries the part in each of them, and each is a name rather
   than a gloss — the screen shows one language at a time, and this is
   what it shows. Two Bangla pairs are worth knowing about, because
   colloquial Bangla runs them together and a child being asked to
   point needs them apart: হাত is the hand and বাহু the arm above it;
   পা is the leg and পায়ের পাতা the flat of the foot at the end of it.

   English stays the name the game asks by, because the game asks out
   loud in English. */
const BODY = [
  { key: 'head', ring: [[120, 86, 66]],
    names: { en: 'Head', bn: 'মাথা', es: 'Cabeza', fr: 'Tête', ar: 'رأس' } },
  { key: 'hair', ring: [[120, 56, 62]],
    names: { en: 'Hair', bn: 'চুল', es: 'Pelo', fr: 'Cheveux', ar: 'شعر' } },
  /* The Arabic pairs are duals — عينان, not the plural عيون — because
     the boy has exactly two of each, and the dual is how a grown-up
     pointing at both of them would say it. */
  { key: 'eyes', ring: [[99, 84, 17], [141, 84, 17]],
    names: { en: 'Eyes', bn: 'চোখ', es: 'Ojos', fr: 'Yeux', ar: 'عينان' } },
  { key: 'ears', ring: [[60, 94, 21], [180, 94, 21]],
    names: { en: 'Ears', bn: 'কান', es: 'Orejas', fr: 'Oreilles', ar: 'أذنان' } },
  { key: 'nose', ring: [[120, 99, 19]],
    names: { en: 'Nose', bn: 'নাক', es: 'Nariz', fr: 'Nez', ar: 'أنف' } },
  { key: 'mouth', ring: [[120, 124, 27]],
    names: { en: 'Mouth', bn: 'মুখ', es: 'Boca', fr: 'Bouche', ar: 'فم' } },
  { key: 'teeth', ring: [[120, 124, 27]],
    names: { en: 'Teeth', bn: 'দাঁত', es: 'Dientes', fr: 'Dents', ar: 'أسنان' } },
  { key: 'neck', ring: [[120, 152, 25]],
    names: { en: 'Neck', bn: 'গলা', es: 'Cuello', fr: 'Cou', ar: 'رقبة' } },
  { key: 'shoulders', ring: [[86, 182, 27], [154, 182, 27]],
    names: { en: 'Shoulders', bn: 'কাঁধ', es: 'Hombros', fr: 'Épaules', ar: 'كتفان' } },
  { key: 'arms', ring: [[71, 224, 46], [169, 224, 46]],
    names: { en: 'Arms', bn: 'বাহু', es: 'Brazos', fr: 'Bras', ar: 'ذراعان' } },
  { key: 'elbows', ring: [[71, 224, 21], [169, 224, 21]],
    names: { en: 'Elbows', bn: 'কনুই', es: 'Codos', fr: 'Coudes', ar: 'مرفقان' } },
  { key: 'hands', ring: [[50, 268, 27], [190, 268, 27]],
    names: { en: 'Hands', bn: 'হাত', es: 'Manos', fr: 'Mains', ar: 'يدان' } },
  { key: 'fingers', ring: [[48, 292, 27], [192, 292, 27]],
    names: { en: 'Fingers', bn: 'আঙুল', es: 'Dedos', fr: 'Doigts', ar: 'أصابع' } },
  { key: 'tummy', ring: [[120, 210, 46]],
    names: { en: 'Tummy', bn: 'পেট', es: 'Barriga', fr: 'Ventre', ar: 'بطن' } },
  { key: 'legs', ring: [[100, 336, 48], [140, 336, 48]],
    names: { en: 'Legs', bn: 'পা', es: 'Piernas', fr: 'Jambes', ar: 'ساقان' } },
  { key: 'knees', ring: [[99, 340, 20], [141, 340, 20]],
    names: { en: 'Knees', bn: 'হাঁটু', es: 'Rodillas', fr: 'Genoux', ar: 'ركبتان' } },
  { key: 'feet', ring: [[90, 412, 32], [150, 412, 32]],
    names: { en: 'Feet', bn: 'পায়ের পাতা', es: 'Pies', fr: 'Pieds', ar: 'قدمان' } },
  { key: 'toes', ring: [[90, 419, 28], [150, 419, 28]],
    names: { en: 'Toes', bn: 'পায়ের আঙুল', es: 'Dedos del pie', fr: 'Orteils',
             ar: 'أصابع القدم' } },
];

/* ---------- The languages ------------------------------------
   Every language the board can be set to, and everything that differs
   between them, in one table. A language is an alphabet, a set of
   number names, a name for each body part, and the answer to two
   questions: what voice says it, and where its own colours start on
   the palette.

   Language used to be a tab — an English board with a বাংলা tab beside
   it. That works for exactly two languages and then runs out of room:
   eight tabs was already the most a phone could carry. So language
   stopped being a place and became a switch on the screens that have
   it, the way it always was on the body screen. The rule it was
   protecting is untouched, because the rule was never "separate tabs":
   it is that only one language is ever on the screen. A switch keeps
   that. A subtitle under a numeral is what broke it.

   `ids` are load-bearing and must not be tidied. A tile's id is what
   `state.seen` remembers, so the English letters stay 'LA'…'LZ' and
   the Bangla ones 'BL0'…'BL46' — the shape they had before there was a
   registry. Renaming them would silently empty every board already on
   a fridge.
   -------------------------------------------------------------- */

const LANGS = {

  en: {
    code: 'en',
    native: 'English',
    label: 'English',
    /* What to match a voice's `lang` against, and what to tag the
       utterance with when one is found. */
    voice: 'en',
    speech: 'en-US',
    script: 'latin',
    /* Latin letters come in pairs and the panel shows both; a বর্ণ has
       no lowercase partner, and an empty slot under it is a hole. */
    hasCase: true,
    letters: ALPHABETS.en,
    numbers: NUMBER_NAMES.en,
    letterId: (face, i) => 'L' + face,
    numberId: (n) => 'N' + n,
    /* Where this language's tiles start in the six-colour palette. Each
       language gets its own offset so two alphabets never run the same
       sequence of colours down the grid and invite being read as
       translations of each other. The English and Bangla numbers are
       kept exactly where they were, because a letter that changes
       colour is a letter a child has to learn again. */
    seedLetter: 0,
    seedNumber: 2,
    /* Spoken by the device when it has a voice. When it hasn't — a TV
       browser is the usual case — `speak()` plays a file from
       sounds/voice/en/ instead, so English is never silent. */
    clips: null,
    hint: {
      letters: 'Tap a letter to hear it.',
      numbers: 'Tap a number to hear it.',
      body: 'Tap the boy — his nose, his hand, his toes.',
    },
  },

  /* The one language here that is spoken from files rather than by the
     browser. Almost no device ships a bn voice, and one handed সাত
     either says nothing or guesses in English — so all 86 letter clips,
     20 numbers, 18 body parts and the kitchen vegetables are recordings
     of a real person, the same voice on every device, offline. See
     sounds/CREDITS.md.

     Nothing on this screen is ever labelled in English, the hints
     included: a বর্ণ with an English caption underneath is a screen
     about English with Bangla decoration. */
  bn: {
    code: 'bn',
    native: 'বাংলা',
    label: 'Bangla',
    voice: 'bn',
    speech: 'bn-BD',
    script: 'bangla',
    hasCase: false,
    letters: ALPHABETS.bn,
    numbers: NUMBER_NAMES.bn,
    letterId: (face, i) => 'BL' + i,
    numberId: (n) => 'BN' + n,
    seedLetter: 1,
    seedNumber: 6,
    clips: {
      /* `n` is the position on the chart and the filename both — অ is 1,
         and its two clips are letters/1.m4a and letters/1-word.m4a. The
         order of ALPHABETS.bn is therefore not cosmetic. */
      letter: (it) => `sounds/bangla/letters/${it.n}.m4a`,
      /* A letter that starts no word has no second clip. */
      letterWord: (it) => (it.word ? `sounds/bangla/letters/${it.n}-word.m4a` : null),
      number: (it) => `sounds/bangla/${it.n}.m4a`,
      body: (it) => `sounds/bangla/body/${it.key}.m4a`,
      /* Kitchen vegetables: slug matches the photo filename. */
      veg: (it) => `sounds/bangla/veg/${it.slug}.m4a`,
    },
    hint: {
      letters: 'একটি বর্ণে টোকা দাও।',
      numbers: 'একটি সংখ্যায় টোকা দাও।',
      body: 'ছেলেটিকে টোকা দাও — তার নাক, তার হাত, তার পায়ের আঙুল।',
      veg: 'একটি সবজিতে টোকা দাও।',
    },
  },

  es: {
    code: 'es',
    native: 'Español',
    label: 'Spanish',
    voice: 'es',
    speech: 'es-ES',
    script: 'latin',
    hasCase: true,
    letters: ALPHABETS.es,
    numbers: NUMBER_NAMES.es,
    letterId: (face, i) => 'Les' + i,
    numberId: (n) => 'Nes' + n,
    seedLetter: 3,
    seedNumber: 5,
    /* Spoken from files, the way বাংলা is, so a tablet with no Spanish
       voice can still offer the language. */
    clips: {
      letter: (it) => `sounds/voice/es/letters/${it.n}.m4a`,
      letterWord: (it) => (it.word ? `sounds/voice/es/letters/${it.n}-word.m4a` : null),
      number: (it) => `sounds/voice/es/${it.n}.m4a`,
      body: (it) => `sounds/voice/es/body/${it.key}.m4a`,
    },
    hint: {
      letters: 'Toca una letra para oírla.',
      numbers: 'Toca un número para oírlo.',
      body: 'Toca al niño — su nariz, su mano, sus dedos del pie.',
    },
  },

  fr: {
    code: 'fr',
    native: 'Français',
    label: 'French',
    voice: 'fr',
    speech: 'fr-FR',
    script: 'latin',
    hasCase: true,
    letters: ALPHABETS.fr,
    numbers: NUMBER_NAMES.fr,
    letterId: (face, i) => 'Lfr' + i,
    numberId: (n) => 'Nfr' + n,
    seedLetter: 4,
    seedNumber: 0,
    clips: {
      letter: (it) => `sounds/voice/fr/letters/${it.n}.m4a`,
      letterWord: (it) => (it.word ? `sounds/voice/fr/letters/${it.n}-word.m4a` : null),
      number: (it) => `sounds/voice/fr/${it.n}.m4a`,
      body: (it) => `sounds/voice/fr/body/${it.key}.m4a`,
    },
    hint: {
      letters: 'Touche une lettre pour l’entendre.',
      numbers: 'Touche un chiffre pour l’entendre.',
      body: 'Touche le garçon — son nez, sa main, ses orteils.',
    },
  },

  /* The letter names are recorded (see `clips` below), so the language
     is always offered (see `langAvailable`); the numbers and the body
     are spoken by the device's Arabic voice when it has one, and stay
     silent rather than mispronounced when it hasn't. Two
     things are new here and neither is a special case elsewhere:
     `dir`, because Arabic runs right to left and the panels and hints
     have to run with it, and the numerals, which come out of
     SCRIPT_DIGITS as the Eastern Arabic ٧ a child in an Arabic
     classroom actually meets — not the Western 7 that only shares an
     ancestor with it. */
  ar: {
    code: 'ar',
    native: 'العربية',
    label: 'Arabic',
    voice: 'ar',
    speech: 'ar-SA',
    script: 'arabic',
    dir: 'rtl',
    hasCase: false,
    letters: ALPHABETS.ar,
    /* English name under each letter, on the tile and in the panel. */
    latin: ARABIC_LATIN,
    numbers: NUMBER_NAMES.ar,
    letterId: (face, i) => 'Lar' + i,
    numberId: (n) => 'Nar' + n,
    seedLetter: 5,
    seedNumber: 3,
    /* Letter names only, one Lingua Libre recording per letter (CC0,
       CC BY, and CC BY-SA for ب, د and و; see sounds/CREDITS.md). New
       folder, not new files under letters/, because MEDIA never
       expires a filename. Numbers and body parts use the device voice. */
    clips: {
      letter: (it) => `sounds/arabic/names/${it.n}.m4a`,
      letterWord: () => null,
      number: () => null,
      body: () => null,
    },
    sayName: true,
    hint: {
      letters: 'المس حرفًا لتسمعه.',
      numbers: 'المس رقمًا لتسمعه.',
      body: 'المس الولد — أنفه ويده وأصابع قدميه.',
    },
  },
};

/* Registry order, which is the order the switch and the picker use.
   English first because it is the language the app itself is written
   in — the labels in the grown-ups drawer, and the game. */
const LANG_CODES = Object.keys(LANGS);

const MAX_NUMBER = 20;
const ROUNDS_PER_GAME = 10;

/* Every item — letter or number, in whichever language — shares one
   shape, so the grid, the panel and the game all render from the same
   object. `lang` is the only field the registry added, and it is what
   tells a tile which voice to speak with, which typeface it is set in,
   and where its colours come from. */

function lettersFor(code) {
  const L = LANGS[code];
  return L.letters.map(([face, word, emoji], i) => ({
    kind: 'letter',
    lang: code,
    id: L.letterId(face, i),
    index: i,
    /* Position on the chart, which for a recorded language is also the
       clip number: অ is 1 and its files are letters/1*.m4a. */
    n: i + 1,
    face,
    /* Derived, not listed, so Ñ and É get theirs right with no second
       column to keep in step. Bangla has no lowercase at all and says
       so through `hasCase`, rather than by carrying an empty string
       the panel has to guess the meaning of. */
    lower: L.hasCase ? face.toLowerCase() : '',
    word: word || '',
    emoji: emoji || '',
    latin: (L.latin && L.latin[i]) || '',
    /* Arabic speaks the letter's name (ألف) and stops. Face-plus-word
       is the English chart: "A. Apple." */
    say: L.sayName
      ? `${word || face}.`
      : (word ? `${face}. ${word}.` : face),
  }));
}

/* The numeral, the name, and that many pictures — the same panel in
   every language, because counting is the part that doesn't change. */
function numbersFor(code) {
  const L = LANGS[code];
  return Array.from({ length: MAX_NUMBER }, (_, i) => {
    const n = i + 1;
    return {
      kind: 'number',
      lang: code,
      id: L.numberId(n),
      index: i,
      n,
      face: SCRIPT_DIGITS[L.script] ? numeralIn(L.script, n) : String(n),
      word: L.numbers[n],
      lower: L.numbers[n],
      emoji: NUMBER_EMOJI[n],
      say: L.numbers[n],
    };
  });
}

/* Built for every language, not only the ones switched on. The lists
   are small, and `byId` has to be able to find a tile explored under a
   language that has since been switched off — turning Spanish back on
   should find the board the way he left it, not blank. */
const LETTERS_BY_LANG = {};
const NUMBERS_BY_LANG = {};
LANG_CODES.forEach((code) => {
  LETTERS_BY_LANG[code] = lettersFor(code);
  NUMBERS_BY_LANG[code] = numbersFor(code);
});

/* Only the English lists carry the words to be asked with, because the
   game asks out loud and it asks in English — see "The game stays in
   English" in the README. An item with no `askPrefix` can be tapped
   and named but never made into a question. */
LETTERS_BY_LANG.en.forEach((it) => {
  it.askPrefix = 'Find the letter ';
  it.askFace = it.face;
});
NUMBERS_BY_LANG.en.forEach((it) => {
  it.askPrefix = 'Find the number ';
  it.askFace = it.face;
});

/* A row with no third entry has nothing to add out loud, and says so by
   leaving `line` empty — the panel drops the second line and the voice
   stops after the name.

   `sayName` splits the two: the line stays on the panel to be read and
   is kept out of the voice. Jobs use it. What a plumber does is worth
   printing under his name, and worth a grown-up reading aloud, but
   spoken on every single tap it turns a tap into a lecture — the same
   reason a shape says "Triangle" and leaves the corner count on the
   page. */
function pictureItems(rows, group, prefix, { sayName = false } = {}) {
  return rows.map((row, i) => {
    const name = row[0];
    const emoji = row[1];
    /* A plain string in the third slot is the spoken/printed line
       (animals, jobs). An object there is extra language names — the
       vegetables carry `{ bn: '...' }` so বাংলা can label the shelf
       without inventing a second English sentence. */
    let line = '';
    let names;
    if (row[2] && typeof row[2] === 'object') {
      names = { en: name, ...row[2] };
    } else {
      line = row[2] || '';
      if (row[3] && typeof row[3] === 'object') {
        names = { en: name, ...row[3] };
      }
    }
    const item = {
      kind: 'picture',
      group,
      id: prefix + i,
      index: i,
      face: emoji,
      caption: name,
      word: name,
      emoji,
      slug: name.toLowerCase().replace(/\s+/g, '-'),
      line,
      say: line && !sayName ? `${name}. ${line}` : `${name}.`,
      askPrefix: 'Find the ',
      askFace: name.toLowerCase(),
    };
    if (names) item.names = names;
    return item;
  });
}

const fruitItems = pictureItems(FRUITS, 'fruit', 'F');
const vegItems = pictureItems(VEGETABLES, 'veg', 'V');
const clothesItems = pictureItems(CLOTHES, 'clothes', 'K');
const vehicleItems = pictureItems(VEHICLES, 'vehicle', 'T');
const animalItems = pictureItems(ANIMALS, 'animal', 'A');
/* 'R' because B is the body's and BN the Bangla numbers' — `byId` is one
   flat map and a second B0 would quietly shadow the head. */
const birdItems = pictureItems(BIRDS, 'bird', 'R');
const homeItems = pictureItems(HOUSEHOLD, 'home', 'H');
const flowerItems = pictureItems(FLOWERS, 'flower', 'W');
/* 'J' for job: P is free but reads as picture, and the ids in this map
   are read by a grown-up looking at saved progress. */
const jobItems = pictureItems(PROFESSIONS, 'job', 'J', { sayName: true });
const pictureAll = [...fruitItems, ...vegItems, ...clothesItems, ...vehicleItems, ...animalItems, ...birdItems,
                    ...flowerItems, ...homeItems, ...jobItems];

const PICTURE_GROUPS = {
  fruit:  { list: fruitItems,  grid: 'fruitGrid',
            hint: 'Tap a fruit to hear its name.' },
  veg:    { list: vegItems,    grid: 'vegGrid',
            hint: 'Tap a vegetable to hear its name.' },
  clothes:{ list: clothesItems, grid: 'clothesGrid',
            hint: 'Tap a piece of clothing to hear its name.' },
  vehicle:{ list: vehicleItems, grid: 'vehicleGrid',
            hint: 'Tap a vehicle to hear its name.' },
  animal: { list: animalItems, grid: 'animalGrid',
            hint: 'Tap an animal to hear what it says.' },
  bird:   { list: birdItems,   grid: 'birdGrid',
            hint: 'Tap a bird to hear its name.' },
  flower: { list: flowerItems, grid: 'flowerGrid',
            hint: 'Tap a flower to hear its name.' },
  home:   { list: homeItems,   grid: 'homeGrid',
            hint: 'Tap a thing to hear its name.' },
  job:    { list: jobItems,    grid: 'jobGrid',
            hint: 'Tap someone to hear what they do.' },
};

const colorItems = COLORS.map((c, i) => ({
  kind: 'color',
  id: 'C' + i,
  index: i,
  hex: c.hex,
  ink: c.ink,
  on: c.on,
  pics: c.pics,
  word: c.name,
  caption: c.name,
  line: c.line,
  say: `${c.name}. ${c.line}`,
  askPrefix: 'Find the ',
  askFace: c.name.toLowerCase(),
  askSuffix: ' one',
}));

function pathFromPoints(pts) {
  return 'M ' + pts.map((p) => p.join(' ')).join(' L ') + ' Z';
}

const shapeItems = SHAPES.map((s, i) => ({
  kind: 'shape',
  id: 'S' + i,
  index: i,
  word: s.name,
  caption: s.name,
  corners: s.corners,
  /* A star has ten vertices but five points — that's what a child counts,
     so it says which ones to dot and what to call them. */
  unit: s.unit || 'corners',
  dotEvery: s.dotEvery || 1,
  pts: s.pts || null,
  d: s.d || pathFromPoints(s.pts),
  note: s.note,
  line: s.line,
  pics: s.pics,
  /* The name and nothing else. The corner count and the examples stay on
     the panel to be looked at — spoken, they turn a tap into a lecture. */
  say: `${s.name}.`,
  askPrefix: 'Find the ',
  askFace: s.name.toLowerCase(),
}));

/* One item per part. `names` is every language's word for it; `word`
   and `say` stay English because that is what the game reads, and the
   game asks in English. Same `id` in every language — a nose he has
   already met is a nose he has met, and changing the label shouldn't
   empty the board of its ticks. */
const bodyItems = BODY.map((b, i) => ({
  kind: 'body',
  id: 'B' + i,
  index: i,
  key: b.key,
  names: b.names,
  word: b.names.en,
  caption: b.names.en,
  ring: b.ring,
  say: `${b.names.en}.`,
  askPrefix: 'Find the ',
  askFace: b.names.en.toLowerCase(),
}));

const bodyByKey = new Map(bodyItems.map((it) => [it.key, it]));

/* ---------- Words: actions, feelings, opposites, where -------
   The words a three-year-old needs to make a sentence of three or
   four: what someone is doing, how they feel, how big or full a
   thing is, and where it is. Nouns alone don't make sentences.

   Actions are photographs of animals doing the thing — a dog running,
   a cat asleep. An animal shows a verb as clearly as a person does,
   and none of them is somebody else's child. Feelings, opposites and
   places are drawn, like the shapes: a frown has to be a frown at any
   size, and a ball has to be exactly *under* the box, not near it.
   -------------------------------------------------------------- */

const ACTIONS = [
  { word: 'Running',  slug: 'action-run',   emoji: '🏃', line: 'The dog is running.' },
  { word: 'Jumping',  slug: 'action-jump',  emoji: '🐸', line: 'The dog is jumping.' },
  { word: 'Swimming', slug: 'action-swim',  emoji: '🏊', line: 'The dog is swimming.' },
  { word: 'Flying',   slug: 'action-fly',   emoji: '🕊️', line: 'The bird is flying.' },
  { word: 'Eating',   slug: 'action-eat',   emoji: '🐿️', line: 'The squirrel is eating.' },
  { word: 'Drinking', slug: 'action-drink', emoji: '🐈', line: 'The cat is drinking.' },
  { word: 'Sleeping', slug: 'action-sleep', emoji: '😴', line: 'The cat is sleeping.' },
  { word: 'Climbing', slug: 'action-climb', emoji: '🧗', line: 'The cat is climbing.' },
  { word: 'Walking',  slug: 'action-walk',  emoji: '🐘', line: 'The elephant is walking.' },
  { word: 'Digging',  slug: 'action-dig',   emoji: '🐕', line: 'The dog is digging.' },
  { word: 'Washing',  slug: 'action-wash',  emoji: '🐘', line: 'The elephant is washing.' },
  { word: 'Playing',  slug: 'action-play',  emoji: '🐶', line: 'The puppies are playing.' },
  { word: 'Sitting',  slug: 'action-sit',   emoji: '🐕', line: 'The dog is sitting.' },
  { word: 'Rolling',  slug: 'action-roll',  emoji: '🐕', line: 'The dog is rolling.' },
  { word: 'Hugging',  slug: 'action-hug',   emoji: '🐒', line: 'The monkeys are hugging.' },
];

/* Each face is a few parameters, drawn by makeFaceArt. */
const FEELINGS = [
  { word: 'Happy',     face: 'happy',     line: 'A big smile.' },
  { word: 'Sad',       face: 'sad',       line: 'A frown and a tear.' },
  { word: 'Angry',     face: 'angry',     line: 'Cross eyebrows, red cheeks.' },
  { word: 'Scared',    face: 'scared',    line: 'Eyes wide, mouth wobbly.' },
  { word: 'Surprised', face: 'surprised', line: 'Oh! A round mouth.' },
  { word: 'Sleepy',    face: 'sleepy',    line: 'Eyes closing. Yawn.' },
  { word: 'Silly',     face: 'silly',     line: 'Tongue out, one eye shut.' },
];

/* In pairs, side by side on the grid, so each word sits next to its
   opposite. Big and small, fast and slow are the photographs already
   on the shelves; the rest are drawn. */
const OPPOSITES = [
  { word: 'Big',    pair: 'Small',  photo: 'elephant', emoji: '🐘', line: 'The elephant is big.' },
  { word: 'Small',  pair: 'Big',    photo: 'mouse',    emoji: '🐭', line: 'The mouse is small.' },
  { word: 'Fast',   pair: 'Slow',   photo: 'rabbit',   emoji: '🐇', line: 'The rabbit is fast.' },
  { word: 'Slow',   pair: 'Fast',   photo: 'turtle',   emoji: '🐢', line: 'The turtle is slow.' },
  { word: 'Up',     pair: 'Down',   art: 'up',     line: 'The balloon goes up.' },
  { word: 'Down',   pair: 'Up',     art: 'down',   line: 'The ball falls down.' },
  { word: 'Full',   pair: 'Empty',  art: 'full',   line: 'The glass is full.' },
  { word: 'Empty',  pair: 'Full',   art: 'empty',  line: 'The glass is empty.' },
  { word: 'Open',   pair: 'Closed', art: 'open',   line: 'The door is open.' },
  { word: 'Closed', pair: 'Open',   art: 'closed', line: 'The door is closed.' },
  { word: 'Long',   pair: 'Short',  art: 'long',   line: 'A long pencil.' },
  { word: 'Short',  pair: 'Long',   art: 'short',  line: 'A short pencil.' },
  { word: 'Hot',    pair: 'Cold',   art: 'hot',    line: 'The sun is hot.' },
  { word: 'Cold',   pair: 'Hot',    art: 'cold',   line: 'The snow is cold.' },
  { word: 'Day',    pair: 'Night',  art: 'day',    line: 'The sun is out. It is day.' },
  { word: 'Night',  pair: 'Day',    art: 'night',  line: 'The moon is out. It is night.' },
];

/* One red ball and six places. "On" and "under" use a table, because
   under a box sitting on the floor is nowhere; the rest use a box.
   The phrases are the ones a child hears anyway — under the table, in
   the box. */
const PLACES = [
  { word: 'In',       place: 'in',     thing: 'box',   say: 'In the box.' },
  { word: 'On',       place: 'on',     thing: 'table', say: 'On the table.' },
  { word: 'Under',    place: 'under',  thing: 'table', say: 'Under the table.' },
  { word: 'Next to',  place: 'next',   thing: 'box',   say: 'Next to the box.' },
  { word: 'Behind',   place: 'behind', thing: 'box',   say: 'Behind the box.' },
  { word: 'In front', place: 'front',  thing: 'box',   say: 'In front of the box.' },
];

function wordItems(rows, group, prefix, ask) {
  return rows.map((r, i) => {
    const item = {
      ...r,
      kind: 'word',
      group,
      id: prefix + i,
      index: i,
      caption: r.word,
      line: r.line || (r.say ? `The ball is ${r.say.toLowerCase()}` : ''),
      say: r.say || `${r.word}.`,
      ...ask(r),
    };
    if (r.photo) item.slug = r.photo;
    return item;
  });
}

const actionItems = wordItems(ACTIONS, 'action', 'X',
  (r) => ({ askPrefix: 'Who is ', askFace: r.word.toLowerCase(), askSuffix: '?' }));
const feelingItems = wordItems(FEELINGS, 'feeling', 'E',
  (r) => ({ askPrefix: 'Who is ', askFace: r.word.toLowerCase(), askSuffix: '?' }));
const oppositeItems = wordItems(OPPOSITES, 'opposite', 'O',
  (r) => ({ askPrefix: 'Which one is ', askFace: r.word.toLowerCase(), askSuffix: '?' }));
const placeItems = wordItems(PLACES, 'place', 'P',
  (r) => ({ askPrefix: 'Find the ball ', askFace: r.say.replace(/ the \w+\.$/, '').toLowerCase(), askSuffix: ` the ${r.thing}` }));

/* Which screen each group of words lives on. */
const WORD_SCREENS = {
  actions:   { group: 'action',   list: actionItems,   title: 'Actions',   hint: 'Tap to hear what they are doing.' },
  feelings:  { group: 'feeling',  list: feelingItems,  title: 'Feelings',  hint: 'Tap a face. How does it feel?' },
  opposites: { group: 'opposite', list: oppositeItems, title: 'Opposites', hint: 'Big and small, up and down. Tap one.' },
  where:     { group: 'place',    list: placeItems,    title: 'Where?',    hint: 'Where is the ball? Tap to hear.' },
};
const WORD_SCREEN_OF = Object.fromEntries(Object.entries(WORD_SCREENS).map(([k, v]) => [v.group, k]));

const allItems = [
  ...LANG_CODES.flatMap((c) => LETTERS_BY_LANG[c]),
  ...LANG_CODES.flatMap((c) => NUMBERS_BY_LANG[c]),
  ...pictureAll, ...colorItems, ...shapeItems, ...bodyItems,
  ...actionItems, ...feelingItems, ...oppositeItems, ...placeItems,
];
const byId = new Map(allItems.map((it) => [it.id, it]));

function listFor(item) {
  if (item.kind === 'letter') return LETTERS_BY_LANG[item.lang];
  if (item.kind === 'number') return NUMBERS_BY_LANG[item.lang];
  if (item.kind === 'color') return colorItems;
  if (item.kind === 'shape') return shapeItems;
  if (item.kind === 'body') return bodyItems;
  if (item.kind === 'word') return WORD_SCREENS[WORD_SCREEN_OF[item.group]].list;
  return PICTURE_GROUPS[item.group].list;
}

function askOf(item) {
  return item.askPrefix + item.askFace + (item.askSuffix || '');
}

/* ---------- Saved progress ---------------------------------- */

/* ---------- Who is playing ------------------------------------
   One device, several children: siblings, or a classroom's tablet.
   The first child is the board as it always was, so its progress stays
   under the original keys and a board from before profiles loses
   nothing; every other child's keys carry a suffix — `wekids-v1:p2`.
   The child is chosen before anything else is read, and changing child
   reloads the page, so nothing below ever has to know there is more
   than one. */

const PROFILES_KEY = 'wekids-profiles';
const AVATARS = ['🦁', '🐼', '🦊', '🐸', '🐵', '🐰', '🐯', '🐨', '🦄', '🐙', '🐢', '🦉'];
const MAX_PROFILES = 8;

function loadProfiles() {
  let raw = null;
  try { raw = JSON.parse(localStorage.getItem(PROFILES_KEY) || 'null'); } catch { raw = null; }
  const seen = new Set();
  const list = (raw && Array.isArray(raw.list) ? raw.list : [])
    .filter((p) => p && /^p\d+$/.test(p.id) && !seen.has(p.id) && seen.add(p.id))
    .slice(0, MAX_PROFILES)
    .map((p) => ({ id: p.id, name: String(p.name || '').slice(0, 20), emoji: AVATARS.includes(p.emoji) ? p.emoji : AVATARS[0] }));
  if (!list.length) list.push({ id: 'p1', name: '', emoji: AVATARS[0] });
  const active = list.some((p) => p.id === (raw && raw.active)) ? raw.active : list[0].id;
  return { active, list };
}

const PROFILES = loadProfiles();
const profileKey = (base, id = PROFILES.active) => (id === 'p1' ? base : `${base}:${id}`);

const STORE_KEY = profileKey('wekids-v1');

/* localStorage throws, rather than answering null, where a browser has
   site storage switched off. A setting that can't be read is its
   default, and one that can't be written is forgotten — never a blank
   board because a read at start-up threw. */
function pref(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function setPref(key, value) {
  try { localStorage.setItem(key, value); } catch { /* forgets */ }
}

/* Before it was WeKids the board saved under other names. Moved once,
   on this device, the first time WeKids opens, so a tablet that already
   had stars, ticks and languages keeps them. The old key goes only
   after the new one is written. */
[
  ['magnet-board-v1', 'wekids-v1'],
  ['kiddo-own-voice-button', 'wekids-own-voice'],
  ['kiddo-letter-mode', 'wekids-letter-mode'],
].forEach(([from, to]) => {
  try {
    const old = localStorage.getItem(from);
    if (old === null) return;
    if (localStorage.getItem(to) === null) localStorage.setItem(to, old);
    localStorage.removeItem(from);
  } catch { /* storage off: nothing to move */ }
});

const defaultState = {
  stars: 0, seen: [], muted: false, focusMode: false,
  /* Which languages are switched on, and which one the board is
     showing. Two settings rather than one: a household that wants
     English and বাংলা and nothing else shouldn't have to walk past
     Spanish and French every time it flips the switch. */
  langs: ['en'], lang: 'en', chosen: false,
};

/* What to switch on before anybody has said. The device's own language
   if this board has it, and English either way — a Spanish tablet
   opening on an English board with the Spanish hidden behind a switch
   nobody knows is there is exactly how a second language ends up
   unused. */
function defaultLangs() {
  const want = new Set(['en']);
  [navigator.language, ...(navigator.languages || [])].forEach((tag) => {
    const code = String(tag || '').slice(0, 2).toLowerCase();
    if (LANGS[code]) want.add(code);
  });
  return LANG_CODES.filter((c) => want.has(c));
}

function defaultLang() {
  const first = String(navigator.language || '').slice(0, 2).toLowerCase();
  return LANGS[first] ? first : 'en';
}

function load() {
  let raw = null;
  try {
    raw = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
  } catch {
    raw = null;
  }

  if (!raw || typeof raw !== 'object') {
    return { ...defaultState, langs: defaultLangs(), lang: defaultLang() };
  }

  const out = { ...defaultState, ...raw };

  /* Before the registry there were exactly two languages, both always
     on, and `bodyLang` was where the body screen's choice lived. Carry
     both across, and count the choice as already made: a board that is
     already on a fridge and already works should not meet a setup
     screen the next time a three-year-old opens it. The picker is in
     the grown-ups drawer for whoever wants it. */
  if (!Array.isArray(raw.langs)) {
    out.langs = ['en', 'bn'];
    out.lang = raw.bodyLang === 'bn' ? 'bn' : 'en';
    out.chosen = true;
  }

  /* Registry order, not saved order, and nothing in it that isn't a
     language any more — so a corrupted save can't leave the board with
     no words on it. */
  out.langs = LANG_CODES.filter((c) => out.langs.includes(c));
  if (!out.langs.length) out.langs = ['en'];
  if (!LANGS[out.lang] || !out.langs.includes(out.lang)) out.lang = out.langs[0];
  return out;
}

function save() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      stars: state.stars,
      seen: [...state.seen],
      muted: state.muted,
      focusMode: state.focusMode,
      langs: state.langs,
      lang: state.lang,
      chosen: state.chosen,
    }));
  } catch {
    /* Private browsing — the app still works, it just forgets. */
  }
}

const saved = load();
const state = {
  stars: saved.stars,
  seen: new Set(saved.seen),
  muted: saved.muted,
  focusMode: saved.focusMode,
  langs: saved.langs,
  /* Remembered, because a household that reads the board in Bangla
     reads it in Bangla every time, and having to find the switch again
     on every visit is how a second language ends up unused. */
  lang: saved.lang,
  chosen: saved.chosen,
  /* Null until the first navigation, so the home menu is drawn by it. */
  screen: null,
  /* The open shelf on Pictures. The shelf list shows when none is open. */
  picGroup: 'fruit',
  letterItem: null,
  numberItem: null,
  pictureItem: null,
  colorItem: null,
  shapeItem: null,
  bodyItem: null,
  /* The last word tapped on each word screen, by screen. */
  wordItem: {},
  game: null,
};

/* ---------- Which languages are on ---------------------------
   Switched on is not the same as usable. A language with recordings
   is always usable; a synthesised one depends on what voices the
   device has. English is the exception that is always offered, and
   it falls back to a spoken-name file when the device has no voice.
   -------------------------------------------------------------- */

function langAvailable(code) {
  if (code === 'en') return true;
  if (LANGS[code].clips) return true;
  return !!voiceFor(LANGS[code].voice);
}

/* Never empty: English is always available, and something has to be on
   the board. */
function activeLangs() {
  const on = LANG_CODES.filter((c) => state.langs.includes(c) && langAvailable(c));
  return on.length ? on : ['en'];
}

function curLang() {
  const on = activeLangs();
  return on.includes(state.lang) ? state.lang : on[0];
}

function cur() {
  return LANGS[curLang()];
}

/* ---------- Voice ------------------------------------------- */

let chosenVoice = null;

/* Devices ship good voices and bad ones side by side, and the first in
   the list is often a bad one. So every voice is scored: the natural,
   neural and enhanced voices first, then the well-known clear ones,
   then anything on the device itself (it works offline and starts at
   once). The novelty voices — Bubbles, Zarvox, a pipe organ — and the
   robotic eSpeak ones are never picked by themselves. A grown-up can
   choose a particular voice under ⚙, and that choice wins. */
const NOVELTY_VOICES = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Organ|Pipe Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Ralph|Kathy|Princess|Grandma|Grandpa|Rocko|Shelley|Sandy|Flo|Eddy|Reed)\b/i;
const FINE_VOICES = /natural|neural|enhanced|premium|siri|wavenet|studio/i;
const CLEAR_VOICES = ['Samantha', 'Karen', 'Moira', 'Daniel', 'Serena', 'Kate', 'Tessa', 'Google US English', 'Google UK English'];
const VOICE_PREF = 'wekids-voice-name';

function voiceScore(v) {
  let s = 0;
  if (FINE_VOICES.test(v.name)) s += 60;
  if (CLEAR_VOICES.some((n) => v.name.startsWith(n))) s += 30;
  if (v.localService) s += 20;
  s += accentScore(v.lang);
  if (NOVELTY_VOICES.test(v.name)) s -= 200;
  if (/espeak/i.test(`${v.name} ${v.voiceURI}`)) s -= 60;
  return s;
}

/* Among equally good voices, the accent the family hears every day
   (the device's own language, "en-IN" on an Indian phone), then US,
   then UK English. Android's Chrome lists one voice per country, none
   marked default, so without this Pip spoke whichever came first —
   Australian. Small numbers: a better-sounding voice still wins. */
function accentScore(lang) {
  const tag = (x) => String(x || '').replace('_', '-').toLowerCase();
  const l = tag(lang);
  if (/^en-/.test(l) && l === tag(navigator.language)) return 8;
  if (/^en-us/.test(l)) return 6;
  if (/^en-gb/.test(l)) return 5;
  if (/^en-(au|ie|nz|ca)/.test(l)) return 3;
  return 0;
}

function bestVoice(list) {
  return [...list].sort((a, b) => voiceScore(b) - voiceScore(a))[0] || null;
}

function englishVoices() {
  if (!('speechSynthesis' in window)) return [];
  return speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang));
}

function pickVoice() {
  if (chosenVoice) return chosenVoice;
  if (!('speechSynthesis' in window)) return null;
  const voices = speechSynthesis.getVoices();
  if (!voices.length) return null;
  const english = voices.filter((v) => /^en/i.test(v.lang));
  const wanted = pref(VOICE_PREF);
  chosenVoice = (wanted && english.find((v) => v.name === wanted)) || bestVoice(english) || voices[0];
  return chosenVoice;
}

/* One voice per language, found by matching the tag a device labels
   its voices with. A tag is kept out of the cache until the list has
   actually loaded, so "no voices yet" — which is what Chrome reports
   for the first moment of every page — is never mistaken for "no
   Spanish voice on this device". */
const voiceCache = new Map();

function voiceFor(tag) {
  if (tag === 'en') return pickVoice();
  if (voiceCache.has(tag)) return voiceCache.get(tag);
  if (!('speechSynthesis' in window)) return null;
  const voices = speechSynthesis.getVoices();
  if (!voices.length) return null;
  const v = bestVoice(voices.filter((x) => new RegExp('^' + tag, 'i').test(x.lang)));
  voiceCache.set(tag, v);
  return v;
}

if ('speechSynthesis' in window) {
  speechSynthesis.addEventListener('voiceschanged', () => {
    chosenVoice = null;
    voiceCache.clear();
    pickVoice();
    /* A voice arriving late can add a language to the switch. */
    refreshAvailability();
  });
  pickVoice();
}

/* A spoken line maps to a file in sounds/voice/en/ by the same slug
   the generator used — "Cat." is cat.m4a, "Find the red one" is
   find-the-red-one.m4a. Accents fold away so "Éléphant" and "Elephant"
   would share a name if they ever had to. */
function voiceSlug(text) {
  return String(text).toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[.!?]+/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/* Only the lines that have a file. Without this, every sentence the
   learning garden says on a device with no voice asked the server for
   a file that was never made. */
let knownClips = null;

function voiceClipFor(text) {
  const s = voiceSlug(text);
  if (!s) return null;
  const url = `sounds/voice/en/${s}.m4a`;
  if (!knownClips) knownClips = new Set(englishVoiceUrls());
  return knownClips.has(url) ? url : null;
}

/* Slow and a touch bright — easier for small ears to copy.

   A TV browser often has no speechSynthesis, or has the API and an
   empty voice list. English must still speak, so the matching file
   plays when there is no usable voice. Mute still wins. */
/* 1 normally. The 🐢 button sets it below 1 for the one thing it
   replays; any other tap puts it back (see the speak bar). */
let slowFactor = 1;

/* Natural speech: the device's own voice at its own pitch, only a
   little slower than grown-up talk. Raising a synthetic voice's pitch
   or stretching a word ("Yaaay!" at half speed) is what made Pip sound
   like a robot, so age moves the pace a touch and never the pitch, and
   no line is said slower than 0.8 except by the 🐢 button. */
const SPEECH_PACE = [0.9, 0.95, 1];

/* Pip's voice can be switched off under ⚙ without losing the chimes. */
const SPEECH_PREF = 'wekids-speech';
const voiceOn = () => pref(SPEECH_PREF) !== 'off';
/* The chimes and boops have a switch of their own. */
const EFFECTS_PREF = 'wekids-effects';
const effectsOn = () => pref(EFFECTS_PREF) !== 'off';

function speak(text, opts = {}) {
  const { rate = 1, then, lang = 'en-US', voice, retry = true } = opts;
  if (state.muted || !voiceOn()) {
    if (then) setTimeout(then, 340);
    return;
  }
  const v = voice || pickVoice();
  const clip = voiceClipFor(text);
  if (!('speechSynthesis' in window) || !v) {
    if (clip) {
      const go = then || null;
      playClip('voice-' + voiceSlug(text), clip, go, go);
      return;
    }
    if (then) setTimeout(then, 340);
    return;
  }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = Math.min(1.3, Math.max(0.8, rate * SPEECH_PACE[ageIdx()]) * slowFactor);
  u.pitch = 1;
  u.lang = lang;
  if (v) u.voice = v;
  let finished = false;
  const done = () => { if (!finished) { finished = true; if (then) then(); } };
  u.onend = done;
  /* The best voices often live online. Offline they fail, so the same
     line is said again at once by the best voice on the device. */
  u.onerror = (ev) => {
    const local = retry && !finished && !v.localService && !['interrupted', 'canceled'].includes(ev.error)
      && bestVoice(speechSynthesis.getVoices().filter((x) => x.localService && x.lang.slice(0, 2) === v.lang.slice(0, 2)));
    if (!local) { done(); return; }
    finished = true;
    speak(text, { ...opts, voice: local, retry: false });
  };
  speechSynthesis.speak(u);
  /* Some browsers drop onend silently; don't let a sequence stall. */
  setTimeout(done, 400 + text.length * 130);
}

/* Say something in one language's own voice. A language with no voice
   on this device says nothing at all rather than handing its words to
   an engine that will read them as English — the tap still pops and
   the tile still ticks. English is the one exception, because it is
   what everything else falls back to and a board that says nothing
   anywhere is a broken board. */
function speakIn(code, text, opts = {}) {
  const L = LANGS[code];
  const v = voiceFor(L.voice);
  if (!v && code !== 'en') return;
  speak(text, { ...opts, lang: v ? v.lang : L.speech, voice: v || undefined });
}

/* ---------- Little sounds ------------------------------------ */

let audioCtx = null;

function ctx() {
  if (state.muted) return null;
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

/* Effects make room for a voice: while one is talking they play at a
   little over half their volume, so a chime never covers a word. */
function talking() {
  return ('speechSynthesis' in window && speechSynthesis.speaking) || (!!player && !player.paused && !player.ended);
}

function tone(freq, dur, type = 'sine', vol = 0.16, delay = 0) {
  const ac = ctx();
  if (!ac) return;
  if (talking()) vol *= 0.55;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

const sfx = {
  pop:   () => tone(700, 0.09, 'sine', 0.13),
  right: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, 'triangle', 0.13, i * 0.08)),
  wrong: () => tone(196, 0.16, 'sine', 0.09),
  cheer: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.32, 'triangle', 0.13, i * 0.1)),
};

/* ---------- Magnet tiles ------------------------------------- */

const PALETTE = ['--m1', '--m2', '--m3', '--m4', '--m5', '--m6'];

/* Fixed per item so a letter keeps its colour and angle between
   visits — kids recognise "the red B". */
/* Every kind needs an entry: a missing one makes `seedFor` NaN, which
   silently costs the tile both its colour and its tilt.

   Letters and numbers are not in this table, because for them the
   offset is a fact about the language rather than about the screen.
   Each alphabet starts at its own point in the palette so that two of
   them never run the same sequence of colours down the grid and invite
   being read as translations of each other — see `seedLetter` and
   `seedNumber` in the registry. */
const SEED_OFFSET = {
  fruit: 4, veg: 7, clothes: 8, vehicle: 2, animal: 1, bird: 5, flower: 0, home: 3, job: 6,
  color: 3, shape: 5, body: 2,
  action: 1, feeling: 0, opposite: 4, place: 2,
};

function seedFor(item) {
  if (item.kind === 'letter') return item.index + LANGS[item.lang].seedLetter;
  if (item.kind === 'number') return item.index + LANGS[item.lang].seedNumber;
  const key = item.kind === 'picture' || item.kind === 'word' ? item.group : item.kind;
  return item.index + SEED_OFFSET[key];
}

function colorFor(item) {
  /* Colour tiles are the lesson — they wear their own colour. */
  if (item.kind === 'color') return item.hex;
  return `var(${PALETTE[seedFor(item) % PALETTE.length]})`;
}

function tiltFor(item) {
  return `${((((seedFor(item) + 3) * 37) % 13) - 6) * 0.8}deg`;
}

function labelFor(item) {
  if (item.kind === 'letter') {
    return item.lang === 'en'
      ? `Letter ${item.face}`
      : `${LANGS[item.lang].label} letter ${item.latin || item.face}`;
  }
  if (item.kind === 'number') {
    return item.lang === 'en'
      ? `Number ${item.face}`
      : `${LANGS[item.lang].label} number ${item.n}`;
  }
  if (item.kind === 'color') return `The color ${item.word.toLowerCase()}`;
  if (item.kind === 'shape') return `The shape ${item.word.toLowerCase()}`;
  return item.caption;
}

/* What a body part is called right now. Everything the body screen
   prints or speaks goes through here, so the switch has one thing to
   flip and no corner of the screen can be left in another language.
   The game does not call it: it asks out loud in English. */
function bodyName(item) {
  return item.names[curLang()] || item.word;
}

/* What a picture tile is called right now. Vegetables carry Bangla
   names; every other shelf stays English until it grows its own.
   The game still asks in English via `item.word`. */
function pictureName(item) {
  if (item.names && curLang() === 'bn' && item.names.bn) return item.names.bn;
  return item.word;
}

function pictureUsesBangla(item) {
  return !!(item.names && curLang() === 'bn' && item.names.bn);
}

function pictureHint(group) {
  const L = cur();
  if (group === 'veg' && L.hint && L.hint.veg) return L.hint.veg;
  return PICTURE_GROUPS[group].hint;
}

/* ---------- Drawing a shape ----------------------------------
   One SVG builder for both places a shape appears. On the grid it's
   just the filled face. In the panel it also gets an outline that
   draws itself and a dot on every corner, popping in one at a time so
   the corners can be counted along with the voice.
   -------------------------------------------------------------- */

const SVG_NS = 'http://www.w3.org/2000/svg';

function makeShapeArt(item, cls, { animate = false } = {}) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 100 100');
  svg.setAttribute('class', cls);
  svg.setAttribute('aria-hidden', 'true');

  const face = document.createElementNS(SVG_NS, 'path');
  face.setAttribute('d', item.d);
  face.setAttribute('class', 'shape-face');
  svg.appendChild(face);

  if (!animate) return svg;

  const line = document.createElementNS(SVG_NS, 'path');
  line.setAttribute('d', item.d);
  line.setAttribute('class', 'shape-line');
  svg.appendChild(line);

  if (item.pts && item.corners) {
    item.pts
      .filter((_, i) => i % item.dotEvery === 0)
      .forEach(([x, y], i) => {
        const pip = document.createElementNS(SVG_NS, 'circle');
        pip.setAttribute('cx', x);
        pip.setAttribute('cy', y);
        pip.setAttribute('r', 5.5);
        pip.setAttribute('class', 'shape-pip');
        pip.style.animationDelay = `${0.95 + i * 0.17}s`;
        svg.appendChild(pip);
      });
  }
  return svg;
}

/* The outline is drawn by walking a dash the length of the path, so the
   path has to be measured after it's in the document — a detached one
   measures zero in some browsers. The fallback keeps a stray zero from
   leaving the outline invisible. */
function runDraw(svg) {
  const line = svg.querySelector('.shape-line');
  if (!line) return;
  const len = line.getTotalLength() || 300;
  line.style.setProperty('--len', len);
  line.classList.add('is-drawing');
}

/* ---------- Drawing the body ---------------------------------
   The same child every time; only the part that keeps its colour
   changes. A ring lands on it as well, because a nose is small and the
   fade alone isn't enough to find it. `still` is for the game, where
   four boys stand side by side and a ring that pulses on all four is
   just four things moving. `hits` adds the invisible tap targets — the
   panel wants them, a tile inside a button must not have them.

   `item` may be null: nothing lit, nothing ringed, just a boy waiting
   to be tapped.
   -------------------------------------------------------------- */

function makeBodyArt(item, cls, { still = false, hits = false } = {}) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', BODY_BOX);
  svg.setAttribute('class', cls + (item ? ' has-lit' : ''));
  svg.setAttribute('aria-hidden', 'true');

  FIGURE.forEach((piece) => {
    const node = document.createElementNS(SVG_NS, piece.tag);
    Object.entries(piece.at).forEach(([k, v]) => node.setAttribute(k, v));
    node.setAttribute('class',
      `bd ${piece.cls}${item && piece.part === item.key ? ' is-lit' : ''}`);
    svg.appendChild(node);
  });

  if (item) {
    item.ring.forEach(([cx, cy, r], i) => {
      const ring = document.createElementNS(SVG_NS, 'circle');
      ring.setAttribute('cx', cx);
      ring.setAttribute('cy', cy);
      ring.setAttribute('r', r);
      ring.setAttribute('class', 'bd-ring' + (still ? ' is-still' : ''));
      /* Stagger the arrival, but beat in unison — two eyes at
         different brightnesses look like two different answers. */
      if (!still) ring.style.animationDelay = `${i * 0.12}s, 0.55s`;
      svg.appendChild(ring);
    });
  }

  /* Last, so they sit over everything and catch the tap first. */
  if (hits) {
    HITS.forEach((spot) => {
      const node = document.createElementNS(SVG_NS, spot.tag);
      Object.entries(spot.at).forEach(([k, v]) => node.setAttribute(k, v));
      node.setAttribute('class', 'bd-hit');
      node.dataset.part = spot.part;
      svg.appendChild(node);
    });
  }
  return svg;
}

/* Real photographs, not emoji — he doesn't like cartoons. If one is
   missing the emoji stands in, so a failed image never leaves a hole.

   Lazy, which here means the rest of a shelf: thirty-two things at
   home is six on screen and twenty-six below the fold. It does not
   help with a shelf that is hidden — a browser fetches an image
   inside `display: none` as soon as it exists, because deferring
   needs a layout box and a hidden screen hasn't got one — which is
   why the shelves themselves are built on first sight instead. A
   browser too old to know the attribute ignores it. */
function makePhoto(item, cls) {
  const img = document.createElement('img');
  img.className = cls;
  img.src = `photos/${item.slug}.jpg`;
  img.alt = '';
  img.loading = 'lazy';
  img.decoding = 'async';
  img.addEventListener('error', () => {
    const stand = document.createElement('span');
    stand.className = `${cls} is-fallback`;
    stand.textContent = item.emoji;
    img.replaceWith(stand);
  }, { once: true });
  return img;
}

/* ---------- Drawing the words ---------------------------------
   Feelings, opposites and places are SVG, drawn from a few shapes so
   they stay sharp at tile size and at panel size. Each returns the
   inside of an <svg>; makeWordArt wraps it. */

const INK = '#33261F';
const BALL = '<circle cx="0" cy="0" r="11" fill="#E24A3F"/><ellipse cx="-4" cy="-4" rx="3.5" ry="2.5" fill="#fff" opacity="0.7"/>';
const ball = (x, y) => `<g transform="translate(${x} ${y})">${BALL}</g>`;

const FACE_PARTS = {
  happy: `<path d="M28 34 Q36 28 44 34 M56 34 Q64 28 72 34"/>
    <ellipse cx="36" cy="45" rx="4.5" ry="6" fill="${INK}" stroke="none"/><ellipse cx="64" cy="45" rx="4.5" ry="6" fill="${INK}" stroke="none"/>
    <ellipse cx="26" cy="60" rx="6" ry="4" fill="#F28C8C" opacity="0.6" stroke="none"/><ellipse cx="74" cy="60" rx="6" ry="4" fill="#F28C8C" opacity="0.6" stroke="none"/>
    <path d="M30 60 Q50 86 70 60 Z" fill="#A8322D"/>`,
  sad: `<path d="M28 37 L44 31 M56 31 L72 37"/>
    <ellipse cx="36" cy="46" rx="4.5" ry="5.5" fill="${INK}" stroke="none"/><ellipse cx="64" cy="46" rx="4.5" ry="5.5" fill="${INK}" stroke="none"/>
    <path d="M34 75 Q50 61 66 75"/>
    <path d="M33 55 Q28 64 33 67 Q38 64 33 55 Z" fill="#5BB8F0" stroke="none"/>`,
  angry: `<path d="M26 29 L45 38 M55 38 L74 29" stroke-width="5"/>
    <ellipse cx="37" cy="47" rx="4.5" ry="5" fill="${INK}" stroke="none"/><ellipse cx="63" cy="47" rx="4.5" ry="5" fill="${INK}" stroke="none"/>
    <ellipse cx="25" cy="61" rx="8" ry="5" fill="#E24A3F" opacity="0.45" stroke="none"/><ellipse cx="75" cy="61" rx="8" ry="5" fill="#E24A3F" opacity="0.45" stroke="none"/>
    <path d="M35 73 Q50 63 65 73"/>`,
  scared: `<path d="M27 29 L44 23 M56 23 L73 29"/>
    <circle cx="36" cy="44" r="8.5" fill="#fff"/><circle cx="64" cy="44" r="8.5" fill="#fff"/>
    <circle cx="36" cy="45" r="3" fill="${INK}" stroke="none"/><circle cx="64" cy="45" r="3" fill="${INK}" stroke="none"/>
    <path d="M33 72 Q37.5 66 42 72 Q46.5 78 51 72 Q55.5 66 60 72 Q64 77 67 72"/>
    <path d="M84 30 Q80 38 84 41 Q88 38 84 30 Z" fill="#5BB8F0" stroke="none"/>`,
  surprised: `<path d="M27 27 Q36 19 45 27 M55 27 Q64 19 73 27"/>
    <circle cx="36" cy="44" r="7.5" fill="#fff"/><circle cx="64" cy="44" r="7.5" fill="#fff"/>
    <circle cx="36" cy="44" r="3.5" fill="${INK}" stroke="none"/><circle cx="64" cy="44" r="3.5" fill="${INK}" stroke="none"/>
    <ellipse cx="50" cy="71" rx="8" ry="10" fill="#A8322D"/>`,
  sleepy: `<path d="M28 36 Q36 34 44 37 M56 37 Q64 34 72 36"/>
    <path d="M29 46 Q36 52 43 46 M57 46 Q64 52 71 46"/>
    <ellipse cx="50" cy="70" rx="6" ry="7.5" fill="#A8322D"/>
    <text x="72" y="24" font-size="13" font-weight="800" fill="#4A6FD8" stroke="none" font-family="sans-serif">z</text>
    <text x="81" y="14" font-size="17" font-weight="800" fill="#4A6FD8" stroke="none" font-family="sans-serif">Z</text>`,
  silly: `<path d="M28 33 Q36 28 44 33 M56 31 Q64 26 72 31"/>
    <path d="M29 46 Q36 40 43 46"/>
    <ellipse cx="64" cy="45" rx="4.5" ry="6" fill="${INK}" stroke="none"/>
    <path d="M44 66 L44 76 Q44 84 50 84 Q56 84 56 76 L56 66 Z" fill="#F07A86"/>
    <path d="M30 62 Q50 76 70 62"/>`,
};

function faceSvg(item) {
  return `<svg viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="52" r="41" fill="#FFD45C" stroke="#E0A82E" stroke-width="2.5"/>
    <g fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${FACE_PARTS[item.face]}</g>
  </svg>`;
}

const glass = (water) => `${water ? '<path d="M32.5 34 L67.5 34 L63 86 L37 86 Z" fill="#5BB8F0" opacity="0.85"/>' : ''}
  <path d="M30 18 L70 18 L64 88 L36 88 Z" fill="${water ? 'none' : '#F3F8FC'}" fill-opacity="0.6" stroke="#7D8A99" stroke-width="3" stroke-linejoin="round"/>`;
const pencil = (x0, x1) => `<g stroke="#8A5A2B" stroke-width="2" stroke-linejoin="round">
  <rect x="${x0}" y="43" width="${x1 - x0}" height="14" rx="2" fill="#FFC93C"/>
  <rect x="${x0 - 6}" y="43" width="8" height="14" rx="2" fill="#F07A86"/>
  <path d="M${x1} 43 L${x1 + 12} 50 L${x1} 57 Z" fill="#F3D2A2"/></g>
  <path d="M${x1 + 8} 48 L${x1 + 12} 50 L${x1 + 8} 52 Z" fill="${INK}"/>`;
const arrow = (up) => `<path d="M14 ${up ? 78 : 22} L14 ${up ? 24 : 76} M6 ${up ? 32 : 68} L14 ${up ? 22 : 78} L22 ${up ? 32 : 68}" fill="none" stroke="#7D8A99" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
const rays = Array.from({ length: 8 }, (_, i) => {
  const a = (i * Math.PI) / 4;
  const p = (r) => `${(50 + Math.cos(a) * r).toFixed(1)} ${(50 + Math.sin(a) * r).toFixed(1)}`;
  return `M${p(27)} L${p(40)}`;
}).join(' ');
const flake = Array.from({ length: 6 }, (_, i) => {
  const a = (i * Math.PI) / 3;
  const pt = (r, da = 0) => `${(50 + Math.cos(a + da) * r).toFixed(1)} ${(50 + Math.sin(a + da) * r).toFixed(1)}`;
  return `M50 50 L${pt(38)} M${pt(24)} L${pt(31, 0.35)} M${pt(24)} L${pt(31, -0.35)}`;
}).join(' ');

const OPPOSITE_ART = {
  up: `${arrow(true)}<path d="M58 46 Q60 62 54 92" fill="none" stroke="#7D8A99" stroke-width="1.5"/>
    <ellipse cx="58" cy="28" rx="15" ry="18" fill="#E24A3F"/><path d="M55 45 L61 45 L58 49 Z" fill="#C23A31"/>
    <ellipse cx="52" cy="21" rx="4" ry="6" fill="#fff" opacity="0.55"/>`,
  down: `${arrow(false)}<path d="M48 30 L48 48 M58 24 L58 50 M68 30 L68 48" stroke="#BCC5D0" stroke-width="3" stroke-linecap="round"/>
    <g transform="translate(58 76) scale(1.4)">${BALL}</g><path d="M30 94 L86 94" stroke="#BCC5D0" stroke-width="3" stroke-linecap="round"/>`,
  full: glass(true),
  empty: glass(false),
  open: `<rect x="24" y="10" width="52" height="84" fill="#2B2F45" stroke="#6B4423" stroke-width="4"/>
    <path d="M24 10 L42 18 L42 88 L24 94 Z" fill="#C8873E" stroke="#8A5A2B" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="38" cy="54" r="2.5" fill="#FFD45C"/>`,
  closed: `<rect x="24" y="10" width="52" height="84" fill="#C8873E" stroke="#6B4423" stroke-width="4"/>
    <rect x="32" y="20" width="36" height="26" rx="2" fill="none" stroke="#8A5A2B" stroke-width="2"/>
    <rect x="32" y="54" width="36" height="30" rx="2" fill="none" stroke="#8A5A2B" stroke-width="2"/>
    <circle cx="68" cy="52" r="3.5" fill="#FFD45C" stroke="#8A5A2B"/>`,
  long: pencil(10, 80),
  short: pencil(40, 58),
  hot: `<path d="${rays}" stroke="#F5A623" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="50" r="22" fill="#FFC93C" stroke="#F5A623" stroke-width="3"/>`,
  cold: `<path d="${flake}" fill="none" stroke="#5BB8F0" stroke-width="4.5" stroke-linecap="round"/><circle cx="50" cy="50" r="5" fill="#5BB8F0"/>`,
  day: `<rect x="4" y="6" width="92" height="88" rx="10" fill="#8FD3FF"/>
    <rect x="4" y="72" width="92" height="22" rx="0" fill="#6CC070"/><path d="M4 84 L4 84" />
    <circle cx="68" cy="30" r="13" fill="#FFC93C"/>
    <path d="M18 40 q6 -8 14 -3 q6 -6 12 1 q6 2 2 8 h-26 q-6 -2 -2 -6 Z" fill="#fff"/>`,
  night: `<rect x="4" y="6" width="92" height="88" rx="10" fill="#1F2A5A"/>
    <rect x="4" y="72" width="92" height="22" fill="#2E4A3A"/>
    <circle cx="66" cy="30" r="13" fill="#F6F1C7"/><circle cx="72" cy="25" r="12" fill="#1F2A5A"/>
    <path d="M24 22 l2 5 5 0 -4 3 1.5 5 -4.5 -3 -4.5 3 1.5 -5 -4 -3 5 0 Z M40 42 l1.2 3 3 0 -2.4 1.8 1 3 -2.8 -1.8 -2.8 1.8 1 -3 -2.4 -1.8 3 0 Z" fill="#FFD45C"/>`,
};

function oppositeSvg(item) {
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${OPPOSITE_ART[item.art]}</svg>`;
}

/* The box: front, lid and side, sitting on the floor at y = 104. */
const BOX_BACK_OPEN = '<path d="M30 62 L40 52 L100 52 L90 62 Z" fill="#5A3A1C"/>';
const BOX_LID = '<path d="M30 62 L40 52 L100 52 L90 62 Z" fill="#E2AE6A" stroke="#8A5A2B" stroke-width="2" stroke-linejoin="round"/>';
const BOX_BODY = `<path d="M90 62 L100 52 L100 94 L90 104 Z" fill="#A86E33" stroke="#8A5A2B" stroke-width="2" stroke-linejoin="round"/>
  <rect x="30" y="62" width="60" height="42" fill="#C8873E" stroke="#8A5A2B" stroke-width="2"/>`;
const TABLE = `<path d="M30 52 L30 96 M98 48 L98 92" stroke="#8A5A2B" stroke-width="4"/>
  <path d="M18 56 L28 48 L104 48 L94 56 Z" fill="#E2AE6A" stroke="#8A5A2B" stroke-width="2" stroke-linejoin="round"/>
  <rect x="18" y="56" width="76" height="6" fill="#C8873E" stroke="#8A5A2B" stroke-width="2"/>
  <path d="M23 62 L23 104 M89 62 L89 104" stroke="#8A5A2B" stroke-width="5" stroke-linecap="round"/>`;
const FLOOR = '<path d="M4 104.5 L122 104.5" stroke="#BCC5D0" stroke-width="2.5" stroke-linecap="round"/>';

const PLACE_ART = {
  in: `${BOX_BACK_OPEN}${ball(64, 56)}${BOX_BODY}`,
  on: `${TABLE}${ball(58, 41)}`,
  under: `${TABLE}${ball(56, 93)}`,
  next: `${BOX_LID}${BOX_BODY}${ball(112, 93)}`,
  /* Drawn before the box, so the lid hides its lower half: the ball
     peeks over the back edge. */
  behind: `<g transform="translate(70 47) scale(1.25)">${BALL}</g>${BOX_LID}${BOX_BODY}`,
  front: `${BOX_LID}${BOX_BODY}${ball(54, 101)}`,
};

function placeSvg(item) {
  return `<svg viewBox="0 0 126 116" aria-hidden="true">${FLOOR}${PLACE_ART[item.place]}</svg>`;
}

function makeWordArt(item, cls) {
  if (item.slug) return makePhoto(item, cls);
  const span = document.createElement('span');
  span.className = `${cls} word-art`;
  span.innerHTML = item.group === 'feeling' ? faceSvg(item)
    : item.group === 'opposite' ? oppositeSvg(item) : placeSvg(item);
  return span;
}

/* `caption` prints the name under the picture. On the browsing grid
   that builds word recognition; in the game it would give the answer
   away, so the game leaves it off. `quiz` is the game asking for a
   tile it can be answered from, which for a body part means a whole
   boy with one part ringed — the question is where it is, so the
   choice has to be a place, not a picture. */
function makeMagnet(item, { known = false, caption = false, quiz = false } = {}) {
  const btn = document.createElement('button');
  btn.className = 'magnet' + (known && state.seen.has(item.id) ? ' is-known' : '');
  btn.style.setProperty('--c', colorFor(item));
  btn.style.setProperty('--tilt', tiltFor(item));
  btn.dataset.id = item.id;
  btn.setAttribute('aria-label', labelFor(item));

  if (item.kind === 'color') {
    btn.classList.add('magnet--color');
    btn.style.setProperty('--ct', item.on === 'dark' ? 'var(--ink)' : '#fff');
    if (caption) {
      const cap = document.createElement('span');
      cap.className = 'magnet-cap magnet-cap--color';
      cap.textContent = item.word;
      btn.appendChild(cap);
    }
  } else if (item.kind === 'shape') {
    btn.classList.add('magnet--shape');
    btn.appendChild(makeShapeArt(item, 'magnet-shape'));
    if (caption) {
      const cap = document.createElement('span');
      cap.className = 'magnet-cap';
      cap.textContent = item.caption;
      btn.appendChild(cap);
    }
  } else if (item.kind === 'body') {
    if (quiz) {
      btn.classList.add('magnet--body');
      btn.appendChild(makeBodyArt(item, 'magnet-body', { still: true }));
    } else {
      /* Off the boy, a part is just its name. The drawing is right
         there above the list to be pointed at, so the tile doesn't
         have to draw it again badly. One name, in whichever language
         the screen is set to — not both, because a tile carrying নাক
         under "Nose" is a tile whose Bangla is a footnote. */
      btn.classList.add('magnet--word');
      const L = cur();
      if (L.script === 'bangla') btn.classList.add('magnet--bn-word');
      if (L.script === 'arabic') btn.classList.add('magnet--ar-word');
      btn.lang = L.code;
      btn.dir = L.dir || '';
      btn.textContent = bodyName(item);
    }
  } else if (item.kind === 'word') {
    btn.classList.add('magnet--pic', 'magnet--wordart');
    btn.appendChild(makeWordArt(item, 'magnet-photo'));
    if (caption) {
      const cap = document.createElement('span');
      cap.className = 'magnet-cap';
      cap.textContent = item.caption;
      btn.appendChild(cap);
    }
  } else if (item.kind === 'picture') {
    btn.classList.add('magnet--pic');
    btn.appendChild(makePhoto(item, 'magnet-photo'));
    if (caption) {
      const cap = document.createElement('span');
      const bn = pictureUsesBangla(item);
      cap.className = 'magnet-cap' + (bn ? ' magnet-cap--bn' : '');
      cap.textContent = pictureName(item);
      if (bn) cap.lang = 'bn';
      btn.appendChild(cap);
    }
  } else {
    /* A tile carries its own script and nothing else — no second
       language in the corner to fall back on, because the fallback is
       what gets read. */
    if (LANGS[item.lang].script === 'bangla') btn.classList.add('magnet--bn');
    if (LANGS[item.lang].script === 'arabic') btn.classList.add('magnet--ar');
    btn.lang = item.lang;
    btn.dir = LANGS[item.lang].dir || 'ltr';
    /* The English name rides under the letter on the shelf, never in
       the game — there it would be the answer printed on the tile. */
    if (item.latin && !quiz) {
      btn.classList.add('magnet--latin');
      const face = document.createElement('span');
      face.className = 'magnet-face';
      face.textContent = item.face;
      const name = document.createElement('span');
      name.className = 'magnet-latin';
      name.lang = 'en';
      name.dir = 'ltr';
      name.textContent = item.latin;
      btn.append(face, name);
    } else {
      btn.textContent = item.face;
    }
  }
  return btn;
}

/* ---------- Elements ----------------------------------------- */

const el = (id) => document.getElementById(id);

const lettersGrid = el('lettersGrid');
const numbersGrid = el('numbersGrid');
const fruitGrid = el('fruitGrid');
const vegGrid = el('vegGrid');
const clothesGrid = el('clothesGrid');
const vehicleGrid = el('vehicleGrid');
const animalGrid = el('animalGrid');
const birdGrid = el('birdGrid');
const flowerGrid = el('flowerGrid');
const homeGrid = el('homeGrid');
const jobGrid = el('jobGrid');
const colorsGrid = el('colorsGrid');
const shapesGrid = el('shapesGrid');
const bodyGrid = el('bodyGrid');
const shapeView = el('shapeView');
const bodyView = el('bodyView');
const letterView = el('letterView');
const picView = el('picView');
const numView = el('numView');
const scoreEl = el('score');
const cheerWrap = el('cheerWrap');
const parentWrap = el('parentWrap');
const choicesBox = el('choices');
const dotsBox = el('dots');
const askEl = el('ask');

/* ---------- Grids -------------------------------------------- */

function buildGrids() {
  buildLetterGrid();
  buildNumberGrid();
  colorsGrid.replaceChildren(...colorItems.map((it) => makeMagnet(it, { known: true, caption: true })));
  shapesGrid.replaceChildren(...shapeItems.map((it) => makeMagnet(it, { known: true, caption: true })));
  buildBodyGrid();
  buildWordScreens();
}

/* The three grids that carry a language have their own builders,
   because the switch rebuilds them. Rebuilt rather than relabelled:
   the tick marking a tile explored lives on the tile, and `makeMagnet`
   puts it back from `state.seen`, so a fresh set of tiles arrives
   already knowing what he has met. */
function buildLetterGrid() {
  const L = cur();
  /* Arabic charts start on the right. The tiles are still in dictionary
     order; dir is what puts أ on the first cell a finger meets. */
  lettersGrid.dir = L.dir || 'ltr';
  lettersGrid.lang = L.code;
  lettersGrid.replaceChildren(
    ...LETTERS_BY_LANG[L.code].map((it) => makeMagnet(it, { known: true })));
}

function buildNumberGrid() {
  numbersGrid.replaceChildren(
    ...NUMBERS_BY_LANG[curLang()].map((it) => makeMagnet(it, { known: true })));
}

function buildBodyGrid() {
  bodyGrid.replaceChildren(...bodyItems.map((it) => makeMagnet(it, { known: true, caption: true })));
}

/* A shelf of photographs is built the first time it is looked at, not
   at start-up. Seven shelves is more than 125 <img> elements and 7.4 MB,
   and a browser asks for every one of them the moment they exist, even
   on a screen that is hidden — so a child who opened the board and
   tapped a letter used to pay for several shelves of pictures he never
   saw. Now he pays for the shelf he is on.

   Nothing is lost by waiting: `makeMagnet` reads `state.seen`, so a
   shelf built late arrives already knowing what he has met. And the
   whole set is still there to be had deliberately, from the download
   in the grown-ups drawer. */
const builtShelves = new Set();

function buildPictureGrid(group) {
  if (builtShelves.has(group)) return;
  builtShelves.add(group);
  const shelf = PICTURE_GROUPS[group];
  el(shelf.grid).replaceChildren(
    ...shelf.list.map((it) => makeMagnet(it, { known: true, caption: true })));
}

/* Mix up the shelf that is open. A shelf in the order it was written
   gets learned as an order rather than as a set of pictures — the
   apple is first and top-left every time, and a child who has met it
   twenty times can find it with the photograph covered up. Moving the
   tiles takes the crutch away and leaves the picture.

   The tiles already on the shelf are reordered, not rebuilt: appending
   a node that is already in the document moves it, so no photograph is
   fetched twice, none of them blink, and the tick marking a tile
   explored travels with the tile that owns it. A shelf nobody has
   opened yet has no tiles to move, so it is built first — the same
   build first sight would have done.

   The new order lives only in the page. Coming back tomorrow starts
   from the written order again, which is the right place to start
   from: it is the one a grown-up naming things down the shelf can
   follow. */
function shuffleShelf(group) {
  buildPictureGrid(group);
  const grid = el(PICTURE_GROUPS[group].grid);
  const tiles = shuffled([...grid.children]);
  grid.replaceChildren(...tiles);

  /* Let them land in a ripple rather than all at once, and cap the
     stagger so the last tile of a thirty-two tile shelf doesn't keep
     a child waiting half a second for it. Taking the class off and
     reading the layout back is what starts the animation over on a
     second tap — the browser skips a class that goes on and off
     within one frame. */
  grid.classList.remove('is-settling');
  void grid.offsetWidth;
  tiles.forEach((tile, i) => {
    tile.style.setProperty('--settle', `${Math.min(i, 14) * 0.022}s`);
  });
  grid.classList.add('is-settling');
}

/* The shelf last opened from the shelf list — the fruit until one is. */
function currentPicGroup() {
  return state.picGroup || 'fruit';
}

function markSeen(item) {
  if (state.seen.has(item.id)) return;
  state.seen.add(item.id);
  save();
  const tile = document.querySelector(`.grid .magnet[data-id="${item.id}"]`);
  if (tile) tile.classList.add('is-known');
}

function onGridTap(e) {
  const btn = e.target.closest('.magnet');
  if (!btn) return;
  clearCue();
  sfx.pop();
  showItem(byId.get(btn.dataset.id));
}

[lettersGrid, numbersGrid, fruitGrid, vegGrid, clothesGrid, vehicleGrid, animalGrid,
 birdGrid, flowerGrid, homeGrid, jobGrid, colorsGrid, shapesGrid, bodyGrid]
  .forEach((grid) => grid.addEventListener('click', onGridTap));

/* ---------- Real recordings ----------------------------------
   Short clips from Wikimedia Commons, levelled to a common loudness
   so no single one startles him. Two sets: the animal noises, and a
   Bangla speaker counting এক to বিশ. See sounds/CREDITS.md.

   Keyed by name, not by shelf, which is why the duck, the chicken and
   the owl still quack, cluck and hoot from the birds tab.
   -------------------------------------------------------------- */

const ANIMAL_SOUNDS = new Set([
  'bee', 'cat', 'chicken', 'cow', 'dog', 'duck', 'elephant', 'frog',
  'goat', 'horse', 'lion', 'monkey', 'owl', 'pig', 'sheep', 'tiger',
  'crow', 'pigeon', 'sparrow', 'woodpecker', 'parrot', 'myna', 'cuckoo',
  'kingfisher', 'swan', 'flamingo', 'penguin', 'panda',
  'zebra', 'donkey', 'bear', 'goose', 'fox', 'turkey',
]);

/* One audio element for every clip, its source swapped each time.
   iOS lets a media element start only from inside a tap, and it
   remembers: once an element has played from a tap, that same element
   may play again later, from an `ended` handler say. A new element made
   in that handler has not been unlocked, so on an iPhone the word after
   a Bangla letter (ক, then কলা) would stay silent. One element also
   means one decoder, where there used to be one per clip heard. */
const player = typeof Audio === 'function' ? new Audio() : null;
if (player) player.preload = 'auto';
/* The clip that is current, as a number: the element is always the same
   one, so "is this still my clip" has to be asked of something else. */
let playingSound = null;
let clipSeq = 0;

/* The first touch anywhere unlocks the player with a moment of silence,
   so a sound the app starts by itself later (the next question in the
   game) is allowed too. */
const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
function unlockPlayer() {
  ['touchend', 'click'].forEach((t) => document.removeEventListener(t, unlockPlayer, true));
  if (!player || playingSound) return;
  player.src = SILENCE;
  player.play().catch(() => {});
}
['touchend', 'click'].forEach((t) => document.addEventListener(t, unlockPlayer, true));

function hasSound(name) {
  return ANIMAL_SOUNDS.has(name.toLowerCase());
}

function stopSound() {
  if (playingSound) {
    player.pause();
    playingSound = null;
  }
}

/* One player for both sets. `onFail` runs only when the clip itself
   couldn't play — a missing or undecodable file.

   Two rejections are not that and must not trigger it. `NotAllowedError`
   is a browser refusing to start audio before the first tap; whatever we
   fell back to would be blocked too. `AbortError` is this clip being
   paused because a newer tap arrived — a child tapping ৭ then ৮ gets it
   every time, and treating it as failure would say "seven" over the top
   of আট. The `playingSound` check is the same guard from the other side:
   if we're no longer the current sound, we have nothing to say. */
function playClip(key, src, onFail, onEnd) {
  if (state.muted || !player) return;
  /* With Pip's voice off, a spoken file is quiet too — a word, a
     letter, a grown-up's recording. An animal's noise and the child
     hearing their own take are not voice. */
  if (!voiceOn() && key !== 'take' && !ANIMAL_SOUNDS.has(key)) {
    if (onEnd) setTimeout(onEnd, 300);
    return;
  }
  stopSound();
  /* A clip always wins over whatever the voice was still saying —
     otherwise walking from Numbers to বাংলা plays "seven" over সাত. */
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const mine = ++clipSeq;
  if (player.src !== new URL(src, location.href).href) player.src = src;
  else player.currentTime = 0;
  /* Both, because a new src resets playbackRate to the default. The
     pitch stays put: browsers keep it by default when slowing. */
  player.defaultPlaybackRate = slowFactor;
  player.playbackRate = slowFactor;
  /* Assigned, not added, so a clip that once had a follow-on doesn't
     keep it forever. */
  player.onended = onEnd ? () => { if (playingSound === mine) onEnd(); } : null;
  playingSound = mine;
  player.play().catch((err) => {
    const benign = err && (err.name === 'NotAllowedError' || err.name === 'AbortError');
    if (onFail && !benign && playingSound === mine) onFail();
  });
}

function playAnimal(name) {
  const key = name.toLowerCase();
  if (!ANIMAL_SOUNDS.has(key)) return;
  playClip(key, `sounds/${key}.m4a`);
}

/* এক to বিশ, অ to ৎ, নাক to পায়ের আঙুল — spoken by a person, from a
   file. A language declares `clips` when the browser's own voice
   can't be trusted to say it — Bangla almost never ships, and
   Spanish and French often don't on a TV. Those words arrive the
   way the animal noises do. English is the one that still prefers
   the device voice, and plays a file only when that voice is missing. */
function playNumberClip(item, onFail) {
  const L = LANGS[item.lang];
  playClip(`${item.lang}n${item.n}`, L.clips.number(item), onFail);
}

/* Keyed off the part rather than a number, because the file is named
   for the part — nose.m4a is নাক, and there is no index to get wrong. */
function playBodyClip(item, code, onFail) {
  playClip(`${code}body-${item.key}`, LANGS[code].clips.body(item), onFail);
}

/* The letter, then the word it starts — two files, played back to back,
   because Lingua Libre recorded them separately. The gap between them
   is the breath a person leaves anyway, and the second only starts if
   the first finished: tapping ক then খ has to sound like খ, not like
   কলা arriving over the top of it. */
function playLetterClips(item, onFail) {
  const L = LANGS[item.lang];
  const word = L.clips.letterWord(item);
  const next = word ? () => playClip(`${item.lang}lw${item.n}`, word) : null;
  playClip(`${item.lang}l${item.n}`, L.clips.letter(item), onFail, next);
}

/* ---------- Showing a thing ----------------------------------
   Nothing opens over the page. Each screen keeps a panel at the top
   that updates in place, so a tap never has to be undone.
   -------------------------------------------------------------- */

function showItem(item) {
  if (item.kind === 'color') return showColor(item);
  if (item.kind === 'number') return showNumber(item);
  if (item.kind === 'picture') return showPicture(item);
  if (item.kind === 'shape') return showShape(item);
  if (item.kind === 'body') return showBody(item);
  if (item.kind === 'word') return showWord(item);
  return showLetter(item);
}

function showLetter(item) {
  markSeen(item);
  state.letterItem = item;
  renderLetter(item);
  bump(letterView);
  stopSound();
  sayLetter(item);
}

/* Which of the two ways of speaking a letter uses is a fact about the
   language, not about the screen: a recorded language plays its clip,
   a synthesised one is read out by the device.

   A recorded language has no stand-in when the clip won't play. No
   English letter is অ, and reading out "o" would be a wrong answer
   said confidently. A device with a real Bangla voice gets that
   instead; a device with neither still gives the tap its pop and its
   tick. */
function sayLetter(item) {
  if (letterSounds(item)) return sayLetterSound(item);
  if (ownVoice(item)) return;
  if (!LANGS[item.lang].clips) return speakIn(item.lang, item.say);
  playLetterClips(item, () => speakIn(item.lang, item.say, { rate: 0.8 }));
}

function paintPicture(item) {
  picView.style.setProperty('--c', colorFor(item));
  el('picEmoji').replaceChildren(makePhoto(item, 'sc-photo'));
  const word = el('picWord');
  const bn = pictureUsesBangla(item);
  word.textContent = pictureName(item);
  word.classList.toggle('sc-word--bn', bn);
  word.lang = bn ? 'bn' : '';
  /* No sentence means no empty line under the name — the word gets the
     panel to itself. Bangla veg names have no English sentence under. */
  const line = el('picLine');
  const showLine = item.line && !bn;
  line.textContent = showLine ? item.line : '';
  line.classList.toggle('is-hidden', !showLine);
}

function renderPicture(item) {
  state.pictureItem = item;
  paintPicture(item);
}

/* Name, then the animal itself. Where a real recording exists it does the
   second half — a spoken "meow" on top of an actual cat is a worse cat.
   Mouse and snake have no recording worth having and say their noise
   instead, which is why the written one is still there. A peacock and
   an eagle stay name-only — those cries are not for a three-year-old.

   Shared by the shelf panel and the "what's that?" focus stage so a
   tap in either place makes the same sound. */
function sayPicture(item) {
  stopSound();
  if (ownVoice(item)) return;
  /* Vegetables in বাংলা play a recording — devices almost never have a
     bn voice, the same reason the body and the numbers use files. */
  const code = curLang();
  const L = LANGS[code];
  if (item.group === 'veg' && code === 'bn' && L.clips && L.clips.veg) {
    const src = L.clips.veg(item);
    if (src) {
      playClip(`bnveg-${item.slug}`, src, () => speak(item.say));
      return;
    }
  }
  if (hasSound(item.word)) speak(`${item.word}.`, { then: () => playAnimal(item.word) });
  else speak(item.say);
}

function showPicture(item) {
  markSeen(item);
  renderPicture(item);
  bump(picView);
  sayPicture(item);
}

/* ---------- Shapes -------------------------------------------
   The panel redraws from scratch on every tap, which is what restarts
   the animation: the outline draws itself, the colour floods in behind
   it, then a dot lands on each corner in turn. Same panel-on-the-page
   rule as everywhere else.
   -------------------------------------------------------------- */

function renderShape(item) {
  shapeView.style.setProperty('--c', colorFor(item));
  const art = makeShapeArt(item, 'sc-shape-art', { animate: true });
  el('shapeArt').replaceChildren(art);
  runDraw(art);
  el('shapeWord').textContent = item.word;
  el('shapeCount').textContent = item.corners
    ? `${item.corners} ${item.unit}`
    : `no corners`;
  el('shapeLine').textContent = item.line;
  el('shapePics').textContent = item.pics.join(' ');
}

function showShape(item) {
  markSeen(item);
  state.shapeItem = item;
  renderShape(item);
  bump(shapeView);
  stopSound();
  if (!ownVoice(item)) speak(item.say);
}

/* ---------- The body -----------------------------------------
   Redrawn from scratch on every tap, which is what restarts the ring
   landing on the part. Same panel-on-the-page rule as everywhere else.
   -------------------------------------------------------------- */

function renderBody(item) {
  const L = cur();
  const bn = L.script === 'bangla';
  bodyView.style.setProperty('--c', item ? colorFor(item) : `var(${PALETTE[0]})`);
  el('bodyArt').replaceChildren(makeBodyArt(item, 'sc-body-art', { hits: true }));
  const word = el('bodyWord');
  word.textContent = item ? bodyName(item) : '';
  word.classList.toggle('sc-word--bn', bn);
  word.classList.toggle('sc-word--ar', L.script === 'arabic');
  word.lang = L.code;
  word.dir = L.dir || '';
}

/* A recorded language plays a person saying it; a synthesised one is
   read out. The speech engine is only the safety net for a clip that
   won't play: a real voice for that language if the device has one,
   and failing that the English name, because a boy who makes no sound
   when you poke his nose is a broken boy. */
function showBody(item) {
  markSeen(item);
  state.bodyItem = item;
  renderBody(item);
  bump(bodyView);
  stopSound();
  if (ownVoice(item)) return;
  const code = curLang();
  const L = LANGS[code];
  const bodyClip = L.clips && L.clips.body && L.clips.body(item);
  if (!bodyClip) return speakIn(code, `${bodyName(item)}.`);
  playBodyClip(item, code, () => {
    if (voiceFor(L.voice)) speakIn(code, bodyName(item), { rate: 0.8 });
    else speak(item.say);
  });
}

function bump(node) {
  node.classList.remove('is-bumped');
  void node.offsetWidth;
  node.classList.add('is-bumped');
}

/* The letter big, its lowercase partner beside it where the language
   has one, and under them the word it starts with a picture of it.
   One panel for every alphabet: the script, the typeface and the words
   change, which is all that ought to. The letters that begin no word a
   child meets show the letter alone — the row is dropped rather than
   left standing empty. */
function renderLetter(item) {
  const L = LANGS[item.lang];
  const bn = L.script === 'bangla';
  const ar = L.script === 'arabic';
  letterView.style.setProperty('--c', colorFor(item));
  letterView.lang = item.lang;
  letterView.dir = L.dir || '';

  const main = el('letterMain');
  main.textContent = item.face;
  main.classList.toggle('sc-main--bn', bn);
  main.classList.toggle('sc-main--ar', ar);

  const sub = el('letterSub');
  sub.textContent = item.lower;
  sub.classList.toggle('is-hidden', !L.hasCase);

  const latin = el('letterLatin');
  const sound = letterSounds(item);
  latin.textContent = sound ? `says /${item.face.toLowerCase()}/` : item.latin;
  latin.classList.toggle('is-hidden', !item.latin && !sound);
  latin.classList.toggle('sc-latin--sound', sound);

  el('letterEmoji').textContent = item.emoji;
  el('letterWord').textContent = item.word;
  const pair = el('letterPair');
  pair.classList.toggle('sc-word--bn', bn);
  pair.classList.toggle('sc-word--ar', ar);
  pair.classList.toggle('is-hidden', !item.word);
}

/* Numbers stay on the page. A modal that had to be dismissed after every
   tap turned "show me 7" into two taps and a wait; this way the grid is
   never covered and he can keep going.

   The same panel in every language — numeral, name, and that many
   pictures. Identical on purpose: counting is the part that doesn't
   change between scripts, so it shouldn't look like it has. */
function renderNumber(item) {
  const L = LANGS[item.lang];
  const bn = L.script === 'bangla';
  const ar = L.script === 'arabic';
  numView.style.setProperty('--c', colorFor(item));
  numView.lang = item.lang;
  numView.dir = L.dir || '';

  const face = el('numFace');
  face.textContent = item.face;
  face.classList.toggle('sc-main--bn', bn);
  face.classList.toggle('sc-main--ar', ar);

  const word = el('numWord');
  word.textContent = item.word;
  word.classList.toggle('sc-word--bn', bn);
  word.classList.toggle('sc-word--ar', ar);

  el('numPics').replaceChildren(...countPics(item));
}

function countPics(item) {
  return Array.from({ length: item.n }, (_, i) => {
    const s = document.createElement('span');
    s.className = 'count-item';
    s.textContent = item.emoji;
    /* Staggered so the group still reads as "one after another"
       without making him wait through a spoken count. */
    s.style.animationDelay = `${i * 0.035}s`;
    return s;
  });
}

/* Fills the panels on first load without speaking, and without
   claiming anything has been explored yet. */
function primePanels() {
  const code = curLang();
  renderNumber(NUMBERS_BY_LANG[code][0]);
  renderLetter(LETTERS_BY_LANG[code][0]);
  paintPicture(fruitItems[0]);
  const c = colorItems[0];
  colorView.style.setProperty('--ci', c.ink);
  el('colorName').textContent = c.word;
  renderShape(shapeItems[0]);
  /* No part chosen yet — the boy stands there whole, which is the
     invitation. Lighting one up before he's touched anything would
     answer a question nobody asked. */
  renderBody(null);
}

function showNumber(item) {
  markSeen(item);
  state.numberItem = item;
  renderNumber(item);
  bump(numView);
  stopSound();
  sayNumber(item);
}

/* Where there is a recording it is the voice of this tile — a real
   person, the same one every time, on every device. The speech engine
   is only the safety net for a clip that won't play at all: the
   device's own voice for that language if it has one, and failing that
   the English name, because a magnet that makes no sound when a
   three-year-old taps it is a broken magnet.

   A number gets that English stand-in and a letter doesn't. Seven is
   seven in every script here, so "seven" is a right answer said in the
   wrong language; no English letter is অ, so "o" would just be wrong. */
function sayNumber(item) {
  if (ownVoice(item)) return;
  const L = LANGS[item.lang];
  const clip = L.clips && L.clips.number && L.clips.number(item);
  if (!clip) return speakIn(item.lang, item.word, { rate: 0.8 });
  playNumberClip(item, () => {
    if (voiceFor(L.voice)) speakIn(item.lang, item.word, { rate: 0.8 });
    else speak(NUMBER_NAMES.en[item.n], { rate: 0.8 });
  });
}

/* Tapping the panel repeats it — a big, obvious target. */
letterView.addEventListener('click', () => {
  if (state.letterItem) showLetter(state.letterItem);
});
picView.addEventListener('click', () => {
  if (state.pictureItem) showPicture(state.pictureItem);
});
numView.addEventListener('click', () => {
  if (state.numberItem) showNumber(state.numberItem);
});
shapeView.addEventListener('click', () => {
  if (state.shapeItem) showShape(state.shapeItem);
});
/* The boy is one big button with invisible shapes laid over him, so a
   tap either lands on a part — and names it — or lands on the shorts
   and the background, where the panel does what every other panel
   does and says the last thing again. */
bodyView.addEventListener('click', (e) => {
  const spot = e.target.closest('[data-part]');
  const item = spot ? bodyByKey.get(spot.dataset.part) : state.bodyItem;
  if (item) showBody(item);
});

/* ---------- The word screens ----------------------------------
   Actions, Feelings, Opposites and Where? are one screen built four
   times from WORD_SCREENS: a hint, a panel with the big picture and
   the word, and a grid. Built here rather than written out four times
   in index.html.
   -------------------------------------------------------------- */

function buildWordScreens() {
  const play = el('screen-play');
  Object.entries(WORD_SCREENS).forEach(([name, ws]) => {
    const sec = document.createElement('section');
    sec.className = 'screen is-hidden';
    sec.id = `screen-${name}`;
    sec.setAttribute('aria-label', ws.title);
    sec.innerHTML = `<p class="screen-hint">${ws.hint}</p>
      <button class="showcase showcase--word" aria-live="polite">
        <span class="sc-art"></span>
        <span class="sc-text"><span class="sc-word"></span><span class="sc-line"></span></span>
      </button>
      <div class="grid grid--words${ws.group === 'opposite' ? ' grid--pairs' : ''}"></div>`;
    play.before(sec);
    const grid = sec.querySelector('.grid');
    grid.addEventListener('click', onGridTap);
    const view = sec.querySelector('.showcase');
    view.addEventListener('click', () => {
      const it = state.wordItem[name];
      if (it) showWord(it);
    });
    addSpeakBar(view);
  });
}

/* Built the first time the screen opens, like a shelf of photos: the
   actions are thirteen photographs nobody asked for until then. */
function fillWordScreen(name) {
  const ws = WORD_SCREENS[name];
  const sec = el(`screen-${name}`);
  const grid = sec.querySelector('.grid');
  if (grid.childElementCount) return;
  grid.replaceChildren(...ws.list.map((it) => makeMagnet(it, { known: true, caption: true })));
  renderWord(state.wordItem[name] || ws.list[0], sec);
}

function renderWord(item, sec = el(`screen-${WORD_SCREEN_OF[item.group]}`)) {
  const view = sec.querySelector('.showcase');
  view.style.setProperty('--c', colorFor(item));
  const art = sec.querySelector('.sc-art');
  const mine = makeWordArt(item, 'sc-art-img');
  if (item.group === 'opposite') {
    /* An opposite is shown with its partner beside it, dimmed — the
       word means something only next to the other one. */
    const partner = oppositeItems.find((o) => o.word === item.pair);
    const other = makeWordArt(partner, 'sc-art-img');
    other.classList.add('is-dim');
    mine.classList.add('is-lit');
    const pair = item.index % 2 === 0 ? [mine, other] : [other, mine];
    art.replaceChildren(...pair);
    art.classList.add('sc-art--pair');
  } else {
    art.replaceChildren(mine);
  }
  if (mine.loading) mine.loading = 'eager';
  sec.querySelector('.sc-word').textContent = item.word;
  sec.querySelector('.sc-line').textContent = item.line;
}

function showWord(item) {
  const name = WORD_SCREEN_OF[item.group];
  markSeen(item);
  state.wordItem[name] = item;
  renderWord(item);
  bump(el(`screen-${name}`).querySelector('.showcase'));
  stopSound();
  if (!ownVoice(item)) speak(item.say, { rate: 0.8 });
}

/* ---------- Colours -------------------------------------------
   The page itself takes the colour, the tapped tile is ringed, and
   the name is spoken on its own. Seeing "green" fill the whole door
   while hearing the word is the lesson — no extra screen needed.
   -------------------------------------------------------------- */

const colorView = el('colorView');
const appEl = document.querySelector('.app');

function showColor(item) {
  markSeen(item);
  state.colorItem = item;

  appEl.style.setProperty('--page', item.hex);
  /* Light colours need dark page text and vice versa; the tile
     already carries that judgement. */
  appEl.style.setProperty('--page-ct', item.on === 'dark' ? 'var(--ink)' : '#fff');
  appEl.classList.add('is-tinted');

  colorsGrid.querySelectorAll('.magnet').forEach((m) => {
    m.classList.toggle('is-picked', m.dataset.id === item.id);
  });

  colorView.style.setProperty('--ci', item.ink);
  el('colorName').textContent = item.word;
  bump(colorView);
  stopSound();
  if (!ownVoice(item)) speak(item.word, { rate: 0.8 });
}

colorView.addEventListener('click', () => {
  if (state.colorItem) showColor(state.colorItem);
});

/* ---------- Play --------------------------------------------- */

/* The English lists, named explicitly. The game asks out loud and it
   asks in English — see "The game stays in English" in the README —
   and these are the only two lists carrying the words to ask with. */
const CATEGORIES = {
  letters: LETTERS_BY_LANG.en,
  numbers: NUMBERS_BY_LANG.en,
  pictures: pictureAll,
  colors: colorItems,
  shapes: shapeItems,
  body: bodyItems,
  actions: actionItems,
  feelings: feelingItems,
  opposites: oppositeItems,
  where: placeItems,
};

/* Every round draws its four choices from one category. Asking a child
   to pick "red" from a letter, a lion and the number 7 isn't a choice,
   it's a riddle — so "All" varies the category per round instead of
   mixing them inside one. */
/* "What makes that sound?" asks only about the animals and birds that
   have a real recording. A spoken "moo" would be the answer said out
   loud, so the ones without a recording are not asked about. */
const SOUND_POOL = pictureAll.filter((it) => hasSound(it.word));

function poolFor(setName) {
  if (setName !== 'all') return CATEGORIES[setName];
  const keys = Object.keys(CATEGORIES);
  return CATEGORIES[keys[Math.floor(Math.random() * keys.length)]];
}

function shuffled(list) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function startGame(setName) {
  state.game = { set: setName, round: 0, target: null, locked: false };
  renderDots();
  nextRound();
}

function renderDots() {
  const g = state.game;
  dotsBox.replaceChildren(
    ...Array.from({ length: ROUNDS_PER_GAME }, (_, i) => {
      const d = document.createElement('span');
      d.className = 'dot' + (i < g.round ? ' is-done' : '');
      return d;
    })
  );
}

function nextRound() {
  const g = state.game;
  stopSound();
  if (g.round >= ROUNDS_PER_GAME) return finishGame();

  const pool = g.set === 'sounds' ? SOUND_POOL : poolFor(g.set);
  const picks = shuffled(pool).slice(0, 4);
  g.target = picks[Math.floor(Math.random() * picks.length)];
  g.locked = false;

  askEl.replaceChildren();
  if (g.set === 'sounds') {
    askEl.textContent = 'Who makes this sound?';
    choicesBox.replaceChildren(...shuffled(picks).map((it, i) => {
      const tile = makeMagnet(it, { quiz: true });
      tile.style.setProperty('--c', `var(${PALETTE[i]})`);
      return tile;
    }));
    speak('Who makes this sound?', { then: () => { if (state.game === g) playAnimal(g.target.word); } });
    return;
  }
  askEl.append(document.createTextNode(g.target.askPrefix));
  const strong = document.createElement('span');
  strong.className = 'ask-target';
  strong.textContent = g.target.askFace;
  /* Say "red" in red. Uses the darkened ink so it stays readable. */
  strong.style.color = g.target.kind === 'color' ? g.target.ink : '';
  askEl.append(strong);
  if (g.target.askSuffix) askEl.append(document.createTextNode(g.target.askSuffix));

  const tiles = shuffled(picks).map((it) => makeMagnet(it, { quiz: true }));
  if (g.target.kind !== 'color') {
    /* Four distinct colours per round. On the grid a letter keeps its
       colour so it stays recognisable; here it must not, or the child
       can win by matching colour instead of reading the letter. Colour
       rounds are exempt — there the colour is the whole question. */
    const shades = shuffled(PALETTE).slice(0, tiles.length);
    tiles.forEach((tile, i) => tile.style.setProperty('--c', `var(${shades[i]})`));
  }
  choicesBox.replaceChildren(...tiles);

  speak(askOf(g.target));
}

/* The garden bed each Play game waters. */
const PLAY_AREA = {
  letters: 'words', numbers: 'maths', pictures: 'world', colors: 'art', shapes: 'maths', body: 'body',
  sounds: 'world', actions: 'talk', feelings: 'heart', opposites: 'talk', where: 'talk', all: 'talk',
};

function finishGame() {
  const set = state.game && state.game.set;
  if (set && PLAY_AREA[set]) {
    grow(PLAY_AREA[set], 6);
    saveJourney();
    checkStickers();
  }
  cheerWrap.classList.remove('is-hidden');
  el('cheerSub').textContent = `${ROUNDS_PER_GAME} out of ${ROUNDS_PER_GAME}`;
  burst();
  sfx.cheer();
  speak('You did it! Well done!', { rate: 0.9 });
}

/* Every right answer gets its own small party, thrown from the tile
   the child actually tapped. */
const CHEER_WORDS = ['Yaaay!', 'Woohoo!', 'Yaaay!', 'Hooray!', 'Yaaay!', 'Yippee!'];
const CONFETTI = ['⭐', '🎉', '✨', '🌈', '🎈', '💫', '🎊', '❤️'];

let cheerTurn = 0;

function party(fromEl) {
  const box = el('party');
  const r = fromEl.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  const word = CHEER_WORDS[cheerTurn++ % CHEER_WORDS.length];

  const badge = document.createElement('span');
  badge.className = 'party-word';
  badge.textContent = word;
  badge.style.left = `${cx}px`;
  badge.style.top = `${cy}px`;
  box.appendChild(badge);
  setTimeout(() => badge.remove(), 1500);

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return word;

  for (let i = 0; i < 26; i++) {
    const bit = document.createElement('span');
    bit.className = 'party-bit';
    bit.textContent = CONFETTI[i % CONFETTI.length];
    const angle = (i / 26) * Math.PI * 2 + Math.random() * 0.3;
    const dist = 120 + Math.random() * 190;
    bit.style.left = `${cx}px`;
    bit.style.top = `${cy}px`;
    bit.style.fontSize = `${20 + Math.random() * 18}px`;
    bit.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    bit.style.setProperty('--dy', `${Math.sin(angle) * dist + 60}px`);
    bit.style.setProperty('--rot', `${Math.round(Math.random() * 540 - 270)}deg`);
    bit.style.animationDelay = `${Math.random() * 0.12}s`;
    box.appendChild(bit);
    setTimeout(() => bit.remove(), 1500);
  }
  return word;
}

function burst() {
  const box = el('cheerBurst');
  box.replaceChildren();
  const marks = ['⭐', '🎉', '✨', '🌈', '🎈'];
  for (let i = 0; i < 16; i++) {
    const s = document.createElement('span');
    s.className = 'spark';
    s.textContent = marks[i % marks.length];
    const angle = (i / 16) * Math.PI * 2;
    const dist = 110 + Math.random() * 70;
    s.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    s.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
    s.style.setProperty('--rot', `${Math.round(Math.random() * 360 - 180)}deg`);
    s.style.animationDelay = `${i * 0.03}s`;
    box.appendChild(s);
  }
}

choicesBox.addEventListener('click', (e) => {
  const btn = e.target.closest('.magnet');
  const g = state.game;
  if (!btn || !g || g.locked) return;

  const item = byId.get(btn.dataset.id);

  if (item.id === g.target.id) {
    g.locked = true;
    btn.classList.add('is-right');
    sfx.right();
    addStar();
    markSeen(item);
    party(btn);
    /* The chime, the jump and "Yaaay!" on the screen say well done; the
       voice only names what was found. Finding the cow is rewarded with
       an actual moo. */
    const roar = item.kind === 'picture' && hasSound(item.word);
    /* In the sound game the noise was the question, so the answer is
       the name: "Cow." and then the moo once more, to pair them. */
    const named = g.set === 'sounds'
      ? () => speak(item.say, { rate: 0.86, then: () => playAnimal(item.word) })
      : () => (roar ? playAnimal(item.word) : speak(item.say, { rate: 0.86 }));
    setTimeout(() => { if (state.game === g) named(); }, 400);
    g.round += 1;
    renderDots();
    setTimeout(() => { if (state.game === g) nextRound(); }, g.set === 'sounds' ? 4200 : 2900);
  } else {
    /* Wrong taps cost nothing — just a nudge to try again. */
    btn.classList.remove('is-wrong');
    void btn.offsetWidth;
    btn.classList.add('is-wrong');
    sfx.wrong();
    setTimeout(() => btn.classList.remove('is-wrong'), 450);
  }
});

el('repeatAsk').addEventListener('click', () => {
  const g = state.game;
  const t = g && g.target;
  if (!t) return;
  if (g.set === 'sounds') playAnimal(t.word);
  else speak(askOf(t));
});

/* ---------- The shelf list and the game list -----------------
   Pictures and Play each open on a list of big cards, the same way the
   home menu does. A card opens one shelf or one game; the back button
   comes back to the list. A child who can't read picks by the picture,
   so every card carries one: a photograph for a shelf, a symbol for a
   game. The word under it is for the grown-up.
   -------------------------------------------------------------- */

const SHELVES = [
  ['fruit', 'Fruits', 'Apple'], ['veg', 'Vegetables', 'Carrot'],
  ['clothes', 'Clothes', 'T-shirt'], ['vehicle', 'Vehicles', 'Car'],
  ['animal', 'Animals', 'Lion'], ['bird', 'Birds', 'Parrot'],
  ['flower', 'Flowers', 'Sunflower'], ['home', 'At home', 'Chair'],
  ['job', 'Jobs', 'Doctor'],
];

const GAMES = [
  ['letters', 'Letters', 'A'], ['numbers', 'Numbers', '1'],
  ['pictures', 'Pictures', '🍓'], ['colors', 'Colors', '🌈'],
  ['shapes', 'Shapes', '🔷'], ['body', 'Body', '🙋'],
  ['sounds', 'Sounds', '🐮'], ['actions', 'Actions', '🏃'],
  ['feelings', 'Feelings', '😊'], ['opposites', 'Opposites', '↕️'],
  ['where', 'Where?', '📦'], ['all', 'Mix', '★'],
];

const shelfMenu = el('shelfMenu');
const playMenu = el('playMenu');

function menuCard(cls, label, i) {
  const b = document.createElement('button');
  b.className = cls;
  b.style.setProperty('--c', `var(${PALETTE[i % PALETTE.length]})`);
  b.setAttribute('aria-label', label);
  const cap = document.createElement('span');
  cap.className = 'menu-label';
  cap.setAttribute('aria-hidden', 'true');
  cap.textContent = label;
  return [b, cap];
}

/* Built on first sight, like a shelf: nine cover photos are asked for
   when Pictures opens, not when the board does. */
function buildShelfMenu() {
  if (shelfMenu.childElementCount) return;
  shelfMenu.replaceChildren(...SHELVES.map(([group, label, cover], i) => {
    const [b, cap] = menuCard('shelf-card', label, i);
    b.dataset.group = group;
    const list = PICTURE_GROUPS[group].list;
    const item = list.find((it) => it.word === cover) || list[0];
    const photo = makePhoto(item, 'shelf-photo');
    photo.loading = 'eager';
    b.append(photo, cap);
    return b;
  }));
}

function buildPlayMenu() {
  if (playMenu.childElementCount) return;
  playMenu.replaceChildren(...GAMES.map(([set, label, mark], i) => {
    const [b, cap] = menuCard('game-card', label, i);
    b.dataset.set = set;
    const m = document.createElement('span');
    m.className = 'game-mark' + (/^[A-Z0-9★]$/.test(mark) ? '' : ' game-mark--emoji');
    m.setAttribute('aria-hidden', 'true');
    m.textContent = mark;
    b.append(m, cap);
    return b;
  }));
}

shelfMenu.addEventListener('click', (e) => {
  const b = e.target.closest('.shelf-card');
  if (!b) return;
  sfx.pop();
  navigate({ screen: 'pictures', sub: b.dataset.group });
});

playMenu.addEventListener('click', (e) => {
  const b = e.target.closest('.game-card');
  if (!b) return;
  sfx.pop();
  navigate({ screen: 'play', sub: b.dataset.set });
});

el('shuffleBtn').addEventListener('click', () => {
  sfx.pop();
  shuffleShelf(currentPicGroup());
});

/* ---------- "What's that?" focus mode ------------------------
   One large photograph from the open shelf. Parent asks "what's
   that?"; a tap speaks the next one and slides it in. The shelf
   under it stays built and in whatever order Shuffle left it —
   focus reads the tiles, not the written list — so coming back
   to the grid finds everything where it was.

   At the end of the shelf it wraps to the first picture again:
   a three-year-old looping the fruit shelf is the point, not a
   "you finished" screen. Leaving the Pictures tab, or tapping
   "Shelf" on the same button that opened it, puts the grid back.
   -------------------------------------------------------------- */

let focusOn = false;
let focusIndex = 0;
let focusBusy = false;

const focusStage = el('focusStage');
const focusCard = el('focusCard');
const focusBtn = el('focusBtn');
const picsScreen = el('screen-pictures');

/* Tile order on the open shelf, which is what Shuffle rearranges.
   Building first keeps a never-opened shelf from arriving empty. */
function focusList() {
  const group = currentPicGroup();
  buildPictureGrid(group);
  const tiles = [...el(PICTURE_GROUPS[group].grid).children];
  if (tiles.length) return tiles.map((t) => byId.get(t.dataset.id));
  return PICTURE_GROUPS[group].list;
}

function paintFocus(item) {
  const photo = makePhoto(item, 'focus-img');
  /* The focus stage shows one picture at a time — no reason to wait
     for a scroll that never comes. */
  if (photo.loading) photo.loading = 'eager';
  el('focusPhoto').replaceChildren(photo);
  const word = el('focusWord');
  const bn = pictureUsesBangla(item);
  word.textContent = pictureName(item);
  word.classList.toggle('sc-word--bn', bn);
  word.lang = bn ? 'bn' : '';
  focusStage.style.setProperty('--c', colorFor(item));
}

function renderFocusChrome() {
  focusBtn.setAttribute('aria-pressed', String(focusOn));
  focusBtn.setAttribute('aria-label', focusOn ? 'Back to the shelf' : 'One picture at a time');
  focusBtn.title = focusOn ? 'Back to the shelf' : 'One picture at a time';
  el('focusBtnIco').textContent = focusOn ? '⊞' : '🔎';
  picsScreen.classList.toggle('is-focus', focusOn);
  focusStage.classList.toggle('is-hidden', !focusOn);
  if (focusOn) {
    el('picsHint').textContent = "What's that? Tap for the next one.";
  } else {
    el('picsHint').textContent = pictureHint(currentPicGroup());
  }
}

function showFocusItem(item, { animate = false } = {}) {
  markSeen(item);
  state.pictureItem = item;
  paintPicture(item);
  paintFocus(item);
  sayPicture(item);

  if (!animate) {
    focusCard.classList.remove('is-leave', 'is-enter');
    return;
  }

  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm) {
    focusCard.classList.remove('is-leave', 'is-enter');
    return;
  }

  focusCard.classList.remove('is-leave', 'is-enter');
  void focusCard.offsetWidth;
  focusCard.classList.add('is-enter');
  focusCard.addEventListener('animationend', () => {
    focusCard.classList.remove('is-enter');
  }, { once: true });
}

function enterFocusMode() {
  const list = focusList();
  if (!list.length) return;
  focusOn = true;
  focusBusy = false;
  let i = list.findIndex((it) => state.pictureItem && it.id === state.pictureItem.id);
  if (i < 0) i = 0;
  focusIndex = i;
  renderFocusChrome();
  showFocusItem(list[focusIndex], { animate: false });
  el('board').scrollTop = 0;
}

function exitFocusMode() {
  if (!focusOn) return;
  focusOn = false;
  focusBusy = false;
  focusCard.classList.remove('is-leave', 'is-enter');
  renderFocusChrome();
  if (state.pictureItem) paintPicture(state.pictureItem);
}

function advanceFocus() {
  if (!focusOn || focusBusy) return;
  const list = focusList();
  if (!list.length) return;

  sfx.pop();
  focusIndex = (focusIndex + 1) % list.length; /* wrap to the start */
  const next = list[focusIndex];
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (calm) {
    showFocusItem(next, { animate: false });
    return;
  }

  /* Leave the current picture, swap while it is gone, then enter the
     next — so the new photo never flashes at full opacity mid-way. */
  focusBusy = true;
  focusCard.classList.remove('is-enter');
  focusCard.classList.add('is-leave');
  focusCard.addEventListener('animationend', () => {
    focusCard.classList.remove('is-leave');
    focusCard.classList.add('is-hold');
    showFocusItem(next, { animate: false });
    void focusCard.offsetWidth;
    focusCard.classList.remove('is-hold');
    focusCard.classList.add('is-enter');
    focusCard.addEventListener('animationend', () => {
      focusCard.classList.remove('is-enter');
      focusBusy = false;
    }, { once: true });
  }, { once: true });
}

focusBtn.addEventListener('click', () => {
  sfx.pop();
  if (focusOn) exitFocusMode();
  else enterFocusMode();
});

focusStage.addEventListener('click', () => {
  advanceFocus();
});

/* ---------- The language switch ------------------------------
   One switch, and one current language for the whole board. It appears
   on the three screens that have more than English to say — letters,
   numbers and the body — and only when more than one language is
   switched on, because a switch with one side is furniture.

   Only one language is ever on a screen. A tile carries নাক or "Nose"
   or "Nariz", never নাক under "Nose", because a word in the corner of
   another word's tile is a subtitle, and the subtitle is the part that
   gets read.
   -------------------------------------------------------------- */

const langSwitches = [...document.querySelectorAll('.segmented--lang')];

function renderLangSwitches() {
  const on = activeLangs();
  const code = curLang();
  langSwitches.forEach((box) => {
    box.classList.toggle('is-hidden', on.length < 2);
    box.replaceChildren(...on.map((c) => {
      const L = LANGS[c];
      const b = document.createElement('button');
      b.className = 'seg' + (c === code ? ' is-on' : '')
        + (L.script === 'bangla' ? ' seg--bn' : '')
        + (L.script === 'arabic' ? ' seg--ar' : '');
      b.dataset.lang = c;
      b.lang = c;
      b.setAttribute('aria-pressed', String(c === code));
      /* Each side written in its own language. A button labelled
         "Bangla" in Latin type is a grown-up's label for it. */
      b.textContent = L.native;
      return b;
    }));
  });
}

langSwitches.forEach((box) => {
  box.addEventListener('click', (e) => {
    const seg = e.target.closest('.seg');
    if (!seg) return;
    sfx.pop();
    setLang(seg.dataset.lang);
  });
});

function setLang(code) {
  if (!activeLangs().includes(code)) return;
  state.lang = code;
  save();
  applyLang();
}

/* Puts every screen that carries a language into the current one, all
   at once, and speaks none of it. Flipping the switch is a grown-up
   reaching over; the thing he was looking at is still the thing he was
   looking at, and reading it back at him turns a change of label into
   an answer to a question he didn't ask. The panel is right there to
   be tapped if he wants to hear it in the new language.

   The panels keep their place rather than resetting to the top: the
   same position on the chart, the same number, the same body part. 7
   becomes ৭ and is still seven, which is the whole point of standing
   still and hearing it named twice. */
function applyLang() {
  const code = curLang();
  const L = LANGS[code];

  renderLangSwitches();

  [['lettersHint', 'letters'], ['numbersHint', 'numbers'], ['bodyHint', 'body']]
    .forEach(([id, key]) => {
      const hint = el(id);
      hint.textContent = L.hint[key];
      hint.lang = code;
      /* An Arabic sentence in a left-to-right box parks its full stop
         on the wrong end. */
      hint.dir = L.dir || '';
    });

  buildLetterGrid();
  buildNumberGrid();
  buildBodyGrid();
  /* The names / sounds switch is English only. Skipped on the first
     call, which runs before that part of the file has. */
  if (booted) renderLetterMode();

  /* Alphabets are different lengths — 47 বর্ণ against 26 letters — so a
     position off the end of the shorter one lands on its last tile
     rather than nowhere. */
  const letters = LETTERS_BY_LANG[code];
  const numbers = NUMBERS_BY_LANG[code];
  const letter = state.letterItem
    ? letters[Math.min(state.letterItem.index, letters.length - 1)]
    : null;
  const number = state.numberItem ? numbers[state.numberItem.index] : null;
  if (letter) state.letterItem = letter;
  if (number) state.numberItem = number;

  renderLetter(letter || letters[0]);
  renderNumber(number || numbers[0]);
  renderBody(state.bodyItem);

  /* Vegetable magnets were built once with English captions. Clear the
     veg shelf from the cache and rebuild it so বাংলা / English flip the
     captions; leave fruit, clothes and the rest alone. */
  if (builtShelves.has('veg')) {
    builtShelves.delete('veg');
    buildPictureGrid('veg');
  }
  if (state.pictureItem && state.pictureItem.group === 'veg') {
    paintPicture(state.pictureItem);
    if (typeof focusOn !== 'undefined' && focusOn) paintFocus(state.pictureItem);
  }
  /* Hint on the pictures screen may be the Bangla veg one. */
  if (!document.getElementById('screen-pictures').classList.contains('is-hidden')
      && !(typeof focusOn !== 'undefined' && focusOn)) {
    el('picsHint').textContent = pictureHint(currentPicGroup());
    el('picsHint').lang = curLang() === 'bn' && currentPicGroup() === 'veg' ? 'bn' : '';
  }
}

/* Voices load asynchronously, and on some browsers the list is empty
   for the first moment of the page — so a language can become
   available a second after the board is already drawn.

   Two keys, watched separately, because they cost different amounts.
   Which languages are *on* decides the switch and the grids, and
   rebuilding three grids under a finger that is mid-tap is worse than
   a switch arriving late — so that only happens when it really
   changed. Which languages are *offerable* only decides what the
   picker says, which is cheap and is also the thing most likely to
   arrive late. */
let booted = false;
let shownLangs = '';
let shownAvail = '';

function availKey() {
  return LANG_CODES.map((c) => (langAvailable(c) ? '1' : '0')).join('');
}

function refreshAvailability() {
  if (!booted) return;
  const active = activeLangs().join(',');
  if (active !== shownLangs) {
    shownLangs = active;
    applyLang();
  }
  const avail = availKey();
  if (avail !== shownAvail) {
    shownAvail = avail;
    renderLangLists();
  }
}

/* The picker's whole job is to say which languages this device can
   actually speak, so it waits for the voice list rather than opening
   with the answer wrong and correcting itself a tick later. The
   timeout is for the browser that never fires the event because it
   had the voices all along. */
function whenVoicesKnown(then) {
  if (!('speechSynthesis' in window) || speechSynthesis.getVoices().length) {
    return then();
  }
  let fired = false;
  const go = () => { if (!fired) { fired = true; then(); } };
  speechSynthesis.addEventListener('voiceschanged', go, { once: true });
  setTimeout(go, 600);
}

/* ---------- Which languages are switched on ------------------
   The picker, which is the same list of rows in two places: over the
   whole screen the first time the board is opened, and in the
   grown-ups drawer forever after.

   Switching a language off hides its tiles and its row of stats. It
   does not touch `state.seen` — off is not reset, and switching it
   back on finds the board the way he left it.
   -------------------------------------------------------------- */

function langListBoxes() {
  return [el('langList'), el('parentLangList')].filter(Boolean);
}

function renderLangLists() {
  langListBoxes().forEach(renderLangList);
}

function renderLangList(box) {
  const on = activeLangs();
  box.replaceChildren(...LANG_CODES.map((code) => {
    const L = LANGS[code];
    const ok = langAvailable(code);
    const isOn = ok && state.langs.includes(code);
    /* The last one standing can't be switched off — a board with no
       words on it isn't a board. */
    const last = isOn && on.length === 1;

    const row = document.createElement('button');
    row.className = 'lang-row' + (isOn ? ' is-on' : '');
    row.dataset.lang = code;
    row.disabled = !ok || last;
    row.setAttribute('aria-pressed', String(isOn));

    const native = document.createElement('span');
    native.className = 'lang-native'
      + (L.script === 'bangla' ? ' lang-native--bn' : '')
      + (L.script === 'arabic' ? ' lang-native--ar' : '');
    native.lang = code;
    native.textContent = L.native;

    const text = document.createElement('span');
    text.className = 'lang-text';
    text.append(native);

    /* বাংলা needs "Bangla" beside it for a grown-up who can't read the
       script. English doesn't need "English" twice. */
    if (L.label !== L.native) {
      const label = document.createElement('span');
      label.className = 'lang-label';
      label.textContent = L.label;
      text.append(label);
    }

    if (!ok || last) {
      const note = document.createElement('span');
      note.className = 'lang-note';
      /* Saying which is missing, because it is fixable: the voices are
         a system setting, not something this page can install. */
      note.textContent = ok
        ? 'The board keeps at least one.'
        : `This device has no ${L.label} voice.`;
      text.append(note);
    }

    const tick = document.createElement('span');
    tick.className = 'lang-tick';
    tick.setAttribute('aria-hidden', 'true');
    tick.textContent = isOn ? '✓' : '';

    row.append(text, tick);
    return row;
  }));
}

function toggleLang(code) {
  const isOn = state.langs.includes(code);
  if (isOn && activeLangs().length < 2) return;
  /* Kept in registry order however it was clicked, so the switch never
     rearranges itself under a thumb. */
  state.langs = LANG_CODES.filter((c) =>
    (c === code ? !isOn : state.langs.includes(c)));
  save();
  applyLang();
  renderLangLists();
  shownLangs = activeLangs().join(',');
  shownAvail = availKey();
  if (!parentWrap.classList.contains('is-hidden')) {
    renderStats();
    askOfflineCount();
  }
}

document.addEventListener('click', (e) => {
  const row = e.target.closest('.lang-row');
  if (!row || row.disabled) return;
  sfx.pop();
  toggleLang(row.dataset.lang);
});

/* Shown once, on a board nobody has set up yet, and never in front of
   a child who already had one working — see the migration in `load`.
   It is a wall between a three-year-old and the magnets, so it comes
   up already answered: the device's own language is on, English is on,
   and the button works without anything being touched. */
const langWrap = el('langWrap');

function openLangPicker() {
  renderLangList(el('langList'));
  langWrap.classList.remove('is-hidden');
}

el('langDone').addEventListener('click', () => {
  state.chosen = true;
  save();
  langWrap.classList.add('is-hidden');
});

function showPictureGroup(group) {
  buildPictureGrid(group);
  Object.entries(PICTURE_GROUPS).forEach(([name, g]) => {
    el(g.grid).classList.toggle('is-hidden', name !== group);
  });
  const chosen = PICTURE_GROUPS[group];
  /* Don't leave a cat sitting on the fruit screen. */
  if (!state.pictureItem || state.pictureItem.group !== group) {
    renderPicture(chosen.list[0]);
  }
  if (focusOn) {
    /* New shelf, same mode: start at the first tile of this shelf. */
    const list = focusList();
    focusIndex = 0;
    focusBusy = false;
    renderFocusChrome();
    if (list.length) showFocusItem(list[0], { animate: false });
  } else {
    el('picsHint').textContent = pictureHint(group);
    el('picsHint').lang = (curLang() === 'bn' && group === 'veg') ? 'bn' : '';
  }
  el('board').scrollTop = 0;
}

el('againBtn').addEventListener('click', () => {
  cheerWrap.classList.add('is-hidden');
  startGame(state.game ? state.game.set : 'letters');
});

el('cheerDone').addEventListener('click', () => {
  cheerWrap.classList.add('is-hidden');
  goBack();
});

/* ---------- Stars -------------------------------------------- */

function addStar() {
  state.stars += 1;
  save();
  renderScore();
  onStar();
}

function renderScore() {
  el('scoreNum').textContent = state.stars;
  scoreEl.classList.remove('is-bumped');
  void scoreEl.offsetWidth;
  scoreEl.classList.add('is-bumped');
}

/* ---------- Screens ------------------------------------------ */

function showScreen(name) {
  state.screen = name;
  /* Driven off the DOM rather than a list kept in step with it by hand.
     A hardcoded list that has fallen behind index.html doesn't throw —
     it hides the screens it knows about, never unhides the one it
     doesn't, and leaves a blank board with the tab lit up. */
  document.querySelectorAll('.screen').forEach((sec) => {
    sec.classList.toggle('is-hidden', sec.id !== 'screen-' + name);
  });
  el('board').scrollTop = 0;
  /* A take in progress belongs to the screen it started on. */
  cancelTurn();
  clearBeats();

  /* Leaving Pictures drops focus mode so Letters/Numbers/etc. never
     inherit a half-hidden shelf. Coming back starts on the grid. */
  if (name !== 'pictures') exitFocusMode();

  /* The door only wears a colour while he's on the colours screen. */
  appEl.classList.toggle('is-tinted', name === 'colors' && !!state.colorItem);

  if (WORD_SCREENS[name]) fillWordScreen(name);

  /* Arriving before he's picked anything, the circle draws itself —
     the animation is the invitation to tap. */
  if (name === 'shapes' && !state.shapeItem) renderShape(shapeItems[0]);

  if (name !== 'play') {
    state.game = null;
    stopSound();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  }

  onScreenShown(name);
}

/* ---------- Getting around ------------------------------------
   Three levels, like an app: the home menu, a module, and inside
   Pictures and Play one more — a shelf, a game. A place is
   { screen, sub }. Going in pushes a history entry, so the back
   button in the rail, the browser's back and Android's back gesture
   all do the same thing: one level up.
   -------------------------------------------------------------- */

const backBtn = el('backBtn');
const playScreen = el('screen-play');

function setShelf(group) {
  picsScreen.classList.toggle('is-menu', !group);
  el('board').scrollTop = 0;
  if (!group) {
    exitFocusMode();
    buildShelfMenu();
    return;
  }
  state.picGroup = group;
  showPictureGroup(group);
}

function setGame(set) {
  playMenu.classList.toggle('is-hidden', !!set);
  el('playGame').classList.toggle('is-hidden', !set);
  el('board').scrollTop = 0;
  if (!set) {
    buildPlayMenu();
    state.game = null;
    stopSound();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    return;
  }
  startGame(set);
}

function here() {
  const sub = state.screen === 'pictures' && !picsScreen.classList.contains('is-menu') ? state.picGroup
    : state.screen === 'play' && state.game ? state.game.set
    : TOPICS[state.screen] && state.act ? state.act.def.id : null;
  return { screen: state.screen, sub };
}

function applyNav(where) {
  const screen = (where && where.screen) || 'home';
  const sub = (where && where.sub) || null;
  if (screen !== state.screen) showScreen(screen);
  if (screen === 'pictures') setShelf(sub);
  if (screen === 'play') setGame(sub);
  if (TOPICS[screen]) setActivity(screen, sub);
  backBtn.classList.toggle('is-hidden', screen === 'home');
}

function navigate(where) {
  const depth = (history.state && history.state.depth) || 0;
  history.pushState({ nav: where, depth: depth + 1 }, '');
  applyNav(where);
}

/* One level up. Uses the history entry when there is one, so a later
   browser back doesn't land on the level just left. */
function goBack() {
  if (history.state && history.state.depth > 0) {
    history.back();
    return;
  }
  const at = here();
  const up = at.sub ? { screen: at.screen } : { screen: 'home' };
  history.replaceState({ nav: up, depth: 0 }, '');
  applyNav(up);
}

window.addEventListener('popstate', (e) => {
  cheerWrap.classList.add('is-hidden');
  applyNav(e.state && e.state.nav);
});

backBtn.addEventListener('click', () => {
  sfx.pop();
  goBack();
});

document.querySelectorAll('.home-card').forEach((card) => {
  card.addEventListener('click', () => {
    sfx.pop();
    navigate({ screen: card.dataset.screen });
  });
});

/* ---------- Sound toggle ------------------------------------- */

const soundBtn = el('soundBtn');

function renderSound() {
  soundBtn.setAttribute('aria-pressed', String(state.muted));
  /* Nothing to say slowly or to play back with the sound off. */
  appEl.classList.toggle('is-muted', state.muted);
  soundBtn.title = state.muted ? 'Turn sound on' : 'Turn sound off';
}

soundBtn.addEventListener('click', () => {
  state.muted = !state.muted;
  if (state.muted) {
    stopSound();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  }
  save();
  renderSound();
  if (!state.muted) sfx.pop();
});

/* ---------- Focus mode ----------------------------------------
   Hide distracting chrome (score, sound, parent buttons, nav tabs,
   language switches, category pickers, shuffle buttons) so a child
   can concentrate on the current activity. The focus toggle itself
   stays visible so a parent can restore controls. */

const focusToggleBtn = el('focusToggleBtn');

function renderFocusMode() {
  focusToggleBtn.setAttribute('aria-pressed', String(state.focusMode));
  focusToggleBtn.title = state.focusMode ? 'Show controls' : 'Hide controls for focus';
  if (state.focusMode) {
    appEl.classList.add('is-focus-mode');
  } else {
    appEl.classList.remove('is-focus-mode');
  }
}

function toggleFocusMode() {
  state.focusMode = !state.focusMode;
  save();
  renderFocusMode();
  if (!state.muted) sfx.pop();
}

/* ---------- Hold to open --------------------------------------
   The grown-up buttons sit at the top of a screen a three-year-old
   pokes all day. One tap on ⚙ used to open the panel with the reset
   in it, and one tap on 👁 hid the way out. Now both need a press held
   for HOLD_MS; a ring fills while it is held. A tap shows "Hold me"
   and does nothing else. A child taps; a grown-up can hold.
   -------------------------------------------------------------- */

const HOLD_MS = 1200;

function showTip(btn, text) {
  btn.dataset.tip = text;
  btn.classList.remove('show-tip');
  void btn.offsetWidth;
  btn.classList.add('show-tip');
  clearTimeout(btn._tipTimer);
  btn._tipTimer = setTimeout(() => btn.classList.remove('show-tip'), 1800);
}

function holdToOpen(btn, run) {
  let timer = null;
  btn.style.setProperty('--hold', `${HOLD_MS}ms`);
  const start = () => {
    if (timer) return;
    btn.classList.add('is-holding');
    timer = setTimeout(() => {
      timer = null;
      btn.classList.remove('is-holding');
      run();
    }, HOLD_MS);
  };
  const stop = () => {
    if (!timer) return;
    clearTimeout(timer);
    timer = null;
    btn.classList.remove('is-holding');
    showTip(btn, 'Hold me');
  };
  btn.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    start();
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((t) => btn.addEventListener(t, stop));
  btn.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    if (!e.repeat) start();
  });
  btn.addEventListener('keyup', (e) => {
    if (e.key === 'Enter' || e.key === ' ') stop();
  });
  /* A long press must not open the iOS callout or a context menu. */
  btn.addEventListener('contextmenu', (e) => e.preventDefault());
}

holdToOpen(focusToggleBtn, toggleFocusMode);


/* ---------- Say it slowly, say it with me ---------------------
   A bar under the panel on every screen that names things, with two
   buttons:

   🐢 says the thing on the panel slowly. An English word is clapped
   out in beats first — "Ba · na · na", a drum on each — and then said
   at half speed while the beats light up. Beats are what a child of
   three can hear and copy; a whole word at speed is a blur. Other
   languages have no beat list here, so they get the same voice or
   recording at 60 % speed.

   🎤 records him. It beeps, listens until he stops talking (or four
   seconds), and plays his voice back, then the board's. Nothing is
   scored: speech recognition is poor on toddler speech, and r, l, th
   and s are not expected to be right until five to seven. Hearing
   himself next to the model is the whole exercise. The take is kept in
   memory only, for one replay; nothing is stored or sent anywhere.
   -------------------------------------------------------------- */

/* Beats for every English word on the board with more than one. A word
   not listed is one beat. */
const SYLLABLES = Object.fromEntries(`Apple:Ap-ple|Elephant:El-e-phant|Ice cream:Ice-cream|Orange:Or-ange|Panda:Pan-da|Rainbow:Rain-bow|Umbrella:Um-brel-la|Violin:Vi-o-lin|Watermelon:Wa-ter-mel-on|Xylophone:Xy-lo-phone|Yo-yo:Yo-yo|Zebra:Ze-bra|seven:sev-en|eleven:e-lev-en|thirteen:thir-teen|fourteen:four-teen|fifteen:fif-teen|sixteen:six-teen|seventeen:sev-en-teen|eighteen:eigh-teen|nineteen:nine-teen|twenty:twen-ty|Banana:Ba-na-na|Strawberry:Straw-ber-ry|Pineapple:Pine-ap-ple|Mango:Man-go|Cherries:Cher-ries|Lemon:Lem-on|Kiwi:Ki-wi|Coconut:Co-co-nut|Melon:Mel-on|Blueberries:Blue-ber-ries|Avocado:Av-o-ca-do|Tomato:To-ma-to|Guava:Gua-va|Pomegranate:Pom-e-gran-ate|Pumpkin:Pump-kin|Jackfruit:Jack-fruit|Papaya:Pa-pa-ya|Lychee:Ly-chee|Eggplant:Egg-plant|Okra:Ok-ra|Potato:Po-ta-to|Cauliflower:Cau-li-flow-er|Cabbage:Cab-bage|Cucumber:Cu-cum-ber|Carrot:Car-rot|Radish:Rad-ish|Bottle Gourd:Bot-tle-Gourd|Bitter Gourd:Bit-ter-Gourd|Green Chili:Green-Chil-i|T-shirt:T-shirt|Shorts:Shorts|Sandal:San-dal|Jacket:Jack-et|Sweater:Sweat-er|Motorbike:Mo-tor-bike|Rickshaw:Rick-shaw|Helicopter:Hel-i-cop-ter|Ambulance:Am-bu-lance|Fire Truck:Fire-Truck|Tractor:Trac-tor|Scooter:Scoo-ter|Tiger:Ti-ger|Monkey:Mon-key|Rabbit:Rab-bit|Turtle:Tur-tle|Donkey:Don-key|Pigeon:Pig-eon|Sparrow:Spar-row|Chicken:Chick-en|Parrot:Par-rot|Myna:My-na|Cuckoo:Cuck-oo|Woodpecker:Wood-peck-er|Kingfisher:King-fish-er|Peacock:Pea-cock|Eagle:Ea-gle|Flamingo:Fla-min-go|Penguin:Pen-guin|Ostrich:Os-trich|Turkey:Tur-key|Sunflower:Sun-flow-er|Tulip:Tu-lip|Daisy:Dai-sy|Lily:Li-ly|Lotus:Lo-tus|Marigold:Mar-i-gold|Hibiscus:Hi-bis-cus|Jasmine:Jas-mine|Orchid:Or-chid|Daffodil:Daf-fo-dil|Lavender:Lav-en-der|Table:Ta-ble|Pillow:Pil-low|Sofa:So-fa|Window:Win-dow|Mirror:Mir-ror|Television:Tel-e-vi-sion|Kettle:Ket-tle|Fridge:Fridge|Toothbrush:Tooth-brush|Towel:Tow-el|Bucket:Buck-et|Scissors:Scis-sors|Basket:Bas-ket|Bottle:Bot-tle|Doctor:Doc-tor|Teacher:Teach-er|Dentist:Den-tist|Firefighter:Fire-fight-er|Police Officer:Po-lice-Of-fi-cer|Pilot:Pi-lot|Farmer:Farm-er|Engineer:En-gi-neer|Plumber:Plumb-er|Carpenter:Car-pen-ter|Electrician:E-lec-tri-cian|Mechanic:Me-chan-ic|Painter:Paint-er|Barber:Bar-ber|Fisherman:Fish-er-man|Scientist:Sci-en-tist|Astronaut:As-tro-naut|Yellow:Yel-low|Purple:Pur-ple|Circle:Cir-cle|Triangle:Tri-an-gle|Rectangle:Rec-tan-gle|Oval:O-val|Diamond:Di-a-mond|Pentagon:Pen-ta-gon|Hexagon:Hex-a-gon|Crescent:Cres-cent|Arrow:Ar-row|Shoulders:Shoul-ders|Elbows:El-bows|Fingers:Fin-gers|Tummy:Tum-my|Running:Run-ning|Jumping:Jump-ing|Swimming:Swim-ming|Flying:Fly-ing|Eating:Eat-ing|Drinking:Drink-ing|Sleeping:Sleep-ing|Climbing:Climb-ing|Walking:Walk-ing|Digging:Dig-ging|Washing:Wash-ing|Playing:Play-ing|Sitting:Sit-ting|Rolling:Roll-ing|Hugging:Hug-ging|Happy:Hap-py|Angry:An-gry|Surprised:Sur-prised|Sleepy:Sleep-y|Silly:Sil-ly|Empty:Emp-ty|Open:O-pen|under:un-der|Under:Un-der|behind:be-hind|Behind:Be-hind|table:ta-ble`
  .split('|').map((pair) => pair.split(':')));

/* T-shirt is the one hyphen that is not a beat break. */
function beatsOf(word) {
  if (word === 'T-shirt') return ['T', 'shirt'];
  if (SYLLABLES[word]) return SYLLABLES[word].split('-');
  /* A phrase — "under the table" — is its words' beats in a row. */
  return word.split(' ').flatMap((w) => (SYLLABLES[w] || w).split('-'));
}

/* The English word on the panel, or null when the panel isn't English
   — then 🐢 slows the voice down and skips the beats. */
function slowWordFor(item) {
  if (item.kind === 'letter' || item.kind === 'number') return item.lang === 'en' ? item.word : null;
  if (item.kind === 'picture') return pictureUsesBangla(item) ? null : item.word;
  if (item.kind === 'body') return curLang() === 'en' ? item.word : null;
  if (item.kind === 'word' && item.group === 'place') return item.say.replace(/\.$/, '');
  return item.word;
}

function panelItem() {
  const t = keyboardTarget();
  return t ? (t.item || t.list[0]) : null;
}

const SPEAK_ANCHORS = {
  letters: letterView, numbers: numView, pictures: focusStage,
  colors: colorView, shapes: shapeView, body: bodyView,
};

const canRecord = !!(window.isSecureContext && navigator.mediaDevices
  && navigator.mediaDevices.getUserMedia && typeof MediaRecorder === 'function');

Object.values(SPEAK_ANCHORS).forEach(addSpeakBar);

function addSpeakBar(anchor) {
  const bar = document.createElement('div');
  bar.className = 'speak-bar' + (canRecord ? '' : ' no-mic');
  bar.innerHTML =
    '<span class="beats" aria-hidden="true"></span>'
    + '<button class="speak-btn speak-btn--slow" type="button" aria-label="Say it slowly" title="Say it slowly"><span aria-hidden="true">🐢</span></button>'
    + '<button class="speak-btn speak-btn--mic" type="button" aria-label="Say it with me" title="Say it with me"><span aria-hidden="true">🎤</span></button>'
    + '<button class="speak-btn speak-btn--own" type="button" aria-label="Record my voice for this" title="Record my voice for this"><span class="rec-dot" aria-hidden="true"></span></button>';
  anchor.after(bar);
}

let beatRun = 0;

function clearBeats() {
  beatRun += 1;
  document.querySelectorAll('.speak-bar .beats').forEach((b) => {
    b.replaceChildren();
    b.classList.remove('is-saying');
  });
}

document.addEventListener('keydown', () => { slowFactor = 1; }, true);

/* Any tap that isn't the turtle puts the voice back to full speed and
   takes the beats away, so the next tile doesn't come out slow. */
document.addEventListener('click', (e) => {
  if (e.target.closest && e.target.closest('.speak-btn--slow')) return;
  if (slowFactor !== 1) slowFactor = 1;
  if (!e.target.closest || !e.target.closest('.speak-bar')) clearBeats();
}, true);

const drum = () => { tone(150, 0.16, 'triangle', 0.22); tone(300, 0.06, 'square', 0.04); };

function saySlow(bar) {
  const item = panelItem();
  if (!item) return;
  clearBeats();
  const run = beatRun;
  slowFactor = 0.6;
  const word = slowWordFor(item);
  if (!word) {
    showItem(item);
    return;
  }
  stopSound();
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const box = bar.querySelector('.beats');
  const chips = beatsOf(word).map((b) => {
    const c = document.createElement('span');
    c.className = 'beat';
    c.textContent = b;
    return c;
  });
  box.replaceChildren(...chips);
  const GAP = 520;
  chips.forEach((c, i) => setTimeout(() => {
    if (run !== beatRun) return;
    c.classList.add('is-on');
    drum();
  }, 200 + i * GAP));
  setTimeout(() => {
    if (run !== beatRun) return;
    box.classList.add('is-saying');
    const done = () => { if (run === beatRun) box.classList.remove('is-saying'); };
    /* Your recording, slowed, beats the device voice slowed. */
    if (!letterSounds(item) && ownVoice(item, done)) return;
    speak(word, { rate: 0.85, then: done });
  }, 200 + chips.length * GAP + 250);
}

let turn = null;
let lastTake = null;

function endTurnUi() {
  document.querySelectorAll('.speak-bar').forEach((b) => b.classList.remove('is-rec', 'is-asking', 'is-own'));
}

/* Stop the take and throw it away — leaving the screen, mainly. */
function cancelTurn() {
  if (!turn) return;
  turn.cancelled = true;
  finishTurn();
}

function finishTurn() {
  const t = turn;
  if (!t) return;
  clearInterval(t.poll);
  clearTimeout(t.limit);
  if (t.recorder && t.recorder.state !== 'inactive') {
    t.recorder.stop(); /* onstop lets go of the mic and plays it back */
  } else if (t.stream) {
    /* Stopped in the beep, before anything was recorded. */
    t.stream.getTracks().forEach((tr) => tr.stop());
    if (t.source) t.source.disconnect();
    if (turn === t) turn = null;
  }
  endTurnUi();
}

async function startTurn(bar, btn, mode = 'child') {
  if (turn) {
    /* A second tap on 🎤 while it listens means "I'm done". */
    if (turn.bar === bar) finishTurn();
    return;
  }
  const item = panelItem();
  if (!item) return;
  clearBeats();
  stopSound();
  if ('speechSynthesis' in window) speechSynthesis.cancel();

  const t = { bar, item, mode, key: ownKey(item), heard: false, cancelled: false, screen: state.screen };
  turn = t;
  bar.classList.add('is-asking');
  try {
    t.stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
    });
  } catch (err) {
    turn = null;
    endTurnUi();
    showTip(btn, 'Mic is off');
    return;
  }
  if (t.cancelled || state.screen !== t.screen) {
    t.stream.getTracks().forEach((tr) => tr.stop());
    if (turn === t) turn = null;
    endTurnUi();
    return;
  }
  bar.classList.remove('is-asking');

  const chunks = [];
  t.recorder = new MediaRecorder(t.stream);
  t.recorder.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
  t.recorder.onstop = () => {
    /* Let go of the mic at once. On an iPhone an open mic moves the
       sound to the quiet earpiece, and the playback must be loud. */
    t.stream.getTracks().forEach((tr) => tr.stop());
    if (t.source) t.source.disconnect();
    if (turn === t) turn = null;
    if (t.cancelled) return;
    const blob = new Blob(chunks, { type: t.recorder.mimeType || 'audio/mp4' });
    if (t.mode === 'own') keepOwnTake(blob, t);
    else playTake(blob, t);
  };

  /* Listen for the end of his word: once something loud has been
     heard, 0.8 s of quiet stops the take. Never connected to the
     speakers, so there is no echo. */
  const ac = ctx();
  if (ac && ac.createMediaStreamSource) {
    t.source = ac.createMediaStreamSource(t.stream);
    const an = ac.createAnalyser();
    an.fftSize = 1024;
    t.source.connect(an);
    const buf = new Float32Array(an.fftSize);
    let lastLoud = 0;
    t.poll = setInterval(() => {
      an.getFloatTimeDomainData(buf);
      let sum = 0;
      for (let i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
      const rms = Math.sqrt(sum / buf.length);
      bar.style.setProperty('--level', Math.min(1, rms * 10).toFixed(2));
      const now = performance.now();
      if (rms > 0.03) { t.heard = true; lastLoud = now; }
      else if (t.heard && now - lastLoud > 800) finishTurn();
    }, 60);
  } else {
    t.heard = true; /* no meter: trust him */
  }

  tone(880, 0.12, 'sine', 0.12);
  setTimeout(() => {
    if (turn !== t || t.cancelled) return;
    t.recorder.start();
    bar.classList.add('is-rec');
    if (t.mode === 'own') bar.classList.add('is-own');
    t.limit = setTimeout(finishTurn, 4000);
  }, 180);
}

function playTake(blob, t) {
  if (!t.heard || !blob.size) {
    showTip(t.bar.querySelector('.speak-btn--mic'), 'Say it louder!');
    return;
  }
  if (lastTake) URL.revokeObjectURL(lastTake);
  lastTake = URL.createObjectURL(blob);
  addStar();
  sfx.right();
  /* His voice, then the board's, so the two sit side by side. */
  setTimeout(() => {
    if (state.screen !== t.screen) return;
    t.bar.classList.add('is-playing');
    playClip('take', lastTake, () => t.bar.classList.remove('is-playing'), () => {
      t.bar.classList.remove('is-playing');
      setTimeout(() => { if (state.screen === t.screen) showItem(t.item); }, 350);
    });
  }, 450);
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest && e.target.closest('.speak-btn');
  if (!btn) return;
  const bar = btn.closest('.speak-bar');
  if (btn.classList.contains('speak-btn--slow')) {
    cancelTurn();
    saySlow(bar);
  } else if (canRecord) {
    startTurn(bar, btn, btn.classList.contains('speak-btn--own') ? 'own' : 'child');
  }
});

/* ---------- Your voice ----------------------------------------
   A grown-up can record any tile once — "apple", "buh", "under the
   table" — and from then on that tile speaks in their voice. A child
   copies a parent's voice better than a device's, and only a person
   can say a letter sound cleanly: a speech engine handed "b" says
   "bee", and handed "buh" adds a vowel the sound doesn't have.

   The recordings live in IndexedDB on this device and nowhere else.
   They load into memory at start-up as object URLs, so a tap can play
   one at once, inside the tap, which is what iOS needs.
   -------------------------------------------------------------- */

const ownClips = new Map();
let ownDbPromise = null;

function ownDb() {
  if (!ownDbPromise) {
    ownDbPromise = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('no IndexedDB'));
      const req = indexedDB.open('wekids-voice', 1);
      req.onupgradeneeded = () => req.result.createObjectStore('clips');
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    }).then(carryOldVoices);
  }
  return ownDbPromise;
}

/* Recordings made before the rename live in 'kiddo-voice'. They are
   copied in once, and that database is deleted only after the copy has
   committed — a failed copy leaves both, and it is tried again next
   time. A browser that can list its databases skips all of this when
   there is nothing to carry; one that can't opens the old name, which
   creates it empty, and finds no 'clips' store to copy. */
async function carryOldVoices(db) {
  const OLD = 'kiddo-voice';
  try {
    if (indexedDB.databases && !(await indexedDB.databases()).some((d) => d.name === OLD)) return db;
    const old = await new Promise((resolve, reject) => {
      const req = indexedDB.open(OLD);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    const rows = [];
    if (old.objectStoreNames.contains('clips')) {
      await new Promise((resolve, reject) => {
        const cur = old.transaction('clips').objectStore('clips').openCursor();
        cur.onsuccess = () => {
          const c = cur.result;
          if (!c) return resolve();
          rows.push([c.key, c.value]);
          c.continue();
        };
        cur.onerror = () => reject(cur.error);
      });
    }
    old.close();
    if (rows.length) {
      await new Promise((resolve, reject) => {
        const tx = db.transaction('clips', 'readwrite');
        const store = tx.objectStore('clips');
        rows.forEach(([key, value]) => store.put(value, key));
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error);
      });
    }
    indexedDB.deleteDatabase(OLD);
  } catch { /* unreadable: keep both, the new one works regardless */ }
  return db;
}

async function loadOwnVoices() {
  try {
    const db = await ownDb();
    await new Promise((resolve) => {
      const cur = db.transaction('clips').objectStore('clips').openCursor();
      cur.onsuccess = () => {
        const c = cur.result;
        if (!c) return resolve();
        const v = c.value;
        const blob = v instanceof Blob ? v : new Blob([v.data], { type: v.type });
        ownClips.set(c.key, URL.createObjectURL(blob));
        c.continue();
      };
      cur.onerror = () => resolve();
    });
  } catch (err) { /* no storage: the board keeps its own voice */ }
  renderOwnPanel();
}

/* One recording per tile per language, and letter sounds apart from
   letter names. A picture's language is the one its name is shown in. */
function ownKey(item) {
  if (item.kind === 'letter' && letterSounds(item)) return `sound:${item.id}`;
  if (item.kind === 'letter' || item.kind === 'number') return `${item.lang}:${item.id}`;
  if (item.kind === 'picture') return `${pictureUsesBangla(item) ? 'bn' : 'en'}:${item.id}`;
  if (item.kind === 'body') return `${curLang()}:${item.id}`;
  return `en:${item.id}`;
}

/* Plays the grown-up's recording for this tile, if there is one, and
   says so; the caller falls back to the board's own voice. */
function ownVoice(item, then) {
  const url = ownClips.get(ownKey(item));
  if (!url || state.muted) return false;
  playClip(`own-${ownKey(item)}`, url, then || null, then || null);
  return true;
}

/* Stored as bytes and a type, not as a Blob: WebKit has had trouble
   keeping Blobs in IndexedDB, and bytes always work. Resolves once the
   write is really on disk, and rejects if it isn't. */
async function saveOwnClip(key, blob) {
  const data = await blob.arrayBuffer();
  const db = await ownDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction('clips', 'readwrite');
    tx.objectStore('clips').put({ type: blob.type, data }, key);
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error);
  });
}

async function keepOwnTake(blob, t) {
  if (!t.heard || !blob.size) {
    showTip(t.bar.querySelector('.speak-btn--own'), 'Say it louder!');
    return;
  }
  const old = ownClips.get(t.key);
  if (old) URL.revokeObjectURL(old);
  ownClips.set(t.key, URL.createObjectURL(blob));
  try {
    await saveOwnClip(t.key, blob);
  } catch (err) {
    showTip(t.bar.querySelector('.speak-btn--own'), 'Not saved');
  }
  renderOwnPanel();
  sfx.right();
  /* Play it back once, so the grown-up hears what was kept. */
  setTimeout(() => { if (state.screen === t.screen) ownVoice(t.item); }, 400);
}

async function clearOwnVoices() {
  ownClips.forEach((url) => URL.revokeObjectURL(url));
  ownClips.clear();
  try {
    const db = await ownDb();
    db.transaction('clips', 'readwrite').objectStore('clips').clear();
  } catch (err) { /* nothing stored */ }
  renderOwnPanel();
}

const OWN_PREF = 'wekids-own-voice';

function renderOwnPanel() {
  const on = pref(OWN_PREF) === '1';
  el('ownVoiceToggle').checked = on;
  appEl.classList.toggle('is-recording-own', on && canRecord);
  const n = ownClips.size;
  const clear = el('ownVoiceClear');
  clear.classList.toggle('is-hidden', !n);
  clear.textContent = `Delete my recordings (${n})`;
  if (!canRecord) el('ownVoiceNote').textContent = 'Recording needs the app opened from its web address (https), not from a file.';
}

el('ownVoiceToggle').addEventListener('change', (e) => {
  setPref(OWN_PREF, e.target.checked ? '1' : '0');
  renderOwnPanel();
});

el('ownVoiceClear').addEventListener('click', () => {
  if (!confirm(`Delete all ${ownClips.size} of your recordings?`)) return;
  clearOwnVoices();
});

/* ---------- Letter sounds -------------------------------------
   The letters screen can say what a letter *does* instead of what it
   is called: "buh, buh, ball" rather than "bee, ball". English only —
   the other alphabets have no sound list here. Without a recording,
   the device voice reads a spelling of the sound. That is close, not
   right: "buh" carries a vowel /b/ doesn't have, and a grown-up
   recording is better. Remembered on this device. */

const PHONICS = {
  A: 'ah', B: 'buh', C: 'kuh', D: 'duh', E: 'eh', F: 'fuh', G: 'guh', H: 'huh',
  I: 'ih', J: 'juh', K: 'kuh', L: 'luh', M: 'muh', N: 'nuh', O: 'aw', P: 'puh',
  Q: 'kwuh', R: 'ruh', S: 'suh', T: 'tuh', U: 'uh', V: 'vuh', W: 'wuh', X: 'ks',
  Y: 'yuh', Z: 'zuh',
};

const MODE_PREF = 'wekids-letter-mode';
let letterMode = pref(MODE_PREF) === 'sound' ? 'sound' : 'name';

function letterSounds(item) {
  return letterMode === 'sound' && item.kind === 'letter' && item.lang === 'en' && !!PHONICS[item.face];
}

function sayLetterSound(item) {
  const word = () => speak(`${item.word}.`, { rate: 0.8 });
  const url = ownClips.get(ownKey(item));
  if (url && !state.muted) {
    /* Your sound twice, then the word. */
    playClip(`own-${ownKey(item)}`, url, word, () => {
      setTimeout(() => playClip(`own2-${ownKey(item)}`, url, word, () => setTimeout(word, 250)), 250);
    });
    return;
  }
  const p = PHONICS[item.face];
  speak(`${p}. ${p}. ${item.word}.`, { rate: 0.75 });
}

function renderLetterMode() {
  const en = curLang() === 'en';
  el('letterModeSwitch').classList.toggle('is-hidden', !en);
  el('letterModeSwitch').querySelectorAll('.seg').forEach((b) => {
    b.classList.toggle('is-on', b.dataset.mode === letterMode);
  });
  el('lettersHint').textContent = en && letterMode === 'sound'
    ? 'Tap a letter to hear its sound.' : cur().hint.letters;
  renderLetter(state.letterItem && state.letterItem.lang === curLang()
    ? state.letterItem : LETTERS_BY_LANG[curLang()][0]);
}

el('letterModeSwitch').addEventListener('click', (e) => {
  const b = e.target.closest('.seg');
  if (!b) return;
  letterMode = b.dataset.mode;
  setPref(MODE_PREF, letterMode);
  sfx.pop();
  renderLetterMode();
});

/* ---------- Grown-ups ---------------------------------------- */

function openParent() {
  renderGrownUpSettings();
  renderStats();
  renderLangList(el('parentLangList'));
  askOfflineCount();
  parentWrap.classList.remove('is-hidden');
}

/* Built rather than listed in the HTML, because which rows there are
   depends on which languages are switched on. A language switched off
   loses its row and keeps its ticks — off is not reset. */
function renderStats() {
  const rows = [['Stars earned', String(state.stars)]];
  activeLangs().forEach((code) => {
    const L = LANGS[code];
    rows.push([`${L.label} letters`, explored(LETTERS_BY_LANG[code])]);
    rows.push([`${L.label} numbers`, explored(NUMBERS_BY_LANG[code])]);
  });
  rows.push(['Pictures', explored(pictureAll)]);
  rows.push(['Colors', explored(colorItems)]);
  rows.push(['Shapes', explored(shapeItems)]);
  rows.push(['Body parts', explored(bodyItems)]);
  Object.values(WORD_SCREENS).forEach((ws) => rows.push([ws.title, explored(ws.list)]));

  el('stats').replaceChildren(...rows.map(([term, value], i) => {
    const row = document.createElement('div');
    /* The stars across the top; everything after it is "met so far". */
    row.className = i === 0 ? 'stat stat--wide' : 'stat';
    const dt = document.createElement('dt');
    dt.textContent = term;
    const dd = document.createElement('dd');
    dd.textContent = value;
    row.append(dt, dd);
    return row;
  }));
}

function explored(list) {
  return `${list.filter((it) => state.seen.has(it.id)).length} of ${list.length}`;
}

function closeParent() { parentWrap.classList.add('is-hidden'); }

holdToOpen(el('parentBtn'), openParent);
el('parentClose').addEventListener('click', closeParent);
el('parentScrim').addEventListener('click', closeParent);

el('resetBtn').addEventListener('click', () => {
  if (!confirm(resetQuestion())) return;
  state.stars = 0;
  state.seen.clear();
  save();
  const keepSettings = { age: J.age, limit: J.limit, wiggle: J.wiggle };
  Object.assign(J, journeyDefault(), keepSettings);
  saveJourney();
  renderScore();
  if (state.screen === 'home') renderHome();
  document.querySelectorAll('.magnet.is-known').forEach((m) => m.classList.remove('is-known'));
  closeParent();
});

/* ---------- Installing, and taking it offline -----------------
   The service worker holds the caches; this is the half that knows
   what is worth putting in them. The list is built from the same data
   the tiles are drawn from, so a photograph added to PICTURES above is
   a photograph the download already knows about — there is no second
   list to keep in step.
   -------------------------------------------------------------- */

function englishVoiceUrls() {
  const texts = [];
  const add = (s) => { if (s) texts.push(s); };
  pictureAll.forEach((it) => {
    add(`${it.word}.`);
    add(askOf(it));
    if (it.line) add(it.say);
  });
  colorItems.forEach((it) => { add(it.word); add(askOf(it)); });
  shapeItems.forEach((it) => { add(it.say); add(askOf(it)); });
  LETTERS_BY_LANG.en.forEach((it) => { add(it.say); add(askOf(it)); });
  NUMBERS_BY_LANG.en.forEach((it) => { add(it.word); add(askOf(it)); });
  bodyItems.forEach((it) => { add(it.say); add(askOf(it)); });
  [...actionItems, ...feelingItems, ...oppositeItems, ...placeItems].forEach((it) => {
    add(it.say); add(askOf(it));
  });
  /* Letter sounds without a grown-up recording, and the sound game. */
  LETTERS_BY_LANG.en.forEach((it) => {
    const p = PHONICS[it.face];
    if (p) add(`${p}. ${p}. ${it.word}.`);
  });
  add('Who makes this sound?');
  add('You did it! Well done!');
  const seen = new Set();
  const urls = [];
  texts.forEach((text) => {
    const s = voiceSlug(text);
    if (!s || seen.has(s)) return;
    seen.add(s);
    urls.push(`sounds/voice/en/${s}.m4a`);
  });
  return urls;
}

function mediaUrls() {
  const urls = [];
  pictureAll.forEach((it) => urls.push(`photos/${it.slug}.jpg`));
  actionItems.forEach((it) => urls.push(`photos/${it.slug}.jpg`));
  ANIMAL_SOUNDS.forEach((name) => urls.push(`sounds/${name}.m4a`));
  englishVoiceUrls().forEach((u) => urls.push(u));
  /* Only the languages that are switched on, and of those only the
     ones spoken from files. A household with Bangla off should not be
     asked to download 1.5 MB of it; a synthesised language has nothing
     to download at all. */
  activeLangs().forEach((code) => {
    const L = LANGS[code];
    if (!L.clips) return;
    NUMBERS_BY_LANG[code].forEach((it) => {
      const u = L.clips.number && L.clips.number(it);
      if (u) urls.push(u);
    });
    LETTERS_BY_LANG[code].forEach((it) => {
      const u = L.clips.letter && L.clips.letter(it);
      if (u) urls.push(u);
      /* A letter with no word has no second clip — see playLetterClips. */
      const word = L.clips.letterWord && L.clips.letterWord(it);
      if (word) urls.push(word);
    });
    bodyItems.forEach((it) => {
      const u = L.clips.body && L.clips.body(it);
      if (u) urls.push(u);
    });
    if (L.clips.veg) {
      vegItems.forEach((it) => {
        const u = L.clips.veg(it);
        if (u) urls.push(u);
      });
    }
  });
  return urls;
}

const offlineBox = el('offlineBox');
const offlineNote = el('offlineNote');
const offlineFill = el('offlineFill');
const offlineBtn = el('offlineBtn');

let sw = null;

function setOfflineNote(text, { busy = false, done = false } = {}) {
  offlineNote.textContent = text;
  offlineBox.classList.toggle('is-busy', busy);
  offlineBox.classList.toggle('is-done', done);
  offlineBtn.disabled = busy || done;
}

function setOfflineFill(done, total) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  offlineFill.style.width = `${pct}%`;
}

/* Counted rather than hard-coded, so it stays true when a picture is
   added. A photograph averages about 60 kB and a recording about 16,
   which is a big enough difference that one number for both would be
   nearly double the truth on a list that is mostly sound files. */
function roughSize(urls) {
  const kb = urls.reduce((sum, u) => sum + (u.startsWith('photos/') ? 60 : 16), 0);
  return Math.max(1, Math.round(kb / 1024));
}

function askOfflineCount() {
  if (sw) sw.postMessage({ type: 'COUNT_MEDIA', urls: mediaUrls() });
}

if ('serviceWorker' in navigator) {
  /* Whether a worker was already running this page. A first visit gets
     one too, a moment after load, and that is not an update. */
  const hadWorker = !!navigator.serviceWorker.controller;
  let updated = false;
  let lastCheck = Date.now();

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {
      /* file:// , or a browser with it switched off. The app is
         unchanged; it just won't open without a signal. */
    });
  });

  navigator.serviceWorker.ready.then((reg) => {
    sw = navigator.serviceWorker.controller || reg.active;
    offlineBox.classList.remove('is-hidden');
    askOfflineCount();
  }).catch(() => {});

  /* A new release installs in the background and takes over at once
     (the worker skips waiting). The worker that answered "save the
     photos" a minute ago is gone by then, so messages follow the new
     one. The page itself is still the old release: the next time it
     goes out of sight — the tablet put down, the app switched away
     from — it reloads quietly and comes back as the new one, without
     ever pulling the board out from under a child mid-tap. */
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    sw = navigator.serviceWorker.controller;
    if (hadWorker) updated = true;
  });

  /* A board left open on a tablet never navigates, and a browser only
     looks for a new worker on navigation. So coming back to it looks,
     at most once an hour. */
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      if (updated) location.reload();
      return;
    }
    if (Date.now() - lastCheck < 3600e3) return;
    lastCheck = Date.now();
    navigator.serviceWorker.getRegistration().then((reg) => reg && reg.update()).catch(() => {});
  });

  navigator.serviceWorker.addEventListener('message', (e) => {
    const msg = e.data || {};
    const total = msg.total || 0;

    if (msg.type === 'MEDIA_COUNT') {
      const left = msg.missing || [];
      setOfflineFill(total - left.length, total);
      if (!left.length) {
        setOfflineNote('All of it is on this device.', { done: true });
      } else {
        setOfflineNote(`${left.length} pictures and sounds to fetch — about ${roughSize(left)} MB.`);
      }
    }

    if (msg.type === 'MEDIA_PROGRESS') {
      setOfflineFill(msg.done, total);
      setOfflineNote(`${msg.done} of ${total}…`, { busy: true });
    }

    if (msg.type === 'MEDIA_SAVED') {
      setOfflineFill(total, total);
      setOfflineNote(msg.failed
        ? `Saved, all but ${msg.failed}. Try again on a better signal.`
        : 'All of it is on this device.', { done: !msg.failed });
    }
  });
}

offlineBtn.addEventListener('click', () => {
  if (!sw) return;
  /* Ask the browser to keep the download. Safari, on an iPhone or iPad,
     otherwise counts it as clearable website data. It says yes most
     readily to an app added to the home screen. Nothing changes if it
     says no. */
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  setOfflineNote('Starting…', { busy: true });
  sw.postMessage({ type: 'SAVE_MEDIA', urls: mediaUrls() });
});

/* Chrome and Edge offer the install; Safari never does, and there is
   nothing to be done about that but the Share sheet. The event only
   fires when the browser has decided the app qualifies, so the button
   appearing is itself the signal that it will work. */
let installEvent = null;
const installBtn = el('installBtn');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  installEvent = e;
  installBtn.classList.remove('is-hidden');
});

installBtn.addEventListener('click', async () => {
  if (!installEvent) return;
  installEvent.prompt();
  await installEvent.userChoice;
  /* A prompt can only be used once. */
  installEvent = null;
  installBtn.classList.add('is-hidden');
});

window.addEventListener('appinstalled', () => {
  installEvent = null;
  installBtn.classList.add('is-hidden');
});

/* ---------- Keyboard -----------------------------------------
   For the grown-up teaching from beside the screen. A finger on a tile
   covers the tile; an arrow key walks the board to the next thing and
   names it while both of you look at it. So the arrows step through
   whatever screen is open, Enter and Space say the current thing
   again, a typed letter jumps the letters screen straight to it, and a
   typed digit does the same on the numbers.

   The game is deliberately deaf to all of it. The game is a question,
   and a key that picked an answer would be a grown-up's hand on the
   child's turn. The drawers are skipped too — a key pressed under a
   dialog should not move the board behind it. */

function keyboardTarget() {
  if (state.screen === 'letters') {
    return { list: LETTERS_BY_LANG[curLang()], item: state.letterItem };
  }
  if (state.screen === 'numbers') {
    return { list: NUMBERS_BY_LANG[curLang()], item: state.numberItem };
  }
  if (state.screen === 'pictures') {
    const group = currentPicGroup();
    const it = state.pictureItem;
    /* The arrows walk the shelf that is showing — a cat left on the
       panel must not make → step through animals on the fruit shelf. */
    return { list: PICTURE_GROUPS[group].list,
             item: it && it.group === group ? it : null };
  }
  if (state.screen === 'colors') return { list: colorItems, item: state.colorItem };
  if (state.screen === 'shapes') return { list: shapeItems, item: state.shapeItem };
  if (state.screen === 'body') return { list: bodyItems, item: state.bodyItem };
  const ws = WORD_SCREENS[state.screen];
  if (ws) return { list: ws.list, item: state.wordItem[state.screen] || null };
  return null;
}

/* The keys need to show where they are standing. The panel names the
   thing, but on a grid of forty-seven tiles a voice alone doesn't say
   which tile just spoke — so the current one wears the picked-colour
   ring and is kept scrolled into sight. A tap takes the ring away: a
   finger is its own pointer, and a ring left behind on the tile the
   keys last visited would be two answers to "which one?". */
function clearCue() {
  document.querySelectorAll('.magnet.is-cued')
    .forEach((m) => m.classList.remove('is-cued'));
}

function cueTile(item) {
  clearCue();
  const tile = document.querySelector(`.grid .magnet[data-id="${item.id}"]`);
  if (!tile) return;
  tile.classList.add('is-cued');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  tile.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
}

/* Wraps at both ends, so holding → tours the whole alphabet and comes
   home. Before anything is picked the first press lands on the first
   tile — the place a grown-up reading down the chart would start. */
function stepItem(dir) {
  const t = keyboardTarget();
  if (!t) return;
  const at = t.item ? t.list.indexOf(t.item) : (dir > 0 ? -1 : 0);
  const next = t.list[(at + dir + t.list.length) % t.list.length];
  sfx.pop();
  showItem(next);
  cueTile(next);
}

function repeatItem() {
  const t = keyboardTarget();
  if (!t) return;
  const item = t.item || t.list[0];
  sfx.pop();
  showItem(item);
  cueTile(item);
}

/* A typed key jumps to the tile wearing it, where the screen has tiles
   a keyboard can spell: letters by face — which finds Ñ when a Spanish
   keyboard types it — and numbers by digit, with 0 standing for 10
   because eleven through twenty have no key of their own. */
function jumpToKey(key) {
  const t = keyboardTarget();
  if (!t) return false;
  let found = null;
  if (state.screen === 'letters' && /^\p{L}$/u.test(key)) {
    /* Hamza folds away, so the plain ا an Arabic keyboard types
       unshifted still finds the أ the chart shows. */
    const fold = (s) => s.toLowerCase().replace(/[أإآ]/g, 'ا');
    const want = fold(key);
    found = t.list.find((it) => fold(it.face) === want);
  }
  if (state.screen === 'numbers' && /^\d$/.test(key)) {
    found = t.list.find((it) => it.n === (+key || 10));
  }
  if (!found) return false;
  sfx.pop();
  showItem(found);
  cueTile(found);
  return true;
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !parentWrap.classList.contains('is-hidden')) { closeParent(); return; }

  /* Browser shortcuts keep their keys, and a covered board keeps still. */
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.target.closest && e.target.closest('input, select, textarea')) return;
  const dir = ARROW_DIRS[e.key];
  if (dir && (overlaysOpen() || !keyboardTarget())) {
    if (moveFocus(dir)) e.preventDefault();
    return;
  }
  if ((BACK_KEYS.has(e.key) || e.key === 'Escape') && !overlaysOpen() && state.screen !== 'home') {
    e.preventDefault();
    goBack();
    return;
  }
  if (!parentWrap.classList.contains('is-hidden')) return;
  if (!langWrap.classList.contains('is-hidden')) return;
  if (!cheerWrap.classList.contains('is-hidden')) return;
  if (!restWrap.classList.contains('is-hidden') || !wiggleWrap.classList.contains('is-hidden')) return;
  if (!whoWrap.classList.contains('is-hidden')) return;

  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    e.preventDefault();
    stepItem(1);
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    e.preventDefault();
    stepItem(-1);
  } else if (e.key === 'Enter' || e.key === ' ') {
    /* Not when a real button is focused — Enter on the sound toggle
       has to keep meaning the sound toggle. */
    if (e.target.closest('button')) return;
    e.preventDefault();
    repeatItem();
  } else if (jumpToKey(e.key)) {
    e.preventDefault();
  }
});

/* =============================================================
   The learning garden
   -------------------------------------------------------------
   Everything above is the fridge door: tap a thing, hear its name.
   Everything below makes it somewhere a child comes back to — Pip,
   a garden that grows with what they learn and never wilts, a short
   adventure each day that ends by sending them off the screen, games
   in every subject at three ages, things to make, and a grown-up side
   that shows the progress and sets a gentle limit. Why each of these
   works the way it does: docs/DESIGN.md, "The learning garden".
   ============================================================= */

/* ---------- The journey: kept on this device, never sent -------
   A second key rather than more fields in `wekids-v1`, because that
   one's shape is an API the tests and every installed board depend
   on. Reset clears both. */

const JOURNEY_KEY = profileKey('wekids-journey');
const DRAWINGS_KEY = profileKey('wekids-drawings');

const AGES = [
  { id: 'little', label: '3–4', name: 'Little ones', rounds: 5, choices: 3, base: 0 },
  { id: 'explorer', label: '5–6', name: 'Explorers', rounds: 6, choices: 4, base: 2 },
  { id: 'big', label: '7–9', name: 'Big kids', rounds: 8, choices: 4, base: 3 },
];

function dayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function journeyDefault() {
  return {
    age: 'explorer', limit: 30, wiggle: true,
    days: [], secs: {}, extra: {}, acts: {}, pts: {}, stickers: {},
    stories: [], quests: 0, ideas: 0, drawings: 0, songs: 0, calm: 0, wiggles: 0,
    perfect: 0, advDone: 0, adv: null,
    map: { at: 0, stars: {} }, egg: 0, friends: {}, best: {}, traced: 0,
  };
}

/* Field by field, and only a value of the right type, so a save from a
   later release or a half-written one can't leave a field the code
   reads as an array holding a number. */
function loadJourney() {
  const j = journeyDefault();
  let raw = null;
  try { raw = JSON.parse(localStorage.getItem(JOURNEY_KEY) || 'null'); } catch { raw = null; }
  if (raw && typeof raw === 'object') {
    Object.entries(raw).forEach(([k, v]) => {
      if (!(k in j)) return;
      const d = j[k];
      const ok = d === null ? (v === null || (typeof v === 'object' && !Array.isArray(v)))
        : Array.isArray(d) ? Array.isArray(v)
        : typeof v === typeof d && v !== null && !Array.isArray(v);
      if (ok) j[k] = v;
    });
  }
  if (!AGES.some((a) => a.id === j.age)) j.age = 'explorer';
  return j;
}

const J = loadJourney();

function saveJourney() {
  const keep = Object.keys(J.secs).sort().slice(-21);
  J.secs = Object.fromEntries(keep.map((k) => [k, J.secs[k]]));
  const t = dayKey();
  J.extra = J.extra[t] ? { [t]: J.extra[t] } : {};
  J.days = J.days.slice(-400);
  try { localStorage.setItem(JOURNEY_KEY, JSON.stringify(J)); } catch { /* forgets */ }
}

const ageIdx = () => Math.max(0, AGES.findIndex((a) => a.id === J.age));
const age = () => AGES[ageIdx()];

/* A day counts as sunny the moment the child does anything on it. Not
   a streak: nothing is lost by missing one, see the design notes. */
function touchDay() {
  const t = dayKey();
  if (J.days.includes(t)) return;
  J.days.push(t);
  saveJourney();
}

/* ---------- Little helpers ------------------------------------ */

const rnd = (n) => Math.floor(Math.random() * n);
const pick = (list) => list[rnd(list.length)];
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const sample = (list, n) => shuffled(list).slice(0, n);
const cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function mk(tag, cls, html) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html != null) e.innerHTML = html;
  return e;
}

function wiggle(node) {
  node.classList.remove('is-wrong');
  void node.offsetWidth;
  node.classList.add('is-wrong');
  setTimeout(() => node.classList.remove('is-wrong'), 450);
}

/* ---------- More little sounds --------------------------------
   All drawn by the same oscillator as the pops, so nothing new is
   downloaded and the mute button silences every one of them. */

function glide(f0, f1, dur, type = 'sine', vol = 0.1, delay = 0) {
  const ac = ctx();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(f0, t0);
  osc.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

/* A xylophone bar: the note, and a quiet bright partial that dies away
   fast, which is most of what makes a struck bar sound struck. */
function bell(freq, delay = 0) {
  tone(freq, 0.9, 'sine', 0.17, delay);
  tone(freq * 4, 0.18, 'sine', 0.035, delay);
  tone(freq * 2, 0.4, 'triangle', 0.03, delay);
}

sfx.sticker = () => [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, 0.26, 'triangle', 0.1, i * 0.07));
sfx.grow = () => glide(330, 990, 0.5, 'triangle', 0.08);
sfx.sleepy = () => [523, 440, 349, 262].forEach((f, i) => tone(f, 0.5, 'sine', 0.09, i * 0.3));
sfx.flip = () => tone(620, 0.05, 'triangle', 0.08);
sfx.place = (i) => tone(523 * Math.pow(2, (i * 2) / 12), 0.16, 'triangle', 0.12);
/* A wrong answer used to be a low thud, which is the sound of being
   wrong. Now it is a soft upward "boop?" — curious, not sorry. */
sfx.wrong = () => { glide(300, 430, 0.14, 'sine', 0.07); tone(430, 0.08, 'triangle', 0.035, 0.13); };

/* ---------- Haptics -------------------------------------------
   A tap a child can feel, on the phones that can give one: a double
   pulse for a right answer, the faintest tick for a wrong one, a
   flourish for a finished game or a sticker. Android vibrates; an
   iPhone has no vibration API, but from iOS 18 flipping a hidden
   switch control gives the system's own tick, so it gets one tick for
   each of these. A grown-up can turn it off under ⚙; mute leaves it on,
   because a silent tablet in a waiting room is exactly when it helps. */
const HAPTIC_PREF = 'wekids-haptics';
const canVibrate = typeof navigator.vibrate === 'function';
const iosTick = (() => {
  const apple = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  if (canVibrate || !apple) return null;
  const label = document.createElement('label');
  label.className = 'sr-only';
  label.setAttribute('aria-hidden', 'true');
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.setAttribute('switch', '');
  input.tabIndex = -1;
  label.append(input);
  document.body.append(label);
  return label;
})();
const canBuzz = canVibrate || !!iosTick;

function buzz(pattern) {
  if (pref(HAPTIC_PREF) === 'off') return;
  if (canVibrate) { try { navigator.vibrate(pattern); } catch { /* not now */ } return; }
  if (iosTick) iosTick.click();
}

/* One meaning each, and long enough to feel: below about 20 ms most
   phone motors never spin up, which is why the old 6–14 ms ticks did
   nothing on so many Android phones. Taps, paint strokes and dice rolls
   don't vibrate at all — only what a child should notice. The keys
   that share a name with an effect ride along with it (see the end of
   "More sounds"); `step` is used directly. */
const BUZZ = {
  right: [30, 60, 30], //            da-dum: that's it
  wrong: 40, //                      one soft bump: try again
  step: 25, //                       a right step: a tile placed, a sprint answer
  snap: 25, //                       a jigsaw piece clicks home
  bubble: 25, //                     the right bubble pops
  cheer: [40, 80, 40, 80, 120], //   a game finished
  sticker: [30, 60, 30, 60, 90], //  a sticker or a new friend
  hatch: [40, 80, 40, 80, 160], //   the egg hatches
};

/* ---------- Pip ----------------------------------------------
   The small amber tile in the logo carries a star: the child, and the
   stars they earn. Pip is that star, given a face. Drawn here, not a
   file, so it costs nothing and is sharp at any size; no gradients,
   because a gradient referenced from a hidden copy of the drawing
   doesn't paint in every browser. */

const PIP_STAR = (() => {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 ? 23 : 47;
    pts.push(`${(60 + Math.cos(a) * r).toFixed(1)} ${(66 + Math.sin(a) * r).toFixed(1)}`);
  }
  return `M${pts.join(' L')} Z`;
})();

function pipSvg() {
  return `<svg class="pip-svg" viewBox="0 0 120 126" aria-hidden="true" focusable="false">
<ellipse class="pip-shadow" cx="60" cy="120" rx="27" ry="4" fill="#21252C" opacity=".14"/>
<g class="pip-body">
<path d="${PIP_STAR}" fill="#E8901A" stroke="#E8901A" stroke-width="15" stroke-linejoin="round"/>
<path d="${PIP_STAR}" fill="#FFC23A" stroke="#FFC23A" stroke-width="9" stroke-linejoin="round" transform="translate(60 66) scale(.9) translate(-60 -66)"/>
<ellipse cx="43" cy="42" rx="8" ry="4" fill="#fff" opacity=".6" transform="rotate(-35 43 42)"/>
<g class="pip-eyes"><ellipse cx="49" cy="64" rx="5.4" ry="6.8" fill="#2A1E12"/><ellipse cx="71" cy="64" rx="5.4" ry="6.8" fill="#2A1E12"/><circle cx="50.9" cy="61.4" r="1.9" fill="#fff"/><circle cx="72.9" cy="61.4" r="1.9" fill="#fff"/></g>
<g class="pip-shut" fill="none" stroke="#2A1E12" stroke-width="2.8" stroke-linecap="round"><path d="M43.5 65 Q49 69.5 54.5 65"/><path d="M65.5 65 Q71 69.5 76.5 65"/></g>
<ellipse cx="39" cy="75" rx="5.6" ry="3.4" fill="#F0626B" opacity=".45"/><ellipse cx="81" cy="75" rx="5.6" ry="3.4" fill="#F0626B" opacity=".45"/>
<path class="pip-smile" d="M52 76 Q60 84 68 76" fill="none" stroke="#2A1E12" stroke-width="2.8" stroke-linecap="round"/>
<path class="pip-open" d="M51 75 Q60 89 69 75 Z" fill="#7A2E1E"/>
<ellipse class="pip-o" cx="60" cy="79" rx="4.2" ry="4.8" fill="#7A2E1E"/>
</g>
<g class="pip-zzz" fill="#5A6472" font-family="Baloo 2, sans-serif" font-weight="800"><text x="90" y="30" font-size="15">z</text><text x="101" y="17" font-size="11">z</text></g>
</svg>`;
}

function makePip(mood = '') {
  return mk('span', 'pip' + (mood ? ` pip--${mood}` : ''), pipSvg());
}

function pipMood(p, mood, ms = 0) {
  if (!p) return;
  p.className = 'pip' + (mood ? ` pip--${mood}` : '');
  if (ms) setTimeout(() => { if (p.classList.contains(`pip--${mood}`)) p.className = 'pip'; }, ms);
}

/* ---------- The garden's seven beds ---------------------------
   One per area of learning, and they are the seven areas of the
   early-years framework schools in England report against (EYFS), so
   the grown-up report reads in the words a teacher already uses. */

const AREAS = [
  { id: 'words', name: 'Reading & letters', eyfs: 'Literacy', petal: '#E24A3F', middle: '#FFD43B' },
  { id: 'maths', name: 'Numbers & patterns', eyfs: 'Mathematics', petal: '#F2A122', middle: '#8A4B12' },
  { id: 'world', name: 'Our world', eyfs: 'Understanding the world', petal: '#34A05B', middle: '#FFE680' },
  { id: 'talk', name: 'Talking & stories', eyfs: 'Communication and language', petal: '#2E6BD4', middle: '#FFD43B' },
  { id: 'art', name: 'Art & music', eyfs: 'Expressive arts and design', petal: '#8B4FCF', middle: '#FFD43B' },
  { id: 'heart', name: 'Feelings & friends', eyfs: 'Personal, social and emotional development', petal: '#E2588F', middle: '#FFF3B0' },
  { id: 'body', name: 'Body & moving', eyfs: 'Physical development', petal: '#12A0A0', middle: '#FFD43B' },
];
const AREA = Object.fromEntries(AREAS.map((a) => [a.id, a]));

function grow(area, n = 1) {
  J.pts[area] = (J.pts[area] || 0) + n;
}

/* The tiles a child has already met count too, at half weight — a
   board that was full of ticks before the garden existed opens on a
   garden that already shows it. */
function seenPoints(area) {
  const n = (list) => list.reduce((s, it) => s + (state.seen.has(it.id) ? 1 : 0), 0);
  const per = (table) => LANG_CODES.reduce((s, c) => s + n(table[c]), 0);
  switch (area) {
    case 'words': return per(LETTERS_BY_LANG);
    case 'maths': return per(NUMBERS_BY_LANG) + n(shapeItems);
    case 'world': return n(pictureAll);
    case 'talk': return n(actionItems) + n(oppositeItems) + n(placeItems);
    case 'art': return n(colorItems);
    case 'heart': return n(feelingItems);
    case 'body': return n(bodyItems);
    default: return 0;
  }
}

const STAGES = [0, 5, 15, 35, 70, 120];
const STAGE_NAMES = ['Seed', 'Sprout', 'Seedling', 'Bud', 'Flower', 'Full bloom'];

function areaPoints(area) { return (J.pts[area] || 0) + Math.floor(seenPoints(area) / 2); }
function stageOf(points) {
  let s = 0;
  STAGES.forEach((t, i) => { if (points >= t) s = i; });
  return s;
}

/* A plant drawn for its stage: a seed, a sprout, leaves up a stem, a
   bud, a flower, and at full bloom a butterfly that has found it. */
function plantSvg(stage, a) {
  const H = [0, 20, 40, 60, 76, 82][stage];
  const top = 124 - H;
  let g = '<ellipse cx="50" cy="128" rx="36" ry="9" fill="#8A5A2B"/><ellipse cx="50" cy="126" rx="30" ry="6" fill="#A8743F"/>';
  if (stage === 0) {
    g += '<ellipse cx="50" cy="121" rx="7" ry="5" fill="#6B4220"/><path d="M47 119 Q50 117 53 119" stroke="#C9A06A" stroke-width="1.4" fill="none"/>';
    return `<svg class="plant" viewBox="0 0 100 140" aria-hidden="true">${g}</svg>`;
  }
  g += `<path d="M50 124 Q45 ${124 - H / 2} 50 ${top}" stroke="#3F9A4E" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
  const leaf = (y, side) => `<path d="M50 ${y} q${side * 14} -10 ${side * 20} -2 q${side * -8} 10 ${side * -20} 2 Z" fill="#4DB860"/>`;
  if (stage === 1) g += leaf(top + 4, -1) + leaf(top + 4, 1);
  else for (let i = 0; i < stage; i++) g += leaf(124 - 14 - i * 14, i % 2 ? 1 : -1);
  if (stage === 3) g += `<path d="M50 ${top - 16} q-9 9 0 18 q9 -9 0 -18 Z" fill="${a.petal}"/><path d="M42 ${top + 1} q8 -6 16 0" stroke="#3F9A4E" stroke-width="3" fill="none"/>`;
  if (stage >= 4) {
    const r = stage === 5 ? 15 : 12;
    for (let i = 0; i < 8; i++) {
      const ang = (i * 45 * Math.PI) / 180;
      const cx = (50 + Math.cos(ang) * r).toFixed(1);
      const cy = (top - 6 + Math.sin(ang) * r).toFixed(1);
      g += `<ellipse cx="${cx}" cy="${cy}" rx="${r * 0.62}" ry="${r * 0.38}" transform="rotate(${i * 45} ${cx} ${cy})" fill="${a.petal}"/>`;
    }
    g += `<circle cx="50" cy="${top - 6}" r="${r * 0.55}" fill="${a.middle}"/>`;
  }
  if (stage === 5) {
    g += '<g class="plant-fly"><ellipse cx="76" cy="20" rx="7" ry="5" fill="#F2A122" transform="rotate(-30 76 20)"/><ellipse cx="86" cy="20" rx="7" ry="5" fill="#F2A122" transform="rotate(30 86 20)"/><rect x="80" y="15" width="2" height="12" rx="1" fill="#21252C"/></g>';
  }
  return `<svg class="plant" viewBox="0 0 100 140" aria-hidden="true"><g class="plant-sway">${g}</g></svg>`;
}

/* ---------- Words, things and facts the games draw from ---------- */

const pairsOf = (s) => s.trim().split(/\s+/).map((p) => { const [w, e] = p.split(':'); return { w, e }; });

const WORDS = pairsOf(`cat:🐱 dog:🐶 sun:☀️ bus:🚌 hat:🎩 pig:🐷 bed:🛏️ fox:🦊 bee:🐝 egg:🥚 ant:🐜 cow:🐮
  bat:🦇 map:🗺️ key:🔑 box:📦 pen:🖊️ van:🚐 web:🕸️ hen:🐔 nut:🥜 rat:🐀 bag:👜 leg:🦵 car:🚗
  fish:🐟 frog:🐸 duck:🦆 star:⭐ moon:🌙 cake:🎂 book:📖 tree:🌳 bear:🐻 lion:🦁 ball:⚽ kite:🪁
  bird:🐦 milk:🥛 rain:🌧️ hand:✋ foot:🦶 sock:🧦 boat:⛵ goat:🐐 coat:🧥 drum:🥁 bell:🔔 corn:🌽
  crab:🦀 door:🚪 apple:🍎 house:🏠 train:🚆 zebra:🦓 mouse:🐭 horse:🐴 pizza:🍕 robot:🤖 tiger:🐯
  snake:🐍 clock:🕰️ bread:🍞 chair:🪑 whale:🐋 panda:🐼 camel:🐫 lemon:🍋 tooth:🦷 grapes:🍇
  rabbit:🐰 rocket:🚀 banana:🍌 turtle:🐢 flower:🌸 pencil:✏️ monkey:🐵 planet:🪐 carrot:🥕
  cookie:🍪 spider:🕷️ parrot:🦜 candle:🕯️`);

const wordsOfLength = (lo, hi) => WORDS.filter((x) => x.w.length >= lo && x.w.length <= hi);
const CVC = WORDS.filter((x) => /^[^aeiou][aeiou][^aeiouwy]$/.test(x.w));
/* A first sound worth asking about is the letter's own sound: no sh,
   ch, th or wh, and no vowel that says something else. C and K share
   one sound, so they are one answer, never two. */
const FIRST_SOUNDS = WORDS.filter((x) => !/^(sh|ch|th|wh|ph)/.test(x.w) && !/^[iou]/.test(x.w));
const soundKey = (w) => (/^[ck]/.test(w) ? 'k' : w[0]);

const RHYMES = [
  'cat:🐱 hat:🎩 bat:🦇 rat:🐀', 'dog:🐶 frog:🐸 log:🪵', 'bee:🐝 tree:🌳 key:🔑', 'star:⭐ car:🚗',
  'cake:🎂 snake:🐍', 'moon:🌙 spoon:🥄', 'mouse:🐭 house:🏠', 'boat:⛵ goat:🐐 coat:🧥',
  'bear:🐻 chair:🪑 pear:🍐', 'fox:🦊 box:📦', 'clock:🕰️ sock:🧦 lock:🔒', 'pen:🖊️ hen:🐔 ten:🔟',
  'king:🤴 ring:💍', 'bell:🔔 shell:🐚', 'train:🚆 rain:🌧️', 'kite:🪁 light:💡', 'nose:👃 rose:🌹',
  'ball:⚽ wall:🧱',
].map(pairsOf);

const THINGS = [
  ['🍎', 'apple', 'apples', 'gets eaten', 'get eaten'],
  ['🐟', 'fish', 'fish', 'swims away', 'swim away'],
  ['⭐', 'star', 'stars', 'fades away', 'fade away'],
  ['🎈', 'balloon', 'balloons', 'floats away', 'float away'],
  ['🐞', 'ladybird', 'ladybirds', 'flies away', 'fly away'],
  ['🌸', 'flower', 'flowers', 'gets picked', 'get picked'],
  ['🍪', 'cookie', 'cookies', 'gets eaten', 'get eaten'],
  ['🚗', 'car', 'cars', 'drives away', 'drive away'],
  ['🦆', 'duck', 'ducks', 'swims away', 'swim away'],
  ['🍓', 'strawberry', 'strawberries', 'gets eaten', 'get eaten'],
];
const nameOf = (t, n) => (n === 1 ? t[1] : t[2]);

/* Things to count sit five to a row, so seven reads as five and two —
   which is how counting gets faster than one by one. */
const objs = (e, n, gone = 0) => `<span class="objs">${range(1, n).map((i) =>
  `<span class="obj${i > n - gone ? ' is-gone' : ''}" style="--i:${i}">${e}</span>`).join('')}</span>`;

const numChoice = (x, ans) => ({ html: `<b class="num">${x}</b>`, label: String(x), ok: x === ans });

function numberChoices(ans, n, lo = 0, hi = ans + 6) {
  hi = Math.max(hi, lo + n);
  const out = new Set([ans]);
  for (const x of shuffled(range(Math.max(lo, ans - 3), Math.min(hi, ans + 3)))) {
    if (out.size >= n) break;
    out.add(x);
  }
  while (out.size < n) out.add(lo + rnd(hi - lo + 1));
  return shuffled([...out]);
}

/* Wrong answers that are the mistakes people actually make: one step
   off, a ten off, the two numbers added instead of multiplied. */
function nearChoices(ans, n, cands) {
  const out = new Set([ans]);
  for (const x of shuffled(cands)) {
    if (out.size >= n) break;
    if (Number.isInteger(x) && x >= 0) out.add(x);
  }
  let k = 1;
  while (out.size < n) { out.add(ans + k); k += 1; }
  return shuffled([...out]);
}

/* ---------- Maths ---------------------------------------------- */

function qCount(d, n) {
  const max = [5, 10, 15][Math.min(d, 2)];
  const k = 1 + rnd(max);
  const t = pick(THINGS);
  return {
    ask: `How many ${t[2]}?`,
    show: objs(t[0], k),
    choices: numberChoices(k, n, 1, max).map((x) => numChoice(x, k)),
    explain: `${k} ${nameOf(t, k)}!`,
    hint: `Let's count together. ${range(1, k).join(', ')}.`,
    countAlong: true,
  };
}

function qMore(d, n) {
  if (d <= 1) {
    const fewer = d === 1 && Math.random() < 0.5;
    const [a, b] = sample(range(1, d === 0 ? 5 : 9), 2);
    const t = pick(THINGS);
    const want = fewer ? Math.min(a, b) : Math.max(a, b);
    const other = want === a ? b : a;
    return {
      ask: `Which has ${fewer ? 'fewer' : 'more'}?`,
      choices: [a, b].map((x) => ({ html: objs(t[0], x), label: `${x} ${nameOf(t, x)}`, ok: x === want, cls: 'act-choice--group' })),
      explain: `${want} is ${fewer ? 'fewer' : 'more'} than ${other}!`,
    };
  }
  const span = d === 2 ? [1, 20] : d === 3 ? [10, 99] : [100, 999];
  const k = d === 2 ? 2 : n;
  const base = span[0] + rnd(span[1] - span[0] + 1);
  const pool = range(Math.max(span[0], base - 12), Math.min(span[1], base + 12));
  const nums = sample(pool, k);
  const small = Math.random() < 0.4;
  const want = small ? Math.min(...nums) : Math.max(...nums);
  const word = k === 2 ? (small ? 'smaller' : 'bigger') : (small ? 'smallest' : 'biggest');
  return {
    ask: `Which number is ${word}?`,
    choices: nums.map((x) => numChoice(x, want)),
    explain: k === 2 ? `${want} is ${word} than ${nums.find((x) => x !== want)}.` : `${want} is the ${word}.`,
  };
}

function qAdd(d, n) {
  if (d <= 2) {
    const max = d <= 1 ? 5 : 10;
    const a = 1 + rnd(max - 1);
    const b = 1 + rnd(max - a);
    const t = pick(THINGS);
    return {
      ask: 'How many altogether?',
      say: `${a} ${nameOf(t, a)}, and ${b} more. How many altogether?`,
      show: `${objs(t[0], a)}<span class="op">+</span>${objs(t[0], b)}`,
      choices: numberChoices(a + b, n, 1, max).map((x) => numChoice(x, a + b)),
      explain: `${a} + ${b} = ${a + b}`,
      explainSay: `${a} and ${b} make ${a + b}.`,
      hint: `Count them all. ${range(1, a + b).join(', ')}.`,
      countAlong: true,
    };
  }
  let a;
  let b;
  if (d === 3) { a = 2 + rnd(9); b = 2 + rnd(9); } else { a = 10 + rnd(80); b = 1 + rnd(99 - a); }
  return {
    ask: `What is ${a} + ${b}?`,
    say: `What is ${a} plus ${b}?`,
    show: `<span class="sum">${a} + ${b} = <i>?</i></span>`,
    choices: nearChoices(a + b, n, [a + b + 1, a + b - 1, a + b + 10, a + b - 10, a + b + 2, a + b - 2]).map((x) => numChoice(x, a + b)),
    explain: `${a} + ${b} = ${a + b}`,
    explainSay: `${a} plus ${b} is ${a + b}.`,
  };
}

function qTake(d, n) {
  if (d <= 2) {
    const max = d <= 1 ? 5 : 10;
    const a = 2 + rnd(max - 1);
    const b = 1 + rnd(a - 1);
    const t = pick(THINGS);
    return {
      ask: 'How many are left?',
      say: `${a} ${nameOf(t, a)}. ${b} ${b === 1 ? t[3] : t[4]}. How many are left?`,
      show: objs(t[0], a, b),
      choices: numberChoices(a - b, n, 0, max).map((x) => numChoice(x, a - b)),
      explain: `${a} take away ${b} is ${a - b}.`,
      hint: 'Count the ones that are still here.',
    };
  }
  let a;
  let b;
  if (d === 3) { a = 11 + rnd(10); b = 1 + rnd(a - 1); } else { a = 20 + rnd(80); b = 1 + rnd(a - 1); }
  return {
    ask: `What is ${a} − ${b}?`,
    say: `What is ${a} take away ${b}?`,
    show: `<span class="sum">${a} − ${b} = <i>?</i></span>`,
    choices: nearChoices(a - b, n, [a - b + 1, a - b - 1, a - b + 10, a - b - 10, a + b]).map((x) => numChoice(x, a - b)),
    explain: `${a} − ${b} = ${a - b}`,
    explainSay: `${a} take away ${b} is ${a - b}.`,
  };
}

function qMissing(d, n) {
  let step = 1;
  let start;
  let len = 5;
  if (d === 0) { len = 4; start = 1 + rnd(3); }
  else if (d === 1) start = 1 + rnd(6);
  else if (d === 2) start = 1 + rnd(16);
  else if (d === 3) { step = pick([2, 5, 10]); start = step * rnd(6); }
  else {
    step = pick([3, 4, 25, 100, -1, -10]);
    start = step === -1 ? 10 + rnd(90) : step === -10 ? 50 + rnd(50) : step * rnd(5);
  }
  const seq = range(0, len - 1).map((i) => start + i * step);
  const gap = 1 + rnd(len - 1);
  const ans = seq[gap];
  const s = Math.abs(step);
  return {
    ask: 'Which number is missing?',
    show: `<span class="seq">${seq.map((x, i) => (i === gap ? '<i class="gap">?</i>' : `<b>${x}</b>`)).join('')}</span>`,
    choices: nearChoices(ans, n, [ans + s, ans - s, ans + 1, ans - 1, ans + 2 * s, ans + 10]).map((x) => numChoice(x, ans)),
    explain: s === 1 && step > 0 ? `${seq.join(', ')}!` : `Counting in ${s}s${step < 0 ? ' backwards' : ''}: ${seq.join(', ')}.`,
  };
}

function qTimes(d, n) {
  const a = d <= 3 ? pick([2, 5, 10]) : 2 + rnd(9);
  const b = d <= 3 ? 1 + rnd(10) : 2 + rnd(9);
  const p = a * b;
  const groups = d <= 3 && p <= 30;
  return {
    ask: `What is ${b} × ${a}?`,
    say: groups ? `${b} groups of ${a}. How many altogether?` : `What is ${b} times ${a}?`,
    show: groups
      ? `<span class="groups">${range(1, b).map(() => `<span class="grp">${'●'.repeat(a)}</span>`).join('')}</span>`
      : `<span class="sum">${b} × ${a} = <i>?</i></span>`,
    choices: nearChoices(p, n, [p + a, p - a, p + b, p - b, a + b, p + 1, p - 1, p + 10]).map((x) => numChoice(x, p)),
    explain: `${b} × ${a} = ${p}`,
    explainSay: `${b} times ${a} is ${p}.`,
  };
}

function clockSvg(hh, mm) {
  const pt = (frac, r) => [50 + Math.sin(frac * 2 * Math.PI) * r, 50 - Math.cos(frac * 2 * Math.PI) * r];
  let s = '<circle cx="50" cy="50" r="46" fill="#fff" stroke="#2E6BD4" stroke-width="5"/>';
  for (let i = 1; i <= 12; i++) {
    const [x, y] = pt(i / 12, 35);
    s += `<text x="${x.toFixed(1)}" y="${(y + 4.2).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="800" fill="#21252C">${i}</text>`;
  }
  for (let i = 0; i < 60; i += 5) {
    const [x1, y1] = pt(i / 60, 42);
    const [x2, y2] = pt(i / 60, 44.5);
    s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#7D8A99" stroke-width="1.6"/>`;
  }
  const [hx, hy] = pt(((hh % 12) + mm / 60) / 12, 22);
  const [mx, my] = pt(mm / 60, 33);
  s += `<line x1="50" y1="50" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#E24A3F" stroke-width="5" stroke-linecap="round"/>`;
  s += `<line x1="50" y1="50" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#21252C" stroke-width="3.4" stroke-linecap="round"/>`;
  s += '<circle cx="50" cy="50" r="3.2" fill="#21252C"/>';
  return `<svg class="clock" viewBox="0 0 100 100" role="img" aria-label="A clock">${s}</svg>`;
}

function timeWords(h, m) {
  if (m === 0) return `${h} o'clock`;
  if (m === 30) return `half past ${h}`;
  if (m === 15) return `quarter past ${h}`;
  return `quarter to ${(h % 12) + 1}`;
}

function qClock(d, n) {
  const mins = d <= 2 ? [0] : d === 3 ? [0, 30] : [0, 30, 15, 45];
  const hh = 1 + rnd(12);
  const mm = pick(mins);
  const ans = timeWords(hh, mm);
  const opts = new Set([ans]);
  shuffled([...mins.map((m) => timeWords(hh, m)), timeWords((hh % 12) + 1, mm), timeWords(((hh + 10) % 12) + 1, mm),
    timeWords((hh % 12) + 1, 0), timeWords(((hh + 5) % 12) + 1, mm)]).forEach((t) => { if (opts.size < n) opts.add(t); });
  return {
    ask: 'What time is it?',
    show: clockSvg(hh, mm),
    choices: shuffled([...opts]).map((t) => ({ html: `<span class="txt">${t}</span>`, label: t, ok: t === ans })),
    text: true,
    explain: `It's ${ans}.`,
    hint: 'The short red hand shows the hour. The long hand shows the minutes.',
  };
}

const FRACS = [[1, 2, 'one half'], [1, 3, 'one third'], [1, 4, 'one quarter'], [3, 4, 'three quarters'], [2, 3, 'two thirds'], [1, 5, 'one fifth']];

function pieSvg(k, parts) {
  let s = '';
  for (let i = 0; i < parts; i++) {
    const a0 = (i / parts) * 2 * Math.PI - Math.PI / 2;
    const a1 = ((i + 1) / parts) * 2 * Math.PI - Math.PI / 2;
    const p = (a) => `${(50 + Math.cos(a) * 42).toFixed(1)} ${(50 + Math.sin(a) * 42).toFixed(1)}`;
    s += `<path d="M50 50 L${p(a0)} A42 42 0 0 1 ${p(a1)} Z" fill="${i < k ? '#F2A122' : '#fff'}" stroke="#21252C" stroke-width="2.5" stroke-linejoin="round"/>`;
  }
  return `<svg class="pie" viewBox="0 0 100 100" aria-hidden="true">${s}</svg>`;
}

function qFraction(d, n) {
  const pool = d <= 3 ? [FRACS[0], FRACS[1], FRACS[2], FRACS[5]] : FRACS;
  const f = pick(pool.slice(0, d <= 3 ? 3 : 5));
  const choices = [f, ...sample(pool.filter((x) => x !== f), n - 1)];
  return {
    ask: `Which shows ${f[2]}?`,
    choices: shuffled(choices).map((x) => ({ html: pieSvg(x[0], x[1]), label: x[2], ok: x === f })),
    explain: `${cap1(f[2])}: ${f[0]} of ${f[1]} equal parts.`,
  };
}

function oNumbers(d) {
  let nums;
  if (d === 0) nums = [1, 2, 3];
  else if (d === 1) nums = range(1, 5);
  else if (d === 2) { const s = 1 + rnd(15); nums = range(s, s + 4); }
  else nums = sample(range(d === 3 ? 10 : 100, d === 3 ? 99 : 999), 5);
  const answer = [...nums].sort((a, b) => a - b);
  return {
    ask: 'Put the numbers in order, smallest first.',
    tiles: nums.map((x) => ({ html: `<b class="num">${x}</b>`, value: x, label: String(x) })),
    answer,
    speakEach: true,
    explain: answer.join(', '),
  };
}

/* ---------- Reading ------------------------------------------- */

function qSound(d, n) {
  const target = pick(FIRST_SOUNDS);
  const key = soundKey(target.w);
  const others = [];
  const used = new Set([key]);
  for (const x of shuffled(FIRST_SOUNDS)) {
    if (others.length >= n - 1) break;
    const k = soundKey(x.w);
    if (used.has(k)) continue;
    used.add(k);
    others.push(x);
  }
  const L = target.w[0].toUpperCase();
  const sound = PHONICS[L];
  return {
    ask: `Which one starts with ${sound}?`,
    say: `Which one starts with... ${sound}?`,
    show: `<span class="big-letter">${L}${L.toLowerCase()}</span>`,
    choices: shuffled([target, ...others]).map((x) => ({ html: `<span class="emo">${x.e}</span>`, label: x.w, ok: x === target })),
    explain: `${cap1(target.w)}! ${sound}, ${sound}, ${target.w}.`,
  };
}

function qRhyme(d, n) {
  const fam = pick(RHYMES);
  const [target, match] = sample(fam, 2);
  const others = sample(RHYMES.filter((f) => f !== fam), n - 1).map((f) => pick(f));
  return {
    ask: `What rhymes with ${target.w}?`,
    show: `<span class="emo emo--big">${target.e}</span><span class="word-tag">${target.w}</span>`,
    choices: shuffled([match, ...others]).map((x) => ({
      html: `<span class="emo">${x.e}</span><span class="cap">${x.w}</span>`, label: x.w, ok: x === match,
    })),
    explain: `${cap1(target.w)}, ${match.w}. They rhyme!`,
  };
}

function oSpell(d) {
  const pool = d <= 1 ? wordsOfLength(3, 3) : d === 2 ? wordsOfLength(3, 4) : d === 3 ? wordsOfLength(4, 5) : wordsOfLength(5, 6);
  const word = pick(pool);
  const letters = word.w.toUpperCase().split('');
  const extra = d <= 1 ? 0 : d <= 2 ? 1 : 2;
  const spare = sample('ABCDEFGHIJKLMNOPRSTUW'.split('').filter((c) => !letters.includes(c)), extra);
  return {
    ask: 'Spell the word.',
    say: `Spell ${word.w}.`,
    show: `<span class="emo emo--big">${word.e}</span>`,
    tiles: [...letters, ...spare].map((c) => ({ html: c, value: c, label: c })),
    answer: letters,
    speakEach: true,
    explain: `${letters.join(', ')}. ${cap1(word.w)}!`,
    letters: true,
  };
}

function qRead(d, n) {
  const pool = d <= 2 ? wordsOfLength(3, 3) : d === 3 ? wordsOfLength(4, 5) : wordsOfLength(5, 6);
  const target = pick(pool);
  const others = sample(WORDS.filter((x) => x !== target && x.w[0] !== target.w[0]), n - 1);
  return {
    ask: 'Read the word. Which picture is it?',
    show: `<span class="read-word">${target.w}</span>`,
    choices: shuffled([target, ...others]).map((x) => ({ html: `<span class="emo">${x.e}</span>`, label: x.w, ok: x === target })),
    explain: `${cap1(target.w)}!`,
  };
}

function qGap(d, n) {
  if (d <= 2) {
    const word = pick(CVC);
    const v = word.w[1];
    return {
      ask: 'Which letter is missing?',
      say: `${cap1(word.w)}. Which letter is missing?`,
      show: `<span class="emo emo--big">${word.e}</span><span class="read-word">${word.w[0]}<i class="gap">_</i>${word.w[2]}</span>`,
      choices: shuffled([v, ...sample('aeiou'.split('').filter((x) => x !== v), n - 1)])
        .map((x) => ({ html: `<b class="num letter">${x}</b>`, label: x, ok: x === v })),
      explain: `${word.w.split('').join(', ')}. ${cap1(word.w)}!`,
    };
  }
  const word = pick(wordsOfLength(4, 6));
  const i = rnd(word.w.length);
  const c = word.w[i];
  return {
    ask: 'Which letter is missing?',
    say: `${cap1(word.w)}. Which letter is missing?`,
    show: `<span class="emo emo--big">${word.e}</span><span class="read-word">${word.w.slice(0, i)}<i class="gap">_</i>${word.w.slice(i + 1)}</span>`,
    choices: shuffled([c, ...sample('abcdefghiklmnoprstuw'.split('').filter((x) => x !== c), n - 1)])
      .map((x) => ({ html: `<b class="num letter">${x}</b>`, label: x, ok: x === c })),
    explain: `${word.w.split('').join(', ')}. ${cap1(word.w)}!`,
  };
}

function oAbc(d) {
  const AZ = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  if (d === 4) {
    const ws = [];
    const used = new Set();
    for (const x of shuffled(WORDS)) {
      if (ws.length >= 4) break;
      if (used.has(x.w[0])) continue;
      used.add(x.w[0]);
      ws.push(x.w);
    }
    const answer = [...ws].sort();
    return {
      ask: 'Put the words in ABC order.',
      tiles: ws.map((w) => ({ html: `<span class="txt">${w}</span>`, value: w, label: w })),
      answer, speakEach: true, explain: answer.join(', '),
    };
  }
  let letters;
  if (d <= 2) {
    const len = [3, 4, 5][d];
    const s = d === 0 ? rnd(5) : rnd(26 - len);
    letters = AZ.slice(s, s + len);
  } else letters = sample(AZ, 5);
  const answer = [...letters].sort();
  return {
    ask: 'Put the letters in ABC order.',
    tiles: letters.map((c) => ({ html: c, value: c, label: c })),
    answer, speakEach: true, letters: true, explain: answer.join(', '),
  };
}

/* ---------- Science and the world ------------------------------ */

const HABITATS = { sea: ['🌊', 'the sea'], jungle: ['🌴', 'the jungle'], desert: ['🏜️', 'the desert'], ice: ['🧊', 'the ice'], farm: ['🚜', 'the farm'] };
const LIVES = [
  ['🐟', 'fish', 'sea'], ['🐋', 'whale', 'sea'], ['🐙', 'octopus', 'sea'], ['🦀', 'crab', 'sea'], ['🐬', 'dolphin', 'sea'],
  ['🐒', 'monkey', 'jungle'], ['🦜', 'parrot', 'jungle'], ['🐯', 'tiger', 'jungle'], ['🦍', 'gorilla', 'jungle'],
  ['🐫', 'camel', 'desert'], ['🦂', 'scorpion', 'desert'], ['🦎', 'lizard', 'desert'],
  ['🐧', 'penguin', 'ice'], ['🐻‍❄️', 'polar bear', 'ice'], ['🦭', 'seal', 'ice'],
  ['🐄', 'cow', 'farm'], ['🐖', 'pig', 'farm'], ['🐑', 'sheep', 'farm'], ['🐔', 'hen', 'farm'], ['🐴', 'horse', 'farm'],
];

function qHome(d, n) {
  const [e, name, home] = pick(LIVES);
  const places = [home, ...sample(Object.keys(HABITATS).filter((k) => k !== home), n - 1)];
  return {
    ask: `Where does the ${name} live?`,
    show: `<span class="emo emo--big">${e}</span>`,
    choices: shuffled(places).map((k) => ({
      html: `<span class="emo">${HABITATS[k][0]}</span><span class="cap">${cap1(HABITATS[k][1].replace('the ', ''))}</span>`,
      label: HABITATS[k][1], ok: k === home,
    })),
    explain: `The ${name} lives in ${HABITATS[home][1]}.`,
  };
}

/* Two big bins: the question is a sort, so it looks like one. */
function binQuiz(list, ask, yes, no, why) {
  return () => {
    const [e, name, isYes] = pick(list);
    return {
      ask: ask(name),
      show: `<span class="emo emo--big">${e}</span>`,
      choices: [
        { html: `<span class="emo">${yes[0]}</span><span class="cap">${yes[1]}</span>`, label: yes[1], ok: !!isYes, cls: 'act-choice--bin' },
        { html: `<span class="emo">${no[0]}</span><span class="cap">${no[1]}</span>`, label: no[1], ok: !isYes, cls: 'act-choice--bin' },
      ],
      explain: why(name, isYes),
    };
  };
}

const FLOATS = [
  ['🦆', 'duck', 1], ['🪨', 'rock', 0], ['🍃', 'leaf', 1], ['🔑', 'key', 0], ['⚽', 'ball', 1], ['🪙', 'coin', 0],
  ['🪵', 'log', 1], ['🥄', 'spoon', 0], ['🧽', 'sponge', 1], ['⚓', 'anchor', 0], ['🍎', 'apple', 1], ['🔩', 'bolt', 0],
  ['🪶', 'feather', 1], ['🔨', 'hammer', 0], ['⛵', 'boat', 1], ['💍', 'ring', 0],
];
const ALIVE = [
  ['🐶', 'dog', 1], ['🌳', 'tree', 1], ['🐦', 'bird', 1], ['🌻', 'sunflower', 1], ['🐟', 'fish', 1], ['🐛', 'caterpillar', 1],
  ['🍄', 'mushroom', 1], ['👶', 'baby', 1], ['🪨', 'rock', 0], ['🚗', 'car', 0], ['🧸', 'teddy bear', 0], ['⚽', 'ball', 0],
  ['📱', 'phone', 0], ['🪑', 'chair', 0], ['🤖', 'robot', 0], ['☁️', 'cloud', 0],
];
const FOODS = [
  ['🥦', 'broccoli', 1], ['🍎', 'an apple', 1], ['🥕', 'a carrot', 1], ['🍌', 'a banana', 1], ['🥛', 'milk', 1], ['🍚', 'rice', 1],
  ['🥚', 'an egg', 1], ['🐟', 'fish', 1], ['🍞', 'bread', 1], ['🍇', 'grapes', 1], ['🍭', 'a lollipop', 0], ['🍩', 'a doughnut', 0],
  ['🍟', 'chips', 0], ['🍫', 'chocolate', 0], ['🥤', 'a fizzy drink', 0], ['🍰', 'cake', 0], ['🍬', 'sweets', 0], ['🍦', 'ice cream', 0],
];

const qFloat = binQuiz(FLOATS, (x) => `Will the ${x} float or sink?`, ['🛟', 'Floats'], ['⚓', 'Sinks'],
  (x, y) => (y ? `The ${x} floats! It is light for its size.` : `The ${x} sinks! It is heavy for its size.`));
const qAlive = binQuiz(ALIVE, (x) => `Is a ${x} alive?`, ['💚', 'Living'], ['🪨', 'Not living'],
  (x, y) => (y ? `Yes! A ${x} is alive. It grows, and it needs food and water.` : `A ${x} is not alive. It can't grow or eat.`));
const qFood = binQuiz(FOODS, (x) => `Is ${x} an everyday food or a sometimes food?`, ['🥦', 'Everyday'], ['🍭', 'Sometimes'],
  (x, y) => (y ? `${cap1(x)} helps you grow strong. Eat it every day!` : `${cap1(x)} is a treat. Yummy sometimes!`));

const WEATHER = [
  ['🌧️', 'rainy', ['☂️', 'an umbrella']], ['❄️', 'snowy', ['🧤', 'gloves']], ['☀️', 'hot and sunny', ['🧢', 'a sun hat']],
  ['🌬️', 'windy and cold', ['🧥', 'a warm coat']], ['⛈️', 'stormy', ['🏠', 'to stay inside']], ['🏖️', 'a beach day', ['🩱', 'a swimsuit']],
];

function qWeather(d, n) {
  const w = pick(WEATHER);
  const others = sample(WEATHER.filter((x) => x !== w), n - 1);
  return {
    ask: `It is ${w[1]}! What do you need?`,
    show: `<span class="emo emo--big">${w[0]}</span>`,
    choices: shuffled([w, ...others]).map((x) => ({ html: `<span class="emo">${x[2][0]}</span>`, label: x[2][1], ok: x === w })),
    explain: `When it's ${w[1]}, you need ${w[2][1]}.`,
  };
}

/* [question, answer, wrong answers, picture, youngest age that gets it] */
const FACTS = [
  ['How many legs does a spider have?', '8', ['6', '4', '10'], '🕷️', 1],
  ['How many legs does an insect have?', '6', ['8', '4', '2'], '🐞', 1],
  ['What does a caterpillar turn into?', 'A butterfly', ['A bird', 'A frog', 'A bee'], '🐛', 1],
  ['What do tadpoles grow into?', 'Frogs', ['Fish', 'Ducks', 'Snakes'], '🐸', 1],
  ['Which is the biggest animal in the world?', 'Blue whale', ['Elephant', 'Giraffe', 'Shark'], '🐋', 1],
  ['Which is the fastest animal on land?', 'Cheetah', ['Horse', 'Lion', 'Rabbit'], '🐆', 1],
  ['Where do bees make honey?', 'In a hive', ['In a nest', 'In a cave', 'In the sea'], '🐝', 1],
  ['What do plants need to grow?', 'Light and water', ['Snow and wind', 'Sweets', 'Darkness'], '🌱', 1],
  ['Which planet do we live on?', 'Earth', ['Mars', 'Jupiter', 'Venus'], '🌍', 1],
  ['What goes round the Earth?', 'The Moon', ['The Sun', 'Mars', 'A rainbow'], '🌙', 1],
  ['What do we call frozen water?', 'Ice', ['Steam', 'Rain', 'Juice'], '🧊', 1],
  ['What happens to ice when it gets warm?', 'It melts', ['It grows', 'It sings', 'It turns to stone'], '🧊', 1],
  ['What makes a rainbow?', 'Sunlight and rain', ['Paint', 'Snow', 'Moonlight'], '🌈', 1],
  ['Which season is the coldest?', 'Winter', ['Summer', 'Spring', 'Autumn'], '⛄', 1],
  ['Which sense do you use with your nose?', 'Smell', ['Taste', 'Touch', 'Sight'], '👃', 1],
  ['Which of these is a mammal?', 'Dolphin', ['Shark', 'Octopus', 'Crab'], '🐬', 2],
  ['What is the Sun?', 'A star', ['A planet', 'A moon', 'A cloud'], '☀️', 2],
  ['Which planet is the biggest?', 'Jupiter', ['Earth', 'Mars', 'Mercury'], '🪐', 2],
  ['Which planet has big rings?', 'Saturn', ['Mars', 'Earth', 'Venus'], '🪐', 2],
  ['Which planet is called the Red Planet?', 'Mars', ['Venus', 'Neptune', 'Earth'], '🔴', 2],
  ['How many planets go round our Sun?', '8', ['5', '12', '3'], '☀️', 2],
  ['Which planet is closest to the Sun?', 'Mercury', ['Earth', 'Neptune', 'Saturn'], '☀️', 2],
  ['What pumps blood around your body?', 'Your heart', ['Your tummy', 'Your nose', 'Your knees'], '❤️', 2],
  ['What do your lungs help you do?', 'Breathe', ['See', 'Hear', 'Taste'], '🫁', 2],
  ['How many bones does a grown-up have?', '206', ['20', '2', '1,000'], '🦴', 2],
  ['What gas do we need to breathe in?', 'Oxygen', ['Smoke', 'Helium', 'Steam'], '💨', 2],
  ['What do bees help flowers to make?', 'Seeds and fruit', ['Rain', 'Rocks', 'Clouds'], '🌸', 2],
  ['What will a magnet pick up?', 'An iron nail', ['A wooden spoon', 'A plastic cup', 'A paper bag'], '🧲', 2],
  ['How many continents are there?', '7', ['3', '5', '10'], '🗺️', 2],
  ['Which is the biggest ocean?', 'The Pacific', ['The Atlantic', 'The Arctic', 'The Indian'], '🌊', 2],
];

function qFacts(d, n) {
  const pool = FACTS.filter((f) => f[4] <= Math.max(1, ageIdx()));
  const [qn, ans, wrong, e] = pick(pool);
  return {
    ask: qn,
    show: `<span class="emo emo--big">${e}</span>`,
    choices: shuffled([ans, ...sample(wrong, n - 1)]).map((t) => ({ html: `<span class="txt">${t}</span>`, label: t, ok: t === ans })),
    text: true,
    explain: `${ans}!`,
  };
}

/* ---------- Puzzles -------------------------------------------- */

const PATTERN_SETS = [['🔴', '🔵', '🟡', '🟢'], ['⭐', '❤️', '🔷', '🌙'], ['🐶', '🐱', '🐭', '🐰'], ['🍎', '🍌', '🍇', '🍊'], ['☀️', '☁️', '🌧️', '❄️']];

function qPattern(d, n) {
  if (d >= 3 && Math.random() < 0.6) {
    const step = d === 3 ? pick([2, 3, 5, 10]) : pick([4, 6, 7, 9, 25]);
    const start = step * rnd(4) + (d === 4 ? rnd(step) : 0);
    const seq = range(0, 4).map((i) => start + i * step);
    const ans = start + 5 * step;
    return {
      ask: 'What comes next?',
      show: `<span class="seq">${seq.map((x) => `<b>${x}</b>`).join('')}<i class="gap">?</i></span>`,
      choices: nearChoices(ans, n, [ans + 1, ans - 1, ans + step, ans - step, ans + 10]).map((x) => numChoice(x, ans)),
      explain: `It goes up by ${step} each time: ${ans}.`,
    };
  }
  const shapes = [['AB'], ['AB', 'AAB'], ['ABC', 'AABB', 'ABB'], ['ABC', 'AABB', 'ABBC', 'ABCD'], ['ABBC', 'ABCD', 'AABC']][d];
  const unit = pick(shapes);
  const set = sample(pick(PATTERN_SETS), 4);
  const len = unit.length * 2 + rnd(unit.length);
  const seq = range(0, len).map((i) => set[unit.charCodeAt(i % unit.length) - 65]);
  const ans = seq.pop();
  const opts = [ans, ...sample(set.filter((x) => x !== ans), n - 1)];
  return {
    ask: 'What comes next?',
    show: `<span class="seq seq--emo">${seq.map((x) => `<b>${x}</b>`).join('')}<i class="gap">?</i></span>`,
    choices: shuffled(opts).map((x) => ({ html: `<span class="emo">${x}</span>`, label: x, ok: x === ans })),
    explain: 'You found the pattern!',
  };
}

const GROUPS = {
  fruit: ['🍎', '🍌', '🍇', '🍓', '🍊', '🍐', '🍉', '🍒'],
  vehicle: ['🚗', '🚌', '🚂', '✈️', '🚲', '🚀', '🚜', '🚁'],
  animal: ['🐶', '🐱', '🐮', '🐷', '🐸', '🐵', '🦁', '🐰'],
  clothes: ['👕', '👖', '🧦', '🧢', '👗', '🧥', '👟', '🧤'],
  weather: ['☀️', '🌧️', '⛄', '🌈', '⚡', '☁️', '❄️'],
  music: ['🎸', '🥁', '🎹', '🎺', '🎻', '🎷'],
  sport: ['⚽', '🏀', '🏈', '⚾', '🎾', '🏐'],
  sea: ['🐟', '🐙', '🦀', '🐬', '🐳', '🦈'],
  bird: ['🐦', '🦆', '🦉', '🐧', '🦜', '🦢'],
};
const GROUP_NAMES = { fruit: 'fruits', vehicle: 'things that go', animal: 'animals', clothes: 'clothes', weather: 'weather', music: 'instruments', sport: 'balls', sea: 'sea creatures', bird: 'birds' };

function qOdd(d, n) {
  if (d >= 3 && Math.random() < 0.4) {
    const even = Math.random() < 0.5;
    const pool = range(2, 40).filter((x) => (x % 2 === 0) === even);
    const odd = pick(range(2, 40).filter((x) => (x % 2 === 0) !== even));
    const nums = [...sample(pool, n - 1), odd];
    return {
      ask: 'Which one does not belong?',
      choices: shuffled(nums).map((x) => numChoice(x, odd)),
      explain: `${odd} is ${even ? 'odd' : 'even'}. The others are ${even ? 'even' : 'odd'}.`,
    };
  }
  const near = d >= 3 ? [['animal', 'sea'], ['animal', 'bird'], ['sea', 'bird'], ['sport', 'fruit']] : null;
  const [g1, g2] = near ? pick(near) : sample(Object.keys(GROUPS), 2);
  const same = sample(GROUPS[g1], n - 1);
  const odd = pick(GROUPS[g2].filter((x) => !GROUPS[g1].includes(x)));
  return {
    ask: 'Which one does not belong?',
    choices: shuffled([...same, odd]).map((x) => ({ html: `<span class="emo">${x}</span>`, label: x, ok: x === odd })),
    explain: `The others are all ${GROUP_NAMES[g1]}!`,
  };
}

const SEQUENCES = [
  { items: [['🥚', 'egg'], ['🐣', 'hatching'], ['🐥', 'chick'], ['🐔', 'hen']], ages: [0, 2] },
  { items: [['🌰', 'seed'], ['🌱', 'sprout'], ['🌿', 'plant'], ['🌻', 'flower']], ages: [0, 2] },
  { items: [['🛏️', 'wake up'], ['🪥', 'brush your teeth'], ['🥣', 'eat breakfast'], ['🎒', 'go to school']], ages: [0, 2] },
  { items: [['🛁', 'bath'], ['🪥', 'brush your teeth'], ['📖', 'bedtime story'], ['😴', 'sleep']], ages: [0, 2] },
  { items: [['❄️', 'snow falls'], ['⚪', 'roll a big ball'], ['⛄', 'make a snowman']], ages: [0, 1] },
  { items: [['🛒', 'buy the food'], ['🥣', 'mix it up'], ['♨️', 'bake it'], ['🎂', 'eat the cake']], ages: [1, 2] },
  { items: [['👶', 'baby'], ['🧒', 'child'], ['🧑', 'grown-up'], ['🧓', 'grandparent']], ages: [1, 2] },
  { items: [['🌅', 'morning'], ['☀️', 'midday'], ['🌇', 'evening'], ['🌙', 'night']], ages: [1, 2] },
  { items: [['🌸', 'blossom'], ['🍏', 'little green apple'], ['🍎', 'big red apple'], ['🥧', 'apple pie']], ages: [1, 2] },
  { items: [['☀️', 'the sun warms the sea'], ['☁️', 'clouds grow'], ['🌧️', 'rain falls'], ['🏞️', 'rivers run to the sea']], ages: [2, 2] },
];

function oSeq(d) {
  const a = ageIdx();
  const s = pick(SEQUENCES.filter((x) => a >= x.ages[0] && a <= x.ages[1]));
  const items = d === 0 ? s.items.slice(0, 3) : s.items;
  return {
    ask: 'What happens first? Put them in order.',
    tiles: items.map(([e, w]) => ({ html: `<span class="emo">${e}</span>`, value: w, label: w })),
    answer: items.map(([, w]) => w),
    speakEach: true,
    explain: `${cap1(items.map(([, w]) => w).join(', then '))}.`,
  };
}

/* ---------- Stories: short animated explanations ----------------
   A scene is a background and a few pictures placed on it, each with
   a movement that explains something — rain falls, the Earth turns, a
   chick wobbles out of its egg. The child turns the page; nothing
   plays on by itself. Each story ends with one question, because
   remembering it out loud is what makes it stick. */

const STORIES = [
  { id: 'seed', title: 'How a seed grows', mark: '🌱', area: 'world', ages: [0, 2], scenes: [
    { bg: 'garden', art: [['🌰', 50, 76, 2.4, 'pop']], say: 'This is a tiny seed. We plant it in the soil.' },
    { bg: 'garden', art: [['☁️', 42, 16, 4.5, 'drift'], ['💧', 34, 34, 1.6, 'fall'], ['💧', 48, 30, 1.6, 'fall d2'], ['💧', 60, 36, 1.6, 'fall d3'], ['🌰', 50, 76, 2.4]], say: 'The rain gives the seed a drink of water.' },
    { bg: 'garden', art: [['☀️', 80, 18, 4.5, 'spin'], ['🌰', 50, 76, 2.4, 'wobble']], say: 'The warm sun shines. The seed wakes up!' },
    { bg: 'garden', art: [['☀️', 80, 18, 4], ['🌱', 50, 70, 3.6, 'grow']], say: 'A little sprout pokes up out of the soil.' },
    { bg: 'garden', art: [['☀️', 82, 16, 4], ['🌻', 50, 52, 7.5, 'grow']], say: 'Day by day it grows tall, and opens into a flower!' },
    { bg: 'garden', art: [['🌻', 50, 52, 7.5], ['🐝', 30, 34, 2.6, 'fly']], say: 'Buzz! A bee comes to visit the flower.' },
  ], check: { ask: 'What does a seed need to grow?', choices: [['💧☀️', 'Water and sun', 1], ['🍭', 'Sweets', 0], ['📺', 'Television', 0]] } },
  { id: 'chick', title: 'From egg to chicken', mark: '🐣', area: 'world', ages: [0, 2], scenes: [
    { bg: 'garden', art: [['🐔', 44, 58, 5.5, 'bob'], ['🥚', 64, 74, 2.2]], say: 'A mother hen sits on her egg to keep it warm.' },
    { bg: 'garden', art: [['🥚', 50, 62, 6, 'wobble']], say: 'Wiggle, wiggle! Something is moving inside the egg.' },
    { bg: 'garden', art: [['🐣', 50, 60, 6, 'pop']], say: 'Crack! A baby chick hatches out.' },
    { bg: 'garden', art: [['🐥', 40, 66, 3.8, 'hop'], ['🌾', 70, 66, 3.4, 'sway']], say: 'The little chick eats and grows bigger every day.' },
    { bg: 'garden', art: [['🐔', 50, 58, 6.5, 'pop']], say: 'Now it is a hen. One day she will lay an egg too!' },
  ], check: { ask: 'What hatches out of a hen’s egg?', choices: [['🐣', 'A chick', 1], ['🐶', 'A puppy', 0], ['🍎', 'An apple', 0]] } },
  { id: 'hands', title: 'Washing our hands', mark: '🧼', area: 'body', ages: [0, 1], scenes: [
    { bg: 'home', art: [['✋', 50, 56, 6.5], ['🦠', 36, 44, 1.8, 'wobble'], ['🦠', 62, 60, 1.6, 'wobble d2']], say: 'Germs are tiny. Too tiny to see! Some can make us poorly.' },
    { bg: 'home', art: [['🚰', 50, 28, 5], ['💧', 47, 50, 1.6, 'fall'], ['💧', 53, 54, 1.6, 'fall d2']], say: 'First, wet your hands with water.' },
    { bg: 'home', art: [['🧼', 40, 60, 4.2, 'wobble'], ['🫧', 60, 46, 2.4, 'rise'], ['🫧', 70, 58, 1.8, 'rise d2']], say: 'Rub them with soap until they are all bubbly. Fingers and thumbs too!' },
    { bg: 'home', art: [['🎂', 50, 54, 5, 'bob'], ['🎵', 30, 40, 2.4, 'rise'], ['🎶', 70, 44, 2.4, 'rise d2']], say: 'Scrub while you sing Happy Birthday twice.' },
    { bg: 'home', art: [['✋', 40, 56, 5, 'pop'], ['🤚', 62, 56, 5, 'pop d2'], ['✨', 52, 32, 2.6, 'twinkle']], say: 'Rinse the bubbles away and dry your hands. All clean!' },
  ], check: { ask: 'What helps wash germs away?', choices: [['🧼', 'Soap and water', 1], ['🍫', 'Chocolate', 0], ['🧸', 'A teddy', 0]] } },
  { id: 'kind', title: 'Being a good friend', mark: '💛', area: 'heart', ages: [0, 2], scenes: [
    { bg: 'garden', art: [['😢', 50, 54, 6.5, 'bob'], ['🧱', 26, 72, 2.4], ['🧱', 76, 74, 2.2]], say: 'Oh no. Sam’s tower fell down, and Sam feels sad.' },
    { bg: 'garden', art: [['🤔', 50, 54, 6.5, 'wobble']], say: 'How can we help a friend who feels sad?' },
    { bg: 'garden', art: [['🤗', 36, 54, 5.5, 'pop'], ['🧸', 66, 58, 4.5, 'pop d2']], say: 'We can give a hug, or share a toy.' },
    { bg: 'garden', art: [['💬', 40, 32, 4.5, 'pop'], ['🙂', 60, 60, 5]], say: 'We can say kind words. Are you OK? Let’s build it again together!' },
    { bg: 'garden', art: [['😊', 50, 54, 7, 'pop'], ['💛', 74, 28, 3, 'rise']], say: 'Now Sam feels happy again. Being kind makes everyone feel good!' },
  ], check: { ask: 'Your friend is sad. What could you do?', choices: [['🤗', 'Give a hug', 1], ['😠', 'Shout', 0], ['🙈', 'Hide', 0]] } },
  { id: 'night', title: 'Day and night', mark: '🌍', area: 'world', ages: [1, 2], scenes: [
    { bg: 'space', art: [['☀️', 18, 48, 6.5, 'glow'], ['🌍', 70, 50, 6, 'turn']], say: 'The Earth is a giant ball, and it is always slowly turning.' },
    { bg: 'sky', art: [['☀️', 50, 22, 5, 'glow'], ['🏠', 50, 74, 4], ['🌳', 24, 72, 4], ['🐦', 72, 36, 2.2, 'fly']], say: 'When our side of the Earth faces the Sun, it is daytime.' },
    { bg: 'night', art: [['🌙', 72, 22, 4, 'glow'], ['⭐', 24, 18, 1.8, 'twinkle'], ['⭐', 44, 30, 1.4, 'twinkle d2'], ['🏠', 50, 74, 4], ['🦉', 24, 62, 3]], say: 'When our side turns away from the Sun, it gets dark. It is night time.' },
    { bg: 'space', art: [['☀️', 18, 48, 6.5, 'glow'], ['🌍', 70, 50, 6, 'turn']], say: 'One whole turn takes a day and a night. That is 24 hours!' },
  ], check: { ask: 'Why does it get dark at night?', choices: [['🌍', 'Our side of Earth turns away from the Sun', 1], ['😴', 'The Sun goes to sleep', 0], ['☁️', 'A cloud covers the sky', 0]] } },
  { id: 'water', title: 'Where rain comes from', mark: '🌧️', area: 'world', ages: [1, 2], scenes: [
    { bg: 'sea', art: [['☀️', 80, 18, 4.5, 'glow'], ['🌊', 30, 78, 4, 'bob'], ['🌊', 64, 80, 4, 'bob d2']], say: 'The Sun warms the water in the sea.' },
    { bg: 'sea', art: [['☀️', 80, 18, 4.5], ['💨', 38, 56, 2.6, 'rise'], ['💨', 58, 60, 2.6, 'rise d2'], ['🌊', 46, 82, 4]], say: 'Tiny drops of water float up into the sky. They are too small to see!' },
    { bg: 'sky', art: [['☁️', 34, 26, 5.5, 'drift'], ['☁️', 66, 22, 4.5, 'drift d2']], say: 'High up, the drops join together and make clouds.' },
    { bg: 'sky', art: [['🌧️', 50, 24, 6], ['💧', 40, 52, 1.6, 'fall'], ['💧', 56, 56, 1.6, 'fall d2'], ['💧', 48, 62, 1.6, 'fall d3']], say: 'When the clouds get heavy, the water falls as rain.' },
    { bg: 'garden', art: [['🏞️', 50, 56, 7, 'pop']], say: 'The rain runs into rivers, and rivers run back to the sea. Then it all starts again!' },
  ], check: { ask: 'Where does rain come from?', choices: [['☁️', 'Clouds', 1], ['🌳', 'Trees', 0], ['🏠', 'Houses', 0]] } },
  { id: 'space', title: 'The Sun and the planets', mark: '🪐', area: 'world', ages: [2, 2], scenes: [
    { bg: 'space', art: [['☀️', 50, 50, 8, 'glow']], say: 'The Sun is a star: a giant ball of hot, glowing gas.' },
    { bg: 'space', art: [['☀️', 50, 50, 4.5, 'glow'], ['🌍', 50, 50, 2.2, 'orbit']], say: 'Eight planets travel round and round the Sun. Our Earth is the third one from the Sun.' },
    { bg: 'space', art: [['🪐', 50, 50, 8, 'turn']], say: 'Saturn has beautiful rings, made of ice and rock.' },
    { bg: 'space', art: [['🟠', 50, 50, 9, 'glow'], ['🌍', 82, 30, 1.2]], say: 'Jupiter is the biggest planet. More than a thousand Earths could fit inside it!' },
    { bg: 'space', art: [['🔴', 40, 54, 5], ['🚀', 70, 36, 3, 'fly']], say: 'Mars is called the Red Planet. Robots are exploring it right now.' },
    { bg: 'space', art: [['🌍', 50, 50, 7, 'turn'], ['🌙', 78, 28, 2.6]], say: 'Earth is the only planet we know with plants, animals and people. Let’s look after it!' },
  ], check: { ask: 'Which planet is the biggest?', choices: [['🟠', 'Jupiter', 1], ['🌍', 'Earth', 0], ['🔴', 'Mars', 0]] } },
];

/* ---------- Make, play music, calm down, move -------------------- */

const DRAW_COLORS = ['#21252C', '#E24A3F', '#F2A122', '#FFD43B', '#34A05B', '#2E6BD4', '#8B4FCF', '#F06BA8', '#8A5A2B'];
const STAMPS = ['⭐', '❤️', '🌸', '🐱', '☀️', '🌈', '🦋', '🚗'];
const DRAW_IDEAS = [
  'a fish wearing a hat', 'your family', 'a monster who loves vegetables', 'your dream house', 'a rocket going to the Moon',
  'a rainbow cat', 'your favourite food', 'a tree with a face', 'a robot friend', 'the sea full of fish', 'a dragon having a picnic',
  'what you did today', 'a car that can fly', 'your best friend', 'a garden of giant flowers', 'the weather today',
];

const DICE = {
  who: [['🐉', 'a dragon'], ['🐱', 'a cat'], ['🤖', 'a robot'], ['🦖', 'a dinosaur'], ['🐧', 'a penguin'], ['👩‍🚀', 'an astronaut'],
    ['🧙', 'a wizard'], ['🐻', 'a bear'], ['🦄', 'a unicorn'], ['🐢', 'a turtle'], ['👻', 'a friendly ghost'], ['🐭', 'a mouse']],
  where: [['🏖️', 'at the beach'], ['🌲', 'in the forest'], ['🚀', 'in space'], ['🏫', 'at school'], ['🏰', 'in a castle'],
    ['🌊', 'under the sea'], ['🏔️', 'on a mountain'], ['🎪', 'at the circus'], ['🏙️', 'in a big city'], ['🌋', 'near a volcano']],
  what: [['🎈', 'lost a balloon'], ['🍰', 'found a giant cake'], ['🗝️', 'found a magic key'], ['🌧️', 'got caught in the rain'],
    ['🎁', 'got a surprise present'], ['🐛', 'made a new friend'], ['🎵', 'heard strange music'], ['🥚', 'found a huge egg'],
    ['⭐', 'caught a falling star'], ['🧦', 'lost one sock']],
};

/* [prompt, youngest age, oldest age] */
const WHAT_IFS = [
  ['Name things that are yellow!', 0, 1], ['What can you do with a ball?', 0, 1], ['What sounds does a farm make?', 0, 1],
  ['What would you pack for a picnic?', 0, 2], ['Name animals that can swim!', 0, 1], ['What makes you laugh?', 0, 2],
  ['What if animals could talk? What would they say?', 1, 2], ['What would you take to the Moon?', 1, 2],
  ['How many ways can you use a spoon?', 1, 2], ['What if it rained jelly?', 1, 2], ['What would you do if you were tiny like an ant?', 1, 2],
  ['What could you build with a big cardboard box?', 1, 2], ['Invent a new animal. What can it do?', 1, 2],
  ['Invent a machine that helps at home. What does it do?', 2, 2], ['What would happen if there was no gravity for a day?', 2, 2],
  ['If you ran the school for a day, what would you change?', 2, 2], ['Think of ways we could save water.', 2, 2],
  ['How could you cheer up a friend who is sad?', 1, 2], ['What would a perfect playground have in it?', 1, 2],
];

const NOTES = [261.63, 293.66, 329.63, 349.23, 392, 440, 493.88, 523.25];
const NOTE_NAMES = ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C'];
/* Old songs, long out of copyright, and short — a child finishes one. */
const SONGS = [
  { id: 'buns', title: 'Hot Cross Buns', mark: '🥯', notes: [2, 1, 0, 2, 1, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 1, 0] },
  { id: 'boat', title: 'Row, Row, Row Your Boat', mark: '🚣', notes: [0, 0, 0, 1, 2, 2, 1, 2, 3, 4] },
  { id: 'star', title: 'Twinkle, Twinkle, Little Star', mark: '⭐', notes: [0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0] },
  { id: 'lamb', title: 'Mary Had a Little Lamb', mark: '🐑', notes: [2, 1, 0, 1, 2, 2, 2, 1, 1, 1, 2, 4, 4] },
];

const MOVES = [
  ['🐸', 'Jump like a frog!', 5], ['🙆', 'Touch your toes!', 3], ['🌳', 'Stretch up tall like a tree!', 5],
  ['🍮', 'Wiggle like a jelly!', 5], ['💂', 'March on the spot!', 10], ['🦩', 'Stand on one foot like a flamingo!', 5],
  ['🦋', 'Flap your arms like a butterfly!', 6], ['🌀', 'Spin round slowly, then freeze!', 3],
];

const FEEL_TALK = {
  happy: ['Yay! I love seeing you happy.', 'Tell your grown-up what made you happy today!'],
  sad: ['It’s OK to feel sad. Everybody does sometimes.', 'A cuddle, or talking to a grown-up, can help.'],
  angry: ['Feeling angry is OK. Hurting is not.', 'Let’s take some big slow breaths together.'],
  scared: ['Feeling scared is OK. You are safe.', 'Tell a grown-up what feels scary. They can help.'],
  surprised: ['Wow! Did something surprise you?', 'Tell your grown-up all about it!'],
  sleepy: ['Yawn! Feeling sleepy?', 'Maybe it is time for a rest, or a quiet story.'],
  silly: ['Hee hee! Being silly is fun!', 'Let’s do a silly dance. Wiggle, wiggle!'],
};

/* [what to do, picture, garden bed, youngest age, oldest age] */
const QUESTS = [
  ['Find something red, something blue and something yellow.', '🎨', 'art', 0, 1],
  ['Find 3 soft things. Give them a gentle squeeze!', '🧸', 'world', 0, 1],
  ['Count the shoes by the door.', '👟', 'maths', 0, 1],
  ['Jump like a frog, 5 times!', '🐸', 'body', 0, 1],
  ['Give someone you love a big hug.', '🤗', 'heart', 0, 2],
  ['Find something round, like a circle.', '⚪', 'maths', 0, 1],
  ['Look out of the window. What is the weather like?', '🌦️', 'world', 0, 2],
  ['Sing your favourite song to a grown-up.', '🎤', 'art', 0, 1],
  ['Find the first letter of your name in a book.', '📖', 'words', 0, 1],
  ['Help tidy up 5 toys.', '🧺', 'heart', 0, 1],
  ['Make an animal noise. Can your grown-up guess the animal?', '🐮', 'talk', 0, 1],
  ['Stand on one foot and count to 5.', '🦩', 'body', 0, 1],
  ['Find 5 things that start with the letter S.', '🔤', 'words', 1, 2],
  ['Count the spoons and the forks. Which is more?', '🥄', 'maths', 1, 1],
  ['Find a leaf or a flower. What colour is it?', '🍃', 'world', 1, 2],
  ['Draw a picture for someone and give it to them.', '🖍️', 'art', 1, 2],
  ['Tell your grown-up 3 things you are thankful for.', '💛', 'heart', 1, 2],
  ['Make a pattern with toys: car, block, car, block…', '🧩', 'maths', 1, 1],
  ['Help set the table. How many plates do you need?', '🍽️', 'maths', 1, 2],
  ['Find something that floats in the bath or the sink.', '🛁', 'world', 1, 1],
  ['Tell a story about your favourite toy.', '🧸', 'talk', 1, 1],
  ['Do 10 star jumps!', '⭐', 'body', 1, 2],
  ['Ask someone: what is your favourite animal, and why?', '🗣️', 'talk', 1, 2],
  ['Measure your bed with your hands. How many hands long is it?', '✋', 'maths', 2, 2],
  ['Find 3 things made of wood, 3 of metal and 3 of plastic.', '🪵', 'world', 2, 2],
  ['Write a kind note and hide it for someone to find.', '💌', 'heart', 2, 2],
  ['Make up a dance with 4 moves and teach it to someone.', '💃', 'body', 2, 2],
  ['Find 5 words that rhyme with “day”.', '📚', 'words', 2, 2],
  ['Plan a healthy snack and help to make it.', '🥕', 'world', 2, 2],
  ['Tonight, look for the Moon. What shape is it?', '🌙', 'world', 1, 2],
  ['Ask a grown-up what they played when they were little.', '🎙️', 'talk', 2, 2],
  ['Build the tallest tower you can. Count the blocks.', '🧱', 'maths', 1, 2],
  ['Make music with pots and spoons. Clap a rhythm for someone to copy.', '🥁', 'art', 1, 2],
];

/* ---------- Topics and their activities ------------------------ */

const TOPICS = {
  maths: { title: 'Maths', mark: '🔢', c: '--m2', area: 'maths', hint: 'Count, add, take away, and spot the patterns.' },
  reading: { title: 'Reading', mark: '📖', c: '--m1', area: 'words', hint: 'Sounds, rhymes, spelling and reading.' },
  science: { title: 'Science', mark: '🔬', c: '--m3', area: 'world', hint: 'Find out how the world works.' },
  puzzles: { title: 'Puzzles', mark: '🧩', c: '--m4', area: 'maths', hint: 'Patterns, pairs and thinking games.' },
  stories: { title: 'Stories', mark: '📚', c: '--m5', area: 'world', hint: 'Watch, listen, then answer a question.' },
  create: { title: 'Create', mark: '🎨', c: '--m6', area: 'art', hint: 'Draw, make up stories and dream up ideas.' },
  music: { title: 'Music', mark: '🎵', c: '--m1', area: 'art', hint: 'Play the xylophone, learn a song, copy Pip.' },
  calm: { title: 'Calm & move', mark: '🫧', c: '--m6', area: 'heart', hint: 'Breathe, talk about feelings, and wiggle.' },
};

/* `ages` is [youngest, oldest] as an index into AGES; `dmin`/`dmax`
   clamp the difficulty a generator is asked for. */
const ACTIVITIES = [
  { id: 'count', topic: 'maths', title: 'Counting', mark: '🍎', ages: [0, 1], dmax: 2, make: qCount },
  { id: 'more', topic: 'maths', title: 'More or fewer', mark: '⚖️', ages: [0, 2], make: qMore },
  { id: 'add', topic: 'maths', title: 'Adding', mark: '➕', ages: [1, 2], dmin: 1, make: qAdd },
  { id: 'take', topic: 'maths', title: 'Taking away', mark: '➖', ages: [1, 2], dmin: 1, make: qTake },
  { id: 'missing', topic: 'maths', title: 'Missing numbers', mark: '🔢', ages: [0, 2], make: qMissing },
  { id: 'line', topic: 'maths', title: 'Number line', mark: '📏', ages: [0, 2], type: 'order', make: oNumbers },
  { id: 'clock', topic: 'maths', title: 'Tell the time', mark: '🕒', ages: [1, 2], dmin: 2, make: qClock },
  { id: 'times', topic: 'maths', title: 'Times tables', mark: '✖️', ages: [2, 2], dmin: 3, make: qTimes },
  { id: 'frac', topic: 'maths', title: 'Fractions', mark: '🍕', ages: [2, 2], dmin: 3, make: qFraction },

  { id: 'sounds1', topic: 'reading', title: 'First sounds', mark: '👂', ages: [0, 2], dmax: 2, make: qSound },
  { id: 'rhyme', topic: 'reading', title: 'Rhymes', mark: '🎩', ages: [0, 2], make: qRhyme },
  { id: 'abc', topic: 'reading', title: 'ABC order', mark: '🔠', ages: [0, 2], type: 'order', make: oAbc },
  { id: 'spell', topic: 'reading', title: 'Spell it', mark: '✍️', ages: [1, 2], dmin: 1, type: 'order', make: oSpell },
  { id: 'read', topic: 'reading', title: 'Read and find', mark: '👀', ages: [1, 2], make: qRead },
  { id: 'gap', topic: 'reading', title: 'Missing letter', mark: '🔤', ages: [1, 2], make: qGap },

  { id: 'weather', topic: 'science', title: 'Weather', mark: '☂️', ages: [0, 1], make: qWeather },
  { id: 'homes', topic: 'science', title: 'Animal homes', mark: '🏝️', ages: [0, 2], make: qHome },
  { id: 'float', topic: 'science', title: 'Float or sink', mark: '🛁', ages: [0, 2], make: qFloat },
  { id: 'alive', topic: 'science', title: 'Alive or not', mark: '🌱', ages: [0, 2], make: qAlive },
  { id: 'food', topic: 'science', title: 'Good food', mark: '🥦', ages: [0, 2], make: qFood },
  { id: 'facts', topic: 'science', title: 'Fact finder', mark: '🔭', ages: [1, 2], make: qFacts },

  { id: 'pattern', topic: 'puzzles', title: 'Patterns', mark: '🔁', ages: [0, 2], make: qPattern },
  { id: 'odd', topic: 'puzzles', title: 'Odd one out', mark: '🤔', ages: [0, 2], make: qOdd },
  { id: 'memory', topic: 'puzzles', title: 'Pairs', mark: '🎴', ages: [0, 2], type: 'memory' },
  { id: 'order', topic: 'puzzles', title: 'What comes first?', mark: '🪜', ages: [0, 2], type: 'order', make: oSeq },

  ...STORIES.map((s) => ({ id: `story-${s.id}`, topic: 'stories', title: s.title, mark: s.mark, ages: s.ages, area: s.area, type: 'story', story: s })),

  { id: 'draw', topic: 'create', title: 'Draw', mark: '🖍️', ages: [0, 2], type: 'draw' },
  { id: 'dice', topic: 'create', title: 'Story dice', mark: '🎲', ages: [0, 2], type: 'dice', area: 'talk' },
  { id: 'whatif', topic: 'create', title: 'Big ideas', mark: '💡', ages: [0, 2], type: 'whatif', area: 'talk' },

  { id: 'xylo', topic: 'music', title: 'Xylophone', mark: '🎹', ages: [0, 2], type: 'music', mode: 'free' },
  { id: 'songs', topic: 'music', title: 'Learn a song', mark: '🎼', ages: [0, 2], type: 'music', mode: 'songs' },
  { id: 'echo', topic: 'music', title: 'Copy Pip', mark: '🦜', ages: [0, 2], type: 'music', mode: 'echo' },

  { id: 'breathe', topic: 'calm', title: 'Breathe', mark: '🌸', ages: [0, 2], type: 'breathe' },
  { id: 'feel', topic: 'calm', title: 'How do I feel?', mark: '💗', ages: [0, 2], type: 'feel' },
  { id: 'wiggle', topic: 'calm', title: 'Wiggle', mark: '🤸', ages: [0, 2], type: 'wiggle', area: 'body' },
].map((a) => ({ type: 'quiz', area: TOPICS[a.topic].area, ...a }));

const ACT = Object.fromEntries(ACTIVITIES.map((a) => [a.id, a]));
const fits = (def) => ageIdx() >= def.ages[0] && ageIdx() <= def.ages[1];

/* Where a child of this age starts, nudged up a step after a game
   that was nearly all right first time, and back down after one that
   was mostly guesses — so it stays just hard enough. */
function diffFor(def) {
  const lv = (J.acts[def.id] && J.acts[def.id].lv) || 0;
  return Math.max(def.dmin ?? 0, Math.min(def.dmax ?? 4, age().base + lv));
}

function recordSet(def, q, r) {
  const s = J.acts[def.id] || (J.acts[def.id] = { n: 0, q: 0, r: 0, lv: 0, t: '' });
  s.n += 1;
  s.q += q;
  s.r += r;
  s.t = dayKey();
  if (q) {
    const acc = r / q;
    if (acc >= 0.85) s.lv = Math.min(2, s.lv + 1);
    else if (acc < 0.5) s.lv = Math.max(-1, s.lv - 1);
    if (r === q) J.perfect += 1;
  }
  return s;
}

function accuracy(id) {
  const s = J.acts[id];
  return s && s.q ? s.r / s.q : null;
}

/* ---------- Stickers -------------------------------------------
   Each says what it is for, and the ones not earned yet say how to
   earn them. A sticker is information — "you met every colour" — not
   a slot machine, so there are no random ones. */

const seenAll = (list) => list.every((it) => state.seen.has(it.id));
const seenCount = (list) => list.filter((it) => state.seen.has(it.id)).length;
const setsIn = (topic) => ACTIVITIES.filter((a) => a.topic === topic).reduce((s, a) => s + ((J.acts[a.id] && J.acts[a.id].n) || 0), 0);

const STICKERS = [
  ['star1', '⭐', 'First star', 'Earn your first star.', () => state.stars >= 1],
  ['star50', '🌟', 'Star catcher', 'Earn 50 stars.', () => state.stars >= 50],
  ['star200', '💫', 'Superstar', 'Earn 200 stars.', () => state.stars >= 200],
  ['abc', '🔤', 'Letter explorer', 'Meet all 26 English letters.', () => seenAll(LETTERS_BY_LANG.en)],
  ['count', '🔢', 'Counting champ', 'Meet all 20 numbers.', () => LANG_CODES.some((c) => seenAll(NUMBERS_BY_LANG[c]))],
  ['rainbow', '🌈', 'Rainbow maker', 'Meet every colour.', () => seenAll(colorItems)],
  ['shapes', '🔷', 'Shape spotter', 'Meet every shape.', () => seenAll(shapeItems)],
  ['zoo', '🦁', 'Zoo keeper', 'Meet 20 animals and birds.', () => seenCount([...animalItems, ...birdItems]) >= 20],
  ['langs', '🌍', 'World talker', 'Meet letters in two languages.', () => LANG_CODES.filter((c) => LETTERS_BY_LANG[c].some((it) => state.seen.has(it.id))).length >= 2],
  ['maths', '🧮', 'Maths whizz', 'Finish 5 maths games.', () => setsIn('maths') >= 5],
  ['reader', '📚', 'Word wizard', 'Finish 5 reading games.', () => setsIn('reading') >= 5],
  ['science', '🔬', 'Young scientist', 'Finish 5 science games.', () => setsIn('science') >= 5],
  ['puzzle', '🧩', 'Puzzle master', 'Finish 5 puzzles.', () => setsIn('puzzles') >= 5],
  ['perfect', '🎯', 'Bullseye', 'Get every answer right first time in a game.', () => J.perfect >= 1],
  ['story', '📖', 'Story lover', 'Watch 3 stories.', () => J.stories.length >= 3],
  ['kind', '💛', 'Kind heart', 'Watch “Being a good friend”.', () => J.stories.includes('kind')],
  ['artist', '🎨', 'Artist', 'Put a drawing on the fridge.', () => J.drawings >= 1],
  ['music', '🎵', 'Music maker', 'Play a whole song.', () => J.songs >= 1],
  ['ideas', '💡', 'Big thinker', 'Share 10 ideas.', () => J.ideas >= 10],
  ['calm', '🫧', 'Calm cloud', 'Do the breathing.', () => J.calm >= 1],
  ['wiggle', '🤸', 'Wiggle star', 'Do 3 wiggles.', () => J.wiggles >= 3],
  ['quest', '🧭', 'Explorer', 'Do a real-world quest.', () => J.quests >= 1],
  ['quest10', '🗺️', 'Adventurer', 'Do 10 real-world quests.', () => J.quests >= 10],
  ['adv', '🏆', 'Adventure hero', 'Finish a whole day’s adventure.', () => J.advDone >= 1],
  ['sun3', '☀️', 'Sunny days', 'Play on 3 different days.', () => J.days.length >= 3],
  ['sun10', '🌞', 'Sunshine club', 'Play on 10 different days.', () => J.days.length >= 10],
  ['bloom', '🌻', 'Green fingers', 'Grow a flower in your garden.', () => AREAS.some((a) => stageOf(areaPoints(a.id)) >= 4)],
];

const toastQueue = [];
let toastBusy = false;

/* Quietly at start-up: a board that already earned some before the
   sticker book existed has them waiting in it, and the first sound
   still waits for the first tap. */
function checkStickers({ quiet = false } = {}) {
  let changed = false;
  STICKERS.forEach(([id, e, name, , test]) => {
    if (J.stickers[id]) return;
    let ok = false;
    try { ok = test(); } catch { ok = false; }
    if (!ok) return;
    J.stickers[id] = dayKey();
    changed = true;
    if (!quiet) toastQueue.push([e, name]);
  });
  if (changed) saveJourney();
  if (!quiet) runToasts();
}

function runToasts() {
  if (toastBusy || !toastQueue.length) return;
  toastBusy = true;
  const [e, name, label = 'New sticker!'] = toastQueue.shift();
  const t = mk('button', 'toast', `<span class="toast-emo" aria-hidden="true">${e}</span><span class="toast-text"><small>${label}</small><b>${name}</b></span>`);
  t.setAttribute('aria-live', 'polite');
  document.body.appendChild(t);
  sfx.sticker();
  const done = () => {
    if (t.classList.contains('is-leaving')) return;
    t.classList.add('is-leaving');
    setTimeout(() => { t.remove(); toastBusy = false; runToasts(); }, 320);
  };
  t.addEventListener('click', () => { sfx.pop(); done(); });
  setTimeout(done, 3200);
}

/* Called by addStar: every star is also a day played, and maybe a
   sticker. */
function onStar() {
  touchDay();
  feedEgg();
  checkStickers();
}

/* ---------- The topic screens ----------------------------------- */

function topicSection(topic) {
  const sec = el(`screen-${topic}`);
  if (sec.dataset.built) return sec;
  sec.dataset.built = '1';
  const T = TOPICS[topic];
  const head = mk('div', 'topic-head');
  head.style.setProperty('--c', `var(${T.c})`);
  head.innerHTML = `<span class="topic-mark" aria-hidden="true">${T.mark}</span>
    <span class="topic-text"><span class="topic-title">${T.title}</span><span class="topic-hint">${T.hint}</span></span>
    <span class="age-chip"></span>`;
  const menu = mk('div', 'act-menu');
  menu.setAttribute('role', 'group');
  menu.setAttribute('aria-label', `${T.title} games`);
  const stage = mk('div', 'act-stage');
  sec.append(head, menu, stage);
  menu.addEventListener('click', (e) => {
    const b = e.target.closest('.act-card');
    if (!b) return;
    sfx.pop();
    navigate({ screen: topic, sub: b.dataset.act });
  });
  return sec;
}

function masteryStars(id) {
  const s = J.acts[id];
  if (!s || !s.n) return 0;
  const acc = s.q ? s.r / s.q : 1;
  return acc >= 0.9 && s.n >= 2 ? 3 : acc >= 0.7 ? 2 : 1;
}

function renderTopicMenu(topic) {
  const sec = topicSection(topic);
  sec.querySelector('.age-chip').textContent = `Ages ${age().label}`;
  const list = ACTIVITIES.filter((a) => a.topic === topic && fits(a));
  sec.querySelector('.act-menu').replaceChildren(...list.map((a, i) => {
    const b = mk('button', 'act-card');
    b.dataset.act = a.id;
    b.style.setProperty('--c', `var(${PALETTE[(i + 1) % PALETTE.length]})`);
    b.setAttribute('aria-label', a.title);
    const k = masteryStars(a.id);
    const played = J.acts[a.id] && J.acts[a.id].n;
    b.innerHTML = `<span class="act-mark" aria-hidden="true">${a.mark}</span>
      <span class="menu-label" aria-hidden="true">${a.title}</span>
      <span class="act-stars" aria-hidden="true">${played ? '★'.repeat(k) + '☆'.repeat(3 - k) : '<i>New!</i>'}</span>`;
    return b;
  }));
}

/* ---------- Running an activity --------------------------------- */

function later(run, fn, ms) {
  const id = setTimeout(() => { if (state.act === run && !run.ended) fn(); }, ms);
  run.timers.push(id);
}

/* A story, a breath, a song or a wiggle can run a minute with no
   touch at all, and a dimming screen in the middle of one is the end
   of it. Held only while one of those runs. */
let wakeLock = null;

async function keepAwake(on) {
  try {
    if (on && !wakeLock && 'wakeLock' in navigator && !document.hidden) {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    } else if (!on && wakeLock) {
      const w = wakeLock;
      wakeLock = null;
      await w.release();
    }
  } catch { wakeLock = null; }
}

function stopActivity() {
  keepAwake(false);
  const run = state.act;
  if (!run) return;
  run.timers.forEach(clearTimeout);
  if (run.stop) run.stop();
  state.act = null;
}

/* Between questions, a child is in the middle of something; on the end
   card, a menu or a shelf, they are not. The rest screen and the wiggle
   break wait for the second. */
const activityRunning = () => !!(state.act && !state.act.ended);

function setActivity(topic, id) {
  const sec = topicSection(topic);
  stopActivity();
  sec.classList.toggle('is-menu', !id || !ACT[id]);
  el('board').scrollTop = 0;
  if (!id || !ACT[id]) {
    renderTopicMenu(topic);
    return;
  }
  startActivity(ACT[id], sec.querySelector('.act-stage'));
}

function startActivity(def, stage) {
  stopActivity();
  hush();
  const a = age();
  const run = {
    def, stage, timers: [], stars: 0, round: 0, q: 0, r: 0, ended: false,
    d: diffFor(def), n: a.choices,
    total: def.type === 'order' ? (ageIdx() === 0 ? 3 : 4) : a.rounds,
  };
  state.act = run;
  stage.replaceChildren();
  stage.className = `act-stage act-stage--${def.type}`;
  keepAwake(['story', 'breathe', 'wiggle', 'music'].includes(def.type));
  touchDay();
  ({
    quiz: startQuiz, order: startOrder, memory: startMemory, story: startStory, draw: startDraw,
    dice: startDice, whatif: startWhatIf, music: startMusic, breathe: startBreathe, feel: startFeel, wiggle: startWiggle,
    bubbles: startBubbles, trace: startTrace, jigsaw: startJigsaw, color: startColoring, dots: startDots, speed: startSpeed, reveal: startReveal,
  })[def.type](run);
}

function actDots(run, box) {
  box.replaceChildren(...range(1, run.total).map((i) => mk('span', 'dot' + (i <= run.round ? ' is-done' : ''))));
}

function mindsetLine(q, r) {
  if (!q) return 'You made something wonderful.';
  if (r === q) return 'Every one right first time! Your brain is buzzing!';
  if (r / q >= 0.7) return 'Great thinking! You are getting really good at this.';
  return 'You kept on trying, and that is how brains grow strong!';
}

/* The end of a game, a story, a drawing: the stars, the garden bed it
   watered, the adventure step it ticked, and maybe a sticker. */
function complete(run, o = {}) {
  const def = run.def;
  const before = (J.acts[def.id] && J.acts[def.id].lv) || 0;
  const s = recordSet(def, o.q || 0, o.r || 0);
  for (let i = 0; i < (o.stars || 0); i++) { addStar(); run.stars += 1; }
  grow(def.area, o.pts ?? Math.max(2, (o.r || 0) + 1));
  if (state.advStep != null) {
    const adv = adventure();
    const st = adv.steps[state.advStep];
    if (st && st.kind === 'act' && st.id === def.id) adv.done[state.advStep] = true;
  }
  const onMap = state.mapLevel != null && !o.keep && levelDef(state.mapLevel).id === def.id;
  const level = onMap ? { n: state.mapLevel, stars: finishLevel(state.mapLevel, o) } : null;
  saveJourney();
  checkStickers();
  if (!o.keep) {
    run.ended = true;
    showEnd(run, { ...o, levelUp: s.lv > before, level });
  }
  if (restDue) setTimeout(() => checkLimits(), 2500);
}

function showEnd(run, o) {
  const step = state.advStep != null ? adventure().steps[state.advStep] : null;
  const fromMap = !!o.level;
  const fromAdv = fromMap || !!(step && step.id === run.def.id);
  const title = fromMap ? `Level ${o.level.n + 1} done!` : o.title || pick(['You did it!', 'Brilliant!', 'Amazing!', 'Super work!']);
  const line = o.line || mindsetLine(o.q, o.r);
  const card = mk('div', 'end-card');
  const pip = makePip('cheer');
  card.append(pip, mk('h2', 'end-title', title), mk('p', 'end-line', line));
  if (run.stars) card.append(mk('p', 'end-stars', `+${run.stars} <span aria-hidden="true">★</span><span class="sr-only">stars</span>`));
  if (fromMap) card.append(mk('p', 'end-level', `<span aria-hidden="true">${'★'.repeat(o.level.stars)}${'☆'.repeat(3 - o.level.stars)}</span><span class="sr-only">${o.level.stars} of 3 stars</span>`));
  if (o.levelUp) card.append(mk('p', 'end-chip', '⬆️ Next time it gets a little trickier!'));
  const again = mk('button', fromAdv ? 'soft-btn' : 'big-btn', run.def.type === 'story' ? 'Watch again' : 'Play again');
  const back = mk('button', fromAdv ? 'big-btn' : 'soft-btn', fromMap ? 'Back to the map ➜' : fromAdv ? 'Back to my adventure ➜' : 'Choose another');
  again.addEventListener('click', () => { sfx.pop(); startActivity(run.def, run.stage); });
  back.addEventListener('click', () => { sfx.pop(); goBack(); });
  card.append(...(fromAdv ? [back, again] : [again, back]));
  run.stage.replaceChildren(card);
  el('board').scrollTop = 0;
  keepAwake(false);
  party(pip);
  sfx.cheer();
  /* The title is the news ("Brilliant ears!"); the line is there to read. */
  speak(title);
}

/* ---------- Quiz: one question, a few big answers ---------------- */

function choiceTiles(choices) {
  const shades = shuffled(PALETTE);
  return choices.map((c, i) => {
    const b = mk('button', `magnet act-choice${c.cls ? ` ${c.cls}` : ''}`, c.html);
    b.style.setProperty('--c', `var(${shades[i % shades.length]})`);
    b.style.setProperty('--tilt', '0deg');
    b.setAttribute('aria-label', c.label);
    b.choice = c;
    return b;
  });
}

function quizUi(run) {
  const ui = {
    top: mk('div', 'act-top'),
    pip: makePip(),
    dots: mk('div', 'dots'),
    ask: mk('h2', 'ask act-ask'),
    rep: mk('button', 'repeat-btn', '<span aria-hidden="true">🔊</span> Say it again'),
    show: mk('div', 'act-show'),
    box: mk('div', 'act-choices'),
    explain: mk('p', 'act-explain'),
  };
  ui.explain.setAttribute('aria-live', 'polite');
  ui.top.append(ui.pip, ui.dots);
  ui.rep.addEventListener('click', () => { if (run.cur) speak(run.cur.say || run.cur.ask); });
  return ui;
}

/* Pip watches every answer. A right one: a jump and an open smile, and
   after three in a row a little flame. A wrong one: an "oops" face —
   surprised, never sad — and, the first time, a kind word. */
const OOPS = ['Oops! Try another one.', 'Nearly! Have another go.', 'Good try! Look again.', 'Hmm, not that one. Try again!'];

function pipRight(run, firstTry) {
  pipMood(run.ui.pip, 'cheer', 1000);
  run.combo = firstTry ? (run.combo || 0) + 1 : 0;
  if (![3, 5, 8].includes(run.combo)) return;
  const chip = mk('span', 'combo', `🔥 ${run.combo} in a row!`);
  run.ui.top.append(chip);
  setTimeout(() => chip.remove(), 1700);
}

function pipOops(run) {
  pipMood(run.ui.pip, 'oops', 1100);
  run.combo = 0;
  /* Said once a game. After that the soft boop, the wiggle and Pip's
     face say "try again" without a word. */
  if (run.wrong === 1 && !run.oopsSaid) {
    run.oopsSaid = true;
    speak(OOPS[rnd(OOPS.length)]);
  }
}

/* An instruction is said when it is new. "Which number is bigger?" five
   times over is noise; the 🔊 button is there for another listen. */
function askAloud(run, line) {
  if (line !== run.lastAsk) speak(line);
  run.lastAsk = line;
}

function startQuiz(run) {
  const ui = quizUi(run);
  run.ui = ui;
  run.stage.append(ui.top, ui.ask, ui.rep, ui.show, ui.box, ui.explain);
  ui.box.addEventListener('click', (e) => onQuizTap(run, e.target.closest('.act-choice')));
  nextQuestion(run);
}

function nextQuestion(run) {
  if (state.act !== run) return;
  if (run.round >= run.total) { complete(run, { q: run.q, r: run.r }); return; }
  const q = run.def.make(run.d, run.n);
  const { ui } = run;
  run.cur = q;
  run.wrong = 0;
  run.locked = false;
  actDots(run, ui.dots);
  ui.ask.textContent = q.ask;
  ui.show.innerHTML = q.show || '';
  ui.show.classList.toggle('is-empty', !q.show);
  ui.explain.textContent = '';
  ui.box.className = `act-choices n${q.choices.length}${q.text ? ' act-choices--text' : ''}`;
  ui.box.replaceChildren(...choiceTiles(q.choices));
  askAloud(run, q.say || q.ask);
}

/* "Yaaay!" is on the screen and in the chime; it is not said. The
   explanation is said only when the child needed another go — that is
   when hearing it teaches something. Right first time, it stays on the
   screen to read. */
function cheerThen(run, q) {
  if (q.explain && run.wrong) later(run, () => speak(q.explainSay || q.explain), 450);
}

/* A right answer, a wrong one, and a stuck one. Wrong costs nothing;
   twice wrong and Pip helps; and the answer glows before a child can
   get upset — the count still records that it wasn't first time, for
   the grown-up's report and for picking the next game's level. */
function onQuizTap(run, b) {
  if (!b || run.locked || state.act !== run) return;
  const q = run.cur;
  if (b.choice.ok) {
    run.locked = true;
    b.classList.add('is-right');
    sfx.right();
    addStar();
    run.stars += 1;
    run.q += 1;
    if (!run.wrong) run.r += 1;
    run.round += 1;
    actDots(run, run.ui.dots);
    run.ui.explain.textContent = q.explain || '';
    pipRight(run, !run.wrong);
    party(b);
    cheerThen(run, q);
    later(run, () => nextQuestion(run), 2400 + (q.explain ? q.explain.length * 60 : 0));
    return;
  }
  run.wrong += 1;
  wiggle(b);
  sfx.wrong();
  pipOops(run);
  if (run.wrong === 2) {
    if (q.countAlong) countAlong(run);
    else speak(q.hint || 'Have another look!');
  }
  if (run.wrong >= (ageIdx() === 2 ? 3 : 2)) {
    [...run.ui.box.children].forEach((x) => x.classList.toggle('is-hint', !!x.choice.ok));
  }
}

function countAlong(run) {
  const items = [...run.ui.show.querySelectorAll('.obj:not(.is-gone)')];
  speak(run.cur.hint, { rate: 0.7 });
  items.forEach((o, i) => later(run, () => o.classList.add('is-counted'), 900 + i * 520));
}

/* ---------- Order: tap them in the right order ------------------- */

function startOrder(run) {
  const ui = quizUi(run);
  ui.slots = mk('div', 'slots');
  ui.pool = mk('div', 'pool');
  run.ui = ui;
  run.stage.append(ui.top, ui.ask, ui.rep, ui.show, ui.slots, ui.pool, ui.explain);
  ui.pool.addEventListener('click', (e) => onOrderTap(run, e.target.closest('.act-tile')));
  nextOrder(run);
}

function nextOrder(run) {
  if (state.act !== run) return;
  if (run.round >= run.total) { complete(run, { q: run.q, r: run.r }); return; }
  const q = run.def.make(run.d, run.n);
  const { ui } = run;
  run.cur = q;
  run.pos = 0;
  run.wrong = 0;
  run.locked = false;
  actDots(run, ui.dots);
  ui.ask.textContent = q.ask;
  ui.show.innerHTML = q.show || '';
  ui.show.classList.toggle('is-empty', !q.show);
  ui.explain.textContent = '';
  const cls = q.letters ? ' is-letters' : '';
  ui.slots.className = `slots${cls}`;
  ui.pool.className = `pool${cls}`;
  ui.slots.replaceChildren(...q.answer.map(() => mk('span', 'slot')));
  let tiles = shuffled(q.tiles);
  /* A shuffle that comes out already in order is no question. */
  if (tiles.length > 1 && tiles.every((t, i) => t.value === q.answer[i])) tiles = [...tiles.slice(1), tiles[0]];
  ui.pool.replaceChildren(...tiles.map((t, i) => {
    const b = mk('button', 'magnet act-tile', t.html);
    b.tile = t;
    b.style.setProperty('--c', `var(${PALETTE[i % PALETTE.length]})`);
    b.style.setProperty('--tilt', `${((i % 3) - 1) * 3}deg`);
    b.setAttribute('aria-label', t.label);
    return b;
  }));
  askAloud(run, q.say || q.ask);
}

function onOrderTap(run, b) {
  if (!b || b.disabled || run.locked || state.act !== run) return;
  const q = run.cur;
  if (b.tile.value === q.answer[run.pos]) {
    const slot = run.ui.slots.children[run.pos];
    slot.innerHTML = b.tile.html;
    slot.style.setProperty('--c', b.style.getPropertyValue('--c'));
    slot.classList.add('is-filled');
    b.disabled = true;
    b.classList.add('is-used');
    run.ui.pool.querySelectorAll('.is-hint').forEach((x) => x.classList.remove('is-hint'));
    sfx.place(run.pos);
    buzz(BUZZ.step);
    if (q.speakEach) speak(b.tile.label, { rate: 0.9 });
    run.pos += 1;
    if (run.pos < q.answer.length) return;
    run.locked = true;
    run.q += 1;
    if (!run.wrong) run.r += 1;
    run.round += 1;
    addStar();
    run.stars += 1;
    actDots(run, run.ui.dots);
    run.ui.explain.textContent = q.explain || '';
    pipRight(run, !run.wrong);
    later(run, () => { sfx.right(); party(run.ui.slots); cheerThen(run, q); }, 450);
    later(run, () => nextOrder(run), 2900 + (q.explain ? q.explain.length * 55 : 0));
    return;
  }
  run.wrong += 1;
  wiggle(b);
  sfx.wrong();
  pipOops(run);
  if (run.wrong >= 2) {
    const want = [...run.ui.pool.children].find((x) => !x.disabled && x.tile.value === q.answer[run.pos]);
    if (want) want.classList.add('is-hint');
  }
}

/* ---------- Pairs ------------------------------------------------ */

function memoryPairs(d) {
  const n = [3, 4, 6, 6, 8][d];
  if (d <= 1) {
    return sample(['🐶', '🐱', '🐸', '🦁', '🐵', '🐷', '🐮', '🐰', '🐻', '🐼', '🦊', '🐯'], n)
      .map((e) => ({ key: e, a: `<span class="emo">${e}</span>`, b: `<span class="emo">${e}</span>`, say: '' }));
  }
  if (d === 2) {
    return sample('ABDEFGHMNQRT'.split(''), n)
      .map((c) => ({ key: c, a: `<b class="letter">${c}</b>`, b: `<b class="letter">${c.toLowerCase()}</b>`, say: c }));
  }
  if (d === 3) {
    return sample(wordsOfLength(3, 4), n)
      .map((x) => ({ key: x.w, a: `<span class="emo">${x.e}</span>`, b: `<span class="txt">${x.w}</span>`, say: x.w }));
  }
  const seen = new Set();
  const out = [];
  while (out.length < n) {
    const a = 2 + rnd(8);
    const b = 2 + rnd(8);
    if (seen.has(a * b)) continue;
    seen.add(a * b);
    out.push({ key: String(a * b), a: `<span class="txt">${a} × ${b}</span>`, b: `<b class="num">${a * b}</b>`, say: `${a} times ${b} is ${a * b}` });
  }
  return out;
}

function startMemory(run) {
  const pairs = memoryPairs(run.d);
  const ask = run.d <= 1 ? 'Find the pairs!' : run.d === 2 ? 'Match each big letter to its small letter.'
    : run.d === 3 ? 'Match each picture to its word.' : 'Match each sum to its answer.';
  const head = mk('h2', 'ask act-ask', ask);
  const grid = mk('div', `memory memory--${pairs.length * 2}`);
  const cards = shuffled(pairs.flatMap((p) => [{ key: p.key, html: p.a, say: p.say }, { key: p.key, html: p.b, say: p.say }]));
  const shades = shuffled(PALETTE);
  grid.replaceChildren(...cards.map((c, i) => {
    const b = mk('button', 'mem-card', `<span class="mem-in"><span class="mem-back" aria-hidden="true">★</span><span class="mem-front">${c.html}</span></span>`);
    b.card = c;
    b.style.setProperty('--c', `var(${shades[i % shades.length]})`);
    b.setAttribute('aria-label', 'Hidden card');
    return b;
  }));
  run.stage.append(head, grid);
  let open = [];
  let found = 0;
  let misses = 0;
  let locked = false;
  /* The youngest get a peek at everything first. */
  if (run.d <= 1) {
    locked = true;
    grid.classList.add('is-peek');
    later(run, () => { grid.classList.remove('is-peek'); locked = false; }, 2200);
  }
  speak(ask);
  grid.addEventListener('click', (e) => {
    const b = e.target.closest('.mem-card');
    if (!b || locked || state.act !== run || b.classList.contains('is-open')) return;
    b.classList.add('is-open');
    b.setAttribute('aria-label', b.card.say || b.querySelector('.mem-front').textContent);
    sfx.flip();
    open.push(b);
    if (open.length < 2) return;
    const [x, y] = open;
    open = [];
    if (x.card.key === y.card.key) {
      x.classList.add('is-matched');
      y.classList.add('is-matched');
      found += 1;
      sfx.right();
      if (x.card.say) speak(x.card.say);
      if (found === pairs.length) {
        later(run, () => complete(run, { q: pairs.length, r: Math.max(0, pairs.length - misses), stars: 3, title: 'All the pairs!' }), 900);
      }
      return;
    }
    misses += 1;
    locked = true;
    later(run, () => {
      [x, y].forEach((c) => { c.classList.remove('is-open'); c.setAttribute('aria-label', 'Hidden card'); });
      locked = false;
    }, 950);
  });
}

/* ---------- Stories ---------------------------------------------- */

function sceneHtml(sc) {
  return sc.art.map(([e, x, y, size = 3, anim = '']) => {
    const cls = anim.split(' ').filter(Boolean).map((a) => `a-${a}`).join(' ');
    return `<span class="sp ${cls}" style="left:${x}%;top:${y}%;font-size:${size}em">${e}</span>`;
  }).join('');
}

function startStory(run) {
  const s = run.def.story;
  let i = 0;
  const title = mk('h2', 'ask act-ask', s.title);
  const scene = mk('button', 'scene');
  scene.setAttribute('aria-label', 'Hear this page again');
  const cap = mk('p', 'story-cap');
  cap.setAttribute('aria-live', 'polite');
  const dots = mk('div', 'dots');
  const nav = mk('div', 'story-nav');
  const prev = mk('button', 'soft-btn story-prev', '<span aria-hidden="true">◀</span><span class="sr-only">Back a page</span>');
  const next = mk('button', 'big-btn story-next', 'Next ▶');
  nav.append(prev, next);
  run.stage.append(title, scene, cap, dots, nav);

  const show = () => {
    const sc = s.scenes[i];
    scene.className = `scene scene--${sc.bg || 'sky'}`;
    scene.innerHTML = sceneHtml(sc);
    cap.textContent = sc.say;
    dots.replaceChildren(...s.scenes.map((_, k) => mk('span', 'dot' + (k <= i ? ' is-done' : ''))));
    prev.disabled = i === 0;
    next.textContent = i === s.scenes.length - 1 ? 'Question time ▶' : 'Next ▶';
    speak(sc.say, { rate: 0.86 });
  };
  scene.addEventListener('click', () => speak(s.scenes[i].say, { rate: 0.86 }));
  prev.addEventListener('click', () => { if (i > 0) { sfx.pop(); i -= 1; show(); } });
  next.addEventListener('click', () => {
    sfx.pop();
    if (i < s.scenes.length - 1) { i += 1; show(); return; }
    storyQuestion(run);
  });
  show();
}

function storyQuestion(run) {
  const s = run.def.story;
  const c = s.check;
  const ask = mk('h2', 'ask act-ask', c.ask);
  const rep = mk('button', 'repeat-btn', '<span aria-hidden="true">🔊</span> Say it again');
  const box = mk('div', `act-choices n${c.choices.length} act-choices--story`);
  box.replaceChildren(...choiceTiles(shuffled(c.choices).map(([e, label, ok]) => ({
    html: `<span class="emo">${e}</span><span class="cap">${label}</span>`, label, ok: !!ok,
  }))));
  run.stage.replaceChildren(ask, rep, box);
  rep.addEventListener('click', () => speak(c.ask));
  speak(c.ask);
  let wrong = 0;
  box.addEventListener('click', (e) => {
    const b = e.target.closest('.act-choice');
    if (!b || state.act !== run || box.dataset.done) return;
    if (!b.choice.ok) {
      wrong += 1;
      wiggle(b);
      sfx.wrong();
      if (wrong >= 2) [...box.children].forEach((x) => x.classList.toggle('is-hint', !!x.choice.ok));
      return;
    }
    box.dataset.done = '1';
    b.classList.add('is-right');
    sfx.right();
    party(b);
    if (!J.stories.includes(s.id)) J.stories.push(s.id);
    later(run, () => complete(run, { q: 1, r: wrong ? 0 : 1, stars: 3, pts: 4, line: `Now you know about ${s.title.toLowerCase()}!` }), 1100);
  });
}

/* ---------- Draw ------------------------------------------------- */

function loadDrawings() {
  try {
    const list = JSON.parse(localStorage.getItem(DRAWINGS_KEY) || '[]');
    return Array.isArray(list) ? list.filter((x) => typeof x === 'string' && x.startsWith('data:image/')) : [];
  } catch { return []; }
}

/* Newest first, eight at most, and a full storage drops the oldest
   rather than the new one. */
function saveDrawing(url) {
  let list = [url, ...loadDrawings()].slice(0, 8);
  while (list.length) {
    try { localStorage.setItem(DRAWINGS_KEY, JSON.stringify(list)); return true; } catch { list = list.slice(0, -1); }
  }
  return false;
}

function startDraw(run) {
  const idea = mk('div', 'draw-idea');
  const ideaText = mk('button', 'draw-idea-text');
  const ideaNew = mk('button', 'shuffle-btn', '<span aria-hidden="true">🔀</span>');
  ideaNew.setAttribute('aria-label', 'Another idea');
  idea.append(ideaText, ideaNew);
  const setIdea = () => {
    const t = pick(DRAW_IDEAS);
    ideaText.innerHTML = `<span aria-hidden="true">💡</span> Draw ${t}`;
    ideaText.dataset.say = `How about drawing ${t}?`;
  };
  setIdea();
  ideaText.addEventListener('click', () => speak(ideaText.dataset.say));
  ideaNew.addEventListener('click', () => { sfx.pop(); setIdea(); speak(ideaText.dataset.say); });

  const wrap = mk('div', 'draw-wrap');
  const cv = mk('canvas', 'draw-canvas');
  cv.setAttribute('aria-label', 'Drawing paper');
  wrap.append(cv);
  const tools = mk('div', 'draw-tools');
  const stamps = mk('div', 'draw-stamps is-hidden');
  const fridge = mk('div', 'fridge');
  const save = mk('button', 'big-btn draw-save', 'Put it on the fridge ✓');
  run.stage.append(idea, wrap, tools, stamps, save, fridge);

  const w = Math.max(240, wrap.clientWidth || 320);
  const hgt = Math.round(Math.max(200, Math.min(w * 0.72, window.innerHeight * 0.5)));
  const k = Math.min(2, window.devicePixelRatio || 1);
  cv.width = Math.round(w * k);
  cv.height = Math.round(hgt * k);
  cv.style.aspectRatio = `${w} / ${hgt}`;
  const g = cv.getContext('2d');
  const blank = () => { g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); };
  blank();

  let color = DRAW_COLORS[1];
  let tool = 'pen';
  let stamp = STAMPS[0];
  let thick = false;
  let hue = 0;
  let undo = [];
  let drawing = false;
  let last = null;
  let dirty = false;

  const keep = () => {
    undo.push(g.getImageData(0, 0, cv.width, cv.height));
    if (undo.length > 6) undo = undo.slice(-6);
  };
  const btn = (html, label, fn, cls = '') => {
    const b = mk('button', `tool ${cls}`, html);
    b.setAttribute('aria-label', label);
    b.addEventListener('click', () => { sfx.pop(); fn(b); });
    return b;
  };
  const pickTool = (b, name) => {
    tool = name;
    stamps.classList.toggle('is-hidden', name !== 'stamp');
    tools.querySelectorAll('.tool.is-on').forEach((x) => x.classList.remove('is-on'));
    b.classList.add('is-on');
  };
  DRAW_COLORS.forEach((c, i) => {
    const b = btn('', `Colour ${i + 1}`, (me) => { color = c; pickTool(me, 'pen'); }, 'tool--color');
    b.style.setProperty('--sw', c);
    if (i === 1) b.classList.add('is-on');
    tools.append(b);
  });
  tools.append(
    btn('<span aria-hidden="true">🌈</span>', 'Rainbow brush', (me) => pickTool(me, 'rainbow')),
    btn('<span aria-hidden="true">⭐</span>', 'Stickers', (me) => pickTool(me, 'stamp')),
    btn('<span aria-hidden="true">🧽</span>', 'Rubber', (me) => pickTool(me, 'eraser')),
    btn('<span class="size-dot" aria-hidden="true"></span>', 'Thick or thin', (me) => { thick = !thick; me.classList.toggle('is-thick', thick); }, 'tool--size'),
    btn('<span aria-hidden="true">↩️</span>', 'Undo', () => { const im = undo.pop(); if (im) g.putImageData(im, 0, 0); }),
    btn('<span aria-hidden="true">🗑️</span>', 'Start again', () => { keep(); blank(); dirty = false; }),
  );
  stamps.replaceChildren(...STAMPS.map((s) => btn(s, `Sticker ${s}`, (me) => {
    stamp = s;
    stamps.querySelectorAll('.is-on').forEach((x) => x.classList.remove('is-on'));
    me.classList.add('is-on');
  }, 'tool--stamp')));
  stamps.firstChild.classList.add('is-on');

  const at = (e) => {
    const r = cv.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * cv.width) / r.width, y: ((e.clientY - r.top) * cv.height) / r.height, s: cv.width / r.width };
  };
  const stroke = (a, b) => {
    g.lineCap = 'round';
    g.lineJoin = 'round';
    g.lineWidth = (thick ? 16 : 7) * a.s * (tool === 'eraser' ? 2.2 : 1);
    if (tool === 'rainbow') hue = (hue + 7) % 360;
    g.strokeStyle = tool === 'eraser' ? '#fff' : tool === 'rainbow' ? `hsl(${hue} 85% 55%)` : color;
    g.beginPath();
    g.moveTo(a.x, a.y);
    g.lineTo(b.x + 0.01, b.y);
    g.stroke();
  };
  const emojiFont = getComputedStyle(document.documentElement).getPropertyValue('--font-emoji').trim() || 'sans-serif';
  cv.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    keep();
    dirty = true;
    const p = at(e);
    if (tool === 'stamp') {
      g.font = `${Math.round((thick ? 70 : 48) * p.s)}px ${emojiFont}`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(stamp, p.x, p.y);
      sfx.place(rnd(5));
      return;
    }
    try { cv.setPointerCapture(e.pointerId); } catch { /* fine without */ }
    drawing = true;
    last = p;
    stroke(p, p);
  });
  cv.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    const p = at(e);
    stroke(last, p);
    last = p;
  });
  ['pointerup', 'pointercancel'].forEach((t) => cv.addEventListener(t, () => { drawing = false; }));

  const renderFridge = () => {
    const list = loadDrawings();
    fridge.replaceChildren(...(list.length ? [mk('p', 'fridge-title', 'On the fridge')] : []), ...list.map((url, i) => {
      const b = mk('button', 'fridge-pic');
      b.style.setProperty('--tilt', `${((i % 3) - 1) * 4}deg`);
      b.setAttribute('aria-label', `Drawing ${i + 1}: draw on it again`);
      const img = new Image();
      img.alt = '';
      img.src = url;
      b.append(img);
      b.addEventListener('click', () => {
        sfx.pop();
        keep();
        const im = new Image();
        im.onload = () => { g.drawImage(im, 0, 0, cv.width, cv.height); dirty = true; };
        im.src = url;
      });
      return b;
    }));
  };
  renderFridge();

  save.addEventListener('click', () => {
    if (!dirty) { speak('Draw something first!'); wiggle(save); return; }
    const t = document.createElement('canvas');
    t.width = 480;
    t.height = Math.round((480 * cv.height) / cv.width);
    t.getContext('2d').drawImage(cv, 0, 0, t.width, t.height);
    saveDrawing(t.toDataURL('image/jpeg', 0.72));
    J.drawings += 1;
    dirty = false;
    renderFridge();
    party(save);
    sfx.cheer();
    speak('Wow! Your picture is on the fridge!');
    /* No stars for a drawing: see "Making things earns no stars" in
       the design notes. The fridge is the reward. */
    complete(run, { pts: 4, keep: true });
  });
}

/* ---------- Story dice -------------------------------------------- */

function startDice(run) {
  const ask = mk('h2', 'ask act-ask', 'Roll the dice, then tell the story!');
  const reels = mk('div', 'reels');
  const keys = ['who', 'where', 'what'];
  const caps = { who: 'Who?', where: 'Where?', what: 'What happened?' };
  const cells = keys.map((k) => {
    const c = mk('div', 'reel', `<span class="emo">❔</span><span class="cap">${caps[k]}</span>`);
    reels.append(c);
    return c;
  });
  const tale = mk('p', 'tale');
  tale.setAttribute('aria-live', 'polite');
  const roll = mk('button', 'big-btn', 'Roll 🎲');
  const told = mk('button', 'soft-btn is-hidden', 'We told the story! ✓');
  run.stage.append(ask, reels, roll, tale, told);
  speak('Roll the dice, then tell the story!');
  let spin = null;
  run.stop = () => clearInterval(spin);
  roll.addEventListener('click', () => {
    if (spin) return;
    sfx.pop();
    told.classList.add('is-hidden');
    tale.textContent = '';
    const got = keys.map((k) => pick(DICE[k]));
    let stopped = 0;
    spin = setInterval(() => {
      cells.forEach((c, i) => { if (i >= stopped) c.querySelector('.emo').textContent = pick(DICE[keys[i]])[0]; });
    }, 90);
    keys.forEach((k, i) => later(run, () => {
      stopped = i + 1;
      cells[i].querySelector('.emo').textContent = got[i][0];
      cells[i].querySelector('.cap').textContent = got[i][1];
      cells[i].classList.remove('is-land');
      void cells[i].offsetWidth;
      cells[i].classList.add('is-land');
      sfx.place(i * 2);
      if (i < 2) return;
      clearInterval(spin);
      spin = null;
      const line = `Once upon a time, ${got[0][1]} ${got[1][1]} ${got[2][1]}. What happened next?`;
      tale.textContent = line;
      told.classList.remove('is-hidden');
      speak(line, { rate: 0.85 });
    }, 900 + i * 550));
  });
  told.addEventListener('click', () => {
    sfx.pop();
    J.ideas += 1;
    complete(run, { pts: 4, title: 'What a story!', line: 'You are a real storyteller.' });
  });
}

/* ---------- Big ideas ---------------------------------------------- */

const IDEA_CHEERS = ['Ooh, good one!', 'Keep going!', 'Wow!', 'What a great idea!', 'Another one?', 'Your brain is on fire!'];

function startWhatIf(run) {
  const a = ageIdx();
  const pool = WHAT_IFS.filter(([, lo, hi]) => a >= lo && a <= hi);
  let prompt = pick(pool)[0];
  const pip = makePip();
  const card = mk('button', 'idea-card');
  const bulbs = mk('div', 'bulbs');
  bulbs.setAttribute('aria-live', 'polite');
  const note = mk('p', 'screen-hint', 'Say your ideas out loud. A grown-up taps 💡 for each one.');
  const add = mk('button', 'big-btn idea-add', '💡 That’s an idea!');
  const row = mk('div', 'idea-row');
  const other = mk('button', 'soft-btn', 'Another question 🔀');
  const done = mk('button', 'soft-btn', 'Finish ✓');
  row.append(other, done);
  run.stage.append(pip, card, bulbs, note, add, row);
  let count = 0;
  const draw = () => {
    card.innerHTML = `<span class="emo" aria-hidden="true">💭</span><span>${prompt}</span>`;
    bulbs.replaceChildren(...range(1, 10).map((i) => mk('span', 'bulb' + (i <= count ? ' is-lit' : ''), '💡')));
    bulbs.setAttribute('aria-label', `${count} ideas`);
  };
  draw();
  speak(prompt);
  card.addEventListener('click', () => speak(prompt));
  add.addEventListener('click', () => {
    count += 1;
    sfx.place(Math.min(count, 10));
    draw();
    pipMood(pip, 'happy', 900);
    if (count % 2 === 1 || count === 10) speak(IDEA_CHEERS[(count - 1) % IDEA_CHEERS.length]);
    if (count === 3) party(add);
  });
  other.addEventListener('click', () => {
    sfx.pop();
    prompt = pick(pool.filter(([p]) => p !== prompt))[0];
    draw();
    speak(prompt);
  });
  done.addEventListener('click', () => {
    if (!count) { speak('Tell me one idea first!'); wiggle(add); return; }
    sfx.pop();
    J.ideas += count;
    complete(run, { pts: count + 1, title: `${count} big idea${count === 1 ? '' : 's'}!`, line: 'Thinking up ideas makes your imagination grow.' });
  });
}

/* ---------- Music ------------------------------------------------- */

function xylophone(onHit) {
  const x = mk('div', 'xylo');
  x.setAttribute('role', 'group');
  x.setAttribute('aria-label', 'Xylophone');
  NOTES.forEach((f, i) => {
    const b = mk('button', 'bar', `<span>${NOTE_NAMES[i]}</span>`);
    b.style.setProperty('--i', i);
    b.setAttribute('aria-label', `Note ${NOTE_NAMES[i]}`);
    b.dataset.i = i;
    x.append(b);
  });
  /* Struck on the press, not the release: a bar that sounds a moment
     after the finger lands feels broken. */
  x.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('.bar');
    if (!b) return;
    e.preventDefault();
    hitBar(x, +b.dataset.i);
    onHit(+b.dataset.i);
  });
  /* A keyboard's Enter arrives as a click with no press before it. */
  x.addEventListener('click', (e) => {
    const b = e.target.closest('.bar');
    if (!b || e.detail) return;
    hitBar(x, +b.dataset.i);
    onHit(+b.dataset.i);
  });
  return x;
}

function hitBar(x, i) {
  bell(NOTES[i]);
  const b = x.children[i];
  b.classList.remove('is-hit');
  void b.offsetWidth;
  b.classList.add('is-hit');
}

function playTune(run, x, notes, gap, then) {
  notes.forEach((n, i) => later(run, () => hitBar(x, n), i * gap));
  if (then) later(run, then, notes.length * gap + 300);
}

function startMusic(run) {
  const mode = run.def.mode;
  const ask = mk('h2', 'ask act-ask');
  let onNote = () => {};
  const x = xylophone((i) => onNote(i));
  const below = mk('div', 'music-below');
  run.stage.append(ask, x, below);

  if (mode === 'free') {
    ask.textContent = 'Play anything you like!';
    let taps = 0;
    const done = mk('button', 'soft-btn is-hidden', 'I made music! ✓');
    below.append(mk('p', 'screen-hint', 'Try C, E, G — then G, E, C.'), done);
    onNote = () => { taps += 1; if (taps === 12) done.classList.remove('is-hidden'); };
    done.addEventListener('click', () => { sfx.pop(); complete(run, { pts: 3, title: 'Lovely music!', line: 'You are a real musician.' }); });
    return;
  }

  if (mode === 'songs') {
    ask.textContent = 'Pick a song to learn.';
    const learn = (s) => {
      let pos = 0;
      ask.textContent = s.title;
      const prog = mk('div', 'dots song-prog');
      const tip = mk('p', 'screen-hint', 'Tap the bar that is glowing.');
      below.replaceChildren(prog, tip);
      const mark = () => {
        [...x.children].forEach((b, i) => b.classList.toggle('is-next', pos < s.notes.length && i === s.notes[pos]));
        prog.replaceChildren(...s.notes.map((_, i) => mk('span', 'dot' + (i < pos ? ' is-done' : ''))));
      };
      onNote = (i) => {
        if (pos >= s.notes.length || i !== s.notes[pos]) return;
        pos += 1;
        mark();
        if (pos < s.notes.length) return;
        onNote = () => {};
        tip.textContent = 'Listen to your song!';
        speak('You played it! Listen to your song!', { then: () => playTune(run, x, s.notes, 420, () => {
          J.songs += 1;
          complete(run, { stars: 3, pts: 4, title: 'You played a song!', line: `You played ${s.title}.` });
        }) });
      };
      speak(`Let's play ${s.title}. Tap the bar that is glowing.`);
      mark();
    };
    const chips = mk('div', 'song-list');
    SONGS.forEach((s) => {
      const b = mk('button', 'song-chip', `<span class="emo" aria-hidden="true">${s.mark}</span>${s.title}`);
      b.addEventListener('click', () => { sfx.pop(); learn(s); });
      chips.append(b);
    });
    below.append(chips);
    speak('Pick a song to learn.');
    return;
  }

  /* Copy Pip: listen, then play it back — a tune held in the head is a
     memory game that happens to be music. */
  let len = ageIdx() === 0 ? 2 : 3;
  let tune = [];
  let pos = 0;
  let rounds = 0;
  let listening = false;
  const prog = mk('div', 'dots');
  const again = mk('button', 'soft-btn', '🔊 Play it again');
  below.append(prog, again);
  const dots = () => prog.replaceChildren(...range(1, 5).map((i) => mk('span', 'dot' + (i <= rounds ? ' is-done' : ''))));
  const play = () => {
    listening = false;
    pos = 0;
    ask.textContent = 'Listen to Pip…';
    playTune(run, x, tune, 600, () => { listening = true; ask.textContent = 'Your turn! Copy the tune.'; speak('Your turn!'); });
  };
  const fresh = () => {
    tune = range(1, len).map(() => rnd(ageIdx() === 0 ? 5 : 8));
    play();
  };
  again.addEventListener('click', () => { if (tune.length && (listening || pos === 0)) play(); });
  onNote = (i) => {
    if (!listening) return;
    if (i !== tune[pos]) {
      listening = false;
      speak('Nearly! Listen again.');
      later(run, play, 1400);
      return;
    }
    pos += 1;
    if (pos < tune.length) return;
    listening = false;
    rounds += 1;
    dots();
    sfx.right();
    if (rounds >= 5) { later(run, () => complete(run, { stars: 3, pts: 4, title: 'Brilliant ears!', line: 'You copied every tune.' }), 1200); return; }
    len = Math.min(7, len + 1);
    later(run, fresh, 1600);
  };
  dots();
  ask.textContent = 'Listen to Pip, then copy the tune.';
  speak('Listen to Pip, then copy the tune.', { then: () => { if (state.act === run) fresh(); } });
}

/* ---------- Calm and move ------------------------------------------ */

function startBreathe(run) {
  const total = 5;
  let n = 0;
  const ask = mk('h2', 'ask act-ask', 'Let’s breathe slowly together.');
  const ball = mk('div', 'breath', '<span class="breath-emo" aria-hidden="true">🌸</span>');
  const say = mk('p', 'breath-say', 'Sit comfy. Ready?');
  say.setAttribute('aria-live', 'polite');
  const dots = mk('div', 'dots');
  const go = mk('button', 'big-btn', 'Start');
  run.stage.append(ask, ball, say, dots, go);
  const drawDots = () => dots.replaceChildren(...range(1, total).map((i) => mk('span', 'dot' + (i <= n ? ' is-done' : ''))));
  drawDots();
  const breathIn = () => {
    ball.classList.add('is-in');
    ball.firstChild.textContent = '🌸';
    say.textContent = 'Smell the flower… breathe in';
    glide(196, 262, 4, 'sine', 0.05);
    if (n < 2) speak('Smell the flower. Breathe in.', { rate: 0.7 });
    later(run, breathOut, 4200);
  };
  const breathOut = () => {
    ball.classList.remove('is-in');
    ball.firstChild.textContent = '🕯️';
    say.textContent = 'Blow out the candle… breathe out';
    glide(262, 175, 4.5, 'sine', 0.05);
    if (n < 2) speak('Blow out the candle. Breathe out.', { rate: 0.7 });
    later(run, () => {
      n += 1;
      drawDots();
      if (n < total) { breathIn(); return; }
      J.calm += 1;
      complete(run, { stars: 3, pts: 4, title: 'So calm!', line: 'Lovely slow breathing. How does your body feel now?' });
    }, 4700);
  };
  go.addEventListener('click', () => { go.remove(); sfx.pop(); breathIn(); });
}

function startFeel(run) {
  const ask = mk('h2', 'ask act-ask', 'How are you feeling right now?');
  const box = mk('div', 'feel-grid');
  box.replaceChildren(...feelingItems.map((it, i) => {
    const b = mk('button', 'magnet magnet--pic feel-tile', `<span class="feel-face">${faceSvg(it)}</span><span class="cap">${it.word}</span>`);
    b.style.setProperty('--c', `var(${PALETTE[i % PALETTE.length]})`);
    b.style.setProperty('--tilt', '0deg');
    b.setAttribute('aria-label', it.word);
    b.dataset.face = it.face;
    return b;
  }));
  const pip = makePip();
  const reply = mk('div', 'feel-reply is-hidden');
  run.stage.append(ask, box, reply);
  speak('How are you feeling right now?');
  box.addEventListener('click', (e) => {
    const b = e.target.closest('.feel-tile');
    if (!b) return;
    sfx.pop();
    const [one, two] = FEEL_TALK[b.dataset.face];
    box.querySelectorAll('.is-picked').forEach((x) => x.classList.remove('is-picked'));
    b.classList.add('is-picked');
    reply.classList.remove('is-hidden');
    reply.replaceChildren(pip, mk('p', 'bubble', `${one} ${two}`));
    pipMood(pip, b.dataset.face === 'sad' || b.dataset.face === 'scared' ? 'think' : 'happy', 1500);
    if (b.dataset.face === 'angry' || b.dataset.face === 'scared') {
      const go = mk('button', 'big-btn', 'Breathe with Pip 🌸');
      go.addEventListener('click', () => { sfx.pop(); setActivity('calm', 'breathe'); });
      reply.append(go);
    }
    const ok = mk('button', 'soft-btn', 'Thank you, Pip ✓');
    ok.addEventListener('click', () => { sfx.pop(); complete(run, { stars: 1, pts: 3, title: 'Thanks for telling me!', line: 'Talking about feelings helps.' }); });
    reply.append(ok);
    speak(`${one} ${two}`);
    reply.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
}

function moveCard(move, then, run) {
  const [e, text, count] = move;
  const card = mk('div', 'move-card');
  const num = mk('p', 'move-count', '');
  card.append(mk('span', 'move-emo', e), mk('p', 'move-say', text), num);
  speak(text);
  const tick = (i) => {
    num.textContent = String(i);
    num.classList.remove('is-pop');
    void num.offsetWidth;
    num.classList.add('is-pop');
    sfx.place(i % 8);
    speak(String(i), { rate: 1 });
  };
  const sched = run ? (fn, ms) => later(run, fn, ms) : (fn, ms) => setTimeout(fn, ms);
  for (let i = 1; i <= count; i++) sched(() => tick(i), 1900 + (i - 1) * 1100);
  sched(then, 1900 + count * 1100 + 400);
  return card;
}

function startWiggle(run) {
  const moves = sample(MOVES, 3);
  let i = 0;
  const ask = mk('h2', 'ask act-ask', 'Stand up! Let’s wiggle!');
  const holder = mk('div', 'move-holder');
  const dots = mk('div', 'dots');
  run.stage.append(ask, holder, dots);
  const step = () => {
    dots.replaceChildren(...range(1, 3).map((k) => mk('span', 'dot' + (k <= i ? ' is-done' : ''))));
    if (i >= moves.length) {
      J.wiggles += 1;
      complete(run, { stars: 3, pts: 4, title: 'Wiggle star!', line: 'Moving your body wakes your brain up.' });
      return;
    }
    holder.replaceChildren(moveCard(moves[i], () => { i += 1; step(); }, run));
  };
  step();
}

/* ---------- Home: Pip, the week, the adventure ----------------------- */

const PIP_LINES = [
  'Did you know? An octopus has three hearts!', 'Did you know? Bees dance to tell their friends where the flowers are!',
  'Mistakes help your brain grow!', 'You can do hard things!', 'Did you know? A snail can sleep for three years!',
  'Did you know? Your nose can remember thousands of smells!', 'Learning is like watering a plant. A little every day!',
  'Did you know? A group of flamingos is called a flamboyance!', 'Let’s find something new today!',
  'Did you know? There is no wind on the Moon, so footprints stay there for ages!',
];

function greeting() {
  const hr = new Date().getHours();
  const name = kidName();
  const hello = `${hr < 12 ? 'Good morning' : hr < 18 ? 'Hello again' : 'Good evening'}${name ? `, ${name}` : ''}!`;
  if (!J.days.length) return `Hi${name ? ` ${name}` : ''}! I’m Pip. Let’s learn and play together!`;
  const adv = adventure();
  if (adv.done.every(Boolean)) return 'You finished today’s adventure! Your garden is so happy.';
  if (adv.done.some(Boolean)) return `${hello} Let’s finish today’s adventure!`;
  return `${hello} Ready for today’s adventure?`;
}

function weekDays() {
  const now = new Date();
  return range(0, 6).map((i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6 + i);
    return { key: dayKey(d), label: 'SMTWTFS'[d.getDay()], today: i === 6 };
  });
}

function weekStrip(box) {
  const days = weekDays();
  const sunny = days.filter((d) => J.days.includes(d.key)).length;
  box.replaceChildren(...days.map((d) => {
    const on = J.days.includes(d.key);
    return mk('span', `week-day${on ? ' is-sunny' : ''}${d.today ? ' is-today' : ''}`,
      `<i aria-hidden="true">${on ? '☀️' : ''}</i><b aria-hidden="true">${d.label}</b>`);
  }));
  box.setAttribute('role', 'img');
  box.setAttribute('aria-label', `Played on ${sunny} of the last 7 days`);
}

const heroPip = makePip();
el('heroPip').append(heroPip);

function renderHome() {
  el('heroBubble').textContent = greeting();
  weekStrip(el('heroWeek'));
  const adv = adventure();
  const done = adv.done.filter(Boolean).length;
  el('advSteps').replaceChildren(...adv.done.map((x) => mk('span', 'adv-pip' + (x ? ' is-done' : ''))));
  el('advLabel').textContent = done === adv.done.length ? 'Adventure done!' : done ? 'Carry on the adventure' : 'Today’s adventure';
  el('screen-home').classList.toggle('home--older', ageIdx() > 0);
  renderHomeExtras();
}

el('heroPip').addEventListener('click', () => {
  const line = pick(PIP_LINES);
  el('heroBubble').textContent = line;
  pipMood(heroPip, 'cheer', 900);
  sfx.pop();
  speak(line, { rate: 0.9 });
});

el('advBtn').addEventListener('click', () => {
  sfx.pop();
  navigate({ screen: 'today' });
});

/* ---------- Today's adventure ------------------------------------
   Three stops, the same shape every day: a warm-up game picked from
   whatever needs practice, something new, and a quest that sends the
   child off the screen with a grown-up. Then it ends, and says so. */

function planAdventure(t) {
  const games = ACTIVITIES.filter((a) => fits(a) && PLAYABLE.has(a.type));
  const unplayed = games.filter((a) => !J.acts[a.id]);
  const weak = games.filter((a) => accuracy(a.id) !== null && accuracy(a.id) < 0.75)
    .sort((a, b) => accuracy(a.id) - accuracy(b.id));
  const warm = weak.length && Math.random() < 0.6 ? weak[0] : unplayed.length ? pick(unplayed) : pick(games);
  const stories = ACTIVITIES.filter((a) => a.type === 'story' && fits(a));
  const freshStory = stories.filter((a) => !J.stories.includes(a.story.id));
  const makers = ACTIVITIES.filter((a) => ['draw', 'dice', 'whatif', 'music'].includes(a.type) && a.id !== 'xylo' && fits(a));
  const fresh = freshStory.length && Math.random() < 0.7 ? pick(freshStory) : pick(makers);
  const quests = QUESTS.map((q, i) => i).filter((i) => ageIdx() >= QUESTS[i][3] && ageIdx() <= QUESTS[i][4]);
  return {
    day: t, age: J.age, cheered: false,
    steps: [{ kind: 'act', id: warm.id, label: 'Warm up' }, { kind: 'act', id: fresh.id, label: 'Something new' },
      { kind: 'quest', i: pick(quests), label: 'Go explore' }],
    done: [false, false, false],
  };
}

function adventure() {
  const t = dayKey();
  const a = J.adv;
  const stale = !a || a.day !== t || a.age !== J.age || !Array.isArray(a.steps) || !Array.isArray(a.done)
    || a.steps.length !== 3 || a.steps.some((s) => (s.kind === 'act' ? !ACT[s.id] : !QUESTS[s.i]));
  if (stale) {
    J.adv = planAdventure(t);
    saveJourney();
  }
  return J.adv;
}

function renderToday() {
  const sec = el('screen-today');
  const adv = adventure();
  state.advStep = null;
  const allDone = adv.done.every(Boolean);
  const pip = makePip(allDone ? 'cheer' : '');
  const head = mk('div', 'today-head');
  head.append(pip, mk('p', 'bubble', allDone ? 'You did the whole adventure! Now go and play, and come back tomorrow.' : 'Three stops today. Tap the one that is bouncing!'));
  const path = mk('ol', 'path');
  const next = adv.done.indexOf(false);
  adv.steps.forEach((st, i) => {
    const li = mk('li', `path-step path-step--${i % 2 ? 'right' : 'left'}`);
    const def = st.kind === 'act' ? ACT[st.id] : null;
    const q = st.kind === 'quest' ? QUESTS[st.i] : null;
    const b = mk('button', `path-node${adv.done[i] ? ' is-done' : ''}${i === next ? ' is-next' : ''}`);
    b.style.setProperty('--c', `var(${def ? TOPICS[def.topic].c : '--m3'})`);
    b.innerHTML = `<span class="path-mark" aria-hidden="true">${def ? def.mark : q[1]}</span>${adv.done[i] ? '<span class="path-tick" aria-hidden="true">✓</span>' : ''}`;
    b.setAttribute('aria-label', `${st.label}: ${def ? def.title : 'a real-world quest'}${adv.done[i] ? ', done' : ''}`);
    b.addEventListener('click', () => {
      sfx.pop();
      state.advStep = i;
      if (def) navigate({ screen: def.topic, sub: def.id });
      else { questPick = st.i; navigate({ screen: 'explore' }); }
    });
    li.append(b, mk('span', 'path-label', `<b>${st.label}</b>${def ? def.title : 'A quest with a grown-up'}`));
    path.append(li);
  });
  const chest = mk('li', `path-step path-step--end${allDone ? ' is-open' : ''}`,
    `<span class="path-chest" aria-hidden="true">${allDone ? '🏆' : '🎁'}</span><span class="path-label"><b>${allDone ? 'All done!' : 'The prize'}</b>${allDone ? 'A sun for your week' : 'Finish all three'}</span>`);
  path.append(chest);
  const week = mk('div', 'week week--big');
  weekStrip(week);
  sec.replaceChildren(head, path, week);
  if (allDone && !adv.cheered) {
    adv.cheered = true;
    J.advDone += 1;
    grow('heart', 3);
    for (let i = 0; i < 5; i++) addStar();
    saveJourney();
    checkStickers();
    setTimeout(() => {
      party(chest);
      sfx.cheer();
      speak('You finished today’s adventure! Five bonus stars!');
    }, 300);
  }
}

/* ---------- Explore: quests off the screen ------------------------ */

let questPick = null;

function renderExplore() {
  const sec = el('screen-explore');
  const fitting = QUESTS.map((q, i) => i).filter((i) => ageIdx() >= QUESTS[i][3] && ageIdx() <= QUESTS[i][4]);
  let i = questPick != null ? questPick : pick(fitting);
  const fromAdv = questPick != null && state.advStep != null;
  questPick = null;
  let finished = false;
  const head = mk('div', 'today-head');
  const pip = makePip('happy');
  head.append(pip, mk('p', 'bubble', 'Quests happen off the screen! Do it with a grown-up, then come back and tap the tick.'));
  const card = mk('button', 'quest-card');
  const count = mk('p', 'screen-hint');
  const row = mk('div', 'idea-row');
  const other = mk('button', 'soft-btn', 'Another quest 🔀');
  const did = mk('button', 'big-btn', 'We did it! ✓');
  row.append(other);
  const draw = () => {
    const q = QUESTS[i];
    card.innerHTML = `<span class="quest-emo" aria-hidden="true">${q[1]}</span><span class="quest-text">${q[0]}</span><span class="quest-bed">Grows: ${AREA[q[2]].name}</span>`;
    count.textContent = J.quests ? `${J.quests} quest${J.quests === 1 ? '' : 's'} done so far` : 'Your first quest!';
  };
  draw();
  card.addEventListener('click', () => speak(QUESTS[i][0]));
  other.addEventListener('click', () => {
    sfx.pop();
    i = pick(fitting.filter((x) => x !== i));
    draw();
    speak(QUESTS[i][0]);
  });
  did.addEventListener('click', () => {
    if (finished) { sfx.pop(); goBack(); return; }
    const q = QUESTS[i];
    J.quests += 1;
    grow(q[2], 4);
    addStar();
    addStar();
    if (fromAdv) {
      const adv = adventure();
      if (adv.steps[2] && adv.steps[2].i === i) adv.done[2] = true;
    }
    saveJourney();
    checkStickers();
    party(did);
    sfx.cheer();
    pipMood(pip, 'cheer', 1200);
    speak('Brilliant exploring! Two stars for you!');
    if (fromAdv) {
      finished = true;
      did.textContent = 'Back to my adventure ➜';
      return;
    }
    i = pick(fitting.filter((x) => x !== i));
    setTimeout(draw, 1200);
  });
  sec.replaceChildren(head, card, did, row, count);
}

/* ---------- The garden -------------------------------------------- */

const AREA_HOW = {
  words: 'Play the reading games and tap the letters', maths: 'Play maths and puzzles, and tap the numbers',
  world: 'Look at pictures, watch stories and play science', talk: 'Roll the story dice, share big ideas and tap the action words',
  art: 'Draw, play music and tap the colours', heart: 'Breathe, talk about feelings and do quests',
  body: 'Do wiggles and tap the body parts',
};

function renderGarden() {
  const sec = el('screen-garden');
  const night = !!J.limit && playedSecs() >= allowedSecs();
  const head = mk('div', `garden-sky${night ? ' is-night' : ''}`);
  const pip = makePip(night ? 'sleepy' : 'happy');
  const bubble = mk('p', 'bubble', night ? 'Shh… the garden is sleeping. It will be here tomorrow.'
    : 'This is your garden! Everything you learn helps it grow. It never wilts — it just waits for you.');
  head.append(mk('span', 'garden-sun', night ? '🌙' : '☀️'), pip, bubble);
  const beds = mk('div', 'beds');
  AREAS.forEach((a) => {
    const pts = areaPoints(a.id);
    const st = stageOf(pts);
    const nextAt = STAGES[st + 1];
    const pct = nextAt ? Math.round(((pts - STAGES[st]) / (nextAt - STAGES[st])) * 100) : 100;
    const b = mk('button', 'bed');
    b.style.setProperty('--c', a.petal);
    b.setAttribute('aria-label', `${a.name}: ${STAGE_NAMES[st]}`);
    b.innerHTML = `${plantSvg(st, a)}<span class="bed-name">${a.name}</span><span class="bed-stage">${STAGE_NAMES[st]}</span><span class="bed-bar"><i style="width:${pct}%"></i></span>`;
    b.addEventListener('click', () => {
      sfx.grow();
      b.classList.remove('is-poke');
      void b.offsetWidth;
      b.classList.add('is-poke');
      const line = `${a.name}: ${STAGE_NAMES[st].toLowerCase()}. ${AREA_HOW[a.id]} to help it grow.`;
      bubble.textContent = line;
      pipMood(pip, 'happy', 1200);
      speak(line, { rate: 0.9 });
    });
    beds.append(b);
  });
  const friends = FRIENDS.filter((f) => J.friends[f[0]]);
  const yard = mk('div', 'garden-friends');
  yard.setAttribute('aria-label', friends.length ? `Your friends: ${friends.map((f) => f[2]).join(', ')}` : 'No friends yet');
  yard.replaceChildren(...(friends.length ? friends.slice(-10).map((f, i) => {
    const s = mk('span', 'garden-friend', f[1]);
    s.style.animationDelay = `${(i * 0.45).toFixed(2)}s`;
    s.setAttribute('aria-hidden', 'true');
    return s;
  }) : [mk('p', 'screen-hint', 'Animal friends you find will come and play here.')]));
  sec.replaceChildren(head, beds, yard);
}

/* ---------- The sticker book -------------------------------------- */

function renderStickers() {
  const sec = el('screen-stickers');
  const got = STICKERS.filter(([id]) => J.stickers[id]).length;
  const head = mk('div', 'today-head');
  head.append(makePip('happy'), mk('p', 'bubble', `You have ${got} of ${STICKERS.length} stickers. Tap one to hear about it!`));
  const book = mk('div', 'book');
  STICKERS.forEach(([id, e, name, how]) => {
    const has = !!J.stickers[id];
    const b = mk('button', `sticker${has ? ' is-got' : ''}`,
      `<span class="sticker-emo" aria-hidden="true">${has ? e : '?'}</span><span class="sticker-name">${has ? name : how}</span>`);
    b.setAttribute('aria-label', has ? name : `Not yet: ${how}`);
    b.addEventListener('click', () => {
      if (has) { sfx.sticker(); speak(`${name}! ${how}`); } else { sfx.pop(); speak(`To get this sticker: ${how}`); }
    });
    book.append(b);
  });
  sec.replaceChildren(head, book);
}

/* ---------- Screens that draw themselves when shown --------------- */

const SCREEN_DRAW = { home: renderHome, today: renderToday, explore: renderExplore, garden: renderGarden, stickers: renderStickers };

function onScreenShown(name) {
  if (!TOPICS[name]) stopActivity();
  if (SCREEN_DRAW[name]) SCREEN_DRAW[name]();
  if (restDue) setTimeout(() => checkLimits(), 600);
}

/* ---------- Time well spent ---------------------------------------
   Minutes count only while the page is in sight and someone has
   touched it in the last minute and a half, so a tablet left on the
   side doesn't run up a day. Two things use them: a wiggle break
   every fifteen minutes, and, if a grown-up set one, the day's limit —
   after which Pip goes to sleep and only a held press carries on.
   Neither arrives in the middle of a game: they wait for its end, the
   way a new release waits for the board to go out of sight. */

const WIGGLE_EVERY = 15 * 60;
let lastActive = 0;
let sinceWiggle = 0;
let restDue = false;
let pausedAt = null;

['pointerdown', 'keydown'].forEach((t) => document.addEventListener(t, () => { lastActive = Date.now(); }, { capture: true, passive: true }));
el('board').addEventListener('pointerdown', () => touchDay(), { passive: true });

function playedSecs(t = dayKey()) { return J.secs[t] || 0; }
function allowedSecs() { return (J.limit + (J.extra[dayKey()] || 0)) * 60; }

const restWrap = el('restWrap');
const wiggleWrap = el('wiggleWrap');

function overlaysOpen() {
  return [parentWrap, langWrap, restWrap, wiggleWrap, cheerWrap, whoWrap].some((w) => !w.classList.contains('is-hidden'));
}

function hush() {
  stopSound();
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}

function showRest() {
  restDue = false;
  if (!restWrap.classList.contains('is-hidden')) return;
  /* Five minutes over and still mid-game: stop anyway, and put the
     game back where it was if a grown-up gives more time. */
  if (activityRunning()) { pausedAt = here(); stopActivity(); }
  hush();
  wiggleWrap.classList.add('is-hidden');
  el('restNote').textContent = `You played and learned for ${Math.round(playedSecs() / 60)} minutes today. Your garden is going to sleep, and so is Pip. See you tomorrow!`;
  el('restPip').replaceChildren(makePip('sleepy'));
  restWrap.classList.remove('is-hidden');
  sfx.sleepy();
}

function hideRest() {
  restWrap.classList.add('is-hidden');
  if (pausedAt && TOPICS[pausedAt.screen] && pausedAt.sub && state.screen === pausedAt.screen) applyNav(pausedAt);
  pausedAt = null;
}

holdToOpen(el('restMore'), () => {
  const t = dayKey();
  J.extra[t] = (J.extra[t] || 0) + 10;
  saveJourney();
  hideRest();
});

function showWiggleBreak() {
  const done = el('wiggleDone');
  done.classList.add('is-hidden');
  el('wigglePip').replaceChildren(makePip('cheer'));
  el('wiggleMove').replaceChildren(moveCard(pick(MOVES), () => done.classList.remove('is-hidden')));
  wiggleWrap.classList.remove('is-hidden');
  sfx.grow();
}

el('wiggleDone').addEventListener('click', () => {
  wiggleWrap.classList.add('is-hidden');
  J.wiggles += 1;
  grow('body', 2);
  addStar();
  saveJourney();
});

function checkLimits() {
  const over = !!J.limit && playedSecs() >= allowedSecs();
  if (over) {
    if (activityRunning() && playedSecs() < allowedSecs() + 300) { restDue = true; return; }
    showRest();
    return;
  }
  /* A new day, or a grown-up's extra minutes, wakes Pip up again. */
  if (!restWrap.classList.contains('is-hidden')) hideRest();
  if (J.wiggle && sinceWiggle >= WIGGLE_EVERY && !overlaysOpen() && !activityRunning() && state.screen !== 'calm') {
    sinceWiggle = 0;
    showWiggleBreak();
  }
}

function tickTime(secs = 10) {
  if (document.hidden || Date.now() - lastActive > 90000) return;
  const t = dayKey();
  J.secs[t] = (J.secs[t] || 0) + secs;
  sinceWiggle += secs;
  saveJourney();
  checkLimits();
}

setInterval(() => tickTime(10), 10000);

/* ---------- Grown-ups: the week, the child's age, the limit ------- */

function renderAgeSwitches() {
  const a = age();
  document.querySelectorAll('.segmented--age').forEach((box) => {
    box.replaceChildren(...AGES.map((x) => {
      const b = mk('button', `seg${x.id === J.age ? ' is-on' : ''}`, x.label);
      b.setAttribute('aria-pressed', String(x.id === J.age));
      b.setAttribute('aria-label', `Ages ${x.label}`);
      b.addEventListener('click', () => {
        J.age = x.id;
        saveJourney();
        renderAgeSwitches();
        if (state.screen === 'home') renderHome();
      });
      return b;
    }));
  });
  document.querySelectorAll('.age-note').forEach((p) => {
    p.textContent = `${a.name}: games, stories and quests chosen for ages ${a.label}, and they get harder or easier as your child plays.`;
  });
}

function minutesOn(key) { return Math.round((J.secs[key] || 0) / 60); }

function bestAndNext() {
  const played = ACTIVITIES.filter((a) => accuracy(a.id) !== null && J.acts[a.id].q >= 3);
  const byAcc = [...played].sort((a, b) => accuracy(b.id) - accuracy(a.id));
  const best = byAcc.slice(0, 2).filter((a) => accuracy(a.id) >= 0.7);
  const next = byAcc.slice(-2).reverse().filter((a) => accuracy(a.id) < 0.8 && !best.includes(a));
  return { best, next };
}

function renderWeekReport() {
  const box = el('weekReport');
  const days = weekDays();
  const sunny = days.filter((d) => J.days.includes(d.key)).length;
  const mins = days.map((d) => minutesOn(d.key));
  const top = Math.max(10, ...mins);
  const week = mk('div', 'week week--report');
  weekStrip(week);
  const bars = mk('div', 'mini-bars');
  bars.setAttribute('role', 'img');
  bars.setAttribute('aria-label', `Minutes played each day: ${mins.join(', ')}`);
  bars.replaceChildren(...days.map((d, i) => mk('span', 'mini-bar', `<i style="height:${Math.round((mins[i] / top) * 100)}%"></i><b>${d.label}</b>`)));
  const total = mins.reduce((a, b) => a + b, 0);
  const growing = mk('div', 'grow-list');
  AREAS.forEach((a) => {
    const st = stageOf(areaPoints(a.id));
    growing.append(mk('div', 'grow-row', `<span>${a.name}</span><span class="grow-track"><i style="width:${Math.max(4, (st / 5) * 100)}%;background:${a.petal}"></i></span><b>${STAGE_NAMES[st]}</b>`));
  });
  const { best, next } = bestAndNext();
  const names = (list) => list.map((a) => `${a.title} (${Math.round(accuracy(a.id) * 100)}%)`).join(', ');
  const title = mk('h3', 'panel-sub panel-sub--first');
  title.textContent = kidName() ? `This week · ${kidName()}` : 'This week';
  box.replaceChildren(
    title,
    week,
    mk('p', 'panel-note', `Played on <b>${sunny}</b> of the last 7 days · <b>${minutesOn(dayKey())}</b> min today · <b>${total}</b> min this week`),
    bars,
    mk('h3', 'panel-sub', 'Growing'),
    growing,
    ...(best.length ? [mk('p', 'panel-note', `<b>Doing well:</b> ${names(best)}`)] : []),
    ...(next.length ? [mk('p', 'panel-note', `<b>Ready to practise:</b> ${names(next)}`)] : []),
    mk('p', 'panel-note', `<b>Stickers:</b> ${Object.keys(J.stickers).length} of ${STICKERS.length} · <b>Quests done together:</b> ${J.quests}`),
  );
}

el('limitSelect').addEventListener('change', (e) => {
  J.limit = Number(e.target.value) || 0;
  saveJourney();
  checkLimits();
});
el('wiggleToggle').addEventListener('change', (e) => {
  J.wiggle = e.target.checked;
  saveJourney();
});

/* Sound and touch, under ⚙: Pip's voice and which one it is, the
   effects, the menu music and vibration. The voice list is this
   device's English voices, best first, so a grown-up can hear them and
   pick the one that sounds most like a person; it hides while the
   voice is off. */
function renderSoundSettings() {
  const sel = el('voiceSelect');
  const voices = englishVoices().filter((v) => voiceScore(v) > -100).sort((a, b) => voiceScore(b) - voiceScore(a));
  el('speechToggle').checked = voiceOn();
  el('effectsToggle').checked = effectsOn();
  el('voiceRow').classList.toggle('is-hidden', !voices.length || !voiceOn());
  el('voiceNote').classList.toggle('is-hidden', !voices.length || !voiceOn());
  /* The five best, and the one already chosen. Edge on Windows lists
     dozens of online voices; a list that long is no choice at all. */
  const shown = voices.slice(0, 5);
  const mine = voices.find((v) => v.name === pref(VOICE_PREF));
  if (mine && !shown.includes(mine)) shown.push(mine);
  const auto = new Option(`Best on this device${pickVoice() ? ` (${pickVoice().name})` : ''}`, '');
  sel.replaceChildren(auto, ...shown.map((v) => new Option(`${v.name}${FINE_VOICES.test(v.name) ? ' ★' : ''}`, v.name)));
  sel.value = pref(VOICE_PREF) || '';
  if (sel.value !== (pref(VOICE_PREF) || '')) sel.value = '';
  el('hapticRow').classList.toggle('is-hidden', !canBuzz);
  /* Measured on Android 15: Chrome's vibration is "touch feedback" to
     the phone, so it is dropped when touch vibration is off, and Chrome
     skips it on Silent. An iPhone's tick follows neither. */
  el('hapticNote').classList.toggle('is-hidden', !canVibrate);
  el('hapticToggle').checked = pref(HAPTIC_PREF) !== 'off';
  el('musicToggle').checked = pref(MUSIC_PREF) === 'on';
}

el('speechToggle').addEventListener('change', (e) => {
  setPref(SPEECH_PREF, e.target.checked ? 'on' : 'off');
  if (!e.target.checked) {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    stopSound();
  }
  renderSoundSettings();
  if (e.target.checked) speak('Hello! I’m Pip. Let’s learn together!');
});
el('effectsToggle').addEventListener('change', (e) => {
  setPref(EFFECTS_PREF, e.target.checked ? 'on' : 'off');
  if (e.target.checked) sfx.right();
});

el('voiceSelect').addEventListener('change', (e) => {
  setPref(VOICE_PREF, e.target.value);
  chosenVoice = null;
  pickVoice();
  speak('Hello! I’m Pip. Let’s learn together!');
});
el('voiceTry').addEventListener('click', () => speak('Hello! I’m Pip. Let’s learn together!'));
el('hapticToggle').addEventListener('change', (e) => {
  setPref(HAPTIC_PREF, e.target.checked ? 'on' : 'off');
  if (e.target.checked) buzz(BUZZ.right);
});
el('musicToggle').addEventListener('change', (e) => setPref(MUSIC_PREF, e.target.checked ? 'on' : 'off'));

/* How to install, said for the browser in hand. Chrome, Edge and
   Samsung Internet offer a real button (the beforeinstallprompt event,
   above); Safari, Firefox and the rest need the words. */
function installAdvice() {
  const ua = navigator.userAgent;
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true
    || document.referrer.startsWith('android-app://');
  if (standalone) return 'WeKids is installed on this device. It opens full-screen, from its own icon, and works without a signal.';
  if (installEvent) return 'Installs WeKids like an app: its own icon, full-screen, and it works without a signal.';
  const apple = /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  if (apple) return 'On iPhone and iPad: tap the Share button (a square with an arrow), then “Add to Home Screen”.';
  if (/Android/.test(ua) && /Firefox/.test(ua)) return 'In Firefox: open the ⋮ menu and choose “Install”.';
  if (/Android/.test(ua)) return 'Open the browser menu (⋮) and choose “Install app” or “Add to Home screen”.';
  if (/Firefox/.test(ua)) return 'Firefox on a computer can’t install apps. Open WeKids in Chrome or Edge to install it, or bookmark this page.';
  if (/Macintosh/.test(ua) && /Version\/\d+.*Safari/.test(ua)) return 'In Safari: File menu, then “Add to Dock”.';
  if (/Chrome|Edg/.test(ua)) return 'Look for the install icon at the right of the address bar, or open the browser menu and choose “Install WeKids”.';
  return 'Use your browser’s menu to add WeKids to your home screen or desktop.';
}

function renderGrownUpSettings() {
  renderKids();
  renderSoundSettings();
  el('installHelp').textContent = installAdvice();
  renderWeekReport();
  renderAgeSwitches();
  const sel = el('limitSelect');
  sel.value = String(J.limit);
  if (sel.value !== String(J.limit)) sel.value = '0';
  el('wiggleToggle').checked = !!J.wiggle;
}

/* A page a teacher or a parent can keep: what was played, in the
   words of the early-years framework, and what to try next. Printed
   from this page, so nothing leaves the device to make it. */
function buildReport() {
  const days = weekDays();
  const sunny = days.filter((d) => J.days.includes(d.key)).length;
  const total = days.reduce((s, d) => s + minutesOn(d.key), 0);
  const rows = AREAS.map((a) => {
    const acts = ACTIVITIES.filter((x) => x.area === a.id && J.acts[x.id]);
    const q = acts.reduce((s, x) => s + J.acts[x.id].q, 0);
    const right = acts.reduce((s, x) => s + J.acts[x.id].r, 0);
    return `<tr><td><b>${a.name}</b><br><small>${a.eyfs}</small></td><td>${STAGE_NAMES[stageOf(areaPoints(a.id))]}</td>
      <td>${acts.reduce((s, x) => s + J.acts[x.id].n, 0)}</td><td>${q ? `${Math.round((right / q) * 100)}%` : '—'}</td></tr>`;
  }).join('');
  const { best, next } = bestAndNext();
  const ideas = sample(QUESTS.filter((q) => ageIdx() >= q[3] && ageIdx() <= q[4]), 3).map((q) => `<li>${q[1]} ${q[0]}</li>`).join('');
  const stickers = STICKERS.filter(([id]) => J.stickers[id]).map(([, e, name]) => `${e} ${name}`).join(' · ') || 'None yet';
  const name = kidName();
  el('report').innerHTML = `<h1>WeKids progress report${name ? ` · ${escapeHtml(name)}` : ''}</h1>
    <p>${new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' })} · Ages ${age().label} (${age().name})</p>
    <p><b>Last 7 days:</b> played on ${sunny} days, ${total} minutes in all. <b>Stars:</b> ${state.stars}. <b>Quests done together:</b> ${J.quests}.</p>
    <table><thead><tr><th>Area of learning (EYFS)</th><th>Garden</th><th>Games played</th><th>Right first time</th></tr></thead><tbody>${rows}</tbody></table>
    ${best.length ? `<p><b>Doing well:</b> ${best.map((a) => a.title).join(', ')}</p>` : ''}
    ${next.length ? `<p><b>Ready to practise:</b> ${next.map((a) => a.title).join(', ')}</p>` : ''}
    <p><b>Stickers:</b> ${stickers}</p>
    <h2>Ideas to try together</h2><ul>${ideas}</ul>
    <p class="report-foot">Made on this device by WeKids, a WEFIK product. No account, nothing uploaded.</p>`;
}

el('printBtn').addEventListener('click', () => {
  buildReport();
  window.print();
});

/* ---------- Soft music on the menus ---------------------------------
   Off unless a grown-up turns it on. When on, a slow, quiet tune — our
   own, on the five notes that can't clash — plays on the home screen,
   the garden, the stickers, the adventure path and the lists of games.
   Never inside a game, a story or a first-words screen, where a voice
   is teaching; never under a voice; never before the first tap. */
const MUSIC_PREF = 'wekids-music';
const PENTA = [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25];
/* [note, beats] — two phrases that answer each other, then a rest. */
const TUNE = [[4, 1], [5, 1], [6, 2], [5, 1], [4, 1], [2, 2], [3, 1], [4, 1], [5, 2], [3, 1], [2, 1], [0, 2],
  [2, 1], [4, 1], [5, 2], [7, 1], [6, 1], [5, 2], [4, 1], [3, 1], [2, 2], [1, 1], [2, 1], [0, 3], [-1, 4]];
let tuneAt = 0;
let tuneWait = 0;

function musicWanted() {
  return pref(MUSIC_PREF) === 'on' && !state.muted && !document.hidden && lastActive > 0
    && !!audioCtx && audioCtx.state === 'running'
    && (SCREEN_DRAW[state.screen] || (TOPICS[state.screen] && !state.act))
    && !overlaysOpen() && !talking();
}

setInterval(() => {
  if (tuneWait > 0) { tuneWait -= 1; return; }
  if (!musicWanted()) return;
  const [n, beats] = TUNE[tuneAt];
  tuneAt = (tuneAt + 1) % TUNE.length;
  tuneWait = beats - 1;
  if (n < 0) return;
  tone(PENTA[n], 1.5, 'sine', 0.03);
  if (tuneAt % 6 === 1) tone(PENTA[n] / 2, 2.4, 'triangle', 0.018);
}, 560);

/* ---------- A remote control, or a keyboard ------------------------
   Smart-TV browsers drive a page with four arrows, OK and Back. Where
   the screen has things to step through (the letters, the shelves) the
   arrows do that, as they always did; everywhere else they move the
   focus ring to the nearest button that way, and OK presses it. On a
   television the remote is the child's own hand, so it plays the
   games too. Back goes up a level. */

const ARROW_DIRS = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] };
const BACK_KEYS = new Set(['GoBack', 'BrowserBack', 'Backspace', 'XF86Back']);

function focusables() {
  const open = [whoWrap, langWrap, restWrap, wiggleWrap, parentWrap, cheerWrap].find((w) => !w.classList.contains('is-hidden'));
  const scope = open || document.querySelector('.app');
  return [...scope.querySelectorAll('button, a[href], input, select, [tabindex]:not([tabindex="-1"])')]
    .filter((x) => !x.disabled && x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden');
}

/* The nearest thing that way, counting sideways distance double so the
   ring goes straight before it goes diagonally. */
function moveFocus([dx, dy]) {
  const list = focusables();
  if (!list.length) return false;
  const cur = document.activeElement;
  if (!list.includes(cur)) {
    (list.find((x) => x.closest('.board, .panel')) || list[0]).focus();
    return true;
  }
  const a = cur.getBoundingClientRect();
  const ax = a.left + a.width / 2;
  const ay = a.top + a.height / 2;
  let best = null;
  let bestScore = Infinity;
  list.forEach((x) => {
    if (x === cur) return;
    const r = x.getBoundingClientRect();
    const along = dx ? (r.left + r.width / 2 - ax) * dx : (r.top + r.height / 2 - ay) * dy;
    if (along <= 2) return;
    const across = dx ? Math.abs(r.top + r.height / 2 - ay) : Math.abs(r.left + r.width / 2 - ax);
    const score = along + across * 2;
    if (score < bestScore) { bestScore = score; best = x; }
  });
  if (!best) return false;
  best.focus({ preventScroll: true });
  best.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  return true;
}

/* ---------- Children ---------------------------------------------
   Kept in the grown-ups drawer: add, name, pick a picture, change who
   is playing, delete. The child only ever meets the start-up picker —
   big cards with their picture on — and only when there is more than
   one of them to choose between. */

const kidNow = () => PROFILES.list.find((p) => p.id === PROFILES.active);
/* A name is used when there is someone to tell it from, or a grown-up
   gave one. */
const kidName = () => (PROFILES.list.length > 1 || kidNow().name ? kidNow().name : '');

const escapeHtml = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function saveProfiles() {
  try { localStorage.setItem(PROFILES_KEY, JSON.stringify(PROFILES)); return true; } catch { return false; }
}

function resetQuestion() {
  const name = kidName();
  return name ? `Clear ${name}’s stars, garden and stickers and start over?` : 'Clear all stars and start over?';
}

function markPicked() {
  try { sessionStorage.setItem('wekids-picked', '1'); } catch { /* asks again next time */ }
}

function switchProfile(id) {
  save();
  saveJourney();
  PROFILES.active = id;
  if (!saveProfiles()) return;
  markPicked();
  location.reload();
}

/* A new child starts with nothing earned, and with the languages,
   sound, age and limit of the child it was added from: the grown-up
   setting it up has already chosen those once. */
function addProfile() {
  if (PROFILES.list.length >= MAX_PROFILES) return;
  const id = `p${Math.max(...PROFILES.list.map((p) => Number(p.id.slice(1)))) + 1}`;
  try {
    localStorage.setItem(profileKey('wekids-v1', id), JSON.stringify({
      stars: 0, seen: [], muted: state.muted, focusMode: false, langs: state.langs, lang: state.lang, chosen: true,
    }));
    localStorage.setItem(profileKey('wekids-journey', id), JSON.stringify({ age: J.age, limit: J.limit, wiggle: J.wiggle }));
  } catch { return; }
  PROFILES.list.forEach((p, i) => { if (!p.name) p.name = `Child ${i + 1}`; });
  const emoji = AVATARS.find((a) => !PROFILES.list.some((p) => p.emoji === a)) || AVATARS[0];
  PROFILES.list.push({ id, name: `Child ${PROFILES.list.length + 1}`, emoji });
  saveProfiles();
  renderKids();
}

function deleteProfile(id) {
  const p = PROFILES.list.find((x) => x.id === id);
  if (!p || id === PROFILES.active) return;
  if (!confirm(`Delete ${p.name || 'this child'}’s stars, garden and drawings from this device? This can’t be undone.`)) return;
  ['wekids-v1', 'wekids-journey', 'wekids-drawings'].forEach((base) => {
    try { localStorage.removeItem(profileKey(base, id)); } catch { /* nothing to remove */ }
  });
  PROFILES.list = PROFILES.list.filter((x) => x !== p);
  saveProfiles();
  renderKids();
}

/* Names are typed by a grown-up, so they only ever go in as text. */
function renderKids() {
  el('kidList').replaceChildren(...PROFILES.list.map((p) => {
    const row = mk('div', 'kid');
    const face = mk('button', 'kid-emo', p.emoji);
    face.setAttribute('aria-label', 'Change the picture');
    face.addEventListener('click', () => {
      const free = AVATARS.filter((a) => a === p.emoji || !PROFILES.list.some((x) => x.emoji === a));
      p.emoji = free[(free.indexOf(p.emoji) + 1) % free.length];
      saveProfiles();
      face.textContent = p.emoji;
    });
    const name = document.createElement('input');
    name.type = 'text';
    name.maxLength = 20;
    name.value = p.name;
    name.placeholder = 'Name';
    name.autocomplete = 'off';
    name.spellcheck = false;
    name.setAttribute('aria-label', 'Child’s name');
    name.addEventListener('input', () => { p.name = name.value.trim().slice(0, 20); saveProfiles(); });
    const here = p.id === PROFILES.active;
    const go = mk('button', 'kid-go', here ? 'Playing' : 'Play');
    go.disabled = here;
    go.addEventListener('click', () => switchProfile(p.id));
    row.append(face, name, go);
    if (!here) {
      const del = mk('button', 'kid-del', '<span aria-hidden="true">🗑️</span>');
      del.setAttribute('aria-label', 'Delete this child');
      del.addEventListener('click', () => deleteProfile(p.id));
      row.append(del);
    }
    return row;
  }));
  el('kidAdd').classList.toggle('is-hidden', PROFILES.list.length >= MAX_PROFILES);
}

el('kidAdd').addEventListener('click', addProfile);

const whoWrap = el('whoWrap');

function showWho() {
  el('whoList').replaceChildren(...PROFILES.list.map((p, i) => {
    const label = p.name || `Child ${i + 1}`;
    const b = mk('button', 'act-card who-card');
    b.style.setProperty('--c', `var(${PALETTE[i % PALETTE.length]})`);
    b.setAttribute('aria-label', label);
    const name = mk('span', 'menu-label');
    name.textContent = label;
    b.append(mk('span', 'act-mark', p.emoji), name);
    b.addEventListener('click', () => {
      sfx.pop();
      if (p.id !== PROFILES.active) { switchProfile(p.id); return; }
      markPicked();
      whoWrap.classList.add('is-hidden');
    });
    return b;
  }));
  whoWrap.classList.remove('is-hidden');
}

/* =============================================================
   Endless play
   -------------------------------------------------------------
   The Journey — worlds of levels that never run out — eggs that hatch
   animal friends, and seven more kinds of game: bubbles, tracing,
   jigsaws, colouring, dot to dot, a sprint and a mystery photo. The
   aim is that no two sessions are the same: every level, bubble,
   photo and question is drawn fresh, at the child's level. What it
   does not do is borrow from slot machines — see "Endless, not
   addictive" in the design notes.
   ============================================================= */

/* A small seeded random, so level 12 is the same game every time it
   is opened, and different from level 13. */
/* A journey saved by an older release, or damaged, still has a place
   on the map and a shelf for its stars. */
J.map = { at: Math.max(0, Math.floor(Number(J.map && J.map.at) || 0)), stars: (J.map && typeof J.map.stars === 'object' && J.map.stars) || {} };

function seeded(seed) {
  let s = (seed >>> 0) || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

/* ---------- More sounds ---------------------------------------- */

sfx.bubble = () => { glide(520, 1100, 0.09, 'sine', 0.09); tone(1350, 0.05, 'triangle', 0.035, 0.06); };
sfx.snap = () => { tone(880, 0.05, 'triangle', 0.08); tone(1320, 0.04, 'sine', 0.04, 0.04); };
sfx.hatch = () => { [523, 659, 784, 1047, 1319, 1568].forEach((f, i) => tone(f, 0.3, 'triangle', 0.1, i * 0.09)); };
sfx.tick = () => tone(1200, 0.03, 'square', 0.025);

/* Every effect, now that all are defined: its vibration if it has one,
   then its sound — unless a grown-up switched effects off under ⚙.
   Vibration keeps its own switch, so a quiet room can still feel a
   right answer. */
Object.keys(sfx).forEach((k) => {
  const play = sfx[k];
  sfx[k] = (...a) => {
    if (BUZZ[k]) buzz(BUZZ[k]);
    if (effectsOn()) play(...a);
  };
});

/* ---------- Friends ---------------------------------------------
   Every friend is a real animal with one true, surprising fact — the
   fact is the prize as much as the picture. Eight come from finishing
   a world of the Journey; the rest hatch from eggs. */

const FRIENDS = [
  ['bunny', '🐰', 'Bunny', 'A rabbit’s teeth never stop growing!', 'meadow'],
  ['octopus', '🐙', 'Octopus', 'An octopus has three hearts and blue blood.', 'ocean'],
  ['parrot', '🦜', 'Parrot', 'Some parrots can learn more than a hundred words.', 'jungle'],
  ['penguin', '🐧', 'Penguin', 'Penguins can’t fly, but they are brilliant swimmers.', 'snow'],
  ['camel', '🐪', 'Camel', 'A camel’s hump stores fat, not water.', 'desert'],
  ['owl', '🦉', 'Owl', 'An owl can turn its head almost all the way round.', 'space'],
  ['trex', '🦖', 'T. rex', 'A T. rex had teeth as long as bananas!', 'dino'],
  ['narwhal', '🦄', 'Unicorn', 'Unicorns are pretend — but the narwhal, a real whale with a long tooth, is called the unicorn of the sea!', 'castle'],
  ['turtle', '🐢', 'Turtle', 'Some turtles live for more than a hundred years.'],
  ['giraffe', '🦒', 'Giraffe', 'A giraffe’s tongue is as long as your arm.'],
  ['elephant', '🐘', 'Elephant', 'Elephants can feel sounds through their feet.'],
  ['butterfly', '🦋', 'Butterfly', 'Butterflies taste with their feet!'],
  ['bee', '🐝', 'Bee', 'Bees dance to tell their friends where the flowers are.'],
  ['shark', '🦈', 'Shark', 'Sharks were swimming in the sea before the dinosaurs.'],
  ['hedgehog', '🦔', 'Hedgehog', 'A hedgehog has about five thousand spines.'],
  ['whale', '🐳', 'Whale', 'A blue whale’s heart is as big as a small car.'],
  ['flamingo', '🦩', 'Flamingo', 'Flamingos are pink because of the food they eat.'],
  ['kangaroo', '🦘', 'Kangaroo', 'A baby kangaroo is called a joey.'],
  ['panda', '🐼', 'Panda', 'Pandas spend about twelve hours a day eating bamboo.'],
  ['otter', '🦦', 'Otter', 'Sea otters hold hands when they sleep so they don’t drift apart.'],
  ['dolphin', '🐬', 'Dolphin', 'Dolphins sleep with one eye open.'],
  ['sloth', '🦥', 'Sloth', 'A sloth comes down from its tree only about once a week.'],
  ['crab', '🦀', 'Crab', 'Crabs walk sideways.'],
  ['squirrel', '🐿️', 'Squirrel', 'Squirrels plant trees by forgetting where they buried their nuts.'],
  ['peacock', '🦚', 'Peacock', 'Only the boy peafowl has the big fancy tail.'],
  ['crocodile', '🐊', 'Crocodile', 'A crocodile can’t stick its tongue out.'],
  ['zebra', '🦓', 'Zebra', 'No two zebras have the same stripes.'],
  ['frog', '🐸', 'Frog', 'Some frogs can jump twenty times their own length.'],
];
const FRIEND = Object.fromEntries(FRIENDS.map((f) => [f[0], f]));
const EGG_SIZE = 25;

function giveFriend(id) {
  if (!FRIEND[id] || J.friends[id]) return false;
  J.friends[id] = dayKey();
  saveJourney();
  toastQueue.push([FRIEND[id][1], `${FRIEND[id][2]} joined you!`, 'New friend!']);
  checkStickers();
  runToasts();
  return true;
}

/* A star fills the egg a little; a full one waits to be tapped. Fixed
   size, no buying, no chance of nothing: every egg hatches a friend. */
function feedEgg() {
  if (J.egg >= EGG_SIZE) return;
  J.egg += 1;
  if (J.egg === EGG_SIZE) {
    toastQueue.push(['🥚', 'Your egg is ready to hatch!', 'Look!']);
    runToasts();
  }
}

/* ---------- The Journey ------------------------------------------
   Worlds of six levels each. Every level is a different game, turn
   about from maths, reading, science and puzzles, and the sixth is a
   big challenge that brings the world's own animal friend. After the
   eighth world the worlds come round again — the path never ends. */

const WORLDS = [
  { id: 'meadow', name: 'Sunny Meadow', mark: '🌼', sky: ['#E3F8CF', '#A6DC84'], deco: ['🌼', '🦋', '🐞', '🌳'] },
  { id: 'ocean', name: 'Bubble Bay', mark: '🐠', sky: ['#D3F0FF', '#6CBCEB'], deco: ['🐚', '🐠', '🫧', '🪸'] },
  { id: 'jungle', name: 'Jumbo Jungle', mark: '🌴', sky: ['#DCF6D5', '#5DB466'], deco: ['🌴', '🦜', '🐒', '🌺'] },
  { id: 'snow', name: 'Snowy Peaks', mark: '❄️', sky: ['#F4F9FF', '#BFD9F2'], deco: ['⛄', '🐧', '❄️', '🏔️'] },
  { id: 'desert', name: 'Sandy Dunes', mark: '🐪', sky: ['#FFF5D8', '#F2C46B'], deco: ['🌵', '🐪', '☀️', '🦂'] },
  { id: 'space', name: 'Star Station', mark: '🚀', sky: ['#4A4FA0', '#1D2156'], deco: ['🪐', '⭐', '🚀', '🌙'], dark: true },
  { id: 'dino', name: 'Dino Valley', mark: '🦕', sky: ['#ECF7D6', '#A9CB6E'], deco: ['🦕', '🦖', '🌋', '🥚'] },
  { id: 'castle', name: 'Cloud Castle', mark: '🏰', sky: ['#FAF2FF', '#CDB0F2'], deco: ['🏰', '🌈', '☁️', '✨'] },
];
const PER_WORLD = 6;
const PLAYABLE = new Set(['quiz', 'order', 'memory', 'bubbles', 'trace', 'jigsaw', 'dots', 'reveal', 'speed']);
const BIG_ONES = new Set(['bubbles', 'speed', 'jigsaw', 'memory']);
const MAP_TOPICS = ['maths', 'reading', 'science', 'puzzles'];

const worldAt = (w) => WORLDS[w % WORLDS.length];
const worldName = (w) => {
  const lap = Math.floor(w / WORLDS.length) + 1;
  return worldAt(w).name + (lap > 1 ? ` ${lap}` : '');
};
const friendOfWorld = (w) => FRIENDS.find((f) => f[4] === worldAt(w).id)[0];

function levelDef(n) {
  const rand = seeded(n * 7919 + ageIdx() * 104729 + 17);
  const big = n % PER_WORLD === PER_WORLD - 1;
  const ok = (a) => fits(a) && PLAYABLE.has(a.type);
  let pool = ACTIVITIES.filter((a) => ok(a) && (big ? BIG_ONES.has(a.type) : a.topic === MAP_TOPICS[n % 4]));
  if (!pool.length) pool = ACTIVITIES.filter(ok);
  return pool[Math.floor(rand() * pool.length)];
}

function levelStars(o) {
  if (!o.q) return 3;
  const acc = o.r / o.q;
  return acc >= 0.9 ? 3 : acc >= 0.6 ? 2 : 1;
}

/* Called by complete(): stars for the level, the next one unlocked,
   and at the end of a world, its friend. */
function finishLevel(n, o) {
  const s = levelStars(o);
  J.map.stars[n] = Math.max(J.map.stars[n] || 0, s);
  if (n === J.map.at) {
    J.map.at += 1;
    if (J.map.at % PER_WORLD === 0) {
      const w = J.map.at / PER_WORLD - 1;
      grow('heart', 3);
      if (!giveFriend(friendOfWorld(w))) for (let i = 0; i < 5; i++) addStar();
    }
  }
  return s;
}

let mapJumped = false;

function renderMap() {
  const sec = el('screen-map');
  state.mapLevel = null;
  const at = J.map.at;
  const curW = Math.floor(at / PER_WORLD);
  const head = mk('div', 'today-head');
  head.append(makePip('happy'), mk('p', 'bubble', `Level ${at + 1}, in ${worldName(curW)}. Tap the stop that is glowing!`));
  const box = mk('div', 'worlds');
  for (let w = Math.max(0, curW - 2); w <= curW + 1; w++) {
    const W = worldAt(w);
    const done = Math.max(0, Math.min(PER_WORLD, at - w * PER_WORLD));
    const world = mk('section', `world${W.dark ? ' is-dark' : ''}${w > curW ? ' is-locked' : ''}`);
    world.style.setProperty('--sky1', W.sky[0]);
    world.style.setProperty('--sky2', W.sky[1]);
    const rand = seeded(w * 31 + 7);
    world.append(...W.deco.map((d, i) => {
      const s = mk('span', 'world-deco', d);
      s.style[i % 2 ? 'right' : 'left'] = `${6 + rand() * 18}%`;
      s.style.top = `${16 + i * 20 + rand() * 6}%`;
      s.style.animationDelay = `${(i * 0.7).toFixed(1)}s`;
      s.setAttribute('aria-hidden', 'true');
      return s;
    }));
    const name = mk('h3', 'world-name');
    name.innerHTML = `<span aria-hidden="true">${W.mark}</span> `;
    name.append(document.createTextNode(worldName(w)));
    name.append(mk('span', 'world-count', `${done}/${PER_WORLD}`));
    const path = mk('ol', 'world-path');
    for (let i = 0; i < PER_WORLD; i++) {
      const n = w * PER_WORLD + i;
      const def = levelDef(n);
      const big = i === PER_WORLD - 1;
      const li = mk('li', `level level--${['a', 'b', 'c', 'b'][i % 4]}`);
      const b = mk('button', `level-node${n < at ? ' is-done' : n === at ? ' is-next' : ' is-locked'}${big ? ' is-big' : ''}`);
      b.style.setProperty('--c', `var(${TOPICS[def.topic].c})`);
      const friend = FRIEND[friendOfWorld(w)];
      const got = J.map.stars[n] || 1;
      b.innerHTML = `<span class="level-mark" aria-hidden="true">${n > at ? '🔒' : big ? friend[1] : def.mark}</span>`
        + (n < at ? `<span class="level-stars" aria-hidden="true">${'★'.repeat(got)}${'☆'.repeat(3 - got)}</span>` : '');
      b.setAttribute('aria-label', `Level ${n + 1}: ${n > at ? 'locked' : def.title}${n < at ? `, ${got} stars` : ''}`);
      b.dataset.n = n;
      li.append(b);
      path.append(li);
    }
    world.append(name, path);
    box.append(world);
  }
  sec.replaceChildren(head, box);
  const next = sec.querySelector('.level-node.is-next');
  if (next && !mapJumped) {
    mapJumped = true;
    setTimeout(() => next.scrollIntoView({ block: 'center', behavior: 'auto' }), 60);
  }
}

el('screen-map').addEventListener('click', (e) => {
  const b = e.target.closest('.level-node');
  if (!b) return;
  const n = Number(b.dataset.n);
  if (n > J.map.at) {
    wiggle(b);
    sfx.wrong();
    speak('Finish the glowing stop first!');
    return;
  }
  sfx.pop();
  const def = levelDef(n);
  state.mapLevel = n;
  mapJumped = false;
  navigate({ screen: def.topic, sub: def.id });
});

/* ---------- Friends, and the egg ---------------------------------- */

function eggRing(box) {
  box.style.setProperty('--egg', `${Math.round((J.egg / EGG_SIZE) * 100)}%`);
  box.classList.toggle('is-ready', J.egg >= EGG_SIZE);
}

function renderFriends() {
  const sec = el('screen-friends');
  const owned = FRIENDS.filter((f) => J.friends[f[0]]).length;
  const head = mk('div', 'today-head');
  const pip = makePip('happy');
  const bubble = mk('p', 'bubble', `You have found ${owned} of ${FRIENDS.length} animal friends. Tap one to hear its secret!`);
  head.append(pip, bubble);
  const ready = J.egg >= EGG_SIZE;
  const egg = mk('button', `egg-card${ready ? ' is-ready' : ''}`);
  egg.setAttribute('aria-label', ready ? 'Hatch the egg' : `Egg: ${J.egg} of ${EGG_SIZE} stars`);
  egg.innerHTML = `<span class="egg-big" aria-hidden="true">🥚</span><span class="egg-text"><b>${ready ? 'Ready! Tap to hatch' : 'Your egg'}</b><span>${ready ? 'Who is inside?' : `${EGG_SIZE - J.egg} more stars to hatch`}</span></span><span class="egg-bar"><i style="width:${(J.egg / EGG_SIZE) * 100}%"></i></span>`;
  egg.addEventListener('click', () => {
    if (egg.classList.contains('is-hatching')) return;
    if (J.egg < EGG_SIZE) {
      wiggle(egg);
      sfx.pop();
      speak(`Earn ${EGG_SIZE - J.egg} more stars, and your egg will hatch!`);
      return;
    }
    hatch(egg, bubble, pip);
  });
  const book = mk('div', 'friend-book');
  FRIENDS.forEach(([id, e, name, fact, world]) => {
    const has = !!J.friends[id];
    const card = mk('button', `friend${has ? ' is-got' : ''}`);
    const how = world ? `Finish ${WORLDS.find((w) => w.id === world).name} on the Journey` : 'Hatches from an egg';
    card.innerHTML = `<span class="friend-emo" aria-hidden="true">${e}</span><span class="friend-name">${has ? name : '?'}</span>`;
    card.setAttribute('aria-label', has ? name : `Not found yet. ${how}.`);
    card.addEventListener('click', () => {
      if (!has) { sfx.pop(); bubble.textContent = `${how} to find this friend.`; speak(bubble.textContent); return; }
      sfx.sticker();
      bubble.textContent = `${name}: ${fact}`;
      pipMood(pip, 'cheer', 900);
      speak(`${name}! ${fact}`);
    });
    book.append(card);
  });
  sec.replaceChildren(head, egg, book);
}

function hatch(egg, bubble, pip) {
  const left = FRIENDS.filter((f) => !f[4] && !J.friends[f[0]]);
  J.egg = 0;
  saveJourney();
  egg.classList.add('is-hatching');
  sfx.grow();
  setTimeout(() => {
    sfx.hatch();
    party(egg);
    pipMood(pip, 'cheer', 1200);
    if (!left.length) {
      for (let i = 0; i < 10; i++) addStar();
      bubble.textContent = 'A golden egg! You have every egg friend, so here are ten bonus stars.';
      speak(bubble.textContent);
      setTimeout(renderFriends, 2600);
      return;
    }
    const f = pick(left);
    egg.querySelector('.egg-big').textContent = f[1];
    egg.querySelector('.egg-text b').textContent = `It’s a ${f[2]}!`;
    egg.querySelector('.egg-text span').textContent = f[3];
    bubble.textContent = `${f[2]}: ${f[3]}`;
    speak(`It's a ${f[2]}! ${f[3]}`);
    giveFriend(f[0]);
    setTimeout(() => { if (state.screen === 'friends') renderFriends(); }, 4500);
  }, 1300);
}

/* ---------- Bubbles -------------------------------------------------
   Bubbles float up; pop the ones the rule asks for. Nothing is lost if
   one floats away — there is always another — and a wrong pop only
   wobbles. The rules are drawn fresh every game from a long list. */

const FLIERS = ['🐦', '🦋', '🐝', '🦅', '✈️', '🚁', '🦉', '🐞', '🦜'];
const NONFLIERS = ['🐟', '🚗', '🐢', '🐘', '🐌', '🚂', '🐄', '🐍', '🦔'];
const pickOther = (list, not) => pick(list.filter((x) => x !== not));
const rule = (ask, yes, no) => ({ ask, yes, no });
const LETTERS_POP = 'ABCDEFGHKLMNPRSTW'.split('');

const POP_RULES = {
  num: [
    (d) => {
      const even = Math.random() < 0.5;
      const max = d <= 1 ? 10 : d <= 3 ? 30 : 99;
      const of = (want) => { let x; do { x = 1 + rnd(max); } while ((x % 2 === 0) !== want); return String(x); };
      return rule(`Pop the ${even ? 'even' : 'odd'} numbers!`, () => of(even), () => of(!even));
    },
    (d) => {
      const t = 1 + rnd(d <= 1 ? 5 : 10);
      return rule(`Pop every ${t}!`, () => String(t), () => String(pickOther(range(1, d <= 1 ? 6 : 12), t)));
    },
    (d) => {
      const lim = d <= 1 ? 5 : d <= 3 ? 10 : 50;
      return rule(`Pop the numbers bigger than ${lim}!`, () => String(lim + 1 + rnd(lim)), () => String(1 + rnd(lim)));
    },
    (d) => {
      if (d < 3) return null;
      const t = pick([2, 3, 4, 5, 10]);
      return rule(`Pop the ${t} times table!`, () => String(t * (1 + rnd(10))),
        () => { let x; do { x = 1 + rnd(t * 10); } while (x % t === 0); return String(x); });
    },
    (d) => {
      if (d < 2) return null;
      const s = 5 + rnd(d >= 3 ? 11 : 6);
      return rule(`Pop the sums that make ${s}!`, () => { const a = rnd(s + 1); return `${a}+${s - a}`; },
        () => { let a; let b; do { a = rnd(s + 2); b = rnd(s + 2); } while (a + b === s); return `${a}+${b}`; });
    },
  ],
  abc: [
    (d) => {
      const L = pick(LETTERS_POP);
      const both = d >= 2;
      const show = (c) => (both && Math.random() < 0.5 ? c.toLowerCase() : c);
      return rule(`Pop every ${L}${both ? ', big or small' : ''}!`, () => show(L), () => show(pickOther(LETTERS_POP, L)));
    },
    (d) => (d >= 1 ? rule('Pop the vowels: a, e, i, o, u!', () => pick('AEIOU'.split('')), () => pick('BCDFGHKLMNPRSTVWZ'.split(''))) : null),
    () => {
      const w = pick(FIRST_SOUNDS);
      const k = soundKey(w.w);
      return rule(`Pop the pictures that start with ${PHONICS[w.w[0].toUpperCase()]}!`,
        () => pick(FIRST_SOUNDS.filter((x) => soundKey(x.w) === k)).e, () => pick(FIRST_SOUNDS.filter((x) => soundKey(x.w) !== k)).e);
    },
    (d) => {
      if (d < 2) return null;
      const fam = pick(RHYMES.filter((f) => f.length >= 3));
      return rule(`Pop the words that rhyme with ${fam[0].w}!`, () => pick(fam).w, () => pick(pick(RHYMES.filter((f) => f !== fam))).w);
    },
    (d) => (d >= 3 ? rule('Pop the three-letter words!', () => pick(wordsOfLength(3, 3)).w, () => pick(wordsOfLength(4, 6)).w) : null),
  ],
  world: [
    () => rule('Pop the animals!', () => pick([...GROUPS.animal, ...GROUPS.sea, ...GROUPS.bird]), () => pick([...GROUPS.vehicle, ...GROUPS.clothes, ...GROUPS.sport])),
    () => rule('Pop the fruit!', () => pick(GROUPS.fruit), () => pick([...GROUPS.vehicle, ...GROUPS.animal, ...GROUPS.clothes])),
    () => rule('Pop the things that fly!', () => pick(FLIERS), () => pick(NONFLIERS)),
    () => rule('Pop the sea creatures!', () => pick(GROUPS.sea), () => pick([...GROUPS.animal, ...GROUPS.vehicle])),
    () => rule('Pop the everyday foods!', () => pick(FOODS.filter((f) => f[2]))[0], () => pick(FOODS.filter((f) => !f[2]))[0]),
    (d) => (d >= 1 ? rule('Pop the things that are alive!', () => pick(ALIVE.filter((f) => f[2]))[0], () => pick(ALIVE.filter((f) => !f[2]))[0]) : null),
  ],
};

function startBubbles(run) {
  const r = pick(POP_RULES[run.def.pop].map((f) => f(run.d)).filter(Boolean));
  const goal = ageIdx() === 0 ? 6 : 10;
  const ui = quizUi(run);
  run.ui = ui;
  run.total = goal;
  const field = mk('div', 'pop-field');
  field.setAttribute('role', 'group');
  field.setAttribute('aria-label', 'Bubbles');
  ui.ask.textContent = r.ask;
  run.cur = { ask: r.ask };
  run.stage.append(ui.top, ui.ask, ui.rep, field);
  actDots(run, ui.dots);
  let good = 0;
  let bad = 0;
  let live = true;
  const rise = [8, 6.8, 5.6][ageIdx()];
  const every = [1250, 1000, 820][ageIdx()];
  const spawn = () => {
    if (!live) return;
    const ok = Math.random() < 0.45;
    const label = ok ? r.yes() : r.no();
    const size = 70 + rnd(24);
    const b = mk('button', 'pop-bubble');
    b.append(mk('span', '', null));
    b.firstChild.textContent = label;
    b.ok = ok;
    b.setAttribute('aria-label', label);
    b.style.cssText = `--size:${size}px;--rise:${(rise + Math.random()).toFixed(2)}s;--travel:${field.clientHeight + size + 20}px;left:${3 + rnd(80)}%;--hue:${rnd(360)}`;
    if (/^[\d+]+$/.test(label) || label.length > 2) b.classList.add('pop-bubble--text');
    b.addEventListener('animationend', (e) => { if (e.target === b && !b.popped) b.remove(); });
    field.append(b);
    later(run, spawn, every * (0.75 + Math.random() * 0.5));
  };
  const hit = (b) => {
    if (!live || b.popped) return;
    if (!b.ok) {
      bad += 1;
      run.wrong = bad;
      wiggle(b);
      sfx.wrong();
      pipOops(run);
      return;
    }
    b.popped = true;
    b.classList.add('is-popped');
    setTimeout(() => b.remove(), 400);
    sfx.bubble();
    pipRight(run, true);
    good += 1;
    run.round = good;
    actDots(run, ui.dots);
    if (good < goal) return;
    live = false;
    field.classList.add('is-done');
    later(run, () => complete(run, { q: goal, r: Math.max(0, goal - bad), stars: 3, pts: 4, title: 'Pop-tastic!' }), 700);
  };
  field.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('.pop-bubble');
    if (!b) return;
    e.preventDefault();
    hit(b);
  });
  field.addEventListener('click', (e) => {
    const b = e.target.closest('.pop-bubble');
    if (b && !e.detail) hit(b);
  });
  speak(r.ask, { then: () => { if (state.act === run) spawn(); } });
}

/* ---------- Tracing ---------------------------------------------------
   A finger traces the letter, in whichever alphabet the board is in:
   the letter is drawn faintly, the finger draws over it in colour, and
   when enough of the letter is covered without wandering far outside
   it, it fills in and says itself. Measured on pixels, so it works the
   same for A, অ and ب. */

const TRACE_FONTS = { latin: "'Andika', 'Baloo 2', sans-serif", bangla: "'Baloo Da 2', sans-serif", arabic: "'Baloo Bhaijaan 2', sans-serif" };

function startTrace(run) {
  const code = curLang();
  const L = LANGS[code];
  const nums = run.def.trace === 'num';
  const pool = nums ? NUMBERS_BY_LANG[code].slice(0, ageIdx() === 0 ? 5 : 9) : LETTERS_BY_LANG[code];
  const items = sample(pool, [3, 5, 5][ageIdx()]);
  const family = TRACE_FONTS[L.script] || TRACE_FONTS.latin;
  const ui = quizUi(run);
  run.ui = ui;
  run.total = items.length;
  ui.ask.textContent = nums ? 'Trace the number with your finger.' : 'Trace the letter with your finger.';
  run.cur = { ask: ui.ask.textContent };
  const box = mk('div', 'trace-box');
  const guide = mk('canvas', 'trace-guide');
  const ink = mk('canvas', 'trace-ink');
  ink.setAttribute('aria-label', 'Tracing paper');
  box.append(guide, ink);
  const row = mk('div', 'idea-row');
  const clear = mk('button', 'soft-btn', '<span aria-hidden="true">↩️</span> Start again');
  const skip = mk('button', 'soft-btn', 'Next one ▶');
  row.append(clear, skip);
  run.stage.append(ui.top, ui.ask, ui.rep, box, row, ui.explain);
  const S = Math.max(220, box.clientWidth || 300);
  const k = Math.min(2, window.devicePixelRatio || 1);
  [guide, ink].forEach((c) => { c.width = Math.round(S * k); c.height = Math.round(S * k); });
  const W = guide.width;
  const p = ink.getContext('2d');
  const core = document.createElement('canvas');
  const wide = document.createElement('canvas');
  [core, wide].forEach((c) => { c.width = W; c.height = W; });
  let glyph = '';
  let item = null;
  let i = -1;
  let drawing = false;
  let last = null;
  let tries = 0;
  let coreData = null;
  let wideData = null;
  let colour = '';
  const font = () => `700 ${Math.round(W * 0.7)}px ${family}`;
  const put = (c, how) => {
    const x = c.getContext('2d');
    x.clearRect(0, 0, W, W);
    x.font = font();
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.lineJoin = 'round';
    how(x);
  };
  const say = () => (nums ? sayNumber(item) : sayLetter(item));
  const next = async () => {
    i += 1;
    if (i >= items.length) { complete(run, { q: run.q, r: run.r, stars: 2, pts: items.length + 1, title: 'Beautiful writing!' }); return; }
    item = items[i];
    glyph = !nums && L.hasCase && ageIdx() > 0 && Math.random() < 0.5 ? item.face.toLowerCase() : item.face;
    tries = 0;
    coreData = null;
    colour = getComputedStyle(document.documentElement).getPropertyValue(PALETTE[i % PALETTE.length]).trim() || '#2E6BD4';
    try { await document.fonts.load(font(), glyph); } catch { /* the fallback face still traces */ }
    if (state.act !== run) return;
    const y = W * 0.53;
    put(guide, (x) => {
      x.fillStyle = '#E6EDF5';
      x.fillText(glyph, W / 2, y);
      x.setLineDash([W * 0.02, W * 0.018]);
      x.lineWidth = Math.max(2, W * 0.008);
      x.strokeStyle = '#9FB0C4';
      x.strokeText(glyph, W / 2, y);
    });
    put(core, (x) => { x.fillStyle = '#000'; x.fillText(glyph, W / 2, y); });
    put(wide, (x) => { x.fillStyle = '#000'; x.strokeStyle = '#000'; x.lineWidth = W * 0.1; x.fillText(glyph, W / 2, y); x.strokeText(glyph, W / 2, y); });
    coreData = core.getContext('2d').getImageData(0, 0, W, W).data;
    wideData = wide.getContext('2d').getImageData(0, 0, W, W).data;
    p.clearRect(0, 0, W, W);
    run.round = i;
    actDots(run, ui.dots);
    ui.explain.textContent = '';
    say();
  };
  ui.rep.addEventListener('click', (e) => { e.stopImmediatePropagation(); if (item) say(); }, { capture: true });
  const at = (e) => {
    const r = ink.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * W) / r.width, y: ((e.clientY - r.top) * W) / r.height };
  };
  const stroke = (a, b) => {
    p.strokeStyle = colour;
    p.lineCap = 'round';
    p.lineJoin = 'round';
    p.lineWidth = W * 0.075;
    p.beginPath();
    p.moveTo(a.x, a.y);
    p.lineTo(b.x + 0.01, b.y);
    p.stroke();
  };
  const success = () => {
    drawing = false;
    run.q += 1;
    if (!tries) run.r += 1;
    J.traced += 1;
    coreData = null;
    put(guide, (x) => { x.fillStyle = colour; x.fillText(glyph, W / 2, W * 0.53); });
    p.clearRect(0, 0, W, W);
    sfx.right();
    pipRight(run, !tries);
    party(box);
    ui.explain.textContent = pick(['Perfect!', 'Lovely!', 'Brilliant!', 'Super tracing!']);
    say();
    later(run, next, 1700);
  };
  /* Covered: how much of the letter has ink on it. Inside: how much of
     the ink is on or near the letter. Both on a grid of points. */
  run.check = () => {
    if (!coreData) return false;
    const inkData = p.getImageData(0, 0, W, W).data;
    const step = Math.max(2, Math.round(W / 70));
    let want = 0; let got = 0; let inked = 0; let inside = 0;
    for (let y = 0; y < W; y += step) {
      for (let x = 0; x < W; x += step) {
        const o = (y * W + x) * 4 + 3;
        if (coreData[o] > 0) { want += 1; if (inkData[o] > 0) got += 1; }
        if (inkData[o] > 0) { inked += 1; if (wideData[o] > 0) inside += 1; }
      }
    }
    const covered = want ? got / want : 0;
    const tidy = inked ? inside / inked : 0;
    if (covered >= (ageIdx() === 0 ? 0.5 : 0.62) && tidy >= 0.6) { success(); return true; }
    if (inked > want * 0.6 && tidy < 0.6 && !run.toldTidy) { run.toldTidy = true; speak('Try to stay inside the letter!'); }
    return false;
  };
  run.inkCtx = p;
  run.glyphAt = () => ({ glyph, font: font(), x: W / 2, y: W * 0.53 });
  ink.addEventListener('pointerdown', (e) => {
    if (!coreData) return;
    e.preventDefault();
    try { ink.setPointerCapture(e.pointerId); } catch { /* fine */ }
    drawing = true;
    last = at(e);
    stroke(last, last);
  });
  ink.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    const q = at(e);
    stroke(last, q);
    last = q;
  });
  ['pointerup', 'pointercancel'].forEach((t) => ink.addEventListener(t, () => {
    if (!drawing) return;
    drawing = false;
    run.check();
  }));
  clear.addEventListener('click', () => { sfx.pop(); tries += 1; p.clearRect(0, 0, W, W); });
  skip.addEventListener('click', () => { sfx.pop(); run.q += 1; next(); });
  next();
}

/* ---------- Photo jigsaw -----------------------------------------------
   One of the board's real photographs, cut into squares and mixed up.
   Tap two pieces to swap them; a piece in the right place gets a green
   edge. A hundred and sixty photographs, so it is never the same twice. */

function cropSquare(url, size, then) {
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const s = Math.min(img.naturalWidth, img.naturalHeight);
    c.getContext('2d').drawImage(img, (img.naturalWidth - s) / 2, (img.naturalHeight - s) / 2, s, s, 0, 0, size, size);
    then(c.toDataURL('image/jpeg', 0.85));
  };
  img.onerror = () => then(null);
  img.src = url;
}

function startJigsaw(run, tries = 0) {
  const n = [2, 3, 3, 4, 4][run.d];
  const item = pick(pictureAll);
  run.stage.replaceChildren(mk('h2', 'ask act-ask', 'Put the picture back together!'), mk('p', 'screen-hint', 'Getting the picture…'));
  cropSquare(`photos/${item.slug}.jpg`, 600, (url) => {
    if (state.act !== run) return;
    if (!url) { if (tries < 4) startJigsaw(run, tries + 1); return; }
    const hint = mk('p', 'screen-hint', 'Tap two pieces to swap them.');
    const wrap = mk('div', 'jig-wrap');
    const board = mk('div', 'jig');
    board.style.setProperty('--n', n);
    const pieces = range(0, n * n - 1).map((i) => {
      const b = mk('button', 'jig-piece');
      b.dataset.i = i;
      b.style.backgroundImage = `url(${url})`;
      b.style.backgroundPosition = `${((i % n) / (n - 1)) * 100}% ${(Math.floor(i / n) / (n - 1)) * 100}%`;
      b.setAttribute('aria-label', `Piece ${i + 1}`);
      return b;
    });
    let order = shuffled(pieces);
    while (order.every((b, i) => Number(b.dataset.i) === i)) order = shuffled(pieces);
    board.append(...order);
    wrap.append(board);
    if (ageIdx() < 2) {
      const peek = mk('img', 'jig-peek');
      peek.src = url;
      peek.alt = '';
      wrap.append(peek);
    }
    run.stage.replaceChildren(mk('h2', 'ask act-ask', 'Put the picture back together!'), hint, wrap);
    let sel = null;
    let moves = 0;
    const mark = () => [...board.children].forEach((b, i) => b.classList.toggle('is-home', Number(b.dataset.i) === i));
    mark();
    speak('Put the picture back together!');
    board.addEventListener('click', (e) => {
      const b = e.target.closest('.jig-piece');
      if (!b || board.classList.contains('is-solved')) return;
      if (!sel) { sel = b; b.classList.add('is-picked'); sfx.pop(); return; }
      if (sel === b) { b.classList.remove('is-picked'); sel = null; return; }
      const a = sel;
      sel = null;
      a.classList.remove('is-picked');
      const spot = document.createComment('');
      a.replaceWith(spot);
      b.replaceWith(a);
      spot.replaceWith(b);
      moves += 1;
      sfx.snap();
      mark();
      if (![...board.children].every((x, i) => Number(x.dataset.i) === i)) return;
      board.classList.add('is-solved');
      hint.textContent = `It’s ${/^[aeiou]/i.test(item.word) ? 'an' : 'a'} ${item.word.toLowerCase()}!`;
      party(board);
      sfx.cheer();
      if (hasSound(item.word)) speak(hint.textContent, { then: () => playAnimal(item.word) });
      else speak(hint.textContent);
      later(run, () => complete(run, { q: 1, r: moves <= n * n ? 1 : 0, stars: 3, pts: 3, title: 'Puzzle done!', line: `You put the ${item.word.toLowerCase()} back together in ${moves} moves.` }), 2400);
    });
  });
}

/* ---------- Colouring book ----------------------------------------------
   Ten pictures drawn for colouring, every part its own region. Tap a
   colour, tap a part. Finished ones go on the fridge with the drawings,
   and like the drawings they earn no stars. */

const INKLINE = 'stroke="#2A2F38" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const COLOUR_ART = [
  ['Fish', '🐟', '<rect class="cz" x="0" y="160" width="200" height="40"/><path class="cz" d="M78 60 Q95 38 114 58 Z"/><path class="cz" d="M40 96 Q90 42 142 96 Q90 150 40 96 Z"/><path class="cz" d="M140 96 L180 64 L172 96 L180 128 Z"/><path class="cz" d="M92 102 Q108 92 120 106 Q106 114 92 102 Z"/><circle class="cz" cx="66" cy="88" r="9"/><circle cx="64" cy="88" r="3" fill="#2A2F38"/><circle class="cz" cx="30" cy="44" r="7"/><circle class="cz" cx="22" cy="22" r="5"/>'],
  ['House', '🏠', '<rect class="cz" x="0" y="166" width="200" height="34"/><circle class="cz" cx="166" cy="34" r="18"/><rect class="cz" x="126" y="46" width="16" height="32"/><polygon class="cz" points="38,92 100,40 162,92"/><rect class="cz" x="50" y="92" width="100" height="74"/><rect class="cz" x="88" y="122" width="24" height="44"/><rect class="cz" x="60" y="104" width="20" height="20"/><rect class="cz" x="120" y="104" width="20" height="20"/>'],
  ['Butterfly', '🦋', '<ellipse class="cz" cx="70" cy="75" rx="40" ry="32" transform="rotate(-20 70 75)"/><ellipse class="cz" cx="130" cy="75" rx="40" ry="32" transform="rotate(20 130 75)"/><ellipse class="cz" cx="76" cy="132" rx="28" ry="21" transform="rotate(25 76 132)"/><ellipse class="cz" cx="124" cy="132" rx="28" ry="21" transform="rotate(-25 124 132)"/><circle class="cz" cx="64" cy="72" r="11"/><circle class="cz" cx="136" cy="72" r="11"/><ellipse class="cz" cx="100" cy="105" rx="9" ry="46"/><path d="M96 62 Q86 36 74 30 M104 62 Q114 36 126 30" fill="none"/>'],
  ['Flower', '🌷', '<polygon class="cz" points="70,150 130,150 122,196 78,196"/><rect class="cz" x="96" y="84" width="8" height="66"/><ellipse class="cz" cx="80" cy="124" rx="17" ry="8" transform="rotate(-30 80 124)"/><ellipse class="cz" cx="120" cy="114" rx="17" ry="8" transform="rotate(30 120 114)"/><ellipse class="cz" cx="100" cy="37" rx="13" ry="21"/><ellipse class="cz" cx="120" cy="49" rx="13" ry="21" transform="rotate(60 120 49)"/><ellipse class="cz" cx="120" cy="71" rx="13" ry="21" transform="rotate(120 120 71)"/><ellipse class="cz" cx="100" cy="83" rx="13" ry="21"/><ellipse class="cz" cx="80" cy="71" rx="13" ry="21" transform="rotate(60 80 71)"/><ellipse class="cz" cx="80" cy="49" rx="13" ry="21" transform="rotate(120 80 49)"/><circle class="cz" cx="100" cy="60" r="14"/>'],
  ['Rocket', '🚀', '<circle class="cz" cx="164" cy="44" r="16"/><circle class="cz" cx="34" cy="40" r="6"/><polygon class="cz" points="70,128 52,168 82,150"/><polygon class="cz" points="130,128 148,168 118,150"/><path class="cz" d="M100 18 Q132 50 130 100 L130 150 L70 150 L70 100 Q68 50 100 18 Z"/><circle class="cz" cx="100" cy="82" r="15"/><polygon class="cz" points="80,150 120,150 100,194"/>'],
  ['Ice cream', '🍦', '<polygon class="cz" points="64,106 136,106 100,192"/><circle class="cz" cx="77" cy="92" r="25"/><circle class="cz" cx="123" cy="92" r="25"/><circle class="cz" cx="100" cy="60" r="27"/><circle class="cz" cx="100" cy="28" r="9"/>'],
  ['Car', '🚗', '<rect class="cz" x="0" y="170" width="200" height="30"/><path class="cz" d="M64 84 L136 84 L156 114 L44 114 Z"/><rect class="cz" x="18" y="112" width="164" height="42" rx="12"/><path class="cz" d="M72 92 L97 92 L97 112 L58 112 Z"/><path class="cz" d="M103 92 L128 92 L142 112 L103 112 Z"/><circle class="cz" cx="55" cy="156" r="17"/><circle class="cz" cx="145" cy="156" r="17"/><circle class="cz" cx="55" cy="156" r="6"/><circle class="cz" cx="145" cy="156" r="6"/>'],
  ['Turtle', '🐢', '<ellipse class="cz" cx="58" cy="142" rx="15" ry="10"/><ellipse class="cz" cx="142" cy="142" rx="15" ry="10"/><circle class="cz" cx="166" cy="110" r="18"/><circle cx="172" cy="104" r="3" fill="#2A2F38"/><path class="cz" d="M34 132 Q100 26 166 132 Z"/><polygon class="cz" points="100,70 118,85 112,108 88,108 82,85"/><circle class="cz" cx="64" cy="114" r="10"/><circle class="cz" cx="136" cy="114" r="10"/>'],
  ['Cat', '🐱', '<polygon class="cz" points="44,78 54,24 92,56"/><polygon class="cz" points="156,78 146,24 108,56"/><circle class="cz" cx="100" cy="104" r="62"/><ellipse class="cz" cx="78" cy="94" rx="10" ry="13"/><ellipse class="cz" cx="122" cy="94" rx="10" ry="13"/><polygon class="cz" points="92,116 108,116 100,126"/><path d="M100 126 Q90 142 80 134 M100 126 Q110 142 120 134 M38 112 L72 118 M38 128 L72 124 M162 112 L128 118 M162 128 L128 124" fill="none"/>'],
  ['Rainbow', '🌈', '<circle class="cz" cx="170" cy="40" r="16"/><path class="cz" d="M20 150 A80 80 0 0 1 180 150 L165 150 A65 65 0 0 0 35 150 Z"/><path class="cz" d="M35 150 A65 65 0 0 1 165 150 L150 150 A50 50 0 0 0 50 150 Z"/><path class="cz" d="M50 150 A50 50 0 0 1 150 150 L135 150 A35 35 0 0 0 65 150 Z"/><ellipse class="cz" cx="36" cy="156" rx="32" ry="17"/><ellipse class="cz" cx="164" cy="156" rx="32" ry="17"/>'],
];
const COLOUR_PAINTS = ['#E24A3F', '#F27A22', '#FFD43B', '#34A05B', '#12A0A0', '#5FB4E8', '#2E6BD4', '#8B4FCF', '#F06BA8', '#8A5A2B', '#21252C', '#FFFFFF'];

function startColoring(run) {
  let art = rnd(COLOUR_ART.length);
  let paint = COLOUR_PAINTS[0];
  let touched = false;
  const ask = mk('h2', 'ask act-ask', 'Pick a colour, then tap a part!');
  const pics = mk('div', 'draw-tools colour-pics');
  const page = mk('div', 'colour-page');
  const paints = mk('div', 'draw-tools');
  const save = mk('button', 'big-btn draw-save', 'Put it on the fridge ✓');
  const fridge = mk('div', 'fridge');
  run.stage.append(ask, pics, page, paints, save, fridge);
  const draw = () => {
    page.innerHTML = `<svg viewBox="0 0 200 200" role="img" aria-label="${COLOUR_ART[art][0]} to colour" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="#fff"/><g ${INKLINE}>${COLOUR_ART[art][2]}</g></svg>`;
    page.querySelectorAll('.cz').forEach((z) => z.setAttribute('fill', '#fff'));
    pics.querySelectorAll('.tool').forEach((b, i) => b.classList.toggle('is-on', i === art));
    touched = false;
  };
  pics.replaceChildren(...COLOUR_ART.map(([name, e], i) => {
    const b = mk('button', 'tool', e);
    b.setAttribute('aria-label', name);
    b.addEventListener('click', () => { sfx.pop(); art = i; draw(); });
    return b;
  }));
  paints.replaceChildren(...COLOUR_PAINTS.map((c, i) => {
    const b = mk('button', `tool tool--color${i === 0 ? ' is-on' : ''}`);
    b.style.setProperty('--sw', c);
    b.setAttribute('aria-label', c === '#FFFFFF' ? 'White' : `Colour ${i + 1}`);
    b.addEventListener('click', () => {
      sfx.pop();
      paint = c;
      paints.querySelectorAll('.is-on').forEach((x) => x.classList.remove('is-on'));
      b.classList.add('is-on');
    });
    return b;
  }));
  page.addEventListener('click', (e) => {
    const z = e.target.closest('.cz');
    if (!z) return;
    z.setAttribute('fill', paint);
    touched = true;
    sfx.place(COLOUR_PAINTS.indexOf(paint) % 8);
  });
  const renderFridge = () => {
    const list = loadDrawings();
    fridge.replaceChildren(...(list.length ? [mk('p', 'fridge-title', 'On the fridge')] : []), ...list.map((url, i) => {
      const d = mk('span', 'fridge-pic');
      d.style.setProperty('--tilt', `${((i % 3) - 1) * 4}deg`);
      const img = new Image();
      img.alt = '';
      img.src = url;
      d.append(img);
      return d;
    }));
  };
  save.addEventListener('click', () => {
    if (!touched) { speak('Colour something first!'); wiggle(save); return; }
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(page.querySelector('svg'))], { type: 'image/svg+xml' }));
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = 480;
      c.height = 480;
      const x = c.getContext('2d');
      x.fillStyle = '#fff';
      x.fillRect(0, 0, 480, 480);
      x.drawImage(img, 0, 0, 480, 480);
      URL.revokeObjectURL(url);
      saveDrawing(c.toDataURL('image/jpeg', 0.75));
      J.drawings += 1;
      renderFridge();
      party(save);
      sfx.cheer();
      speak('Beautiful! It’s on the fridge!');
      complete(run, { pts: 4, keep: true });
      touched = false;
    };
    img.src = url;
  });
  draw();
  renderFridge();
  speak('Pick a colour, then tap a part!');
}

/* ---------- Dot to dot ---------------------------------------------------
   Join the dots in order and a picture appears. The youngest count to
   seven; older children count in twos, threes, fives and tens, or go
   A to Z. */

const STAR_POINTS = range(0, 9).map((i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5;
  const r = i % 2 ? 19 : 43;
  return [Math.round(50 + Math.cos(a) * r), Math.round(53 + Math.sin(a) * r)];
});
const DOT_PICTURES = [
  ['house', '🏠', [[22, 88], [22, 48], [50, 16], [78, 48], [78, 88]], '#E24A3F'],
  ['kite', '🪁', [[50, 8], [84, 40], [50, 92], [16, 40]], '#2E6BD4'],
  ['boat', '⛵', [[50, 10], [82, 56], [94, 64], [76, 86], [24, 86], [8, 62], [48, 62]], '#12A0A0'],
  ['star', '⭐', STAR_POINTS, '#F2A122'],
  ['heart', '❤️', [[50, 88], [18, 58], [12, 36], [24, 18], [42, 20], [50, 34], [58, 20], [76, 18], [88, 36], [82, 58]], '#E2588F'],
  ['rocket', '🚀', [[50, 6], [66, 28], [66, 68], [82, 86], [60, 80], [50, 94], [40, 80], [18, 86], [34, 68], [34, 28]], '#8B4FCF'],
  ['fish', '🐟', [[10, 50], [26, 32], [50, 24], [72, 32], [82, 43], [96, 28], [96, 72], [82, 57], [72, 68], [50, 76], [26, 68]], '#F27A22'],
  ['tree', '🌲', [[50, 6], [78, 44], [62, 44], [86, 74], [58, 74], [58, 94], [42, 94], [42, 74], [14, 74], [38, 44], [22, 44]], '#34A05B'],
];

function dotLabels(count, d) {
  if (d <= 2) return range(1, count).map(String);
  const kind = pick(d === 3 ? ['two', 'five', 'abc'] : ['five', 'ten', 'abc', 'three']);
  if (kind === 'abc') return range(0, count - 1).map((i) => String.fromCharCode(65 + i));
  const step = { two: 2, three: 3, five: 5, ten: 10 }[kind];
  return range(1, count).map((i) => String(i * step));
}

function startDots(run) {
  const pics = run.d === 0 ? DOT_PICTURES.slice(0, 3) : run.d === 1 ? DOT_PICTURES.slice(0, 6) : DOT_PICTURES;
  const queue = sample(pics, ageIdx() === 0 ? 1 : 2);
  run.total = queue.length;
  const ui = quizUi(run);
  run.ui = ui;
  const board = mk('div', 'dot-board');
  run.stage.append(ui.top, ui.ask, ui.rep, board, ui.explain);
  let pic = 0;
  const show = () => {
    if (pic >= queue.length) { complete(run, { q: run.q, r: run.r, stars: 3, pts: 3, title: 'Join-the-dots star!' }); return; }
    const [name, e, pts, colour] = queue[pic];
    const labels = dotLabels(pts.length, run.d);
    let next = 0;
    run.wrong = 0;
    run.round = pic;
    actDots(run, ui.dots);
    ui.ask.textContent = `Join the dots: ${labels.slice(0, 3).join(', ')}…`;
    run.cur = { ask: ui.ask.textContent, say: `Join the dots, starting at ${labels[0]}.` };
    ui.explain.textContent = '';
    board.classList.remove('is-done');
    board.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><polygon class="dot-fill" points="${pts.map((p) => p.join(',')).join(' ')}" fill="${colour}"/><polyline class="dot-line" points="" fill="none" stroke="${colour}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="dot-reveal" aria-hidden="true">${e}</span>`;
    const line = board.querySelector('.dot-line');
    const drawn = [];
    const buttons = pts.map(([x, y], i) => {
      const b = mk('button', 'dot-pt', labels[i]);
      /* Inset by half a dot, like the drawing, so an edge dot stays on the board. */
      b.style.left = `calc(22px + ${x} * (100% - 44px) / 100)`;
      b.style.top = `calc(22px + ${y} * (100% - 44px) / 100)`;
      b.setAttribute('aria-label', `Dot ${labels[i]}`);
      b.addEventListener('click', () => {
        if (b.classList.contains('is-joined') || board.classList.contains('is-done')) return;
        if (i !== next) {
          run.wrong += 1;
          wiggle(b);
          sfx.wrong();
          pipOops(run);
          buttons[next].classList.add('is-next');
          return;
        }
        b.classList.add('is-joined');
        b.classList.remove('is-next');
        drawn.push(`${x},${y}`);
        line.setAttribute('points', drawn.join(' '));
        sfx.place(i % 8);
        next += 1;
        if (run.d <= 1 && next < pts.length) buttons[next].classList.add('is-next');
        if (next < pts.length) return;
        drawn.push(`${pts[0][0]},${pts[0][1]}`);
        line.setAttribute('points', drawn.join(' '));
        board.classList.add('is-done');
        run.q += 1;
        if (!run.wrong) run.r += 1;
        sfx.right();
        pipRight(run, !run.wrong);
        party(board);
        ui.explain.textContent = `It’s a ${name}!`;
        speak(`It's a ${name}!`);
        pic += 1;
        later(run, show, 2200);
      });
      board.append(b);
      return b;
    });
    if (run.d <= 1) buttons[0].classList.add('is-next');
    speak(run.cur.say);
  };
  show();
}

/* ---------- Number sprint -------------------------------------------------
   As many as you can in a minute, against nobody but yourself: the
   best score is kept, and beating it is the celebration. A wrong
   answer only wiggles. */

function sprintQuestion(d) {
  let ask;
  let ans;
  if (d === 0) { const a = 1 + rnd(9); ask = `What comes after ${a}?`; ans = a + 1; }
  else if (d === 1) { const a = 1 + rnd(9); const b = 1 + rnd(10 - a); ask = `${a} + ${b}`; ans = a + b; }
  else if (d === 2) {
    if (Math.random() < 0.5) { const a = 2 + rnd(9); const b = 1 + rnd(9); ask = `${a} + ${b}`; ans = a + b; }
    else { const a = 6 + rnd(13); const b = 1 + rnd(a - 1); ask = `${a} − ${b}`; ans = a - b; }
  } else {
    const t = d === 3 ? pick([2, 5, 10]) : 2 + rnd(11);
    const b = 1 + rnd(d === 3 ? 10 : 12);
    if (d >= 4 && Math.random() < 0.3) { ask = `${t * b} ÷ ${t}`; ans = b; } else { ask = `${b} × ${t}`; ans = t * b; }
  }
  return { ask, ans, opts: nearChoices(ans, 3, [ans + 1, ans - 1, ans + 2, ans - 2, ans + 10]) };
}

function startSpeed(run) {
  const secs = [40, 60, 60][ageIdx()];
  const best = J.best[run.def.id] || 0;
  const ui = quizUi(run);
  run.ui = ui;
  const head = mk('div', 'sprint-head', `<span class="sprint-score">0</span><span class="sprint-best">Best: ${best}</span>`);
  const bar = mk('div', 'sprint-bar', '<i></i>');
  const go = mk('button', 'big-btn', 'Ready, steady, go! ▶');
  ui.ask.textContent = `How many can you get in ${secs} seconds?`;
  run.stage.append(ui.top, head, bar, ui.ask, ui.box, go);
  let score = 0;
  let live = false;
  let q = null;
  let wrongHere = false;
  const ask = () => {
    q = sprintQuestion(run.d);
    wrongHere = false;
    ui.ask.textContent = q.ask;
    ui.box.className = 'act-choices n3 sprint-choices';
    ui.box.replaceChildren(...choiceTiles(q.opts.map((x) => numChoice(x, q.ans))));
  };
  const end = () => {
    if (!live) return;
    live = false;
    const record = score > best;
    if (record) J.best[run.def.id] = score;
    complete(run, {
      q: run.q, r: run.r, stars: score >= 5 ? 3 : score ? 2 : 1, pts: Math.max(2, score),
      title: record ? 'New record!' : 'Time’s up!',
      line: record ? `${score} right — your best ever!` : `You got ${score}. Your best is ${best}.`,
    });
  };
  run.finishNow = end;
  ui.box.addEventListener('click', (e) => {
    const b = e.target.closest('.act-choice');
    if (!b || !live) return;
    if (!b.choice.ok) { wrongHere = true; wiggle(b); sfx.wrong(); return; }
    score += 1;
    run.q += 1;
    if (!wrongHere) run.r += 1;
    head.querySelector('.sprint-score').textContent = String(score);
    sfx.place(Math.min(score, 12));
    buzz(BUZZ.step);
    if (best && score === best + 1) { head.classList.add('is-record'); speak('New record!'); }
    ask();
  });
  go.addEventListener('click', () => {
    go.remove();
    live = true;
    bar.firstChild.style.transitionDuration = `${secs}s`;
    requestAnimationFrame(() => requestAnimationFrame(() => bar.classList.add('is-running')));
    ask();
    for (let s = 1; s <= 5; s++) later(run, sfx.tick, (secs - s) * 1000);
    later(run, end, secs * 1000);
  });
  speak(`How many can you get in ${secs} seconds?${best ? ` Your best is ${best}.` : ''}`);
}

/* ---------- Mystery photo ----------------------------------------------------
   A photograph starts zoomed right in and blurred, and slowly comes
   into focus. Guess it as soon as you know. */

function startReveal(run) {
  const total = [4, 5, 6][ageIdx()];
  run.total = total;
  const ui = quizUi(run);
  run.ui = ui;
  const box = mk('div', 'reveal-box');
  run.stage.append(ui.top, ui.ask, box, ui.box, ui.explain);
  ui.ask.textContent = 'What’s in the picture?';
  run.cur = { ask: 'What’s in the picture?' };
  const little = ageIdx() === 0;
  ui.box.addEventListener('click', (e) => {
    const b = e.target.closest('.act-choice');
    if (!b || run.locked || state.act !== run) return;
    if (!b.choice.ok) { run.wrong += 1; wiggle(b); sfx.wrong(); pipOops(run); return; }
    run.locked = true;
    box.classList.add('is-open');
    b.classList.add('is-right');
    sfx.right();
    pipRight(run, !run.wrong);
    run.q += 1;
    if (!run.wrong) run.r += 1;
    run.round += 1;
    actDots(run, ui.dots);
    ui.explain.textContent = `${run.item.word}!`;
    party(b);
    /* Naming the picture is the lesson, so this one is always said. */
    later(run, () => speak(`${run.item.word}.`), 400);
    later(run, round, 2600);
  });
  const round = () => {
    if (run.round >= total) { complete(run, { q: run.q, r: run.r }); return; }
    const item = pick(pictureAll);
    run.item = item;
    const same = PICTURE_GROUPS[item.group].list.filter((x) => x !== item);
    const pool = run.d >= 3 && same.length >= 3 ? same : pictureAll.filter((x) => x.group !== item.group);
    const choices = shuffled([item, ...sample(pool, run.n - 1)]);
    const img = new Image();
    img.alt = '';
    img.className = 'reveal-img';
    img.style.transformOrigin = `${20 + rnd(60)}% ${20 + rnd(60)}%`;
    img.onload = () => requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('is-opening')));
    img.onerror = () => { box.textContent = item.emoji; box.classList.add('is-open'); };
    box.className = 'reveal-box';
    box.replaceChildren(img);
    img.src = `photos/${item.slug}.jpg`;
    ui.explain.textContent = '';
    run.wrong = 0;
    run.locked = false;
    actDots(run, ui.dots);
    ui.box.className = `act-choices n${choices.length}${little ? '' : ' act-choices--text'}`;
    ui.box.replaceChildren(...choiceTiles(choices.map((x) => ({
      html: little ? `<span class="emo">${x.emoji}</span>` : `<span class="txt">${x.word}</span>`, label: x.word, ok: x === item,
    }))));
    askAloud(run, 'What’s in the picture?');
  };
  round();
}

/* ---------- The new games, in their subjects ----------------------------- */

[
  { id: 'pop-num', topic: 'maths', title: 'Number bubbles', mark: '🫧', ages: [0, 2], type: 'bubbles', pop: 'num' },
  { id: 'sprint', topic: 'maths', title: 'Number sprint', mark: '⏱️', ages: [0, 2], type: 'speed' },
  { id: 'trace-num', topic: 'maths', title: 'Trace numbers', mark: '✏️', ages: [0, 1], type: 'trace', trace: 'num', area: 'body' },
  { id: 'pop-abc', topic: 'reading', title: 'Letter bubbles', mark: '🫧', ages: [0, 2], type: 'bubbles', pop: 'abc' },
  { id: 'trace', topic: 'reading', title: 'Trace letters', mark: '✏️', ages: [0, 2], type: 'trace', trace: 'abc', area: 'body' },
  { id: 'pop-world', topic: 'science', title: 'Nature bubbles', mark: '🫧', ages: [0, 2], type: 'bubbles', pop: 'world' },
  { id: 'reveal', topic: 'science', title: 'Mystery photo', mark: '🔍', ages: [0, 2], type: 'reveal' },
  { id: 'jigsaw', topic: 'puzzles', title: 'Photo jigsaw', mark: '🖼️', ages: [0, 2], type: 'jigsaw' },
  { id: 'dots', topic: 'puzzles', title: 'Dot to dot', mark: '✳️', ages: [0, 2], type: 'dots' },
  { id: 'colour', topic: 'create', title: 'Colouring book', mark: '🖌️', ages: [0, 2], type: 'color' },
].forEach((a) => {
  const def = { type: 'quiz', area: TOPICS[a.topic].area, ...a };
  ACTIVITIES.push(def);
  ACT[def.id] = def;
});

STICKERS.push(
  ['friend1', '🥚', 'First friend', 'Hatch an egg, or finish a world on the Journey.', () => Object.keys(J.friends).length >= 1],
  ['friend10', '🐾', 'Animal family', 'Find 10 animal friends.', () => Object.keys(J.friends).length >= 10],
  ['level10', '🧗', 'Climber', 'Reach level 10 on the Journey.', () => J.map.at >= 9],
  ['world1', '🏁', 'World explorer', 'Finish a whole world on the Journey.', () => J.map.at >= PER_WORLD],
  ['tracer', '✏️', 'Neat writer', 'Trace 10 letters or numbers.', () => J.traced >= 10],
  ['sprint', '⏱️', 'Speedy', 'Get 10 in a Number sprint.', () => (J.best.sprint || 0) >= 10],
  ['jigsaw', '🖼️', 'Puzzle pro', 'Finish 3 photo jigsaws.', () => ((J.acts.jigsaw && J.acts.jigsaw.n) || 0) >= 3],
);

/* ---------- Backup, and moving to a new device ----------------------------
   No account means no cloud copy, so a grown-up can take one: every
   child's progress, drawings and settings in one small file, and the
   same file read back on another device. Recordings stay behind —
   they are the grown-up's voice, and large. */

const BACKUP_KEY = /^wekids-[a-z-]+(:p\d+)?$/;

function backupFile() {
  const data = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (BACKUP_KEY.test(key)) data[key] = localStorage.getItem(key);
    }
  } catch { /* nothing to read */ }
  return { app: 'wekids', version: el('appVersion').textContent, saved: new Date().toISOString(), data };
}

el('backupSave').addEventListener('click', () => {
  save();
  saveJourney();
  const blob = new Blob([JSON.stringify(backupFile())], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `wekids-backup-${dayKey()}.json`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  el('backupNote').textContent = 'Saved. Keep the file somewhere safe, or open it on the new device.';
});

el('backupFile').addEventListener('change', async (e) => {
  const file = e.target.files && e.target.files[0];
  e.target.value = '';
  if (!file) return;
  const note = el('backupNote');
  try {
    if (file.size > 5 * 1024 * 1024) throw new Error('too big');
    const b = JSON.parse(await file.text());
    const entries = b && b.app === 'wekids' && b.data && typeof b.data === 'object' ? Object.entries(b.data) : [];
    if (!entries.length || !entries.every(([k, v]) => BACKUP_KEY.test(k) && typeof v === 'string')) throw new Error('not a backup');
    if (!confirm('Replace everything on this device with the backup? This can’t be undone.')) return;
    Object.keys(localStorage).filter((k) => BACKUP_KEY.test(k)).forEach((k) => localStorage.removeItem(k));
    entries.forEach(([k, v]) => localStorage.setItem(k, v));
    try { sessionStorage.setItem('wekids-picked', '1'); } catch { /* asks who is playing */ }
    location.reload();
  } catch {
    note.textContent = 'That file isn’t a WeKids backup.';
  }
});

SCREEN_DRAW.map = renderMap;
SCREEN_DRAW.friends = renderFriends;

/* The home screen's Journey button and the egg in Pip's arms. */
function renderHomeExtras() {
  el('mapLevel').textContent = `Level ${J.map.at + 1} · ${worldName(Math.floor(J.map.at / PER_WORLD))}`;
  const egg = el('eggBtn');
  eggRing(egg);
  egg.setAttribute('aria-label', J.egg >= EGG_SIZE ? 'Your egg is ready to hatch!' : `Your egg: ${J.egg} of ${EGG_SIZE} stars`);
}

el('mapBtn').addEventListener('click', () => { sfx.pop(); mapJumped = false; navigate({ screen: 'map' }); });
el('eggBtn').addEventListener('click', () => { sfx.pop(); navigate({ screen: 'friends' }); });

/* ---------- Start-up for the garden ------------------------------- */

checkStickers({ quiet: true });
renderAgeSwitches();

let pickedThisVisit = true;
try { pickedThisVisit = sessionStorage.getItem('wekids-picked') === '1'; } catch { /* no picker without storage */ }
if (PROFILES.list.length > 1 && !pickedThisVisit) showWho();


/* ---------- Go ----------------------------------------------- */

buildGrids();
primePanels();
/* After the grids, because it rebuilds three of them: puts the board
   back into the language it was left in — switch, tiles, hints and
   panels together. */
applyLang();
el('scoreNum').textContent = state.stars;
renderSound();
renderFocusMode();
renderLetterMode();
loadOwnVoices();
booted = true;
shownLangs = activeLangs().join(',');
shownAvail = availKey();

/* Once, on a board nobody has set up yet. */
if (!state.chosen) whenVoicesKnown(openLangPicker);

const params = new URLSearchParams(location.search);

/* The home-screen icon can carry a long-press menu — see `shortcuts` in
   the manifest — and each entry is this same page with a ?screen= on
   it. It opens on top of the home menu, so back goes home. Anything
   the board has no module for stays on the home menu, so a stale
   bookmark can't open an empty door.

   ?screen=bangla is one such stale bookmark, and a real one: it is
   what the বাংলা shortcut pointed at while Bangla was a tab of its
   own. It now means the letters, in Bangla. */
const asked = params.get('screen');
const wanted = asked === 'bangla' ? 'letters' : asked;

/* A shortcut can name a language too. One that isn't switched on is
   ignored rather than switched on — a shortcut is a way in, not a
   setting. */
const askedLang = asked === 'bangla' ? 'bn' : params.get('lang');
if (askedLang && activeLangs().includes(askedLang)) setLang(askedLang);

/* The app shortcuts open the adventure too, which has no card. */
const known = [...document.querySelectorAll('.home-card')].map((t) => t.dataset.screen).concat(['today', 'map', 'friends']);
/* Always start on the home menu, so back from a shortcut lands there. */
history.replaceState({ nav: { screen: 'home' }, depth: 0 }, '');
applyNav({ screen: 'home' });
if (known.includes(wanted)) navigate({ screen: wanted });

/* The preloader in index.html leaves once the first screen is drawn:
   two frames later, so it fades over a finished board, never a blank
   one. On the first opening of a visit it waits until the mark has
   landed (0.65 s from the start), so a fast load never cuts it off
   mid-bounce; a reload in the same visit fades at once. Its own CSS
   takes it away after twelve seconds whatever happens. */
(() => {
  const boot = el('boot');
  if (!boot) return;
  let first = true;
  try {
    first = !sessionStorage.getItem('wekids-boot');
    sessionStorage.setItem('wekids-boot', '1');
  } catch { /* storage off: treat every opening as the first */ }
  setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(() => {
    boot.classList.add('is-done');
    setTimeout(() => boot.remove(), 700);
  })), first ? Math.max(0, 650 - performance.now()) : 0);
})();
