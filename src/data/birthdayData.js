import memory1 from '../assets/images/memory-1.jpg';
import memory2 from '../assets/images/memory-2.jpg';
import memory3 from '../assets/images/memory-3.jpg';
import memory4 from '../assets/images/memory-4.jpg';
import memory5 from '../assets/images/memory-5.jpg';
import memory6 from '../assets/images/memory-6.jpg';
import musicCover from '../assets/images/music-cover.jpg';
import favoriteMoment from '../assets/images/favorite-moment.jpg';
import ourSongAudio from '../assets/music/Paul Partohap - P.S. I LOVE YOU (Lyric Video).mp3';

/**
 * ============================================================
 *  CENTRAL PERSONAL CONFIGURATION
 *  Edit only this file to personalize every text, photo, date,
 *  song, and message across the entire website!
 * ============================================================
 */
export const birthdayData = {
  projectTitle: 'A Little Surprise For You',
  tagline: '',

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
    'Hari ini bukan sekadar hari biasa. Hari ini adalah hari di mana seseorang yang begitu luar biasa sepertimu hadir ke dunia ini.',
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
      title: 'Senyumanmu yang indah',
    },
    {
      id: 2,
      icon: 'sparkles',
      title: 'Suaramu yang kadang buatku kangen',
    },
    {
      id: 3,
      icon: 'heart',
      title: 'Hatimu yang baik',
    },
    {
      id: 4,
      icon: 'coffee',
      title: 'Clingymu yang aku sukai',
    },
    {
      id: 5,
      icon: 'sun',
      title: 'Marahmu yang kadang buatku tertawa',
    },
    {
      id: 6,
      icon: 'flower',
      title: 'Penyayang',
    },
  ],

  // Section 6: Our Song
  // Replace the audio file in src/assets/music/ and update the import above anytime.
  music: {
    title: 'P.S. I LOVE YOU',
    artist: 'Paul Partohap',
    note: '',
    source: ourSongAudio,
    cover: musicCover,
  },

  // Section 7: Make a Wish
  cake: {
    eyebrow: '',
    heading: 'Sampaikan Permohonanmu dihari ulang tahunmu',
    subtitle: 'Sebelum kamu lanjut bayangin kue ini ada didekat kamu disaat aku gak bisa buat ngerayain bersama heheheheh',
    successTitle: 'Semoga Semua Keinginanmu Terkabul!',
    successSubtitle: 'Dan jika suatu saat keinginanmu habis, dengan senang hati aku akan menghabiskan setiap hari ulang tahunmu untuk membantu mewujudkan keinginanmu.',
  },

  // Section 8: The Secret Message
  secret: {
    teaserEyebrow: 'Wait... One Last Surprise',
    teaserHeading: "Wait... There's One More Thing!",
    hint: 'Tap the gift box to unwrap your secret note.',
    label: 'Just Between Us',
    message:
      'Terima kasih telah menerimaku walaupun itu masih belom sepenuhnya menerima, dan makasih juga udah ada disini yang setiap hari kadang berantem kadang pengen bilang masing masing cuman pada akhirnya tetap bersama kembali, emang hidup tuh kalo gak ada masalah sama kamu kayak hampa aja pengen bercandain kamu yang kadang ujung ujung nya malah ngambek beneran hahahaha tapi seru apalagi kalo udah pusing soal apapun itu dengerin suara kamu aja kek udah bikin ngantuk bikin pengen kamu ngomong trus tapi aku tidur hehehe.',
  },

  loveQuestion: {
    question: 'Kamu sayang aku kan?',
    yesLabel: 'Iya',
    noLabel: 'Tidak',
    yesResponse: 'Beneran sayang aku? Aku juga sayang kamu!',
  },

  // Section 9: Final Moment
  favoritePhoto: {
    image: favoriteMoment,
    caption: 'Bagian favorit yang nantinya akan dinanti nanti',
  },
  finalHeading: 'Happy Birthday Once Again, My Love.',
  finalSubtitle: '',
  closingMessage: 'I love you. Happy Birthday!',
};
