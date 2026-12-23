import memory1 from '../assets/images/memory-1.jpg';
import memory2 from '../assets/images/memory-2.jpg';
import memory3 from '../assets/images/memory-3.jpg';
import memory4 from '../assets/images/memory-4.jpg';
import memory5 from '../assets/images/memory-5.jpg';
import memory6 from '../assets/images/memory-6.jpg';
import musicCover from '../assets/images/music-cover.jpg';
import favoriteMoment from '../assets/images/favorite-moment.jpg';
import ourSongAudio from '../assets/music/Sampai Jadi Debu - Banda Neira (Saxophone Cover by Dori Wirawan).mp3';

/**
 * ============================================================
 *  CENTRAL PERSONAL CONFIGURATION
 *  Edit only this file to personalize every text, photo, date,
 *  song, and message across the entire website!
 * ============================================================
 */
export const birthdayData = {
  projectTitle: 'A Little Surprise For You',
  tagline: 'Every little moment with you deserves to be celebrated.',

  // Names & Date
  senderName: 'Ravika Cinta Diniyah',
  recipientName: 'Ravika Cinta Diniyah',
  age: null, // Optional: set to e.g. 22 to display her birthday age
  birthdayDate: '2026-12-28',

  // Section 1: The Secret Entrance
  entrance: {
    eyebrow: 'A Little Surprise For You',
    heading: 'Hey, Beautiful...',
    subtitle: 'Someone has prepared something special for you.',
    buttonLabel: 'Open Your Surprise',
  },

  // Section 2: Birthday Hero
  heroMessage: 'Happy Birthday, My Love!',
  heroSubheading:
    'Today is not just another day. Today is the day someone as wonderful as you came into this world.',
  heroButtonLabel: 'Discover Your Surprise',

  // Section 3: A Letter From My Heart
  letter: {
    label: 'A little letter for you',
    title: 'A Letter From My Heart',
    salutation: 'Dearest,',
    // Each string becomes a warm paragraph revealed softly after the envelope opens
    paragraphs: [
      'Selamat ulang tahun untuk orang yang setiap harinya selalu punya kemarahan yang terkadang bisa membuatku kesal, tetapi terkadang juga membuatku tertawa karena tingkah marahmu yang menurutku lucu. Hehehe.',
      'Sebelumnya, maaf ya karena aku belum bisa memberikan kado yang spesial seperti orang-orang di luar sana. Aku hanya bisa memberikan ini sebagai hadiah kecil dariku. Mungkin memang tidak seberapa, tetapi aku berharap kamu bisa menyukai dan menghargainya, karena aku membuat ini khusus untuk seseorang yang spesial.',
      'Untuk doa dariku, semoga kamu selalu menjadi anak yang berbakti kepada kedua orang tua, diberikan kesehatan, dilancarkan segala urusannya, dimudahkan dalam mencapai apa yang kamu inginkan, dan tentunya selalu diberikan kebahagiaan di mana pun kamu berada. Jangan lupa juga untuk menjaga kesehatanmu, jangan terlalu sering memaksakan diri, jangan lupa istirahat, karena aku masih ingin bisa Discord-an sama kamu dalam waktu yang lama. Hehehe.',
      'Dan satu hal yang terkadang masih membuatku heran, kenapa kamu tidak memilih orang lain saja? Orang yang mungkin ketika kamu membutuhkan sesuatu bisa langsung membantumu, atau seseorang yang selalu punya cara untuk menghiburmu. Tapi entah kenapa, kamu masih memilih untuk berada di sini dan menghabiskan waktu bersamaku.',
      'Terima kasih karena sudah mau hadir, berbagi cerita, tertawa bersama, bahkan terkadang membuatku pusing dengan segala tingkah dan kemarahanmu. Aku mungkin tidak selalu bisa memberikan sesuatu yang kamu butuhkan, tidak selalu punya kata-kata yang tepat untuk menghiburmu, tetapi aku berharap kehadiranku bisa menjadi salah satu hal kecil yang membuat hari-harimu lebih menyenangkan.',
    ],
    closing: 'With all my love, always.',
  },

  // Section 4: Our Little Memories (Polaroid Scrapbook)
  // To replace photos, swap files in src/assets/images/ or update the imports above.
  memories: [
    {
      id: 1,
      image: memory1,
      caption: 'Slow mornings & warm coffee with you',
      date: 'Morning Date',
      description:
        'Nothing beats sitting across from you by the window, sharing warm pastries, and forgetting to check the time.',
      rotation: -2.4,
      tapePosition: 'center',
    },
    {
      id: 2,
      image: memory2,
      caption: 'Chasing pastel sunsets together',
      date: 'Golden Hour',
      description:
        'Even the quietest waves feel magical when I get to watch the sky turn blush pink standing right beside you.',
      rotation: 2.1,
      tapePosition: 'left',
    },
    {
      id: 3,
      image: memory3,
      caption: 'Just because you deserved flowers',
      date: 'Little Gesture',
      description:
        'I still think about how your eyes lit up over blush roses—I would buy you a hundred more just to see that look again.',
      rotation: -1.6,
      tapePosition: 'right',
    },
    {
      id: 4,
      image: memory4,
      caption: 'Our little picnic under glowing lights',
      date: 'Sweet Evening',
      description:
        'Strawberries, soft music, fairy lights, and your laugh echoing across the meadow. Pure perfection.',
      rotation: 2.8,
      tapePosition: 'center',
    },
    {
      id: 5,
      image: memory5,
      caption: 'Holding your hand is my favorite place',
      date: 'Spring Walk',
      description:
        'Petals drifting all around us, yet the only thing I wanted to remember was how naturally your hand fit in mine.',
      rotation: -2.1,
      tapePosition: 'left',
    },
    {
      id: 6,
      image: memory6,
      caption: 'Late-night talks beneath fairy lights',
      date: 'Under the Stars',
      description:
        'Warm drinks, soft city bokeh, and endless conversations about everything and nothing at all.',
      rotation: 1.8,
      tapePosition: 'right',
    },
  ],

  // Section 5: Little Things I Love About You
  reasons: [
    {
      id: 1,
      icon: 'smile',
      title: 'Your Beautiful Smile',
      teaser: 'The quickest way to brighten even my heaviest day.',
      note: 'There is something effortlessly warm about your smile. It shows up and suddenly every little worry I carried feels a whole lot lighter.',
    },
    {
      id: 2,
      icon: 'sparkles',
      title: 'The Way You Laugh',
      teaser: 'Honestly my favorite sound in the entire world.',
      note: 'When you truly laugh and forget to hold back, it makes me want to collect a thousand tiny moments just to hear it again.',
    },
    {
      id: 3,
      icon: 'heart',
      title: 'Your Kind Heart',
      teaser: 'Gentle, thoughtful, and always caring about others.',
      note: 'I admire how genuinely you notice the people around you. The kindness you give so quietly is one of the rarest things about you.',
    },
    {
      id: 4,
      icon: 'coffee',
      title: 'Your Little Habits',
      teaser: 'Every tiny quirk that makes you unmistakably you.',
      note: 'The small rituals, the expressions when you focus, the way you remember tiny details—I adore every single one of them.',
    },
    {
      id: 5,
      icon: 'sun',
      title: 'How You Make Days Better',
      teaser: 'Turning ordinary afternoons into treasured stories.',
      note: 'Whether we are dressed up going somewhere special or doing absolutely nothing together, somehow you make every day feel worth keeping.',
    },
    {
      id: 6,
      icon: 'flower',
      title: 'Simply Being You',
      teaser: 'No pretending, no perfection needed—just you.',
      note: 'You never have to be anything other than yourself. Loving you as you are, right in this moment, is the easiest thing I have ever done.',
    },
  ],

  // Section 6: Our Song
  // Replace the audio file in src/assets/music/ and update the import above anytime.
  music: {
    title: 'Sampai Jadi Debu',
    artist: '',
    note: '"Ku aman ada bersamamu, selamanya.\nSampai kita tua, sampai jadi debu."',
    source: ourSongAudio,
    cover: musicCover,
  },

  // Section 7: Make a Wish
  cake: {
    eyebrow: 'A Little Tradition',
    heading: 'Make a Wish',
    subtitle: 'Before you continue, pause for a second and dream of something wonderful for the year ahead.',
    instruction: 'Close your eyes, make a heartfelt wish, then tap each glowing candle—or gently blow into your microphone.',
    successTitle: 'May all your wishes come true!',
    successSubtitle: 'And if you ever run out of wishes, I will gladly spend every birthday helping the next one come true.',
  },

  // Section 8: The Secret Message
  secret: {
    teaserEyebrow: 'Wait... One Last Surprise',
    teaserHeading: "Wait... There's One More Thing!",
    hint: 'Tap the gift box to unwrap your secret note.',
    label: 'Just Between Us',
    message:
      'You will always be someone deeply special to me. Thank you for letting me love you, learn you, and walk beside you through every season. If I could give you one thing today, it would be the ability to see yourself through my eyes—so you would finally realize how extraordinary you truly are.',
    footnote: 'Saved for you, always and forever.',
  },

  // Section 9: Final Moment
  favoritePhoto: {
    image: favoriteMoment,
    caption: 'My favorite place will always be right next to you.',
  },
  finalHeading: 'Happy Birthday Once Again, My Love.',
  finalSubtitle:
    'Thank you for being part of my story. I hope this little surprise makes your day a little more special.',
  closingMessage: 'I love you. Happy Birthday!',
};
