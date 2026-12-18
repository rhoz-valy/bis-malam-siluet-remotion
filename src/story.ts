export const fps = 30;

export type StoryMood = 'dawn' | 'quiet' | 'warning' | 'fear' | 'night' | 'red';

export type StoryScene = {
  title: string;
  narration: string;
  mood: StoryMood;
  durationInFrames: number;
};

export const story: StoryScene[] = [
  {
    title: 'Malam Satu Suro',
    narration: 'Di penghujung bulan Jawa, beberapa pintu dipercaya lebih tipis daripada biasanya.',
    mood: 'dawn',
    durationInFrames: 2250,
  },
  {
    title: 'Pesan dari Ibu',
    narration: 'Arga pulang ke kampung setelah bertahun-tahun. Pesan ibunya tetap sama: jangan keluar saat malam Satu Suro.',
    mood: 'quiet',
    durationInFrames: 2250,
  },
  {
    title: 'Jam Dua Belas',
    narration: 'Arga tertawa mendengar larangan itu. Ia mengira mitos hanya dibuat untuk menakut-nakuti anak-anak.',
    mood: 'quiet',
    durationInFrames: 2250,
  },
  {
    title: 'Bunyi dari Jalan',
    narration: 'Namun saat lonceng desa berdentang dua belas kali, sebuah langkah berhenti tepat di depan rumahnya.',
    mood: 'warning',
    durationInFrames: 2250,
  },
  {
    title: 'Bayangan Bertopeng',
    narration: 'Di balik tirai, bayangan berwajah kosong menatap Arga seolah sudah mengenalnya sejak lama.',
    mood: 'fear',
    durationInFrames: 2250,
  },
  {
    title: 'Larangan Lama',
    narration: 'Nenek mengatakan, larangan keluar bukan untuk menghindari hantu. Larangan itu untuk menghindari nama kita dipanggil.',
    mood: 'night',
    durationInFrames: 2250,
  },
  {
    title: 'Gerbang Desa',
    narration: 'Ketika pintu terbuka, desa tampak sepi. Tetapi di ujung jalan, orang-orang yang pernah hilang berdiri dalam satu barisan.',
    mood: 'red',
    durationInFrames: 2250,
  },
  {
    title: 'Suara yang Mirip Ibu',
    narration: 'Suara ibunya memanggil dari luar. Arga hampir membuka pintu—hingga ia melihat ibu berdiri di belakangnya.',
    mood: 'fear',
    durationInFrames: 2250,
  },
  {
    title: 'Kain Merah',
    narration: 'Ibu menyuruh Arga membungkus lampu, menutup telinga, dan tidak menjawab satu panggilan pun.',
    mood: 'warning',
    durationInFrames: 2250,
  },
  {
    title: 'Matahari Pertama',
    narration: 'Barisan bayangan menghilang ketika cahaya pagi menyentuh tanah, tetapi satu jejak kaki masih ada di rumah.',
    mood: 'night',
    durationInFrames: 2250,
  },
  {
    title: 'Nama Terakhir',
    narration: 'Di bawah meja, Arga menemukan daftar keluarga tua. Namanya tertulis paling akhir. Besok malamnya sudah dihapus.',
    mood: 'red',
    durationInFrames: 2250,
  },
  {
    title: 'Pesan untuk Kita',
    narration: 'Tak semua mitos meminta kita percaya. Kadang mitos hanya mengingatkan agar kita mendengar.',
    mood: 'dawn',
    durationInFrames: 2250,
  },
];

export const storyDurationInFrames = story.reduce(
  (total, scene) => total + scene.durationInFrames,
  0,
);
