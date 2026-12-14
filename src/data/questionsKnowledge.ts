import { QuestionItem } from '../types/game';
import {
  buildPictureOptions,
  buildTextOptions,
  makeSelectQ,
  makeSequenceQ,
} from './questionUtils';

type QBankByLevel = Record<1 | 2 | 3 | 4 | 5, QuestionItem[]>;

const HEWAN_HABITAT: QBankByLevel = {
  1: [
    makeSelectQ({
      id: 'hh-1-1',
      prompt: 'Hewan manakah yang hidup di dalam air dan berenang dengan sirip?',
      hint: 'Ia bernapas di air dan suka berenang di kolam atau laut.',
      explanation: 'Ikan adalah hewan air yang berenang memakai sirip.',
      options: buildPictureOptions(
        { key: 'fish', label: 'Ikan' },
        [
          { key: 'cat', label: 'Kucing' },
          { key: 'rabbit', label: 'Kelinci' },
          { key: 'bird', label: 'Burung' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'hh-1-2',
      prompt: 'Hewan manakah yang bisa terbang tinggi di udara dengan sayap berbulu?',
      hint: 'Ia bertengger di dahan pohon dan berkicau.',
      explanation: 'Burung memiliki sayap berbulu untuk terbang di udara.',
      options: buildPictureOptions(
        { key: 'bird', label: 'Burung' },
        [
          { key: 'fish', label: 'Ikan' },
          { key: 'turtle', label: 'Kura-kura' },
          { key: 'elephant', label: 'Gajah' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'hh-1-3',
      prompt: 'Hewan manakah yang bertelinga panjang dan suka melompat di rumput?',
      hint: 'Makanan kesukaannya adalah wortel.',
      explanation: 'Kelinci hidup di darat dan melompat cepat dengan kaki belakangnya.',
      options: buildPictureOptions(
        { key: 'rabbit', label: 'Kelinci' },
        [
          { key: 'duck', label: 'Bebek' },
          { key: 'fish', label: 'Ikan' },
          { key: 'butterfly', label: 'Kupu-kupu' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'hh-1-4',
      prompt: 'Hewan apakah yang suka mengeong dan sering dipelihara di rumah?',
      hint: 'Berbulu halus dan punya kumis lucu.',
      explanation: 'Kucing adalah hewan darat yang akrab dipelihara di rumah.',
      options: buildPictureOptions(
        { key: 'cat', label: 'Kucing' },
        [
          { key: 'elephant', label: 'Gajah' },
          { key: 'fish', label: 'Ikan' },
          { key: 'turtle', label: 'Kura-kura' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'hh-1-5',
      prompt: 'Hewan apakah yang berukuran raksasa dan memiliki belalai panjang?',
      hint: 'Tinggal di padang rumput atau hutan.',
      explanation: 'Gajah menggunakan belalainya untuk mengambil makanan dan minum air.',
      options: buildPictureOptions(
        { key: 'elephant', label: 'Gajah' },
        [
          { key: 'cat', label: 'Kucing' },
          { key: 'duck', label: 'Bebek' },
          { key: 'bird', label: 'Burung' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'hh-1-6',
      prompt: 'Hewan manakah yang punya cangkang keras di punggungnya?',
      hint: 'Ia berjalan pelan di darat dan pandai berenang.',
      explanation: 'Kura-kura berlindung di dalam tempurung kerasnya.',
      options: buildPictureOptions(
        { key: 'turtle', label: 'Kura-kura' },
        [
          { key: 'rabbit', label: 'Kelinci' },
          { key: 'butterfly', label: 'Kupu-kupu' },
          { key: 'bird', label: 'Burung' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'hh-1-7',
      prompt: 'Hewan kecil manakah yang punya sayap warna-warni dan hinggap di bunga?',
      hint: 'Ia bukan burung, melainkan serangga cantik.',
      explanation: 'Kupu-kupu suka mengisap sari bunga di taman.',
      options: buildPictureOptions(
        { key: 'butterfly', label: 'Kupu-kupu' },
        [
          { key: 'duck', label: 'Bebek' },
          { key: 'fish', label: 'Ikan' },
          { key: 'cat', label: 'Kucing' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'hh-1-8',
      prompt: 'Hewan manakah yang suka berenang di kolam dan berbunyi kwek-kwek?',
      hint: 'Kakinya berselaput untuk mendayung di air.',
      explanation: 'Bebek berjalan di darat dan berenang dengan lancar di air.',
      options: buildPictureOptions(
        { key: 'duck', label: 'Bebek' },
        [
          { key: 'cat', label: 'Kucing' },
          { key: 'elephant', label: 'Gajah' },
          { key: 'rabbit', label: 'Kelinci' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'hh-1-9',
      prompt: 'Di manakah tempat tinggal alami ikan paus dan lumba-lumba?',
      hint: 'Perairan asin yang sangat luas.',
      explanation: 'Paus dan lumba-lumba hidup di laut.',
      options: buildTextOptions('Laut', ['Hutan pinus', 'Gurun pasir', 'Atas pohon']),
    }),
    makeSelectQ({
      id: 'hh-1-10',
      prompt: 'Suara apakah yang dikeluarkan sapi di padang rumput?',
      hint: 'Bunyi panjang berawalan M.',
      explanation: 'Sapi melenguh dengan bunyi "Mooo".',
      options: buildTextOptions('Mooo', ['Meong', 'Kwek-kwek', 'Kukkuruyuk']),
    }),
    makeSelectQ({
      id: 'hh-1-11',
      prompt: 'Makanan utama kelinci di antara pilihan ini adalah...',
      hint: 'Sayuran jingga kesukaan kelinci.',
      explanation: 'Kelinci adalah hewan pemakan tumbuhan seperti wortel dan sayuran hijau.',
      visualAid: { kind: 'word-picture', pictureKey: 'rabbit' },
      options: buildPictureOptions(
        { key: 'carrot', label: 'Wortel' },
        [
          { key: 'fish', label: 'Ikan' },
          { key: 'ball', label: 'Bola' },
          { key: 'book', label: 'Buku' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'hh-1-12',
      prompt: 'Hewan berkaki empat yang biasa membantu petani membajak sawah adalah...',
      hint: 'Memiliki tanduk melengkung dan tubuh kekar.',
      explanation: 'Kerbau membantu petani membajak tanah sawah.',
      options: buildTextOptions('Kerbau', ['Kupu-kupu', 'Ikan mas', 'Burung pipit']),
    }),
  ],
  2: [
    { p: 'Berdasarkan makanannya, kambing dan sapi yang memakan rumput termasuk kelompok...', ans: 'Herbivora', w: ['Karnivora', 'Omnivora', 'Insektivora'], exp: 'Herbivora adalah hewan pemakan tumbuhan (daun, rumput, buah).' },
    { p: 'Singa, harimau, dan elang adalah hewan pemakan daging. Mereka disebut...', ans: 'Karnivora', w: ['Herbivora', 'Omnivora', 'Vegetatif'], exp: 'Karnivora adalah kelompok hewan pemakan daging.' },
    { p: 'Ayam dan beruang memakan biji-bijian sekaligus serangga atau daging. Mereka termasuk...', ans: 'Omnivora', w: ['Herbivora', 'Karnivora', 'Mamalia air'], exp: 'Omnivora adalah hewan pemakan segala (tumbuhan dan hewan).' },
    { p: 'Katak dan salamander dapat hidup di darat dan air lembap sehingga digolongkan sebagai...', ans: 'Amfibi', w: ['Reptil', 'Unggas', 'Ikan'], exp: 'Amfibi adalah hewan bertulang belakang yang hidup di dua alam (air dan darat).' },
    { p: 'Hewan manakah yang berkembang biak dengan cara BERTELUR (ovipar)?', ans: 'Bebek dan penyu', w: ['Kucing dan sapi', 'Kambing dan kelinci', 'Gajah dan paus'], exp: 'Unggas dan reptil seperti bebek serta penyu berkembang biak dengan bertelur.' },
    { p: 'Hewan manakah yang berkembang biak dengan cara MELAHIRKAN (vivipar)?', ans: 'Kucing dan gajah', w: ['Ayam dan itik', 'Ikan dan katak', 'Burung dan kupu-kupu'], exp: 'Mamalia seperti kucing dan gajah melahirkan serta menyusui anaknya.' },
    { p: 'Di manakah habitat alami beruang kutub dan penguin?', ans: 'Daerah es kutub yang dingin', w: ['Gurun pasir panas', 'Hutan hujan tropis', 'Sawah berlumpur'], exp: 'Beruang kutub dan penguin memiliki lapisan lemak tebal untuk hidup di wilayah bersalju kutub.' },
    { p: 'Hewan apakah yang tinggal di padang pasir panas dan menyimpan lemak di punuknya?', ans: 'Unta', w: ['Kuda nil', 'Singa laut', 'Orangutan'], exp: 'Unta beradaptasi sempurna di gurun pasir yang panas dan kering.' },
    { p: 'Hewan manakah yang bergerak dengan cara MELATA menggunakan otot perutnya?', ans: 'Ular', w: ['Kelinci', 'Burung merpati', 'Kangguru'], exp: 'Ular adalah reptil tak berkaki yang melata menggunakan otot perut.' },
    { p: 'Komodo adalah kadal raksasa asli Indonesia yang hidup di pulau...', ans: 'Pulau Komodo (NTT)', w: ['Pulau Kalimantan', 'Pulau Jawa', 'Pulau Sumatra'], exp: 'Komodo merupakan satwa endemik Indonesia di Kepulauan Nusa Tenggara Timur.' },
    { p: 'Burung hantu dan kelelawar disebut hewan nokturnal karena aktif mencari makan pada...', ans: 'Malam hari', w: ['Pagi hari', 'Siang terik', 'Sore hari saja'], exp: 'Hewan nokturnal beristirahat di siang hari dan aktif berburu pada malam hari.' },
    { p: 'Hewan yang memiliki kaki berselaput untuk memudahkan berenang di air adalah...', ans: 'Bebek dan katak', w: ['Kucing dan kelinci', 'Kambing dan kuda', 'Ular dan cacing'], exp: 'Selaput di sela jari bebek dan katak berfungsi seperti dayung di air.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `hh-2-${idx + 1}`,
      prompt: item.p,
      hint: 'Ingat cara makan, cara bergerak, dan tempat hidup asli hewannya.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  3: [
    { p: 'Apakah fungsi insang pada tubuh ikan?', ans: 'Mengambil oksigen terlarut di dalam air', w: ['Menggerakkan ekor saat berenang', 'Mencerna makanan di perut', 'Melindungi sisik dari panas'], exp: 'Ikan bernapas di air menggunakan insang.' },
    { p: 'Mengapa cicak dapat memutuskan ekornya (autotomi) saat dikejar pemangsa?', ans: 'Untuk mengelabui pemangsa agar cicak bisa kabur', w: ['Agar tubuhnya lebih ringan untuk terbang', 'Karena ekornya terasa gatal', 'Untuk mencari makan di malam hari'], exp: 'Ekor cicak yang putus terus bergerak menarik perhatian pemangsa sementara cicak menyelamatkan diri.' },
    { p: 'Mengapa bunglon sering mengubah warna kulitnya sesuai tempat ia hinggap?', ans: 'Menyamarkan diri dari musuh (kamuflase)', w: ['Menarik perhatian burung elang', 'Mendinginkan tubuh saat hujan', 'Menakuti tumbuhan di sekitarnya'], exp: 'Kemampuan mimikri/kamuflase bunglon melindunginya dari pemangsa maupun mengintai mangsa.' },
    { p: 'Apa fungsi cangkang keras pada tubuh kura-kura dan siput?', ans: 'Melindungi bagian tubuh lunak dari pemangsa', w: ['Alat bantu terbang di udara', 'Menyimpan air minum di dalamnya', 'Membantu berlari sangat kencang'], exp: 'Cangkang keras berfungsi sebagai perisai pelindung tubuh.' },
    { p: 'Mengapa burung pelikan memiliki paruh panjang berkantong di bawahnya?', ans: 'Untuk menangkap dan menampung ikan di air', w: ['Untuk mematuk batang pohon keras', 'Untuk mengisap madu bunga', 'Untuk memecah biji kenari'], exp: 'Bentuk paruh burung selalu menyesuaikan jenis makanannya; paruh pelikan berfungsi menjaring ikan.' },
    { p: 'Bagaimana cara cacing tanah bernapas?', ans: 'Melalui permukaan kulitnya yang tipis dan lembap', w: ['Menggunakan insang seperti ikan', 'Menggunakan paru-paru besar', 'Menggunakan trakea bersayap'], exp: 'Cacing tanah bertukar oksigen lewat kulit basahnya.' },
    { p: 'Serangga seperti belalang dan kupu-kupu bernapas menggunakan saluran udara halus yang disebut...', ans: 'Trakea', w: ['Insang', 'Paru-paru', 'Lambung'], exp: 'Sistem pernapasan serangga adalah trakea dengan lubang napas (spirakel) di sisi tubuh.' },
    { p: 'Apa manfaat duri tajam pada tubuh landak?', ans: 'Pertahanan diri agar pemangsa enggan mendekat', w: ['Untuk memanjat pohon tinggi', 'Untuk menangkap ikan di sungai', 'Sebagai alat mendengar suara'], exp: 'Duri landak menegak saat terancam untuk melindungi diri.' },
    { p: 'Mengapa ikan paus sesekali harus muncul ke permukaan laut?', ans: 'Untuk menghirup udara karena paus bernapas dengan paru-paru', w: ['Karena paus ingin berjemur seperti buaya', 'Karena insangnya tersumbat pasir', 'Untuk bertelur di atas air'], exp: 'Paus adalah mamalia laut yang bernapas dengan paru-paru, bukan insang.' },
    { p: 'Mengapa beruang di daerah dingin melakukan hibernasi saat musim dingin?', ans: 'Menghemat energi saat makanan sangat sulit ditemukan', w: ['Karena takut melihat salju putih', 'Untuk berlatih menyelam di es', 'Agar bulunya berubah menjadi tipis'], exp: 'Selama hibernasi, detak jantung dan kebutuhan energi beruang menurun drastis hingga musim semi.' },
    { p: 'Apa nama hubungan saling menguntungkan antara burung jalak dan kerbau?', ans: 'Simbiosis mutualisme', w: ['Simbiosis parasitisme', 'Rantai makanan', 'Kompetisi'], exp: 'Burung jalak kenyang memakan kutu kerbau, dan kerbau terbebas dari gatal kutu (sama-sama untung).' },
    { p: 'Tumbuhan apakah yang dimakan panda raksasa hampir sepanjang harinya?', ans: 'Bambu', w: ['Wortel', 'Kelapa', 'Rumput laut'], exp: 'Makanan utama panda raksasa adalah batang dan pucuk daun bambu.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `hh-3-${idx + 1}`,
      prompt: item.p,
      hint: 'Hubungkan bentuk organ atau kebiasaan hewan dengan cara ia bertahan hidup.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  4: [
    { p: 'Urutan rantai makanan yang BENAR di ekosistem sawah adalah...', ans: 'Padi → Tikus → Ular → Elang', w: ['Tikus → Padi → Elang → Ular', 'Elang → Ular → Tikus → Padi', 'Padi → Elang → Ular → Tikus'], exp: 'Energi mengalir dari produsen (Padi) ke konsumen I (Tikus), konsumen II (Ular), hingga konsumen puncak (Elang).' },
    { p: 'Dalam rantai makanan "Rumput → Kelinci → Rubah", peran rumput adalah sebagai...', ans: 'Produsen', w: ['Konsumen tingkat 1', 'Konsumen puncak', 'Pengurai'], exp: 'Tumbuhan hijau mampu membuat makanan sendiri sehingga disebut produsen.' },
    { p: 'Apa peran jamur dan bakteri di tanah saat daun kering atau bangkai hewan membusuk?', ans: 'Pengurai (dekomposer)', w: ['Produsen utama', 'Pemangsa puncak', 'Herbivora'], exp: 'Pengurai mengembalikan zat hara ke tanah agar dapat diserap kembali oleh tumbuhan.' },
    { p: 'Hewan apakah yang mengalami metamorfosis SEMPURNA (telur → larva → pupa → dewasa)?', ans: 'Kupu-kupu dan nyamuk', w: ['Belalang dan kecoak', 'Kucing dan kambing', 'Ayam dan bebek'], exp: 'Metamorfosis sempurna selalu melewati fase pupa/kepompong.' },
    { p: 'Hewan manakah yang mengalami metamorfosis TIDAK SEMPURNA (tanpa fase kepompong)?', ans: 'Belalang dan capung', w: ['Kupu-kupu dan lebah', 'Nyamuk dan lalat', 'Katak dan ulat sutra'], exp: 'Belalang berubah dari telur → nimfa → belalang dewasa tanpa tahap kepompong.' },
    { p: 'Mengapa hutan hujan tropis seperti di Kalimantan dan Papua harus dijaga dari penebangan liar?', ans: 'Karena menjadi habitat ribuan satwa langka dan penghasil oksigen bumi', w: ['Karena tidak ada hewan yang tinggal di sana', 'Agar tanah cepat berubah menjadi gurun', 'Supaya sungai di sekitarnya mengering'], exp: 'Hutan tropis adalah rumah bagi orangutan, burung cenderawasih, serta paru-paru dunia.' },
    { p: 'Apa yang terjadi pada rantai makanan sawah jika seluruh ular diburu hingga punah?', ans: 'Populasi tikus meledak dan merusak tanaman padi', w: ['Jumlah padi meningkat pesat', 'Elang bertambah banyak dengan cepat', 'Tikus berubah menjadi herbivora'], exp: 'Tanpa ular sebagai pemangsa alaminya, tikus berkembang biak tak terkendali.' },
    { p: 'Manakah contoh simbiosis PARASITISME (satu untung, satu dirugikan)?', ans: 'Nyamuk mengisap darah manusia', w: ['Lebah mengisap nektar dan membantu penyerbukan bunga', 'Ikan remora berenang bersama hiu', 'Anggrek menempel di dahan pohon besar'], exp: 'Nyamuk memperoleh makanan, sementara manusia dirugikan (gatal/sakit).' },
    { p: 'Manakah contoh simbiosis KOMENSALISME (satu untung, satu tidak untung maupun rugi)?', ans: 'Anggrek menempel pada batang pohon mangga', w: ['Benalu menyerap makanan dari pohon inang', 'Kutu hidup di kulit anjing', 'Kerbau dan burung jalak'], exp: 'Anggrek mendapat tempat terkena cahaya matahari tanpa merugikan pohon mangga.' },
    { p: 'Burung cenderawasih berbulu indah berasal dari wilayah Indonesia bagian timur, yaitu...', ans: 'Papua', w: ['Aceh', 'Bali', 'Kalimantan Barat'], exp: 'Cenderawasih dikenal sebagai "Burung Surga" khas Papua.' },
    { p: 'Badak bercula satu yang sangat langka di dunia dilindungi di Taman Nasional...', ans: 'Ujung Kulon (Banten)', w: ['Bunaken (Sulawesi)', 'Bromo (Jawa Timur)', 'Toba (Sumatra Utara)'], exp: 'Taman Nasional Ujung Kulon merupakan habitat asli badak jawa bercula satu.' },
    { p: 'Bagaimana cara hewan herbivora di sabana (seperti zebra) melindungi diri dari singa?', ans: 'Hidup berkelompok dan berlari cepat bersama', w: ['Bersembunyi di dasar laut', 'Mengubah warna bulu menjadi hijau', 'Mengeluarkan racun dari hidung'], exp: 'Hidup dalam kawanan membuat banyak mata mengawasi pemangsa dan menyulitkan pengejaran.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `hh-4-${idx + 1}`,
      prompt: item.p,
      hint: 'Analisis peran produsen, konsumen, pengurai, dan keseimbangan ekosistem.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  5: [
    makeSequenceQ({
      id: 'hh-5-1',
      prompt: 'Susun tahapan metamorfosis sempurna kupu-kupu dari awal hingga akhir!',
      hint: 'Dimulai dari telur lalu ulat...',
      explanation: 'Urutan metamorfosis kupu-kupu: Telur → Ulat (larva) → Kepompong (pupa) → Kupu-kupu.',
      targetSequence: ['Telur', 'Ulat', 'Kepompong', 'Kupu-kupu'],
      pictureKey: 'butterfly',
    }),
    makeSequenceQ({
      id: 'hh-5-2',
      prompt: 'Susun rantai makanan di ekosistem laut mulai dari produsen hingga konsumen puncak!',
      hint: 'Produsen mikroskopis di laut adalah fitoplankton.',
      explanation: 'Urutannya: Fitoplankton → Ikan kecil → Ikan tuna → Hiu.',
      targetSequence: ['Fitoplankton', 'Ikan kecil', 'Ikan tuna', 'Hiu'],
    }),
    makeSelectQ({
      id: 'hh-5-3',
      prompt: 'Pecahkan teka-teki satwa berikut dari 3 petunjuk ilmiahnya!',
      hint: 'Hewan ini bisa menyusui anaknya tetapi tidak hidup di darat.',
      explanation: 'Lumba-lumba adalah mamalia laut yang bernapas dengan paru-paru dan menggunakan ekolokasi.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Aku hidup di lautan, tetapi bukan kelompok ikan.',
          'Aku bernapas dengan paru-paru dan menyusui anakku.',
          'Aku berkomunikasi dan mencari ikan memakai pantulan suara (ekolokasi).',
        ],
      },
      options: buildTextOptions('Lumba-lumba', ['Hiu putih', 'Pari manta', 'Penyu hijau']),
    }),
    makeSelectQ({
      id: 'hh-5-4',
      prompt: 'Tebak satwa langka Indonesia dari 3 petunjuk berikut!',
      hint: 'Satwa endemik Sumatra yang terancam punah.',
      explanation: 'Orangutan adalah kera besar asli hutan hujan Sumatra dan Kalimantan yang hidup di atas pohon (arboreal).',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Aku termasuk kera besar berambut cokelat kemerahan.',
          'Habitat asliku di hutan hujan Sumatra dan Kalimantan.',
          'Aku menghabiskan sebagian besar waktuku di atas pepohonan (arboreal).',
        ],
      },
      options: buildTextOptions('Orangutan', ['Komodo', 'Anoa', 'Cenderawasih']),
    }),
    makeSelectQ({
      id: 'hh-5-5',
      prompt: 'Jika populasi fitoplankton di laut menurun drastis akibat pencemaran, dampak berantai paling awal adalah...',
      hint: 'Fitoplankton adalah produsen utama di laut.',
      explanation: 'Zooplankton dan ikan kecil kekurangan sumber makanan sehingga populasi ikan menurun.',
      options: buildTextOptions(
        'Ikan kecil kekurangan makanan dan jumlah ikan menurun',
        ['Ikan pemangsa langsung berubah memakan batu karang', 'Air laut berubah menjadi tawar', 'Jumlah hiu meningkat dua kali lipat']
      ),
    }),
    makeSelectQ({
      id: 'hh-5-6',
      prompt: 'Mengapa terumbu karang dijuluki "hutan hujan di bawah laut"?',
      hint: 'Bandingkan keanekaragaman hayati terumbu karang dengan hutan tropis.',
      explanation: 'Meski luasnya kecil, terumbu karang menjadi rumah bagi seperempat seluruh jenis biota laut.',
      options: buildTextOptions(
        'Karena menjadi habitat ribuan spesies ikan dan biota laut yang saling bergantung',
        ['Karena di dasar laut tumbuh banyak pohon mangga', 'Karena terumbu karang berwarna hijau seluruhnya', 'Karena karang menghasilkan kayu untuk kapal']
      ),
    }),
    makeSelectQ({
      id: 'hh-5-7',
      prompt: 'Pecahkan teka-teki hewan malam ini dari 3 petunjuknya!',
      hint: 'Satu-satunya mamalia yang bisa terbang aktif.',
      explanation: 'Kelelawar adalah satu-satunya mamalia yang mampu terbang sejati menggunakan selaput sayapnya.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Aku bukan burung, melainkan mamalia berambut.',
          'Sayapku terbuat dari kulit tipis yang terentang di antara jari-jariku.',
          'Aku tidur bergelantungan terbalik di gua pada siang hari.',
        ],
      },
      options: buildTextOptions('Kelelawar', ['Burung hantu', 'Elang malam', 'Capung raksasa']),
    }),
    makeSelectQ({
      id: 'hh-5-8',
      prompt: 'Di sebuah hutan, pemburu liar menangkap banyak harimau (pemangsa rusa). Apa dampak ekologis jangka menengahnya?',
      hint: 'Tanpa harimau, populasi rusa meningkat tajam.',
      explanation: 'Populasi rusa meningkat pesat dan memakan terlalu banyak tumbuhan muda sehingga hutan rusak.',
      options: buildTextOptions(
        'Jumlah rusa melonjak sehingga tumbuhan muda di hutan habis dimakan',
        ['Jumlah rumput tumbuh tak terkendali tanpa ada yang memakan', 'Harimau lain muncul dari laut', 'Seluruh pohon berubah menjadi kaktus']
      ),
    }),
    makeSelectQ({
      id: 'hh-5-9',
      prompt: 'Manakah pasangan hewan dan cara adaptasi fisiologinya yang PALING TEPAT?',
      hint: 'Adaptasi fisiologi berhubungan dengan fungsi kerja organ dalam tubuh hewan.',
      explanation: 'Unta menghasilkan urine yang sangat pekat (hemat air) adalah contoh adaptasi fisiologi.',
      options: buildTextOptions(
        'Unta menghasilkan urine sangat pekat untuk menghemat air di gurun',
        ['Burung elang berparuh bengkok (adaptasi morfologi)', 'Kerbau berkubang di lumpur (adaptasi tingkah laku)', 'Bunglon mengubah warna kulit saat di daun']
      ),
    }),
    makeSelectQ({
      id: 'hh-5-10',
      prompt: 'Mengapa burung bermigrasi ribuan kilometer menjelang musim dingin?',
      hint: 'Pikirkan suhu dan ketersediaan serangga atau buah.',
      explanation: 'Burung bermigrasi ke daerah lebih hangat untuk memperoleh cukup makanan dan berkembang biak.',
      options: buildTextOptions(
        'Mencari wilayah lebih hangat dengan makanan yang melimpah',
        ['Karena bosan tinggal di satu pohon', 'Untuk belajar berenang di samudra', 'Menghindari sinar matahari tropis']
      ),
    }),
    makeSequenceQ({
      id: 'hh-5-11',
      prompt: 'Susun daur hidup katak dari fase paling awal hingga dewasa!',
      hint: 'Dimulai dari telur di air.',
      explanation: 'Daur hidup katak: Telur → Kecebong → Katak berekor → Katak dewasa.',
      targetSequence: ['Telur', 'Kecebong', 'Katak berekor', 'Katak dewasa'],
    }),
    makeSelectQ({
      id: 'hh-5-12',
      prompt: 'Apa dampak paling bijak dari mendirikan suaka margasatwa dan taman nasional?',
      hint: 'Tujuan konservasi satwa liar.',
      explanation: 'Suaka margasatwa melindungi habitat asli agar satwa langka tetap lestari dan tidak punah.',
      options: buildTextOptions(
        'Melindungi satwa langka dan menjaga keutuhan habitat alaminya dari kepunahan',
        ['Mengubah semua hutan menjadi kebun binatang berbayar', 'Memindahkan semua hewan laut ke darat', 'Mempercepat perburuan satwa secara bebas']
      ),
    }),
  ],
};

const ALAM_TUMBUHAN: QBankByLevel = {
  1: [
    makeSelectQ({
      id: 'at-1-1',
      prompt: 'Pilih gambar DAUN berwarna hijau!',
      hint: 'Berbentuk helaian tipis yang tumbuh di ranting.',
      explanation: 'Daun umumnya berwarna hijau karena memiliki klorofil.',
      options: buildPictureOptions(
        { key: 'leaf', label: 'Daun' },
        [
          { key: 'flower', label: 'Bunga' },
          { key: 'sun', label: 'Matahari' },
          { key: 'apple', label: 'Apel' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'at-1-2',
      prompt: 'Pilih gambar BUNGA yang mekar indah!',
      hint: 'Memiliki kelopak warna-warni di atas batang.',
      explanation: 'Bunga tampak cantik dengan kelopaknya yang menarik kupu-kupu.',
      options: buildPictureOptions(
        { key: 'flower', label: 'Bunga' },
        [
          { key: 'tree', label: 'Pohon' },
          { key: 'leaf', label: 'Daun' },
          { key: 'carrot', label: 'Wortel' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'at-1-3',
      prompt: 'Mana gambar POHON besar yang rindang?',
      hint: 'Punya batang cokelat kuat dan tajuk daun hijau lebar.',
      explanation: 'Pohon memberi keteduhan dan udara sejuk di sekitar kita.',
      options: buildPictureOptions(
        { key: 'tree', label: 'Pohon' },
        [
          { key: 'flower', label: 'Bunga' },
          { key: 'house', label: 'Rumah' },
          { key: 'watermelon', label: 'Semangka' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'at-1-4',
      prompt: 'Pilih gambar PELANGI tujuh warna di langit!',
      hint: 'Melengkung indah setelah hujan turun.',
      explanation: 'Pelangi muncul di langit dengan warna merah hingga ungu.',
      options: buildPictureOptions(
        { key: 'rainbow', label: 'Pelangi' },
        [
          { key: 'sun', label: 'Matahari' },
          { key: 'moon', label: 'Bulan' },
          { key: 'star', label: 'Bintang' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'at-1-5',
      prompt: 'Bagian tumbuhan apakah yang tertanam di dalam tanah?',
      hint: 'Menahan pohon agar berdiri tegak dan menyerap air.',
      explanation: 'Akar tumbuh di dalam tanah untuk menyerap air dan zat hara.',
      options: buildTextOptions('Akar', ['Kelopak bunga', 'Buah apel', 'Pucuk daun']),
    }),
    makeSelectQ({
      id: 'at-1-6',
      prompt: 'Apa yang dibutuhkan tanaman setiap hari agar tidak layu dan tetap tumbuh segar?',
      hint: 'Cairan bening yang kita siramkan setiap pagi.',
      explanation: 'Tanaman membutuhkan air dan cahaya matahari untuk tumbuh subur.',
      options: buildTextOptions('Air dan cahaya matahari', ['Air es dan sirup', 'Batu kerikil', 'Kertas berwarna']),
    }),
    makeSelectQ({
      id: 'at-1-7',
      prompt: 'Tetesan air yang jatuh dari awan mendung disebut...',
      hint: 'Membuat jalanan basah dan tanaman segar.',
      explanation: 'Hujan terjadi saat titik air di awan menjadi berat dan jatuh ke bumi.',
      options: buildTextOptions('Hujan', ['Pelangi', 'Angin', 'Debu']),
    }),
    makeSelectQ({
      id: 'at-1-8',
      prompt: 'Bagian tumbuhan manakah yang biasanya berwarna manis dan enak kita makan, seperti apel atau pisang?',
      hint: 'Berisi biji di dalamnya.',
      explanation: 'Buah melindungi biji tumbuhan sekaligus menjadi makanan lezat dan bergizi.',
      visualAid: { kind: 'word-picture', pictureKey: 'apple' },
      options: buildTextOptions('Buah', ['Akar', 'Batang kayu', 'Ranting kering']),
    }),
    makeSelectQ({
      id: 'at-1-9',
      prompt: 'Jika kita menanam sebuah biji kacang hijau di tanah basah, lama-kelamaan biji itu akan tumbuh menjadi...',
      hint: 'Muncul akar kecil lalu batang dan daun.',
      explanation: 'Biji akan berkecambah dan tumbuh menjadi tumbuhan baru.',
      options: buildTextOptions('Kecambah dan tumbuhan baru', ['Batu kerikil', 'Pasir halus', 'Kristal garam']),
    }),
    makeSelectQ({
      id: 'at-1-10',
      prompt: 'Udara yang bergerak sehingga menggoyangkan daun-daun pohon disebut...',
      hint: 'Membuat layang-layang bisa terbang.',
      explanation: 'Angin adalah udara yang bergerak dari tempat bertekanan tinggi ke rendah.',
      options: buildTextOptions('Angin', ['Hujan', 'Petir', 'Kabut']),
    }),
    makeSelectQ({
      id: 'at-1-11',
      prompt: 'Sayuran jingga berikut ini sebenarnya berasal dari bagian ... tumbuhan yang menyimpan cadangan makanan.',
      hint: 'Tumbuh menancap ke dalam tanah.',
      explanation: 'Wortel adalah umbi akar yang menyimpan cadangan makanan tumbuhan.',
      visualAid: { kind: 'word-picture', pictureKey: 'carrot' },
      options: buildTextOptions('Akar (umbi akar)', ['Bunga', 'Daun', 'Kulit batang']),
    }),
    makeSelectQ({
      id: 'at-1-12',
      prompt: 'Pada siang hari yang cerah, benda apakah yang membuat cuaca terasa hangat dan terang?',
      hint: 'Terlihat bulat kuning terang di langit.',
      explanation: 'Cahaya matahari menerangi dan menghangatkan bumi di siang hari.',
      visualAid: { kind: 'word-picture', pictureKey: 'sun' },
      options: buildTextOptions('Matahari', ['Bulan sabit', 'Bintang kecil', 'Batu meteor']),
    }),
  ],
  2: [
    { p: 'Mengapa tanaman kaktus dapat hidup subur di gurun pasir yang jarang hujan?', ans: 'Memiliki batang tebal penyimpan air dan daun berbentuk duri', w: ['Memiliki daun sangat lebar dan tipis', 'Hidup mengapung di atas sungai', 'Selalu disiram air laut setiap malam'], exp: 'Batang kaktus menyimpan cadangan air, dan daun durinya mengurangi penguapan.' },
    { p: 'Mengapa bunga teratai memiliki daun yang lebar dan tipis di atas permukaan kolam?', ans: 'Agar mudah mengapung dan mempercepat penguapan air', w: ['Supaya tenggelam ke dasar kolam', 'Untuk menangkap ikan kecil', 'Agar daunnya berubah menjadi duri'], exp: 'Daun lebar dan tipis membantu teratai mengapung dan menguapkan kelebihan air.' },
    { p: 'Tumbuhan manakah yang batangnya berongga untuk membantu mengapung di air?', ans: 'Eceng gondok dan kangkung air', w: ['Pohon jati dan mangga', 'Kaktus dan lidah buaya', 'Pohon kelapa dan pinus'], exp: 'Rongga udara di batang eceng gondok membuatnya mengapung ringan di permukaan air.' },
    { p: 'Tumbuhan manakah yang batangnya memiliki duri untuk melindungi diri dari hewan pemakan?', ans: 'Bunga mawar dan pohon jeruk', w: ['Pohon pisang dan padi', 'Bayam dan kangkung', 'Semangka dan melon'], exp: 'Duri pada batang mawar melindungi bunga dari gangguan hewan.' },
    { p: 'Dari manakah asal air yang mengalir di sungai-sungai besar?', ans: 'Dari mata air pegunungan dan air hujan yang berkumpul', w: ['Dari mesin pompa pabrik', 'Dari bintang jatuh', 'Dari uap batu bata'], exp: 'Air hujan meresap di hutan pegunungan lalu mengalir melalui sungai menuju laut.' },
    { p: 'Alat apakah yang digunakan petani untuk menyuburkan tanaman secara alami dari daun busuk dan kotoran ternak?', ans: 'Pupuk kompos / pupuk kandang', w: ['Plastik pembungkus', 'Pasir pantai', 'Minyak goreng'], exp: 'Pupuk organik (kompos) mengembalikan unsur hara alami ke tanah.' },
    { p: 'Tumbuhan manakah yang berkembang biak menggunakan tunas di samping induknya?', ans: 'Pohon pisang dan bambu', w: ['Mangga dan rambutan', 'Jagung dan padi', 'Tomat dan cabai'], exp: 'Anakan tunas tumbuh tepat di sebelah batang induk pisang dan bambu.' },
    { p: 'Tumbuhan manakah yang menyimpan cadangan makanannya di dalam batang (biasa diolah menjadi gula)?', ans: 'Tebu', w: ['Wortel', 'Kentang', 'Kacang tanah'], exp: 'Batang tebu mengandung air nira manis bahan pembuat gula pasir.' },
    { p: 'Saat cuaca akan turun hujan deras, awan di langit biasanya berubah menjadi...', ans: 'Tebal dan berwarna kelabu gelap (mendung)', w: ['Tipis dan hilang sama sekali', 'Berwarna merah muda menyala', 'Berubah menjadi pelangi'], exp: 'Awan cumulonimbus berisi sangat banyak butir air sehingga tampak gelap.' },
    { p: 'Di daerah pantai berpasir banyak tumbuh pohon tinggi berbuah bulat keras yang tahan angin kencang, yaitu...', ans: 'Pohon kelapa', w: ['Pohon apel', 'Pohon stroberi', 'Pohon teh'], exp: 'Pohon kelapa berakar serabut kuat dan berdaun lentur tahan angin pantai.' },
    { p: 'Daun putri malu akan langsung mengatup jika disentuh. Ciri makhluk hidup yang tampak adalah...', ans: 'Peka terhadap rangsang (iritabilitas)', w: ['Bernapas dengan akar', 'Membuat hujan buatan', 'Berubah menjadi batu'], exp: 'Mengatupnya daun putri malu adalah respon cepat terhadap sentuhan.' },
    { p: 'Tumbuhan paku dan lumut tidak berbunga; mereka berkembang biak menggunakan...', ans: 'Spora', w: ['Biji mangga', 'Umbi lapis', 'Cangkok'], exp: 'Spora terletak di bagian belakang daun paku atau kotak spora lumut.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `at-2-${idx + 1}`,
      prompt: item.p,
      hint: 'Amati ciri khusus bagian tumbuhan dan keadaan alam sekitarnya.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  3: [
    { p: 'Apa fungsi utama DAUN pada tumbuhan hijau?', ans: 'Tempat membuat makanan melalui fotosintesis', w: ['Menyerap batu dari dalam tanah', 'Menarik akar agar keluar ke udara', 'Membentuk batang kayu baru'], exp: 'Daun mengandung klorofil untuk mengubah air + CO₂ + cahaya matahari menjadi gula & oksigen.' },
    { p: 'Apa fungsi utama BATANG pada tumbuhan?', ans: 'Menyalurkan air dari akar ke daun serta menopang tubuh tumbuhan', w: ['Menyerap sinar bulan di malam hari', 'Menggantikan fungsi biji', 'Menghasilkan air hujan'], exp: 'Pembuluh kayu (xilem) dan tapis (floem) di batang mengangkut air dan hasil fotosintesis.' },
    { p: 'Apa fungsi utama BUNGA pada tumbuhan berbiji?', ans: 'Alat perkembangbiakan untuk menghasilkan biji dan buah', w: ['Menyerap air dari tanah', 'Menyimpan karbohidrat di dalam tanah', 'Menjaga suhu udara tetap dingin'], exp: 'Melalui penyerbukan antara benang sari dan putik di bunga, terbentuklah biji baru.' },
    { p: 'Gas apakah yang DIKELUARKAN tumbuhan hijau saat berfotosintesis di siang hari dan sangat dibutuhkan manusia?', ans: 'Oksigen (O₂)', w: ['Karbon monoksida', 'Gas metana', 'Nitrogen murni'], exp: 'Fotosintesis melepaskan gas oksigen segar yang kita hirup setiap detik.' },
    { p: 'Zat hijau daun yang berfungsi menangkap energi cahaya matahari disebut...', ans: 'Klorofil', w: ['Hemoglobin', 'Kalsium', 'Vitamin C'], exp: 'Klorofil memberi warna hijau pada daun sekaligus menjadi panel surya alami tumbuhan.' },
    { p: 'Bagaimana serbuk sari pada bunga dapat berpindah ke kepala putik?', ans: 'Dibantu angin, lebah, kupu-kupu, atau burung pengisap madu', w: ['Melalui akar di dalam tanah', 'Melalui batu sungai', 'Hanya terjadi di malam hari saat gelap'], exp: 'Penyerbukan sering dibantu serangga yang tertarik warna dan nektar bunga.' },
    { p: 'Mengapa tanaman yang diletakkan di ruang gelap total batangnya tumbuh memanjang pucat lalu layu?', ans: 'Karena tidak mendapat cahaya matahari untuk fotosintesis', w: ['Karena terlalu banyak oksigen', 'Karena batangnya takut gelap', 'Karena tanahnya berwarna cokelat'], exp: 'Tanpa cahaya matahari, klorofil tidak dapat membuat makanan bagi tumbuhan.' },
    { p: 'Akar tunggang yang menancap dalam dan bercabang umumnya dimiliki oleh tumbuhan...', ans: 'Mangga, jambu, dan jeruk (dikotil)', w: ['Padi, jagung, dan rumput', 'Bawang merah dan pisang', 'Kelapa dan tebu'], exp: 'Tumbuhan dikotil memiliki akar tunggang kokoh, sedangkan monokotil berakar serabut.' },
    { p: 'Proses penguapan air dari laut, sungai, dan danau akibat panas matahari disebut...', ans: 'Evaporasi (penguapan)', w: ['Kondensasi', 'Presipitasi', 'Infiltrasi'], exp: 'Evaporasi adalah langkah awal siklus air ketika air berubah menjadi uap air naik ke langit.' },
    { p: 'Perubahan uap air di udara dingin menjadi titik-titik air pembentuk awan disebut...', ans: 'Kondensasi (pengembunan)', w: ['Evaporasi', 'Erosi', 'Abrasi'], exp: 'Saat uap air naik ke tempat tinggi yang dingin, uap mengembun (kondensasi) membentuk awan.' },
    { p: 'Mengapa pepohonan di hutan sangat penting untuk mencegah banjir saat hujan lebat?', ans: 'Akar pohon menahan dan membantu meresapkan air hujan ke dalam tanah', w: ['Daun pohon meminum seluruh air sungai', 'Batang pohon menghalangi turunnya hujan', 'Akar pohon mendorong air ke atap rumah'], exp: 'Tanah berhutan mampu menyerap air hujan seperti spons raksasa.' },
    { p: 'Pelangi terbentuk karena cahaya putih matahari mengalami pembiasan dan penguraian oleh...', ans: 'Butir-butir air hujan di udara', w: ['Debu pasir gurun', 'Asap kendaraan', 'Awan salju beku saja'], exp: 'Tetes air bekerja bagaikan prisma kecil yang menguraikan cahaya putih menjadi 7 warna pelangi.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `at-3-${idx + 1}`,
      prompt: item.p,
      hint: 'Ingat tugas masing-masing organ tumbuhan dan tahapan siklus air.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  4: [
    { p: 'Manakah persamaan reaksi FOTOSINTESIS yang paling tepat?', ans: 'Air + Karbon dioksida + Cahaya → Glukosa (makanan) + Oksigen', w: ['Oksigen + Air → Karbon dioksida + Tanah', 'Tanah + Garam + Angin → Batu + Air', 'Gula + Oksigen → Cahaya + Daun'], exp: 'Tumbuhan mengambil air dan CO₂ lalu dengan bantuan cahaya & klorofil menghasilkan gula dan oksigen.' },
    { p: 'Peristiwa jatuhnya air hujan, salju, atau hujan es dari awan ke permukaan bumi dalam siklus air disebut...', ans: 'Presipitasi', w: ['Evaporasi', 'Transpirasi', 'Kondensasi'], exp: 'Presipitasi adalah proses turunnya titik air jenuh dari awan ke bumi.' },
    { p: 'Penguapan air melalui stomata daun tumbuhan disebut...', ans: 'Transpirasi', w: ['Presipitasi', 'Infiltrasi', 'Sublimasi'], exp: 'Selain dari laut (evaporasi), tumbuhan juga melepaskan uap air lewat daun (transpirasi).' },
    { p: 'Mengapa menebangi hutan di lereng bukit tanpa penanaman kembali sangat berbahaya saat musim hujan?', ans: 'Menyebabkan tanah longsor dan banjir bandang karena tidak ada akar pengikat tanah', w: ['Membuat gunung bertambah tinggi', 'Menghentikan angin bertiup di pantai', 'Menyebabkan salju turun di dataran rendah'], exp: 'Akar pohon mengikat butiran tanah di lereng agar tidak terbawa arus air hujan.' },
    { p: 'Benda padat yang langsung berubah menjadi gas tanpa mencair dulu (contoh: kapur barus mengecil di lemari) disebut...', ans: 'Menyublim', w: ['Mencair', 'Membeku', 'Mengembun'], exp: 'Menyublim adalah perubahan wujud padat langsung menjadi gas.' },
    { p: 'Titik-titik embun di daun rumput pada pagi hari yang dingin merupakan peristiwa...', ans: 'Mengembun (gas menjadi cair)', w: ['Menguap', 'Membeku', 'Menyublim'], exp: 'Uap air di udara menyentuh permukaan daun yang dingin lalu berubah menjadi tetes air.' },
    { p: 'Sumber energi manakah yang dapat diperbarui terus-menerus dan ramah lingkungan?', ans: 'Sinar matahari, angin, dan aliran air', w: ['Batu bara dan minyak bumi', 'Gas alam fosil', 'Bensin dan solar'], exp: 'Energi surya, angin, dan air terus tersedia alami tanpa menghasilkan asap karbon.' },
    { p: 'Bagaimana cara petani menanam padi di lereng bukit curam agar tanah subur tidak hanyut terkikis air?', ans: 'Membuat terasering (sengkedan) bertingkat', w: ['Membakar rumput setiap minggu', 'Membuat jalan aspal di tengah sawah', 'Menanam kaktus di dasar sungai'], exp: 'Terasering memperlambat aliran air di lereng sehingga mencegah erosi tanah.' },
    { p: 'Tumbuhan kantong semar memakan serangga kecil yang masuk ke kantongnya untuk memenuhi kebutuhan zat...', ans: 'Nitrogen', w: ['Kalsium', 'Karbon dioksida', 'Air laut'], exp: 'Kantong semar hidup di rawa miskin nitrogen sehingga menjebak serangga untuk mendapatkannya.' },
    { p: 'Mengapa daerah perkotaan yang padat aspal dan beton terasa lebih panas dibanding pedesaan yang banyak pohon?', ans: 'Beton menyerap serta memantulkan panas, sedangkan sedikit pohon mengurangi peneduh dan transpirasi penyejuk', w: ['Karena di kota matahari jaraknya lebih dekat', 'Karena pohon memanaskan udara siang hari', 'Karena aspal menghasilkan angin dingin'], exp: 'Vegetasi hijau meneduhkan permukaan tanah dan mendinginkan udara lewat penguapan daun.' },
    { p: 'Air tanah yang bersih berasal dari air hujan yang meresap ke pori-pori tanah. Proses peresapan ini disebut...', ans: 'Infiltrasi', w: ['Evaporasi', 'Kondensasi', 'Erosi'], exp: 'Infiltrasi menjaga cadangan air sumur dan mata air tetap tersedia saat kemarau.' },
    { p: 'Gerakan angin yang bertiup dari LAUT ke DARAT pada siang hari (angin laut) dimanfaatkan nelayan tradisional untuk...', ans: 'Pulang berlayar kembali ke pantai', w: ['Berangkat ke tengah lautan pada malam hari', 'Mengeringkan sungai di pegunungan', 'Membuat ombak besar di danau'], exp: 'Siang hari daratan lebih cepat panas, udara naik, sehingga angin berembus dari laut menuju darat mendorong perahu pulang.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `at-4-${idx + 1}`,
      prompt: item.p,
      hint: 'Pikirkan proses fisika dan biologi yang terjadi pada alam.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  5: [
    makeSequenceQ({
      id: 'at-5-1',
      prompt: 'Susun urutan tahapan SIKLUS AIR dari penguapan hingga meresap kembali ke tanah!',
      hint: 'Mulai dari panas matahari menguapkan air laut.',
      explanation: 'Siklus air: Evaporasi (menguap) → Kondensasi (membentuk awan) → Presipitasi (hujan) → Infiltrasi (meresap).',
      targetSequence: ['Evaporasi', 'Kondensasi', 'Presipitasi', 'Infiltrasi'],
    }),
    makeSelectQ({
      id: 'at-5-2',
      prompt: 'Pecahkan teka-teki proses alam ini dari 3 petunjuk ilmiahnya!',
      hint: 'Terjadi pada tumbuhan hijau di siang hari.',
      explanation: 'Fotosintesis memanfaatkan energi cahaya matahari untuk mengubah air dan CO₂ menjadi glukosa dan oksigen.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Hanya terjadi pada organisme yang memiliki klorofil.',
          'Membutuhkan air, gas karbon dioksida, dan cahaya matahari.',
          'Menghasilkan karbohidrat (glukosa) serta oksigen.',
        ],
      },
      options: buildTextOptions('Fotosintesis', ['Respirasi', 'Fermentasi', 'Evaporasi']),
    }),
    makeSelectQ({
      id: 'at-5-3',
      prompt: 'Jika seluruh halaman rumah ditutup beton rapat tanpa menyisakan tanah terbuka atau biopori, akibat jangka panjangnya adalah...',
      hint: 'Bagaimana nasib air hujan yang jatuh ke beton?',
      explanation: 'Air hujan tidak bisa meresap (infiltrasi turun), aliran permukaan meluap menyebabkan banjir dan cadangan air sumur menipis.',
      options: buildTextOptions(
        'Air hujan gagal meresap sehingga berisiko banjir dan air sumur menyusut saat kemarau',
        ['Air tanah langsung bertambah melimpah', 'Tanaman di halaman tumbuh semakin besar tanpa tanah', 'Suhu halaman turun menjadi sedingin pegunungan']
      ),
    }),
    makeSelectQ({
      id: 'at-5-4',
      prompt: 'Mengapa pada malam hari kita tidak disarankan meletakkan banyak tanaman hias di kamar tidur yang tertutup rapat?',
      hint: 'Pada malam hari tidak ada cahaya untuk fotosintesis, sementara tumbuhan tetap bernapas!',
      explanation: 'Saat gelap tumbuhan hanya melakukan respirasi: menyerap oksigen dan melepaskan karbon dioksida.',
      options: buildTextOptions(
        'Karena pada malam hari tumbuhan ikut menyerap oksigen dan mengeluarkan karbon dioksida',
        ['Karena daun berubah beracun setiap jam 9 malam', 'Karena tanaman mengeluarkan cahaya terang yang menyilaukan', 'Karena akar tanaman berjalan keluar pot']
      ),
    }),
    makeSelectQ({
      id: 'at-5-5',
      prompt: 'Tebak jenis bencana / kerusakan alam dari 3 petunjuk berikut!',
      hint: 'Terjadi di wilayah pesisir yang hutan bakaunya rusak.',
      explanation: 'Abrasi adalah pengikisan daratan pantai akibat terjangan ombak yang tidak lagi tertahan akar mangrove.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Terjadi di daerah pertemuan daratan dan laut (pesisir).',
          'Dipicu hilangnya hutan mangrove (bakau) dan terumbu karang.',
          'Garis pantai perlahan terkikis mundur oleh gelombang laut.',
        ],
      },
      options: buildTextOptions('Abrasi pantai', ['Erupsi gunung', 'Gempa tektonik', 'Kekeringan']),
    }),
    makeSelectQ({
      id: 'at-5-6',
      prompt: 'Dua tanaman sejenis ditanam di pot identik. Pot A diletakkan di dekat jendela terang dan disiram rutin; Pot B ditutup kardus gelap tanpa disiram. Faktor apa yang menyebabkan Pot B layu?',
      hint: 'Dua bahan utama fotosintesis tidak tersedia di Pot B.',
      explanation: 'Pot B kekurangan cahaya matahari dan air sehingga gagal berfotosintesis dan kehilangan tekanan turgor.',
      options: buildTextOptions(
        'Kekurangan cahaya matahari dan air untuk fotosintesis serta menjaga kesegaran sel',
        ['Kelebihan pupuk kompos di dalam kardus', 'Kelebihan gas oksigen di dalam kamar', 'Karena kardus berwarna cokelat']
      ),
    }),
    makeSelectQ({
      id: 'at-5-7',
      prompt: 'Mengapa pohon jati menggugurkan daunnya saat musim kemarau panjang?',
      hint: 'Hubungkan luas permukaan daun dengan penguapan air (transpirasi).',
      explanation: 'Dengan menggugurkan daun, pohon jati menekan penguapan air agar bertahan hidup sampai musim hujan.',
      options: buildTextOptions(
        'Untuk mengurangi penguapan air melalui daun saat persediaan air tanah menipis',
        ['Karena daunnya terlalu berat saat angin bertiup', 'Agar buahnya langsung matang di atas tanah', 'Untuk mengusir burung yang bersarang']
      ),
    }),
    makeSelectQ({
      id: 'at-5-8',
      prompt: 'Manakah tindakan paling efektif untuk mengurangi efek rumah kaca dan pemanasan global?',
      hint: 'Kurangi emisi karbon dan perbanyak penyerap karbon dioksida.',
      explanation: 'Menanam pohon (menyerap CO₂) dan beralih ke energi bersih/transportasi ramah lingkungan menekan gas rumah kaca.',
      options: buildTextOptions(
        'Melakukan reboisasi, menghemat listrik, dan mengurangi kendaraan berbahan bakar fosil',
        ['Menyalakan pendingin ruangan dengan jendela terbuka', 'Membakar sampah plastik di halaman setiap sore', 'Menebang hutan untuk memperluas jalan aspal']
      ),
    }),
    makeSelectQ({
      id: 'at-5-9',
      prompt: 'Mengapa tanah di sekitar gunung berapi yang telah lama meletus justru menjadi sangat subur bagi pertanian?',
      hint: 'Abu vulkanik membawa sesuatu yang dibutuhkan akar tanaman.',
      explanation: 'Abu vulkanik kaya akan mineral hara alami yang menyuburkan tanah setelah lapuk.',
      options: buildTextOptions(
        'Karena abu vulkanik mengandung banyak mineral alami yang menyuburkan tanah',
        ['Karena lava selalu membekukan air hujan menjadi es', 'Karena gunung berapi menghasilkan plastik organik', 'Karena tidak ada cacing tanah di dekat gunung']
      ),
    }),
    makeSelectQ({
      id: 'at-5-10',
      prompt: 'Tebak fenomena cuaca dari 3 petunjuk fisika ini!',
      hint: 'Cahaya merambat jauh lebih cepat daripada suara.',
      explanation: 'Petir/kilat dan guntur terjadi bersamaan di awan, tetapi kilat terlihat lebih dulu karena kecepatan cahaya jauh melampaui kecepatan bunyi.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Terjadi saat awan badai bermuatan listrik melepaskan loncatan energi.',
          'Kilatan cahayanya selalu terlihat lebih dulu daripada suara gelegarnya.',
          'Karena kecepatan cahaya jauh lebih cepat daripada kecepatan suara di udara.',
        ],
      },
      options: buildTextOptions('Petir dan guntur', ['Pelangi dan embun', 'Angin topan', 'Gerhana matahari']),
    }),
    makeSelectQ({
      id: 'at-5-11',
      prompt: 'Pada proses perkecambahan biji, bagian yang pertama kali muncul menembus kulit biji untuk mencari air ke bawah adalah...',
      hint: 'Bakal akar (radikula) tumbuh menuju pusat gravitasi.',
      explanation: 'Bakal akar tumbuh terlebih dahulu agar kecambah mampu menyerap air sebelum menumbuhkan batang dan daun.',
      options: buildTextOptions('Bakal akar (radikula)', ['Mahkota bunga', 'Buah muda', 'Kelopak daun tua']),
    }),
    makeSelectQ({
      id: 'at-5-12',
      prompt: 'Mengapa sistem tumpang sari (menanam kacang tanah bersama jagung di satu lahan) menguntungkan petani?',
      hint: 'Akar tanaman kacang-kacangan bersimbiosis dengan bakteri pengikat nitrogen.',
      explanation: 'Bakteri Rhizobium di bintil akar kacang mengikat nitrogen udara menjadi pupuk alami bagi jagung di sebelahnya.',
      options: buildTextOptions(
        'Akar kacang membantu mengikat nitrogen penyubur tanah bagi tanaman jagung',
        ['Jagung memakan biji kacang agar lebih manis', 'Air hujan hanya menyirami tanaman yang tinggi', 'Mengusir seluruh cacing dari tanah']
      ),
    }),
  ],
};

const TATA_SURYA: QBankByLevel = {
  1: [
    makeSelectQ({
      id: 'ts-1-1',
      prompt: 'Pilih gambar planet BUMI tempat kita tinggal!',
      hint: 'Berwarna biru lautan dan hijau daratan.',
      explanation: 'Bumi tampak biru dan hijau karena memiliki lautan luas dan daratan berhutan.',
      options: buildPictureOptions(
        { key: 'earth', label: 'Bumi' },
        [
          { key: 'mars', label: 'Mars' },
          { key: 'saturn', label: 'Saturnus' },
          { key: 'moon', label: 'Bulan' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'ts-1-2',
      prompt: 'Pilih gambar planet SATURNUS yang memiliki cincin!',
      hint: 'Dikelilingi cincin kuning melingkar indah.',
      explanation: 'Saturnus terkenal dengan cincinnya yang besar dan indah.',
      options: buildPictureOptions(
        { key: 'saturn', label: 'Saturnus' },
        [
          { key: 'earth', label: 'Bumi' },
          { key: 'mars', label: 'Mars' },
          { key: 'sun', label: 'Matahari' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'ts-1-3',
      prompt: 'Pilih gambar MARS si Planet Merah!',
      hint: 'Planet bulat berwarna merah.',
      explanation: 'Mars dijuluki Planet Merah karena permukaannya berwarna kemerahan.',
      options: buildPictureOptions(
        { key: 'mars', label: 'Mars' },
        [
          { key: 'earth', label: 'Bumi' },
          { key: 'saturn', label: 'Saturnus' },
          { key: 'star', label: 'Bintang' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'ts-1-4',
      prompt: 'Pilih gambar MATAHARI pusat Tata Surya kita!',
      hint: 'Bersinar kuning cerah memancarkan kehangatan.',
      explanation: 'Matahari adalah pusat tata surya yang menyinari semua planet.',
      options: buildPictureOptions(
        { key: 'sun', label: 'Matahari' },
        [
          { key: 'moon', label: 'Bulan' },
          { key: 'earth', label: 'Bumi' },
          { key: 'rocket', label: 'Roket' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'ts-1-5',
      prompt: 'Pilih gambar BULAN yang sering terlihat di malam hari!',
      hint: 'Berbentuk sabit berwarna kuning lembut.',
      explanation: 'Bulan mengelilingi Bumi dan tampak bersinar di malam hari.',
      options: buildPictureOptions(
        { key: 'moon', label: 'Bulan' },
        [
          { key: 'sun', label: 'Matahari' },
          { key: 'saturn', label: 'Saturnus' },
          { key: 'mars', label: 'Mars' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'ts-1-6',
      prompt: 'Pilih kendaraan ROKET untuk meluncur ke luar angkasa!',
      hint: 'Berujung runcing dan menyemburkan api di ekornya.',
      explanation: 'Roket membawa astronaut dan satelit terbang ke antariksa.',
      options: buildPictureOptions(
        { key: 'rocket', label: 'Roket' },
        [
          { key: 'ship', label: 'Kapal' },
          { key: 'car', label: 'Mobil' },
          { key: 'bird', label: 'Burung' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'ts-1-7',
      prompt: 'Benda berkelap-kelip yang jumlahnya jutaan di langit malam disebut...',
      hint: 'Bentuk gambarnya bersudut lima.',
      explanation: 'Bintang tampak kecil dan berkelap-kelip karena jaraknya sangat jauh dari Bumi.',
      visualAid: { kind: 'word-picture', pictureKey: 'star' },
      options: buildTextOptions('Bintang', ['Pelangi', 'Awan hujan', 'Pohon kelapa']),
    }),
    makeSelectQ({
      id: 'ts-1-8',
      prompt: 'Sebutan untuk orang yang bekerja pergi menjelajahi luar angkasa adalah...',
      hint: 'Memakai baju antariksa dan helm pelindung khusus.',
      explanation: 'Astronaut (antariksawan) adalah penjelajah ruang angkasa.',
      options: buildTextOptions('Astronaut', ['Masinis', 'Nahkoda', 'Petani']),
    }),
    makeSelectQ({
      id: 'ts-1-9',
      prompt: 'Dari arah manakah Matahari terbit setiap pagi hari?',
      hint: 'Kebalikan dari arah barat.',
      explanation: 'Matahari selalu tampak terbit di timur dan terbenam di barat.',
      options: buildTextOptions('Timur', ['Barat', 'Utara', 'Selatan']),
    }),
    makeSelectQ({
      id: 'ts-1-10',
      prompt: 'Ke arah manakah Matahari terbenam pada waktu senja (sore)?',
      hint: 'Berlawanan dengan arah terbitnya.',
      explanation: 'Matahari terbenam di sebelah barat menjelang malam.',
      options: buildTextOptions('Barat', ['Timur', 'Utara', 'Selatan']),
    }),
    makeSelectQ({
      id: 'ts-1-11',
      prompt: 'Apakah nama benda langit yang hanya muncul saat malam dan bentuknya bisa penuh (purnama) atau sabit?',
      hint: 'Satelit alami Bumi.',
      explanation: 'Bulan purnama tampak bulat penuh, sedangkan bulan sabit tampak melengkung.',
      options: buildTextOptions('Bulan', ['Matahari', 'Bintang jatuh', 'Pelangi']),
    }),
    makeSelectQ({
      id: 'ts-1-12',
      prompt: 'Alat teropong khusus untuk melihat planet dan bintang yang jauh agar tampak dekat disebut...',
      hint: 'Dimiliki oleh observatorium astronomi.',
      explanation: 'Teleskop memperbesar bayangan benda langit sehingga tampak lebih jelas.',
      options: buildTextOptions('Teleskop', ['Stetoskop', 'Kompas', 'Termometer']),
    }),
  ],
  2: [
    { p: 'Berapa jumlah planet utama yang mengelilingi Matahari di Tata Surya kita?', ans: '8 planet', w: ['5 planet', '12 planet', '20 planet'], exp: 'Delapan planet itu adalah Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, dan Neptunus.' },
    { p: 'Planet manakah yang letaknya PALING DEKAT dengan Matahari?', ans: 'Merkurius', w: ['Bumi', 'Mars', 'Neptunus'], exp: 'Merkurius adalah planet pertama sekaligus planet terkecil di Tata Surya.' },
    { p: 'Planet manakah yang merupakan planet PALING BESAR di Tata Surya?', ans: 'Jupiter', w: ['Bumi', 'Mars', 'Merkurius'], exp: 'Jupiter adalah planet raksasa gas terbesar, jauh lebih besar daripada Bumi.' },
    { p: 'Planet manakah yang letaknya PALING JAUH dari Matahari?', ans: 'Neptunus', w: ['Venus', 'Mars', 'Jupiter'], exp: 'Neptunus adalah planet kedelapan sekaligus terjauh dari Matahari.' },
    { p: 'Mengapa Matahari dikelompokkan sebagai BINTANG, bukan planet?', ans: 'Karena Matahari memancarkan cahaya dan panas sendiri', w: ['Karena Matahari ukurannya sangat kecil', 'Karena Matahari mengelilingi Bumi', 'Karena Matahari hanya muncul di malam hari'], exp: 'Bintang memancarkan cahaya sendiri, sedangkan planet hanya memantulkan cahaya bintang.' },
    { p: 'Benda langit yang setia mengelilingi planet Bumi disebut...', ans: 'Satelit alami (Bulan)', w: ['Bintang fajar', 'Komet berekor', 'Planet kerdil'], exp: 'Bulan adalah satelit alami satu-satunya milik Bumi.' },
    { p: 'Planet manakah yang paling terang dilihat dari Bumi sehingga sering dijuluki "Bintang Kejora" atau "Bintang Fajar"?', ans: 'Venus', w: ['Uranus', 'Neptunus', 'Mars'], exp: 'Venus memiliki atmosfer awan tebal yang memantulkan cahaya matahari dengan sangat terang.' },
    { p: 'Planet urutan ke-3 dari Matahari yang memiliki air cair dan oksigen untuk kehidupan adalah...', ans: 'Bumi', w: ['Venus', 'Mars', 'Merkurius'], exp: 'Bumi terletak di zona layak huni dengan jarak pas dari Matahari.' },
    { p: 'Mengapa malam hari terasa gelap dan lebih dingin daripada siang hari?', ans: 'Karena bagian Bumi tempat kita berada sedang membelakangi Matahari', w: ['Karena Matahari padam setiap pukul 6 sore', 'Karena Bulan menutupi seluruh langit', 'Karena awan membekukan Matahari'], exp: 'Bumi berputar pada porosnya; sisi yang membelakangi Matahari mengalami malam.' },
    { p: 'Benda langit es dan debu yang memiliki ekor bercahaya panjang saat mendekati Matahari disebut...', ans: 'Komet', w: ['Planet', 'Satelit', 'Bulan'], exp: 'Komet sering disebut bintang berekor karena esnya menguap tertiup angin surya.' },
    { p: 'Planet biru kehijauan yang sangat dingin dan sumbu rotasinya miring hampir rebah adalah...', ans: 'Uranus', w: ['Mars', 'Merkurius', 'Venus'], exp: 'Uranus tampak biru pucat karena gas metana dan berputar miring seperti bola menggelinding.' },
    { p: 'Di antara planet dalam (Merkurius, Venus, Bumi, Mars), manakah yang dijuluki Planet Merah?', ans: 'Mars', w: ['Venus', 'Merkurius', 'Bumi'], exp: 'Permukaan Mars kaya oksida besi berkarat sehingga tampak kemerahan.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `ts-2-${idx + 1}`,
      prompt: item.p,
      hint: 'Ingat urutan dan keunikan ciri 8 planet Tata Surya.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  3: [
    { p: 'Peristiwa berputarnya Bumi pada porosnya sendiri selama 24 jam disebut...', ans: 'Rotasi Bumi', w: ['Revolusi Bumi', 'Gerhana Bulan', 'Pasang surut'], exp: 'Rotasi Bumi berlangsung ±24 jam (1 hari) dan menyebabkan terjadinya siang dan malam.' },
    { p: 'Apa akibat utama dari ROTASI BUMI pada porosnya?', ans: 'Terjadinya pergantian siang dan malam serta gerak semu harian Matahari', w: ['Terjadinya perubahan musim panas dan dingin', 'Munculnya 12 bulan dalam satu tahun', 'Bulan jatuh mendekati Bumi'], exp: 'Sisi yang menghadap Matahari mengalami siang, sisi sebaliknya mengalami malam.' },
    { p: 'Gerakan Bumi mengelilingi Matahari yang memerlukan waktu sekitar 365¼ hari (1 tahun) disebut...', ans: 'Revolusi Bumi', w: ['Rotasi Bumi', 'Gerhana Matahari', 'Orbital Bulan'], exp: 'Revolusi Bumi menjadi dasar penanggalan tahun Masehi (365 hari, dan 366 hari tiap tahun kabisat).' },
    { p: 'Apa yang dimaksud dengan ORBIT planet?', ans: 'Lintasan melengkung tempat planet bergerak mengelilingi Matahari', w: ['Lapisan udara pelindung planet', 'Kawah di permukaan Bulan', 'Kecepatan putar Matahari'], exp: 'Setiap planet bergerak tertib pada orbit elipsnya masing-masing karena gaya gravitasi Matahari.' },
    { p: 'Kelompok planet yang jaraknya paling dekat dengan Matahari (Merkurius, Venus, Bumi, Mars) disebut...', ans: 'Planet dalam (planet batuan)', w: ['Planet luar', 'Planet raksasa es', 'Asteroid'], exp: 'Keempat planet dalam berpermukaan padat berbatu dan dipisahkan dari planet luar oleh sabuk asteroid.' },
    { p: 'Di antara orbit planet Mars dan Jupiter terdapat ribuan batuan luar angkasa yang membentuk...', ans: 'Sabuk Asteroid', w: ['Cincin Saturnus', 'Bima Sakti', 'Lubang Hitam'], exp: 'Sabuk Asteroid memisahkan kelompok planet dalam dan planet luar.' },
    { p: 'Planet terpanas di Tata Surya adalah Venus (bukan Merkurius) karena...', ans: 'Atmosfernya sangat tebal memerangkap panas (efek rumah kaca ekstrem)', w: ['Venus terletak lebih dekat ke Matahari daripada Merkurius', 'Venus merupakan bintang kecil yang terbakar', 'Venus memiliki 10 matahari'], exp: 'Atmosfer CO₂ pekat di Venus menahan panas sehingga suhunya mencapai ±465°C.' },
    { p: 'Mengapa di luar angkasa astronaut melayang-layang saat berada di stasiun antariksa?', ans: 'Karena berada dalam kondisi gravitasi mikro (tanpa tarikan berat di permukaan)', w: ['Karena sepatu astronaut dilengkapi baling-baling', 'Karena udara di luar angkasa sangat padat', 'Karena tubuh astronaut berubah menjadi gas'], exp: 'Saat mengorbit Bumi, astronaut merasakan keadaan hampir tanpa bobot (mikrogravitasi).' },
    { p: 'Lapisan selimut gas yang menyelimuti Bumi untuk menyediakan oksigen dan melindungi dari meteor kecil disebut...', ans: 'Atmosfer', w: ['Hidrosfer', 'Litosfer', 'Kromosfer'], exp: 'Atmosfer menjaga suhu Bumi tetap nyaman dan membakar sebagian besar meteor yang jatuh.' },
    { p: 'Satelit buatan yang diluncurkan manusia ke orbit Bumi bermanfaat untuk...', ans: 'Komunikasi telepon, GPS navigasi, siaran TV, dan prakiraan cuaca', w: ['Menghentikan rotasi Bumi', 'Mematikan cahaya bintang', 'Memindahkan laut ke daratan'], exp: 'Satelit komunikasi dan cuaca membantu kehidupan modern manusia setiap hari.' },
    { p: 'Batuan antariksa yang memasuki atmosfer Bumi lalu terbakar habis menimbulkan cahaya garis cepat di langit malam disebut...', ans: 'Meteor (bintang jatuh)', w: ['Komet', 'Bulan purnama', 'Planet kerdil'], exp: 'Cahaya meteor sering disebut bintang jatuh padahal hanyalah batuan kecil yang terbakar di atmosfer.' },
    { p: 'Mengapa bulan tampak berubah-ubah bentuknya dari sabit, separuh, hingga purnama dalam sebulan?', ans: 'Karena perbedaan bagian Bulan yang terkena sinar Matahari terlihat dari Bumi saat Bulan berevolusi', w: ['Karena ukuran fisik Bulan membesar dan mengecil setiap minggu', 'Karena awan memakan separuh badan Bulan', 'Karena Bulan berputar menjauh ke planet lain'], exp: 'Fase-fase Bulan berulang setiap ±29,5 hari saat Bulan mengelilingi Bumi.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `ts-3-${idx + 1}`,
      prompt: item.p,
      hint: 'Bedakan antara rotasi (berputar pada poros) dan revolusi (mengelilingi pusat).',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  4: [
    { p: 'Bagaimana posisi benda langit saat terjadi GERHANA MATAHARI?', ans: 'Matahari — Bulan — Bumi berada dalam satu garis lurus', w: ['Matahari — Bumi — Bulan sejajar', 'Bumi — Matahari — Bulan sejajar', 'Bulan berada di luar Tata Surya'], exp: 'Bulan berada di tengah sehingga bayangannya jatuh menutupi sebagian permukaan Bumi.' },
    { p: 'Bagaimana posisi benda langit saat terjadi GERHANA BULAN?', ans: 'Matahari — Bumi — Bulan berada dalam satu garis lurus', w: ['Matahari — Bulan — Bumi sejajar', 'Bulan — Matahari — Bumi sejajar', 'Bumi di bawah Matahari tanpa Bulan'], exp: 'Bumi berada di antara Matahari dan Bulan sehingga bayangan Bumi menutupi Bulan purnama.' },
    { p: 'Mengapa gaya gravitasi Bulan memengaruhi kehidupan di pesisir Bumi?', ans: 'Menimbulkan peristiwa pasang naik dan pasang surut air laut', w: ['Membuat air sungai mengalir ke atas gunung', 'Mengubah warna laut menjadi merah', 'Menghasilkan angin topan setiap jam'], exp: 'Tarikan gravitasi Bulan menarik permukaan air laut di Bumi menimbulkan pasang surut.' },
    { p: 'Penanggalan Hijriah (kalender Islam) disusun berdasarkan peredaran...', ans: 'Revolusi Bulan mengelilingi Bumi', w: ['Revolusi Bumi mengelilingi Matahari', 'Rotasi planet Jupiter', 'Rotasi Matahari'], exp: 'Satu bulan Hijriah berlangsung 29 atau 30 hari mengikuti siklus fase Bulan.' },
    { p: 'Penanggalan Masehi (Januari–Desember) disusun berdasarkan peredaran...', ans: 'Revolusi Bumi mengelilingi Matahari', w: ['Revolusi Bulan mengelilingi Bumi', 'Rotasi planet Mars', 'Gerakan komet'], exp: 'Bumi menyelesaikan satu revolusi dalam 365 hari 6 jam; sisa 6 jam tiap 4 tahun dikumpulkan menjadi 1 hari kabisat (29 Februari).' },
    { p: 'Mengapa ada perbedaan waktu sekitar 2 jam antara Papua (WIT) dan Jakarta (WIB)?', ans: 'Karena rotasi Bumi membuat matahari terbit lebih dulu di wilayah timur', w: ['Karena jarak Papua lebih dekat ke Bulan', 'Karena jam dinding di Papua bergerak lebih cepat', 'Karena revolusi Matahari mengelilingi pulau'], exp: 'Setiap pergeseran 15° garis bujur karena rotasi Bumi (360° ÷ 24 jam) selisih waktunya 1 jam.' },
    { p: 'Apakah nama galaksi besar tempat Matahari dan seluruh Tata Surya kita berada?', ans: 'Galaksi Bima Sakti (Milky Way)', w: ['Galaksi Andromeda', 'Sabuk Kuiper', 'Nebula Orion'], exp: 'Tata Surya kita hanyalah satu bagian kecil di dalam Galaksi Bima Sakti.' },
    { p: 'Mengapa planet luar (Jupiter, Saturnus, Uranus, Neptunus) memerlukan waktu bertahun-tahun untuk sekali mengelilingi Matahari?', ans: 'Karena lintasan orbitnya sangat luas dan jauh dari Matahari', w: ['Karena planet luar sering berhenti berputar', 'Karena gaya tarik Matahari membuat mereka diam', 'Karena ukurannya terlalu kecil'], exp: 'Semakin jauh jarak planet ke Matahari, semakin panjang keliling orbitnya dan semakin lambat laju orbitnya.' },
    { p: 'Mengapa kemiringan sumbu Bumi sebesar 23,5° sangat penting bagi planet kita?', ans: 'Menyebabkan pergantian musim di belahan Bumi utara dan selatan', w: ['Membuat Bumi selalu berada di musim salju', 'Menyebabkan gunung berapi selalu meletus', 'Menghentikan siang hari di kutub selama 10 tahun'], exp: 'Kemiringan sumbu saat revolusi membuat intensitas sinar Matahari di belahan utara dan selatan bergantian sepanjang tahun.' },
    { p: 'Jika batu meteor berhasil menembus atmosfer dan jatuh sampai ke permukaan tanah Bumi, batu tersebut disebut...', ans: 'Meteorit', w: ['Meteoroid', 'Komet', 'Asteroid'], exp: 'Di ruang angkasa disebut meteoroid, saat terbakar di langit disebut meteor, dan yang mendarat di tanah disebut meteorit.' },
    { p: 'Pluto dahulu dianggap planet ke-9, kini sejak 2006 dikategorikan sebagai...', ans: 'Planet kerdil (dwarf planet)', w: ['Bintang katai', 'Satelit Jupiter', 'Komet raksasa'], exp: 'Pluto berukuran kecil dan belum membersihkan jalur orbitnya dari benda-benda sabuk Kuiper.' },
    { p: 'Bagaimana perbandingan lama satu tahun di planet Merkurius dibandingkan di Bumi?', ans: 'Jauh lebih singkat (hanya sekitar 88 hari Bumi)', w: ['Jauh lebih lama (sekitar 10 tahun Bumi)', 'Tepat sama persis 365 hari', 'Merkurius tidak pernah mengelilingi Matahari'], exp: 'Karena paling dekat dengan Matahari, orbit Merkurius paling pendek dan cepat (88 hari).' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `ts-4-${idx + 1}`,
      prompt: item.p,
      hint: 'Bayangkan posisi Matahari, Bumi, dan Bulan saat peristiwa berlangsung.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  5: [
    makeSequenceQ({
      id: 'ts-5-1',
      prompt: 'Susun 4 planet DALAM mulai dari yang paling dekat dengan Matahari!',
      hint: 'Ingat urutan awal Tata Surya sebelum Sabuk Asteroid.',
      explanation: 'Urutan 4 planet dalam: Merkurius → Venus → Bumi → Mars.',
      targetSequence: ['Merkurius', 'Venus', 'Bumi', 'Mars'],
    }),
    makeSequenceQ({
      id: 'ts-5-2',
      prompt: 'Susun 4 planet LUAR mulai dari setelah Sabuk Asteroid hingga terjauh!',
      hint: 'Dimulai dari planet terbesar di Tata Surya.',
      explanation: 'Urutan 4 planet luar: Jupiter → Saturnus → Uranus → Neptunus.',
      targetSequence: ['Jupiter', 'Saturnus', 'Uranus', 'Neptunus'],
    }),
    makeSelectQ({
      id: 'ts-5-3',
      prompt: 'Pecahkan teka-teki planet ini berdasarkan 3 petunjuk ilmiahnya!',
      hint: 'Bukan Merkurius yang terpanas, dan arah putarnya berlawanan dengan Bumi!',
      explanation: 'Venus berotasi berlawanan arah (retrograde), berselimut CO₂ tebal, dan menjadi planet terpanas (~465°C).',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Aku planet kedua dari Matahari.',
          'Aku berputar pada poros berlawanan arah dengan sebagian besar planet lain.',
          'Suhu permukaanku paling panas di Tata Surya akibat efek rumah kaca tebal.',
        ],
      },
      options: buildTextOptions('Venus', ['Merkurius', 'Mars', 'Jupiter']),
    }),
    makeSelectQ({
      id: 'ts-5-4',
      prompt: 'Mengapa gerhana matahari total berlangsung hanya beberapa menit saja, sedangkan gerhana bulan bisa lebih dari 1 jam?',
      hint: 'Bandingkan ukuran bayangan Bulan dan bayangan Bumi.',
      explanation: 'Ukuran Bumi jauh lebih besar dari Bulan sehingga kerucut bayangan Bumi yang menutupi Bulan jauh lebih lebar dan lama dilewati.',
      options: buildTextOptions(
        'Karena bayangan Bumi jauh lebih lebar daripada bayangan Bulan yang kecil',
        ['Karena Bulan berhenti bergerak saat gerhana bulan', 'Karena Matahari bergerak mendekati Bumi saat siang', 'Karena kecepatan rotasi Bumi turun drastis']
      ),
    }),
    makeSelectQ({
      id: 'ts-5-5',
      prompt: 'Jika cahaya Matahari merambat dengan kecepatan 300.000 km/detik dan jarak Matahari–Bumi sekitar 150 juta km, berapa menit cahaya Matahari sampai ke Bumi?',
      hint: 'Waktu = 150.000.000 ÷ 300.000 detik, lalu bagi 60 untuk menjadi menit.',
      explanation: '150.000.000 ÷ 300.000 = 500 detik = 8 menit 20 detik (sekitar 8,3 menit).',
      options: buildTextOptions('Sekitar 8 menit (500 detik)', ['1 detik saja', '24 jam penuh', '1 bulan']),
    }),
    makeSelectQ({
      id: 'ts-5-6',
      prompt: 'Tebak planet dari 3 petunjuk astronomi berikut!',
      hint: 'Planet ke-7 yang tampak miring ekstrem 98°.',
      explanation: 'Uranus berputar miring hampir sejajar bidang orbitnya dan berwarna biru pucat karena gas metana.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Aku adalah planet ketujuh dari Matahari.',
          'Kemiringan sumbuku mencapai ~98°, seolah aku menggelinding menyamping.',
          'Atmosferku mengandung gas metana yang memantulkan warna biru-hijau dingin.',
        ],
      },
      options: buildTextOptions('Uranus', ['Neptunus', 'Saturnus', 'Jupiter']),
    }),
    makeSelectQ({
      id: 'ts-5-7',
      prompt: 'Mengapa tahun kabisat (366 hari) hanya terjadi setiap 4 tahun sekali (dengan pengecualian abad tertentu)?',
      hint: '1 tahun revolusi Bumi sebenarnya 365 hari + sekitar 6 jam.',
      explanation: 'Kelebihan 6 jam tiap tahun selama 4 tahun terkumpul menjadi 24 jam (1 hari tambahan di bulan Februari).',
      options: buildTextOptions(
        'Karena kelebihan waktu revolusi Bumi ±6 jam per tahun terkumpul menjadi 1 hari penuh dalam 4 tahun',
        ['Karena Bulan berputar 13 kali dalam setahun', 'Karena setiap 4 tahun Matahari bersinar lebih lama', 'Agar jumlah hari genap di semua bulan']
      ),
    }),
    makeSelectQ({
      id: 'ts-5-8',
      prompt: 'Apakah perbedaan utama antara BINTANG dan PLANET saat diamati di langit malam tanpa teleskop?',
      hint: 'Perhatikan kerlipan dan sumber cahayanya.',
      explanation: 'Bintang memancarkan cahaya sendiri dan tampak berkelap-kelip akibat turbulensi atmosfer, sedangkan planet memantulkan cahaya matahari dengan sinar lebih tenang.',
      options: buildTextOptions(
        'Bintang menghasilkan cahaya sendiri (tampak berkelap-kelip), planet memantulkan cahaya Matahari',
        ['Planet bersinar lebih terang daripada Matahari', 'Bintang hanya muncul di musim hujan', 'Planet selalu diam tidak pernah berpindah relatif terhadap bintang']
      ),
    }),
    makeSelectQ({
      id: 'ts-5-9',
      prompt: 'Jika kita menimbang benda bermassa 60 kg di Bumi lalu membawanya ke Bulan (gravitasi Bulan 1/6 gravitasi Bumi), apa yang berubah?',
      hint: 'Bedakan massa (jumlah materi benda) dan berat (gaya tarik gravitasi).',
      explanation: 'Massanya tetap 60 kg, tetapi beratnya (gaya tarik gravitasi) berkurang menjadi 1/6 kali berat di Bumi.',
      options: buildTextOptions(
        'Massanya tetap 60 kg, tetapi berat tarikan gravitasinya menjadi 1/6 kali di Bumi',
        ['Massanya hilang menjadi 0 kg', 'Massanya bertambah 6 kali lipat', 'Benda berubah menjadi gas di Bulan']
      ),
    }),
    makeSelectQ({
      id: 'ts-5-10',
      prompt: 'Mengapa di Bulan langit tampak gelap hitam pekat meskipun Matahari sedang bersinar terang di sana?',
      hint: 'Ingat apa yang membuat langit Bumi tampak biru saat siang.',
      explanation: 'Bulan tidak memiliki atmosfer penyebar cahaya Matahari, sehingga langitnya selalu gelap hitam.',
      options: buildTextOptions(
        'Karena Bulan hampir tidak memiliki atmosfer untuk menyebarkan cahaya Matahari',
        ['Karena cahaya Matahari tidak sampai ke Bulan', 'Karena permukaan Bulan terbuat dari cat hitam', 'Karena Bulan berada di luar Tata Surya']
      ),
    }),
    makeSelectQ({
      id: 'ts-5-11',
      prompt: 'Bintik Merah Besar (Great Red Spot) yang telah bertahan ratusan tahun sebenarnya adalah badai raksasa di planet...',
      hint: 'Planet terbesar yang berputar paling cepat pada porosnya.',
      explanation: 'Great Red Spot adalah badai antisiklon raksasa lebih besar dari Bumi yang berputar di atmosfer Jupiter.',
      options: buildTextOptions('Jupiter', ['Mars', 'Saturnus', 'Neptunus']),
    }),
    makeSelectQ({
      id: 'ts-5-12',
      prompt: 'Mengapa pada tanggal 21 Juni belahan Bumi utara mengalami siang lebih lama daripada malam?',
      hint: 'Pada bulan Juni kutub utara condong miring ke arah Matahari.',
      explanation: 'Karena kemiringan sumbu Bumi 23,5° saat mengelilingi Matahari, pada Juni belahan utara menghadap Matahari lebih lama.',
      options: buildTextOptions(
        'Karena kutub utara Bumi sedang condong miring ke arah Matahari akibat kemiringan sumbu 23,5°',
        ['Karena rotasi Bumi melambat setiap bulan Juni', 'Karena Matahari bergerak pindah ke sebelah utara Bumi', 'Karena Bulan menarik Matahari lebih dekat']
      ),
    }),
  ],
};

const PROFESI_ALAT: QBankByLevel = {
  1: [
    { p: 'Pilih gambar alat STETOSKOP yang dipakai dokter!', c: 'stethoscope', w: ['pencil', 'book', 'clock'], exp: 'Dokter memakai stetoskop untuk memeriksa detak jantung.' },
    { p: 'Pilih gambar BUKU yang selalu dibaca guru dan murid di kelas!', c: 'book', w: ['ball', 'car', 'ship'], exp: 'Buku memuat ilmu pengetahuan untuk belajar.' },
    { p: 'Pilih gambar PENSIL untuk menulis dan menggambar!', c: 'pencil', w: ['stethoscope', 'rocket', 'clock'], exp: 'Pensil dipakai menulis dan membuat sketsa gambar.' },
    { p: 'Pilih gambar KAPAL yang dikemudikan oleh nahkoda di laut!', c: 'ship', w: ['car', 'rocket', 'house'], exp: 'Nahkoda memimpin perjalanan kapal laut.' },
    { p: 'Pilih gambar MOBIL yang dikemudikan sopir di jalan raya!', c: 'car', w: ['ship', 'rocket', 'ball'], exp: 'Sopir mengemudikan mobil atau bus dengan tertib.' },
    { p: 'Pilih gambar ROKET yang dinaiki astronaut menuju antariksa!', c: 'rocket', w: ['ship', 'car', 'house'], exp: 'Astronaut meluncur dengan roket menuju ruang angkasa.' },
    { p: 'Siapakah profesi yang bertugas mengajar siswa di sekolah?', ans: 'Guru', w: ['Koki', 'Polisi', 'Pemadam kebakaran'], exp: 'Guru membimbing dan mengajar murid-murid di sekolah.' },
    { p: 'Siapakah yang bekerja memasak aneka hidangan lezat di restoran?', ans: 'Koki', w: ['Pilot', 'Dokter gigi', 'Arsitek'], exp: 'Koki ahli mengolah makanan sehat dan lezat.' },
    { p: 'Siapakah yang menerbangkan pesawat terbang di udara?', ans: 'Pilot', w: ['Masinis', 'Nahkoda', 'Sopir'], exp: 'Pilot mengemudikan pesawat terbang dengan aman.' },
    { p: 'Siapakah yang memadamkan api ketika terjadi kebakaran?', ans: 'Petugas Pemadam Kebakaran', w: ['Penjahit', 'Pustakawan', 'Pelukis'], exp: 'Petugas pemadam kebakaran bekerja sigap menyelamatkan warga dari api.' },
    { p: 'Siapakah yang menanam padi dan sayuran di sawah dan kebun?', ans: 'Petani', w: ['Nelayan', 'Dokter', 'Pilot'], exp: 'Petani menghasilkan bahan pangan bagi kita semua.' },
    { p: 'Siapakah yang menangkap ikan di laut untuk bahan makanan bergizi?', ans: 'Nelayan', w: ['Petani', 'Guru', 'Koki'], exp: 'Nelayan melaut mencari ikan segar.' },
  ].map((item, idx) =>
    'c' in item
      ? makeSelectQ({
          id: `pa-1-${idx + 1}`,
          prompt: item.p,
          hint: 'Amati gambar benda dan hubungkan dengan pekerjaannya.',
          explanation: item.exp,
          options: buildPictureOptions(
            { key: item.c!, label: '' },
            item.w.map((k) => ({ key: k, label: '' }))
          ),
        })
      : makeSelectQ({
          id: `pa-1-${idx + 1}`,
          prompt: item.p,
          hint: 'Ingat tugas pekerjaan orang-orang hebat di sekitar kita.',
          explanation: item.exp,
          options: buildTextOptions(item.ans!, item.w),
        })
  ),
  2: [
    { p: 'Alat utama apakah yang dipakai PENJAHIT untuk menyambungkan kain menjadi baju?', ans: 'Mesin jahit dan jarum', w: ['Cangkul dan sabit', 'Stetoskop dan termometer', 'Papan tulis dan kapur'], exp: 'Penjahit memakai mesin jahit, jarum, benang, dan gunting kain.' },
    { p: 'Alat apakah yang dibawa PETANI saat mengolah tanah di sawah?', ans: 'Cangkul dan traktor', w: ['Jaring ikan dan dayung', 'Kuas lukis dan kanvas', 'Mikroskop dan tabung reaksi'], exp: 'Cangkul dan traktor membantu petani menggemburkan tanah sawah.' },
    { p: 'Siapakah pengemudi khusus yang menjalankan KERETA API di atas rel?', ans: 'Masinis', w: ['Pilot', 'Nahkoda', 'Sopir'], exp: 'Masinis bertugas mengemudikan kereta api.' },
    { p: 'Alat apakah yang digunakan NELAYAN untuk menangkap ikan di laut?', ans: 'Jaring dan perahu', w: ['Kuas dan palet cat', 'Mesin jahit dan pita ukur', 'Termometer dan jarum suntik'], exp: 'Nelayan memakai perahu dan jaring atau pancing.' },
    { p: 'Alat medis apakah yang dipakai dokter atau perawat untuk mengukur suhu tubuh saat demam?', ans: 'Termometer', w: ['Stetoskop', 'Teleskop', 'Kompas'], exp: 'Termometer mengukur suhu tubuh dengan akurat.' },
    { p: 'Siapakah yang bertugas mengatur ketertiban lalu lintas di jalan raya?', ans: 'Polisi lalu lintas', w: ['Pustakawan', 'Arsitek', 'Tukang kayu'], exp: 'Polisi menjaga keamanan dan kelancaran lalu lintas.' },
    { p: 'Alat apakah yang dipakai TUKANG KAYU untuk memotong dan menyambung papan kayu menjadi meja?', ans: 'Gergaji dan palu', w: ['Pengaduk kue dan oven', 'Jaring dan pelampung', 'Teleskop dan kompas'], exp: 'Tukang kayu terampil memakai gergaji, palu, dan meteran.' },
    { p: 'Siapakah yang bekerja mengelola peminjaman buku di perpustakaan?', ans: 'Pustakawan', w: ['Wartawan', 'Apoteker', 'Koki'], exp: 'Pustakawan merawat dan menata koleksi buku di perpustakaan.' },
    { p: 'Alat apakah yang dipakai PELUKIS untuk membuat lukisan di atas kanvas?', ans: 'Kuas dan cat warna', w: ['Stetoskop dan tensimeter', 'Palu dan paku', 'Selang air dan helm'], exp: 'Pelukis mencampur cat pada palet dan melukis memakai kuas.' },
    { p: 'Siapakah yang bertugas meramu dan menyiapkan obat sesuai resep dokter?', ans: 'Apoteker', w: ['Astronaut', 'Masinis', 'Nelayan'], exp: 'Apoteker bekerja di apotek atau rumah sakit untuk menyiapkan obat secara tepat.' },
    { p: 'Alat apakah yang dibawa PEMADAM KEBAKARAN untuk menyemprotkan air bertekanan tinggi?', ans: 'Selang air pemadam (hidran) dan mobil pemadam', w: ['Cangkul dan bibit padi', 'Kertas dan pensil warna', 'Jaring kupu-kupu'], exp: 'Selang air bertekanan tinggi menjangkau titik api dari jarak aman.' },
    { p: 'Siapakah pekerja yang bertugas mencari dan menulis berita peristiwa terbaru?', ans: 'Wartawan (jurnalis)', w: ['Penjahit', 'Dokter hewan', 'Peternak'], exp: 'Wartawan melakukan wawancara dan menulis laporan berita.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pa-2-${idx + 1}`,
      prompt: item.p,
      hint: 'Cocokkan nama profesi dengan alat kerja atau kendaraannya.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  3: [
    { p: 'Mengapa seorang ARSITEK harus membuat gambar rancangan (denah) sebelum membangun gedung?', ans: 'Agar bangunan kokoh, indah, aman, dan ukuran ruangannya tepat', w: ['Untuk menghias dinding gedung setelah selesai', 'Supaya tidak perlu memakai semen dan bata', 'Agar tukang bangunan bekerja tanpa ukuran'], exp: 'Denah arsitek menjadi panduan pasti agar konstruksi gedung aman dan fungsional.' },
    { p: 'Apa perbedaan utama tugas DOKTER UMUM dan DOKTER HEWAN?', ans: 'Dokter hewan merawat kesehatan hewan, sedangkan dokter umum merawat manusia', w: ['Dokter hewan hanya bekerja di laut', 'Dokter umum hanya memeriksa tumbuhan', 'Keduanya hanya bekerja di apotek'], exp: 'Dokter hewan (veteriner) ahli menangani penyakit pada hewan peliharaan maupun ternak.' },
    { p: 'Bagaimana peran PETUGAS KEBERSIHAN terhadap kesehatan masyarakat di kota?', ans: 'Menjaga lingkungan tetap bersih dan mencegah penyebaran penyakit serta penyumbatan saluran air', w: ['Menjual makanan di pasar pagi', 'Mengatur jadwal keberangkatan pesawat', 'Merancang bangunan pencakar langit'], exp: 'Tanpa petugas kebersihan, tumpukan sampah dapat menimbulkan bau dan wabah penyakit.' },
    { p: 'Alat apakah yang digunakan ILMUWAN BIOLOGI untuk mengamati sel atau kuman yang sangat kecil?', ans: 'Mikroskop', w: ['Teleskop', 'Periskop', 'Kompas'], exp: 'Mikroskop memperbesar benda mikroskopis hingga ratusan kali lipat.' },
    { p: 'Apa manfaat pekerjaan PETANI dan PETERNAK saling melengkapi bagi kehidupan kita?', ans: 'Petani menyediakan beras, sayur, dan buah; peternak menyediakan susu, telur, dan daging', w: ['Keduanya hanya menghasilkan peralatan elektronik', 'Petani membuat baju dan peternak membuat rumah', 'Tidak ada hubungannya dengan makanan sehari-hari'], exp: 'Keduanya menjadi pilar ketahanan pangan bergizi seimbang.' },
    { p: 'Mengapa PILOT selalu memeriksa prakiraan cuaca dari BMKG sebelum menerbangkan pesawat?', ans: 'Menghindari badai petir dan angin kencang demi keselamatan penumpang', w: ['Agar pesawat bisa terbang tanpa bahan bakar', 'Supaya penumpang bisa membuka jendela pesawat', 'Untuk mencari pelangi dari jarak dekat'], exp: 'Informasi cuaca sangat krusial bagi keselamatan penerbangan.' },
    { p: 'Profesi yang ahli merancang aplikasi komputer, game edukasi, dan situs web disebut...', ans: 'Pemrogram (Programmer / Developer)', w: ['Nahkoda', 'Dokter gigi', 'Peternak'], exp: 'Programmer menulis kode untuk menciptakan aplikasi dan permainan digital yang bermanfaat.' },
    { p: 'Alat apakah yang dipakai DOKTER untuk memeriksa tekanan darah pasien?', ans: 'Tensimeter', w: ['Termometer', 'Mikroskop', 'Penggaris'], exp: 'Tensimeter (sfigmomanometer) mengukur tekanan darah pasien.' },
    { p: 'Mengapa GURU merupakan profesi yang sangat berjasa bagi semua profesi lainnya?', ans: 'Karena dokter, insinyur, pilot, dan presiden semuanya belajar membaca, menulis, dan berhitung bersama guru', w: ['Karena guru membuat semua kendaraan', 'Karena guru menangkap ikan di laut', 'Karena guru menjual obat di apotek'], exp: 'Pendidikan dasar dari guru membekali setiap generasi meraih cita-citanya.' },
    { p: 'Profesi yang bertugas mengantar surat dan paket kiriman sampai ke alamat rumah dengan tepat adalah...', ans: 'Petugas Pos / Kurir', w: ['Masinis', 'Koki', 'Pustakawan'], exp: 'Petugas pos dan kurir memastikan barang sampai aman ke penerima.' },
    { p: 'Mengapa PEMADAM KEBAKARAN selalu memakai jaket tebal tahan panas dan helm pelindung?', ans: 'Melindungi tubuh dari suhu api tinggi, asap, dan reruntuhan benda', w: ['Agar tampak mencolok saat berbelanja', 'Supaya baju tidak basah saat hujan saja', 'Karena seragamnya lebih ringan daripada kaus'], exp: 'Alat pelindung diri (APD) menyelamatkan petugas saat memasuki gedung terbakar.' },
    { p: 'Alat apakah yang digunakan NAHKODA di ruang kemudi kapal untuk menentukan arah di tengah lautan luas?', ans: 'Kompas dan radar navigasi', w: ['Mikroskop dan pipet', 'Gergaji dan ketam', 'Oven dan pengaduk'], exp: 'Kompas, peta laut, dan radar membantu kapal melaju di jalur aman.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pa-3-${idx + 1}`,
      prompt: item.p,
      hint: 'Pikirkan hubungan kerja sama antarprofesi dan keselamatan kerjanya.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  4: [
    { p: 'Di sebuah desa, hasil panen padi melimpah, tetapi banyak warga mulai batuk karena musim pancaroba. Profesi manakah yang paling berperan menangani dua kondisi ini?', ans: 'Petani menyimpan panen dan dokter/bidan desa memeriksa kesehatan warga', w: ['Pilot dan masinis mengatur lalu lintas sawah', 'Arsitek dan pelukis menyembuhkan batuk', 'Nahkoda dan koki membuat jalan aspal'], exp: 'Setiap profesi memiliki keahlian masing-masing yang saling menopang kebutuhan warga.' },
    { p: 'Seorang peneliti ingin meneliti kawah gunung berapi dan getaran gempa bumi agar warga bisa mengungsi lebih awal. Profesi apakah dia?', ans: 'Ahli Vulkanologi / Geofisika (BMKG/PVMBG)', w: ['Pustakawan daerah', 'Penjahit seragam', 'Atlet renang'], exp: 'Ahli vulkanologi memantau aktivitas gunung api untuk memberi peringatan dini.' },
    { p: 'Apa yang dimaksud dengan kerja sama EKONOMI antara nelayan, pedagang pasar, dan koki restoran?', ans: 'Nelayan menangkap ikan, pedagang menyalurkannya, dan koki mengolahnya menjadi makanan siap santap', w: ['Mereka bertiga melakukan pekerjaan yang sama persis', 'Koki menangkap ikan langsung di samudra dalam', 'Pedagang hanya menjual ikan kepada nelayan kembali'], exp: 'Kegiatan produksi (nelayan), distribusi (pedagang), dan pengolahan/konsumsi membentuk rantai ekonomi.' },
    { p: 'Mengapa seorang AHLI GIZI penting di rumah sakit dan sekolah?', ans: 'Menyusun menu makanan seimbang agar pasien cepat pulih dan anak tumbuh sehat', w: ['Memperbaiki atap gedung yang bocor', 'Mengemudikan ambulans dengan cepat', 'Menulis berita untuk surat kabar'], exp: 'Ahli gizi menghitung kebutuhan karbohidrat, protein, vitamin, dan mineral setiap orang.' },
    { p: 'Jika seorang pelajar ingin menjadi ASTRONOM di masa depan, mata pelajaran apakah yang paling perlu dikuasai?', ans: 'Matematika, Fisika, dan Ilmu Antariksa', w: ['Menjahit dan memasak saja', 'Berenang dan memancing saja', 'Membuat tembikar tanah liat'], exp: 'Astronom menggunakan matematika dan fisika untuk menghitung orbit planet dan cahaya bintang.' },
    { p: 'Mengapa pesawat terbang memerlukan PETUGAS PEMANDU LALU LINTAS UDARA (ATC) di menara bandara?', ans: 'Mengatur jadwal lepas landas dan mendarat agar pesawat tidak bertabrakan di udara maupun landasan', w: ['Untuk mencuci sayap pesawat setiap pagi', 'Untuk menjual tiket kepada penumpang', 'Untuk memasak makanan di kabin pesawat'], exp: 'ATC memandu jalur terbang pilot melalui radar dan komunikasi radio.' },
    { p: 'Apa perbedaan tugas PENGACARA dan HAKIM di pengadilan?', ans: 'Pengacara membela hak pihak yang berperkara, sedangkan hakim memimpin sidang dan memutus perkara secara adil', w: ['Keduanya adalah nama lain dari polisi lalu lintas', 'Hakim bertugas merawat pasien, pengacara mengantar paket', 'Pengacara menjahit toga, hakim membangun gedung'], exp: 'Hakim bersifat netral memutus perkara berdasarkan bukti dan hukum.' },
    { p: 'Alat pelindung diri manakah yang wajib dipakai PEKERJA KONSTRUKSI di proyek gedung tinggi?', ans: 'Helm proyek, sepatu safety, rompi pantul, dan sabuk pengaman (body harness)', w: ['Baju renang dan kacamata selam', 'Celemek dapur dan sarung tangan oven', 'Baju astronaut kedap udara'], exp: 'Helm dan sabuk pengaman melindungi pekerja dari benda jatuh dan risiko ketinggian.' },
    { p: 'Dalam membuat sebuah game edukasi anak seperti KIDORA, profesi apa saja yang biasanya berkolaborasi?', ans: 'Pendidik (desainer materi), desainer UI/ilustrator, dan programmer', w: ['Masinis, nelayan, dan tukang batu', 'Koki, penjahit, dan pemadam kebakaran', 'Peternak, dokter gigi, dan pilot'], exp: 'Aplikasi edukasi menggabungkan ilmu pendidikan, seni visual ramah anak, dan pemrograman.' },
    { p: 'Apa arti penting dari etika JUJUR dan DISIPLIN pada semua profesi?', ans: 'Membangun kepercayaan masyarakat dan menjaga keselamatan kerja', w: ['Membuat pekerjaan selesai tanpa perlu belajar', 'Menghindari kerja sama dengan rekan lain', 'Supaya tidak perlu memakai alat keselamatan'], exp: 'Kejujuran dan disiplin adalah pondasi profesionalisme di bidang mana pun.' },
    { p: 'Profesi apakah yang bertugas memelihara taman kota serta merawat tanaman pelindung dari hama?', ans: 'Arsitek lanskap dan petugas pertamanan', w: ['Nahkoda dan penyelam', 'Apoteker dan radiografer', 'Masinis dan kondektur'], exp: 'Petugas pertamanan dan ahli lanskap menjaga ruang terbuka hijau kota tetap asri.' },
    { p: 'Mengapa seorang PENULIS BUKU ANAK perlu bekerja sama dengan ILUSTRATOR?', ans: 'Agar cerita yang menarik dilengkapi gambar ekspresif yang memudahkan anak memahami isi bacaan', w: ['Karena penulis tidak mengenal huruf abjad', 'Agar buku tidak memiliki kata-kata sama sekali', 'Supaya buku dijual tanpa sampul'], exp: 'Kolaborasi teks dan ilustrasi membuat buku anak jauh lebih hidup dan mendidik.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pa-4-${idx + 1}`,
      prompt: item.p,
      hint: 'Pikirkan peran sosial, ekonomi, dan kolaborasi antarprofesi.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  5: [
    makeSelectQ({
      id: 'pa-5-1',
      prompt: 'Pecahkan teka-teki profesi berikut dari 3 petunjuknya!',
      hint: 'Bekerja menggunakan peta cuaca dan data atmosfer.',
      explanation: 'Meteorolog (seperti di BMKG) menganalisis tekanan udara, awan, dan angin untuk memprakirakan cuaca.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Aku mengamati data satelit awan, tekanan udara, dan kecepatan angin.',
          'Laporanku sangat ditunggu nelayan dan pilot sebelum berangkat.',
          'Tugasku memprakirakan cuaca harian dan peringatan dini badai.',
        ],
      },
      options: buildTextOptions('Ahli Meteorologi (Prakirawan Cuaca)', ['Ahli Arkeologi', 'Ahli Gizi', 'Apoteker']),
    }),
    makeSelectQ({
      id: 'pa-5-2',
      prompt: 'Tebak profesi peneliti sejarah berikut dari 3 petunjuknya!',
      hint: 'Menggali artefak dan candi kuno.',
      explanation: 'Arkeolog meneliti peninggalan benda bersejarah (artefak, prasasti, candi) untuk mengungkap kehidupan masa lampau.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Aku bekerja di situs penggalian kuno dan museum.',
          'Alatku meliputi kuas halus, sekop kecil, dan catatan lapangan.',
          'Aku meneliti fosil dan artefak untuk memahami peradaban masa lalu.',
        ],
      },
      options: buildTextOptions('Arkeolog', ['Astronom', 'Meteorolog', 'Dokter bedah']),
    }),
    makeSelectQ({
      id: 'pa-5-3',
      prompt: 'Sebuah desa mengalami dua masalah: jembatan bambu roboh dan sungai tercemar limbah plastik. Solusi kolaborasi profesi manakah yang paling tepat?',
      hint: 'Libatkan perancang bangunan sekaligus ahli lingkungan.',
      explanation: 'Insinyur sipil merancang jembatan kokoh, sementara ahli teknik lingkungan merancang pengolahan limbah dan edukasi warga.',
      options: buildTextOptions(
        'Insinyur sipil merancang jembatan aman dan ahli lingkungan menangani pengelolaan sampah sungai',
        ['Pilot membangun jembatan di udara dan koki menyaring air sungai', 'Penjahit menjahit jembatan dan masinis memindahkan sungai', 'Pelukis menggambar sungai bersih tanpa perbaikan nyata']
      ),
    }),
    makeSelectQ({
      id: 'pa-5-4',
      prompt: 'Tebak profesi bidang kesehatan berikut dari 3 petunjuknya!',
      hint: 'Menggunakan mesin sinar-X (Rontgen) dan MRI.',
      explanation: 'Radiografer / dokter radiologi mengoperasikan alat pencitraan medis untuk melihat kondisi tulang dan organ dalam.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Aku bekerja di ruang pencitraan medis rumah sakit.',
          'Aku menggunakan alat sinar-X atau MRI untuk melihat bagian dalam tubuh.',
          'Hasil fotoku membantu dokter mendeteksi tulang patah tanpa operasi.',
        ],
      },
      options: buildTextOptions('Radiografer / Ahli Radiologi', ['Apoteker', 'Dokter gigi', 'Ahli gizi']),
    }),
    makeSelectQ({
      id: 'pa-5-5',
      prompt: 'Mengapa kapal selam membutuhkan alat bernama PERISKOP di ruang kendalinya?',
      hint: 'Kapal berada di bawah permukaan air laut.',
      explanation: 'Periskop memantulkan cahaya memakai cermin sehingga awak di dalam kapal selam dapat mengamati keadaan di permukaan laut.',
      options: buildTextOptions(
        'Agar awak kapal di bawah air dapat mengintip keadaan di permukaan laut',
        ['Untuk mengukur suhu inti Bumi', 'Untuk mengubah air asin menjadi bensin', 'Untuk memutar baling-baling lebih cepat']
      ),
    }),
    makeSelectQ({
      id: 'pa-5-6',
      prompt: 'Tebak profesi pembuat peta berikut dari 3 petunjuknya!',
      hint: 'Mengubah data satelit dan ukur tanah menjadi peta akurat.',
      explanation: 'Kartografer adalah ahli pemetaan yang merancang peta topografi, atlas, dan peta navigasi digital.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Karyaku berbentuk peta wilayah, atlas, dan peta navigasi.',
          'Aku menghitung skala jarak, kontur gunung, serta batas pulau dengan tepat.',
          'Tanpa karyaku, penjelajah dan aplikasi peta digital akan kesulitan mencari rute.',
        ],
      },
      options: buildTextOptions('Kartografer', ['Koreografer', 'Fotografer', 'Kaligrafer']),
    }),
    makeSelectQ({
      id: 'pa-5-7',
      prompt: 'Jika seorang desainer produk ingin membuat mainan edukasi ramah anak usia 5 tahun, syarat keamanan utama yang wajib dipenuhi adalah...',
      hint: 'Pikirkan ukuran komponen, sudut tajam, dan bahan catnya.',
      explanation: 'Mainan anak kecil harus bebas bagian kecil yang mudah tertelan, bersudut tumpul, dan memakai bahan cat non-toksik.',
      options: buildTextOptions(
        'Sudut tumpul, ukuran aman tidak mudah tertelan, dan bahan cat tidak beracun',
        ['Sudut runcing dari logam berat dan baterai terbuka', 'Ukuran sangat kecil berwarna mirip permen beracun', 'Diberi lem basah agar menempel di tangan']
      ),
    }),
    makeSelectQ({
      id: 'pa-5-8',
      prompt: 'Profesi INSINYUR PERTANIAN MODERN (Agronom) membantu petani meningkatkan panen dengan cara...',
      hint: 'Menggabungkan ilmu tanah, bibit unggul, dan pengairan hemat air.',
      explanation: 'Agronom meneliti kesuburan tanah, varietas tahan hama, dan irigasi efisien untuk ketahanan pangan.',
      options: buildTextOptions(
        'Meneliti kesehatan tanah, memilih bibit unggul, dan merancang irigasi hemat air',
        ['Menebang seluruh pohon di sekitar sawah', 'Menutup sawah dengan semen agar rata', 'Melarang penggunaan pupuk kompos']
      ),
    }),
    makeSelectQ({
      id: 'pa-5-9',
      prompt: 'Mengapa seorang DOKTER BEDAH harus mencuci tangan secara khusus dan memakai sarung tangan steril sebelum operasi?',
      hint: 'Mencegah masuknya kuman ke tubuh pasien.',
      explanation: 'Prosedur steril mencegah infeksi bakteri atau virus selama tindakan pembedahan.',
      options: buildTextOptions(
        'Mencegah infeksi kuman masuk ke luka operasi pasien',
        ['Agar tidak tertular warna baju pasien', 'Supaya alat operasi menjadi dingin', 'Karena aturan warna seragam rumah sakit']
      ),
    }),
    makeSelectQ({
      id: 'pa-5-10',
      prompt: 'Tebak profesi penjaga konservasi alam berikut dari 3 petunjuknya!',
      hint: 'Berpatroli di taman nasional melindungi harimau, badak, atau hutan.',
      explanation: 'Polisi hutan (Jagawana / Park Ranger) menjaga kawasan hutan lindung dari pembalakan liar dan perburuan satwa.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Wilayah kerjaku di hutan lindung dan taman nasional.',
          'Aku berpatroli memantau populasi satwa langka dan mencegah kebakaran hutan.',
          'Aku menindak pemburu liar serta penebang pohon ilegal.',
        ],
      },
      options: buildTextOptions('Polisi Hutan / Jagawana', ['Koki hutan', 'Masinis', 'Pustakawan']),
    }),
    makeSelectQ({
      id: 'pa-5-11',
      prompt: 'Dalam dunia penerbitan, siapakah yang bertugas memeriksa ketepatan ejaan, tanda baca, dan alur tulisan sebelum buku dicetak?',
      hint: 'Bukan pencetak mesinnya, melainkan penyunting naskah.',
      explanation: 'Editor (penyunting) memeriksa keakuratan bahasa, fakta, dan struktur tulisan sebelum terbit.',
      options: buildTextOptions('Editor (Penyunting)', ['Distributor', 'Kurir', 'Kasir toko buku']),
    }),
    makeSelectQ({
      id: 'pa-5-12',
      prompt: 'Mengapa di masa depan keterampilan berpikir kritis, empati, dan kreativitas tetap dibutuhkan di samping teknologi canggih?',
      hint: 'Mesin bekerja sesuai instruksi, tetapi manusia memikirkan nilai kemanusiaan dan gagasan baru.',
      explanation: 'Teknologi membantu perhitungan dan otomatisasi, sementara kreativitas, etika, dan empati manusia menuntun pemanfaatannya untuk kebaikan.',
      options: buildTextOptions(
        'Karena kreativitas, empati, dan keputusan etis manusia membimbing pemanfaatan teknologi dengan bijak',
        ['Karena komputer tidak bisa menghitung penjumlahan cepat', 'Karena semua pekerjaan tidak akan memakai alat modern', 'Karena anak-anak tidak perlu membaca buku lagi']
      ),
    }),
  ],
};

const TUBUH_KESEHATAN: QBankByLevel = {
  1: [
    makeSelectQ({
      id: 'tkh-1-1',
      prompt: 'Pilih gambar panca indera MATA untuk melihat!',
      hint: 'Ada sepasang di wajah untuk melihat warna dan bentuk.',
      explanation: 'Mata adalah indera penglihatan kita.',
      options: buildPictureOptions(
        { key: 'eye', label: 'Mata' },
        [
          { key: 'ear', label: 'Telinga' },
          { key: 'heart', label: 'Jantung' },
          { key: 'stethoscope', label: 'Stetoskop' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'tkh-1-2',
      prompt: 'Pilih gambar panca indera TELINGA untuk mendengar!',
      hint: 'Terletak di samping kiri dan kanan kepala.',
      explanation: 'Telinga membantu kita mendengar suara, musik, dan nasihat.',
      options: buildPictureOptions(
        { key: 'ear', label: 'Telinga' },
        [
          { key: 'eye', label: 'Mata' },
          { key: 'heart', label: 'Jantung' },
          { key: 'apple', label: 'Apel' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'tkh-1-3',
      prompt: 'Panca indera apakah yang kita gunakan untuk mencium bau harum bunga?',
      hint: 'Terletak di bagian tengah wajah di atas mulut.',
      explanation: 'Hidung adalah indera penciuman dan saluran masuknya udara napas.',
      options: buildTextOptions('Hidung', ['Telinga', 'Kaki', 'Lutut']),
    }),
    makeSelectQ({
      id: 'tkh-1-4',
      prompt: 'Panca indera apakah yang digunakan untuk mengecap rasa manis, asin, dan asam?',
      hint: 'Berada di dalam rongga mulut.',
      explanation: 'Lidah memiliki bintil pengecap untuk membedakan rasa makanan.',
      options: buildTextOptions('Lidah', ['Mata', 'Hidung', 'Rambut']),
    }),
    makeSelectQ({
      id: 'tkh-1-5',
      prompt: 'Panca indera apakah yang melapisi seluruh tubuh untuk meraba halus atau kasarnya benda?',
      hint: 'Merasakan dinginnya es atau hangatnya matahari.',
      explanation: 'Kulit adalah indera peraba dan pelindung terluar tubuh kita.',
      options: buildTextOptions('Kulit', ['Gigi', 'Telinga', 'Kuku']),
    }),
    makeSelectQ({
      id: 'tkh-1-6',
      prompt: 'Kapan waktu terbaik menggosok gigi setiap hari agar gigi bersih dan tidak berlubang?',
      hint: 'Dilakukan dua kali sehari setelah makan pagi dan sebelum...',
      explanation: 'Menggosok gigi pagi sesudah sarapan dan malam sebelum tidur mencegah karies gigi.',
      options: buildTextOptions('Sesudah sarapan dan malam sebelum tidur', ['Sebulan sekali saja', 'Hanya saat sakit gigi', 'Sesudah tidur siang saja']),
    }),
    makeSelectQ({
      id: 'tkh-1-7',
      prompt: 'Sebelum menyentuh makanan dengan tangan, kebiasaan sehat yang wajib dilakukan adalah...',
      hint: 'Memakai air mengalir dan sabun.',
      explanation: 'Mencuci tangan dengan sabun membunuh kuman penyebab sakit perut.',
      options: buildTextOptions('Mencuci tangan pakai sabun dan air bersih', ['Mengelap tangan di baju', 'Memakai sarung tangan wol', 'Langsung makan agar cepat']),
    }),
    makeSelectQ({
      id: 'tkh-1-8',
      prompt: 'Pilih makanan sehat kaya vitamin di bawah ini!',
      hint: 'Buah segar berwarna merah atau jingga.',
      explanation: 'Buah apel kaya serat dan vitamin yang baik bagi daya tahan tubuh.',
      options: buildPictureOptions(
        { key: 'apple', label: 'Buah Apel' },
        [
          { key: 'ball', label: 'Bola' },
          { key: 'pencil', label: 'Pensil' },
          { key: 'book', label: 'Buku' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'tkh-1-9',
      prompt: 'Berapa gelas air putih yang dianjurkan kita minum setiap hari agar tubuh tidak kekurangan cairan?',
      hint: 'Sekitar 6 sampai 8 gelas sehari.',
      explanation: 'Minum 6–8 gelas air putih membantu tubuh tetap segar dan bertenaga.',
      options: buildTextOptions('6 sampai 8 gelas', ['1 gelas saja', 'Setengah gelas', 'Tidak perlu minum air putih']),
    }),
    makeSelectQ({
      id: 'tkh-1-10',
      prompt: 'Bagian tubuh manakah yang berfungsi mengunyah makanan agar halus sebelum ditelan?',
      hint: 'Berwarna putih bersih di dalam mulut.',
      explanation: 'Gigi mengunyah makanan menjadi lembut agar mudah dicerna lambung.',
      options: buildTextOptions('Gigi', ['Telinga', 'Hidung', 'Mata']),
    }),
    makeSelectQ({
      id: 'tkh-1-11',
      prompt: 'Agar mata tetap sehat saat membaca buku, kita harus membaca di tempat yang...',
      hint: 'Cahaya lampu atau matahari mencukupi.',
      explanation: 'Membaca di ruang terang dengan jarak ±30 cm menjaga mata tidak cepat lelah.',
      options: buildTextOptions('Terang dan duduk tegak', ['Gelap dan sambil tiduran', 'Sangat dekat menempel di mata', 'Di dalam lemari tertutup']),
    }),
    makeSelectQ({
      id: 'tkh-1-12',
      prompt: 'Kegiatan fisik pagi hari yang membuat jantung sehat dan otot kuat adalah...',
      hint: 'Seperti berlari santai, senam, atau bersepeda.',
      explanation: 'Berolahraga rutin menjaga kebugaran jantung, paru-paru, dan tulang.',
      options: buildTextOptions('Berolahraga atau senam pagi', ['Menonton TV seharian', 'Makan permen terlalu banyak', 'Begadang sampai tengah malam']),
    }),
  ],
  2: [
    { p: 'Kelompok zat makanan yang memberi energi utama (seperti nasi, roti, kentang, dan jagung) disebut...', ans: 'Karbohidrat', w: ['Vitamin', 'Mineral', 'Air'], exp: 'Karbohidrat adalah sumber bahan bakar energi utama bagi tubuh saat beraktivitas.' },
    { p: 'Telur, ikan, tahu, tempe, dan daging kaya akan zat pembangun sel dan otot tubuh yang disebut...', ans: 'Protein', w: ['Karbohidrat', 'Gula pasir', 'Pewarna'], exp: 'Protein membantu pertumbuhan badan, perbaikan sel rusak, dan kekuatan otot.' },
    { p: 'Sayuran dan buah-buahan segar sangat penting dimakan setiap hari karena kaya akan...', ans: 'Vitamin, mineral, dan serat', w: ['Lemak jenuh tinggi', 'Garam berlebih', 'Kafein'], exp: 'Vitamin dan serat melancarkan pencernaan serta memperkuat daya tahan tubuh.' },
    { p: 'Sayuran jingga seperti wortel banyak mengandung vitamin A yang sangat baik untuk kesehatan...', ans: 'Mata', w: ['Kuku jari', 'Tulang kaki saja', 'Rambut saja'], exp: 'Vitamin A (beta-karoten) menjaga kesehatan retina dan ketajaman penglihatan.' },
    { p: 'Buah jeruk dan jambu biji kaya akan vitamin C yang berfungsi untuk...', ans: 'Meningkatkan daya tahan tubuh dan mencegah sariawan', w: ['Membuat gigi cepat keropos', 'Membuat mata mengantuk', 'Menghentikan pertumbuhan tulang'], exp: 'Vitamin C membantu sistem imun melawan infeksi flu dan menjaga kesehatan gusi.' },
    { p: 'Susu dan ikan teri kaya akan mineral kalsium serta vitamin D yang dibutuhkan oleh...', ans: 'Tulang dan gigi agar kuat', w: ['Rambut agar panjang', 'Pakaian agar bersih', 'Kuku agar rapuh'], exp: 'Kalsium membangun kepadatan tulang dan gigi selama masa pertumbuhan.' },
    { p: 'Mengapa kita harus membatasi minuman bersoda dan jajanan terlalu manis?', ans: 'Berisiko merusak gigi dan menyebabkan kelebihan berat badan', w: ['Karena membuat tubuh terlalu cepat tinggi', 'Karena minuman manis mengandung terlalu banyak serat', 'Karena membuat tulang menjadi sangat kuat'], exp: 'Gula berlebih memicu bakteri perusak email gigi dan gangguan metabolisme.' },
    { p: 'Saat bersin atau batuk di tempat umum, etika hidup bersih yang benar adalah...', ans: 'Menutup mulut dan hidung dengan tisu atau siku bagian dalam', w: ['Mengarahkan bersin ke wajah teman', 'Menahan napas selama satu jam', 'Menyentuh makanan teman langsung'], exp: 'Menutup dengan siku dalam mencegah percikan kuman menular ke tangan maupun udara.' },
    { p: 'Berapa lama waktu tidur malam ideal bagi anak usia SD agar pertumbuhan optimal?', ans: '9 hingga 10 jam setiap malam', w: ['3 jam saja', '4 sampai 5 jam', '18 jam setiap hari'], exp: 'Saat tidur nyenyak, hormon pertumbuhan bekerja optimal dan otak menguatkan ingatan pelajaran.' },
    { p: 'Mengapa tidak boleh membaca atau menatap layar gawai terlalu dekat dalam waktu lama?', ans: 'Otot mata cepat tegang dan berisiko rabun jauh (mata minus)', w: ['Mata berubah menjadi warna biru', 'Telinga ikut terasa sakit', 'Buku menjadi cepat habis'], exp: 'Istirahatkan mata tiap 20 menit dengan melihat objek jauh selama 20 detik (aturan 20-20-20).' },
    { p: 'Kebiasaan mandi dua kali sehari memakai sabun bertujuan untuk...', ans: 'Membersihkan keringat, debu, dan kuman di kulit', w: ['Membuat kulit menjadi kering pecah-pecah', 'Menghabiskan air bersih di rumah', 'Membuat rambut tidak tumbuh'], exp: 'Kebersihan kulit mencegah gatal-gatal dan infeksi jamur/bakteri.' },
    { p: 'Jika jari tangan temanmu tergores kecil dan berdarah saat bermain, pertolongan pertama yang benar adalah...', ans: 'Membersihkan luka dengan air bersih, memberi antiseptik, lalu menutup plester', w: ['Menggosok luka dengan pasir atau tanah', 'Membiarkannya terbuka di tempat kotor', 'Menutupnya dengan lem kertas'], exp: 'Antiseptik dan plester bersih melindungi luka dari infeksi kuman.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `tkh-2-${idx + 1}`,
      prompt: item.p,
      hint: 'Ingat fungsi gizi seimbang dan perilaku hidup bersih serta sehat (PHBS).',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  3: [
    { p: 'Organ dalam tubuh apakah yang memompa darah tanpa henti ke seluruh tubuh?', ans: 'Jantung', w: ['Lambung', 'Ginjal', 'Usus halus'], exp: 'Jantung berkontraksi sekitar 60–100 kali per menit memompa darah melalui pembuluh nadi.' },
    { p: 'Organ pernapasan tempat berlangsungnya pertukaran oksigen dan karbon dioksida adalah...', ans: 'Paru-paru', w: ['Jantung', 'Hati', 'Lambung'], exp: 'Di dalam gelembung halus paru-paru (alveolus), oksigen masuk ke darah dan CO₂ dilepaskan.' },
    { p: 'Organ pencernaan berbentuk kantong berotot yang menghasilkan asam untuk membunuh kuman dan melumatkan makanan adalah...', ans: 'Lambung', w: ['Paru-paru', 'Jantung', 'Ginjal'], exp: 'Lambung mengaduk makanan secara mekanis dan kimiawi dengan enzim serta asam lambung.' },
    { p: 'Di manakah sari-sari makanan hasil pencernaan diserap masuk ke dalam aliran darah?', ans: 'Usus halus', w: ['Kerongkongan', 'Rongga hidung', 'Trakea'], exp: 'Dinding usus halus memiliki jonjot halus (vili) untuk menyerap nutrisi secara maksimal.' },
    { p: 'Organ tubuh yang bertugas menyaring limbah racun dari darah dan membuangnya sebagai urine adalah...', ans: 'Ginjal', w: ['Paru-paru', 'Jantung', 'Kerongkongan'], exp: 'Sepasang ginjal menyaring darah sepanjang hari untuk menjaga cairan tubuh tetap bersih.' },
    { p: 'Bagian rangka tubuh yang berfungsi melindungi otak dari benturan keras adalah...', ans: 'Tulang tengkorak', w: ['Tulang rusuk', 'Tulang paha', 'Tulang jari'], exp: 'Tengkorak yang keras dan menyatu melindungi organ vital otak.' },
    { p: 'Tulang rusuk dan tulang dada membentuk sangkar kuat di bagian dada untuk melindungi...', ans: 'Jantung dan paru-paru', w: ['Otak dan mata', 'Lutut dan tumit', 'Ginjal dan usus besar'], exp: 'Tulang rusuk melindungi organ dada saat bergerak atau terbentur.' },
    { p: 'Pembuluh darah yang membawa darah kaya oksigen keluar dari jantung ke seluruh tubuh disebut...', ans: 'Pembuluh nadi (arteri)', w: ['Pembuluh balik (vena)', 'Saluran kerongkongan', 'Saluran trakea'], exp: 'Arteri mengalirkan darah keluar jantung, sedangkan vena membawa darah kembali ke jantung.' },
    { p: 'Sel darah apakah yang berperan sebagai tentara tubuh untuk melawan kuman penyakit?', ans: 'Sel darah putih (leukosit)', w: ['Sel darah merah (eritrosit)', 'Keping darah saja', 'Plasma air'], exp: 'Sel darah putih memakan atau melumpuhkan bakteri dan virus yang masuk ke tubuh.' },
    { p: 'Mengapa saat kita berlari kencang, napas dan detak jantung menjadi lebih cepat?', ans: 'Otot membutuhkan lebih banyak oksigen untuk membakar energi', w: ['Karena jantung merasa takut saat berlari', 'Karena paru-paru mengecil saat berlari', 'Karena darah berhenti mengalir ke kaki'], exp: 'Jantung memompa lebih cepat dan paru-paru mengambil lebih banyak oksigen untuk memenuhi kebutuhan otot.' },
    { p: 'Bagian mata berwarna hitam di tengah iris yang dapat membesar di tempat gelap dan mengecil di tempat terang disebut...', ans: 'Pupil', w: ['Kornea', 'Retina', 'Saraf optik'], exp: 'Pupil mengatur jumlah cahaya yang masuk agar tidak menyilaukan retina.' },
    { p: 'Komponen darah yang membantu membekukan darah sehingga luka cepat berhenti berdarah adalah...', ans: 'Keping darah (trombosit)', w: ['Sel darah putih', 'Sel otot', 'Asam lambung'], exp: 'Trombosit membentuk jaring benang fibrin untuk menutup luka secara alami.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `tkh-3-${idx + 1}`,
      prompt: item.p,
      hint: 'Pahami tugas tiap organ: pernapasan, pencernaan, peredaran darah, dan rangka.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  4: [
    { p: 'Mengapa asap rokok dan polusi udara sangat berbahaya bagi paru-paru?', ans: 'Zat racun merusak alveolus paru-paru, mengganggu pernapasan, dan memicu penyakit serius', w: ['Membuat suara menjadi lebih merdu', 'Memperkuat tulang rusuk', 'Menambah oksigen bersih di dalam darah'], exp: 'Tar dan karbon monoksida dalam asap rokok merusak jaringan paru-paru.' },
    { p: 'Penyakit demam berdarah (DBD) dapat dicegah dengan cara 3M Plus, yaitu...', ans: 'Menguras penampungan air, Menutup rapat wadah air, dan Mendaur ulang barang bekas', w: ['Membiarkan genangan air di kaleng bekas', 'Menyimpan ban bekas penuh air hujan di halaman', 'Tidur siang tanpa selimut'], exp: '3M memutus siklus hidup nyamuk Aedes aegypti pembawa virus dengue.' },
    { p: 'Apa akibat dari duduk membungkuk miring terus-menerus saat belajar dalam jangka panjang?', ans: 'Mengganggu bentuk tulang belakang (seperti kifosis atau skoliosis)', w: ['Membuat tulisan menjadi lebih cepat rapi', 'Memperkuat otot lengan kiri', 'Meningkatkan penglihatan mata'], exp: 'Posisi duduk tegak dengan meja setinggi siku menjaga tulang belakang tetap lurus sehat.' },
    { p: 'Mengapa saat kita tersedak makanan, kita tiba-tiba terbatuk keras?', ans: 'Refleks tubuh mendorong makanan keluar agar tidak masuk ke saluran napas (tenggorokan/trakea)', w: ['Karena makanan terlalu manis', 'Karena jantung ingin istirahat', 'Karena paru-paru meminta tambahan makanan'], exp: 'Katup epiglotis menutup saluran napas saat menelan; berbicara saat makan bisa membuatnya terbuka.' },
    { p: 'Apa perbedaan gerak SADAR dan gerak REFLEKS?', ans: 'Gerak refleks terjadi sangat cepat tanpa disadari (seperti menarik tangan dari benda panas), dikendalikan sumsum tulang belakang', w: ['Gerak refleks selalu membutuhkan waktu berpikir satu jam', 'Menulis dan berjalan adalah contoh gerak refleks', 'Gerak sadar terjadi saat kita tidur nyenyak'], exp: 'Gerak refleks melindungi tubuh secara instan sebelum bahaya merusak jaringan lebih parah.' },
    { p: 'Mengapa penderita anemia (kurang darah) dianjurkan makan bayam, hati, dan daging merah?', ans: 'Kaya zat besi untuk membentuk hemoglobin pengikat oksigen dalam sel darah merah', w: ['Agar kuku tumbuh lebih panjang', 'Untuk menurunkan suhu tubuh hingga 0°C', 'Agar berat badan turun drastis'], exp: 'Hemoglobin membutuhkan zat besi agar darah mampu mengantar oksigen dengan baik.' },
    { p: 'Apa fungsi vaksinasi / imunisasi pada anak sejak bayi hingga usia sekolah?', ans: 'Melatih sistem kekebalan tubuh mengenali dan melawan kuman penyakit berbahaya', w: ['Menggantikan seluruh makanan bergizi', 'Membuat anak kebal terhadap rasa lapar', 'Menyembuhkan patah tulang secara instan'], exp: 'Imunisasi membentuk antibodi memori sehingga tubuh siap melawan infeksi.' },
    { p: 'Bagaimana urutan perjalanan udara saat kita menghirup napas (inspirasi)?', ans: 'Hidung → Faring/Laring → Trakea → Bronkus → Paru-paru (Alveolus)', w: ['Mulut → Lambung → Usus halus → Paru-paru', 'Hidung → Jantung → Ginjal → Kulit', 'Telinga → Trakea → Kerongkongan → Hati'], exp: 'Di hidung udara disaring bulu hidung dan dihangatkan sebelum masuk ke trakea dan paru-paru.' },
    { p: 'Mengapa kita perlu mengonsumsi makanan berserat tinggi (sayur, buah, biji utuh) setiap hari?', ans: 'Melancarkan gerakan usus besar dan mencegah sembelit (susah buang air besar)', w: ['Agar tidak perlu minum air putih lagi', 'Supaya tulang menjadi lunak', 'Untuk menambah jumlah gula di darah'], exp: 'Serat mengikat air di usus besar sehingga sisa pencernaan mudah dikeluarkan.' },
    { p: 'Bagian telinga manakah yang bergetar pertama kali ketika gelombang bunyi masuk melalui lubang telinga?', ans: 'Gendang telinga (membran timpani)', w: ['Daun telinga luar', 'Saluran kerongkongan', 'Saraf mata'], exp: 'Getaran gendang telinga diteruskan oleh tiga tulang pendengaran kecil menuju rumah siput (koklea).' },
    { p: 'Prinsip piring makan sehat "Isi Piringku" menganjurkan agar setengah piring kita berisi...', ans: 'Sayur-sayuran dan buah-buahan', w: ['Permen dan cokelat saja', 'Kerupuk dan gorengan saja', 'Nasi penuh tanpa lauk dan sayur'], exp: 'Separuh piring berisi sayur & buah, separuh lainnya makanan pokok dan lauk berprotein.' },
    { p: 'Mengapa membuang sampah dan buang air besar sembarangan di sungai dapat memicu wabah diare?', ans: 'Bakteri patogen mencemari sumber air minum dan makanan di sekitar warga', w: ['Karena air sungai membeku menjadi es', 'Karena ikan menjadi terlalu besar', 'Karena air berubah menjadi sabun'], exp: 'Sanitasi bersih dan jamban sehat memutus penularan bakteri penyebab diare dan tifus.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `tkh-4-${idx + 1}`,
      prompt: item.p,
      hint: 'Hubungkan sistem organ manusia dengan pencegahan penyakit dan gizi.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  5: [
    makeSequenceQ({
      id: 'tkh-5-1',
      prompt: 'Susun urutan saluran pencernaan makanan manusia dari masuk hingga keluar!',
      hint: 'Dimulai dari mulut untuk mengunyah lalu turun lewat kerongkongan.',
      explanation: 'Urutan saluran cerna: Mulut → Kerongkongan → Lambung → Usus halus → Usus besar.',
      targetSequence: ['Mulut', 'Kerongkongan', 'Lambung', 'Usus halus', 'Usus besar'],
    }),
    makeSelectQ({
      id: 'tkh-5-2',
      prompt: 'Pecahkan teka-teki organ dalam tubuh ini dari 3 petunjuk fisiologinya!',
      hint: 'Organ ini tidak pernah tidur seumur hidup dan memiliki 4 ruang.',
      explanation: 'Jantung memiliki 4 ruang (2 serambi, 2 bilik) dengan katup agar darah mengalir satu arah.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Aku tersusun dari otot khusus yang bekerja di luar kesadaran kita.',
          'Di dalamku terdapat 4 ruang: dua serambi dan dua bilik.',
          'Bunyi "lub-dub" dariku berasal dari katup yang menjaga arah aliran darah.',
        ],
      },
      options: buildTextOptions('Jantung', ['Paru-paru', 'Ginjal', 'Lambung']),
    }),
    makeSelectQ({
      id: 'tkh-5-3',
      prompt: 'Tebak penyakit gangguan darah/pembuluh dan penyebabnya dari 3 petunjuk ini!',
      hint: 'Terjadi ketika jumlah sel darah merah atau hemoglobin berada di bawah normal.',
      explanation: 'Anemia menyebabkan tubuh cepat lemas, pucat, dan pusing karena suplai oksigen ke otak dan otot berkurang.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Penderitanya mudah lelah, pucat, dan sulit berkonsentrasi.',
          'Disebabkan rendahnya kadar hemoglobin atau sel darah merah.',
          'Dapat dicegah dengan asupan zat besi, vitamin B12, dan asam folat.',
        ],
      },
      options: buildTextOptions('Anemia', ['Rabun jauh', 'Karies gigi', 'Skoliosis']),
    }),
    makeSelectQ({
      id: 'tkh-5-4',
      prompt: 'Pada saat kamu berolahraga teratur selama 3 bulan, denyut nadi istirahatmu justru menjadi lebih rendah (lebih efisien). Mengapa?',
      hint: 'Otot jantung yang terlatih memompa volume darah lebih banyak dalam setiap satu kali detakan!',
      explanation: 'Jantung yang kuat mampu memompa lebih banyak darah per denyut sehingga tidak perlu berdetak terlalu cepat saat istirahat.',
      options: buildTextOptions(
        'Otot jantung semakin kuat sehingga tiap detakan memompa darah lebih banyak secara efisien',
        ['Karena jantung mulai berhenti bekerja saat tidur', 'Karena volume darah berkurang separuhnya', 'Karena paru-paru tidak memerlukan oksigen lagi']
      ),
    }),
    makeSelectQ({
      id: 'tkh-5-5',
      prompt: 'Mengapa pada pasien penderita gagal ginjal atau dehidrasi berat, keseimbangan air dan garam tubuh sangat terganggu?',
      hint: 'Ginjal mengatur kadar air, garam, dan membuang urea dari darah.',
      explanation: 'Ginjal berperan penting menyaring limbah metabolisme (urea) sekaligus menjaga keseimbangan cairan dan elektrolit.',
      options: buildTextOptions(
        'Karena ginjal bertugas menyaring racun limbah darah sekaligus mengatur keseimbangan cairan dan mineral',
        ['Karena ginjal memproduksi seluruh sel darah merah di kepala', 'Karena ginjal berfungsi mengunyah makanan berlemak', 'Karena ginjal menghasilkan oksigen untuk paru-paru']
      ),
    }),
    makeSelectQ({
      id: 'tkh-5-6',
      prompt: 'Tebak organ tubuh multi-fungsi ini dari 3 petunjuknya!',
      hint: 'Organ terbesar di dalam rongga perut kanan atas; menghasilkan empedu dan menetralkan racun.',
      explanation: 'Hati (liver) menawarkan racun, memproduksi empedu pengemulsi lemak, dan menyimpan cadangan glikogen.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Aku adalah kelenjar terbesar di dalam tubuh manusia.',
          'Aku menetralkan zat racun yang masuk bersama darah dari usus.',
          'Aku menghasilkan cairan empedu untuk membantu mencerna lemak.',
        ],
      },
      options: buildTextOptions('Hati (Liver)', ['Pankreas', 'Limpa', 'Ginjal']),
    }),
    makeSelectQ({
      id: 'tkh-5-7',
      prompt: 'Jika seseorang mengalami rabun jauh (miopi), bayangan benda jauh jatuh di depan retina. Kacamata berlensa apakah yang membantunya?',
      hint: 'Lensa cekung (negatif) menyebarkan berkas cahaya agar jatuh tepat di retina.',
      explanation: 'Rabun jauh (miopi) dibantu dengan lensa cekung (negatif), sedangkan rabun dekat dengan lensa cembung.',
      options: buildTextOptions('Lensa cekung (negatif / minus)', ['Lensa cembung (positif)', 'Cermin datar', 'Kaca pembesar tebal']),
    }),
    makeSelectQ({
      id: 'tkh-5-8',
      prompt: 'Mengapa makan makanan tinggi serat tidak hanya menyehatkan usus, tetapi juga menjaga energi belajar tetap stabil?',
      hint: 'Serat memperlambat penyerapan gula sehingga gula darah tidak melonjak lalu anjlok mendadak.',
      explanation: 'Serat melepaskan energi glukosa secara bertahap sehingga kita kenyang lebih lama dan tidak cepat mengantuk.',
      options: buildTextOptions(
        'Karena serat memperlambat penyerapan gula sehingga energi dilepaskan stabil dan tidak cepat lapar',
        ['Karena serat berubah langsung menjadi plastik pelindung', 'Karena serat mengandung kafein tinggi', 'Karena serat menghentikan proses pencernaan selamanya']
      ),
    }),
    makeSelectQ({
      id: 'tkh-5-9',
      prompt: 'Pada saat pernapasan PERUT (diafragma), apa yang terjadi ketika kita menarik napas (inspirasi)?',
      hint: 'Otot diafragma di bawah paru-paru mendatar ke bawah agar rongga dada membesar.',
      explanation: 'Ketika diafragma berkontraksi dan mendatar ke bawah, volume rongga dada membesar, tekanan turun, dan udara masuk.',
      options: buildTextOptions(
        'Otot diafragma berkontraksi mendatar ke bawah sehingga rongga dada mengembang dan udara masuk',
        ['Diafragma naik menekan paru-paru agar udara keluar', 'Tulang rusuk menyusut ke dalam saat menarik napas', 'Lambung terisi udara menggantikan paru-paru']
      ),
    }),
    makeSelectQ({
      id: 'tkh-5-10',
      prompt: 'Tebak jenis sendi gerak pada tubuh manusia dari 3 petunjuk ini!',
      hint: 'Sendi ini memungkinkan gerakan berputar ke segala arah (seperti bahu dan pinggul).',
      explanation: 'Sendi peluru memiliki ujung bulat masuk ke mangkuk tulang sehingga bisa bergerak bebas ke segala arah.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Aku menghubungkan tulang lengan atas dengan tulang belikat di bahu.',
          'Aku memungkinkan gerakan memutar 360° ke segala arah.',
          'Bentukku seperti bola kecil yang masuk ke dalam mangkuk tulang.',
        ],
      },
      options: buildTextOptions('Sendi peluru', ['Sendi engsel', 'Sendi putar', 'Sendi mati']),
    }),
    makeSelectQ({
      id: 'tkh-5-11',
      prompt: 'Mengapa antibiotik tidak dapat menyembuhkan flu biasa yang disebabkan oleh virus, dan tidak boleh diminum sembarangan?',
      hint: 'Antibiotik hanya membasmi bakteri, bukan virus.',
      explanation: 'Antibiotik khusus melawan infeksi bakteri; penggunaan sembarangan memicu bakteri menjadi kebal (resistensi antibiotik).',
      options: buildTextOptions(
        'Karena antibiotik hanya membunuh bakteri (bukan virus), dan pemakaian sembarangan membuat bakteri kebal',
        ['Karena antibiotik sebenarnya adalah vitamin C dosis kecil', 'Karena virus lebih besar daripada tulang manusia', 'Karena antibiotik hanya bekerja pada malam hari']
      ),
    }),
    makeSelectQ({
      id: 'tkh-5-12',
      prompt: 'Mengapa menatap layar dengan pencahayaan biru terang tepat sebelum tidur sering membuat anak susah tidur nyenyak?',
      hint: 'Cahaya terang menipu otak seolah masih siang hari.',
      explanation: 'Cahaya layar menghambat hormon melatonin yang memberi sinyal rasa kantuk alami pada malam hari.',
      options: buildTextOptions(
        'Cahaya terang layar menghambat produksi hormon melatonin yang mengatur rasa kantuk',
        ['Karena layar ponsel menyedot seluruh oksigen kamar', 'Karena mata tidak memiliki kelopak di malam hari', 'Karena jari tangan menjadi lebih berat setelah mengetik']
      ),
    }),
  ],
};

const BUDAYA_NUSANTARA: QBankByLevel = {
  1: [
    makeSelectQ({
      id: 'bn-1-1',
      prompt: 'Pilih gambar BENDERA negara Indonesia!',
      hint: 'Terdiri dari dua warna: merah di atas dan putih di bawah.',
      explanation: 'Bendera Indonesia adalah Sang Merah Putih.',
      options: buildPictureOptions(
        { key: 'flag_id', label: 'Merah Putih' },
        [
          { key: 'rainbow', label: 'Pelangi' },
          { key: 'house', label: 'Rumah' },
          { key: 'star', label: 'Bintang' },
        ],
        true
      ),
    }),
    makeSelectQ({
      id: 'bn-1-2',
      prompt: 'Apakah warna bagian ATAS pada bendera Indonesia?',
      hint: 'Melambangkan keberanian.',
      explanation: 'Bagian atas bendera Indonesia berwarna merah (berani), dan bagian bawah putih (suci).',
      visualAid: { kind: 'word-picture', pictureKey: 'flag_id' },
      options: buildTextOptions('Merah', ['Putih', 'Biru', 'Kuning']),
    }),
    makeSelectQ({
      id: 'bn-1-3',
      prompt: 'Apakah lambang negara Indonesia yang berbentuk burung gagah?',
      hint: 'Memegang pita bertuliskan Bhinneka Tunggal Ika.',
      explanation: 'Lambang negara Indonesia adalah Garuda Pancasila.',
      options: buildTextOptions('Garuda Pancasila', ['Burung Cenderawasih', 'Elang Jawa', 'Merpati Putih']),
    }),
    makeSelectQ({
      id: 'bn-1-4',
      prompt: 'Apakah lagu kebangsaan negara Republik Indonesia?',
      hint: 'Diciptakan oleh Wage Rudolf Supratman.',
      explanation: 'Lagu kebangsaan kita adalah Indonesia Raya.',
      options: buildTextOptions('Indonesia Raya', ['Hari Merdeka', 'Garuda Pancasila', 'Bagimu Negeri']),
    }),
    makeSelectQ({
      id: 'bn-1-5',
      prompt: 'Setiap tanggal berapakah Bangsa Indonesia merayakan Hari Kemerdekaan?',
      hint: 'Dirayakan setiap bulan Agustus dengan lomba seru.',
      explanation: 'Indonesia merdeka pada tanggal 17 Agustus 1945.',
      options: buildTextOptions('17 Agustus', ['1 Juni', '28 Oktober', '10 November']),
    }),
    makeSelectQ({
      id: 'bn-1-6',
      prompt: 'Apakah bahasa persatuan bangsa Indonesia?',
      hint: 'Bahasa yang kita gunakan di aplikasi KIDORA ini!',
      explanation: 'Bahasa Indonesia adalah bahasa resmi dan bahasa persatuan seluruh Nusantara.',
      options: buildTextOptions('Bahasa Indonesia', ['Bahasa Jawa saja', 'Bahasa Inggris', 'Bahasa Sunda saja']),
    }),
    makeSelectQ({
      id: 'bn-1-7',
      prompt: 'Kain bermotif indah warisan budaya Indonesia yang dibuat dengan malam (lilin) dan canting adalah...',
      hint: 'Sering dipakai pada hari Jumat atau acara resmi.',
      explanation: 'Batik Indonesia telah diakui UNESCO sebagai warisan budaya takbenda dunia.',
      options: buildTextOptions('Batik', ['Sari', 'Kimono', 'Hanbok']),
    }),
    makeSelectQ({
      id: 'bn-1-8',
      prompt: 'Alat musik tradisional dari bambu asal Jawa Barat yang dimainkan dengan cara digoyangkan adalah...',
      hint: 'Berbunyi merdu jika dimainkan bersama banyak orang.',
      explanation: 'Angklung terbuat dari tabung bambu yang menghasilkan nada saat digetarkan.',
      options: buildTextOptions('Angklung', ['Piano', 'Biola', 'Terompet']),
    }),
    makeSelectQ({
      id: 'bn-1-9',
      prompt: 'Makanan khas Indonesia yang terbuat dari daging dimasak rempah santan berjam-jam asal Minangkabau adalah...',
      hint: 'Salah satu makanan paling terkenal di dunia asal Sumatra Barat.',
      explanation: 'Rendang adalah masakan tradisional khas Minangkabau, Sumatra Barat.',
      options: buildTextOptions('Rendang', ['Sushi', 'Pizza', 'Spageti']),
    }),
    makeSelectQ({
      id: 'bn-1-10',
      prompt: 'Siapakah nama presiden pertama Republik Indonesia?',
      hint: 'Membacakan teks Proklamasi bersama Mohammad Hatta.',
      explanation: 'Ir. Soekarno adalah Presiden pertama Republik Indonesia.',
      options: buildTextOptions('Ir. Soekarno', ['B.J. Habibie', 'Jenderal Sudirman', 'Ki Hajar Dewantara']),
    }),
    makeSelectQ({
      id: 'bn-1-11',
      prompt: 'Sate ayam, nasi goreng, dan gado-gado merupakan contoh kekayaan ... Indonesia.',
      hint: 'Berkaitan dengan makanan tradisional daerah.',
      explanation: 'Indonesia memiliki ratusan ragam kuliner khas dari Sabang hingga Merauke.',
      options: buildTextOptions('Kuliner (makanan khas)', ['Senjata perang', 'Alat musik tiup', 'Bahasa isyarat']),
    }),
    makeSelectQ({
      id: 'bn-1-12',
      prompt: 'Jika kita bertemu teman dari suku dan daerah berbeda, sikap yang paling baik adalah...',
      hint: 'Menghormati perbedaan budaya satu sama lain.',
      explanation: 'Saling menghargai menciptakan kerukunan dan persatuan bangsa.',
      options: buildTextOptions('Saling menghormati dan rukun berteman', ['Mengejek logat bicaranya', 'Tidak mau bermain bersama', 'Merasa daerah sendiri paling hebat']),
    }),
  ],
  2: [
    { p: 'Manakah yang merupakan 5 PULAU TERBESAR utama di Indonesia?', ans: 'Sumatra, Jawa, Kalimantan, Sulawesi, dan Papua', w: ['Bali, Lombok, Timor, Flores, Madura', 'Jawa, Bali, Nias, Batam, Bintan', 'Sumatra, Filipina, Maluku, Bali, Timor'], exp: 'Lima pulau besar utama di Indonesia adalah Sumatra, Jawa, Kalimantan, Sulawesi, dan Papua.' },
    { p: 'Pulau tempat letaknya ibu kota Jakarta dan Candi Borobudur adalah...', ans: 'Pulau Jawa', w: ['Pulau Kalimantan', 'Pulau Sumatra', 'Pulau Sulawesi'], exp: 'Jakarta di Jawa bagian barat dan Borobudur di Jawa Tengah berada di Pulau Jawa.' },
    { p: 'Rumah adat beratap runcing melengkung bagaikan tanduk kerbau dari Sumatra Barat adalah...', ans: 'Rumah Gadang', w: ['Rumah Joglo', 'Rumah Honai', 'Rumah Tongkonan'], exp: 'Rumah Gadang merupakan rumah adat kebanggaan masyarakat Minangkabau.' },
    { p: 'Rumah adat berbentuk bundar beratap jerami untuk menjaga kehangatan di pegunungan Papua adalah...', ans: 'Rumah Honai', w: ['Rumah Gadang', 'Rumah Joglo', 'Rumah Limas'], exp: 'Rumah Honai dibangun rendah dan beratap jerami tebal agar hangat melawan dinginnya pegunungan Papua.' },
    { p: 'Rumah adat khas suku Jawa dengan empat tiang utama (soko guru) di tengahnya adalah...', ans: 'Rumah Joglo', w: ['Rumah Honai', 'Rumah Gadang', 'Rumah Betang'], exp: 'Rumah Joglo banyak dijumpai di Jawa Tengah, Yogyakarta, dan Jawa Timur.' },
    { p: 'Tari Pendet dan Tari Kecak yang terkenal hingga mancanegara berasal dari provinsi...', ans: 'Bali', w: ['Aceh', 'Papua', 'Kalimantan Timur'], exp: 'Bali terkenal kaya akan seni tari, gamelan, dan arsitektur pura.' },
    { p: 'Tari Saman yang dilakukan berbaris rapat dengan gerakan tangan sangat cepat dan kompak berasal dari...', ans: 'Aceh', w: ['Bali', 'Jawa Timur', 'Maluku'], exp: 'Tari Saman berasal dari suku Gayo, Aceh.' },
    { p: 'Alat musik petik berdawai khas Nusa Tenggara Timur (Pulau Rote) yang terbuat dari daun lontar adalah...', ans: 'Sasando', w: ['Angklung', 'Tifa', 'Gamelan'], exp: 'Sasando menggunakan daun lontar melengkung sebagai resonator suaranya.' },
    { p: 'Alat musik pukul tradisional asal Maluku dan Papua yang bentuknya mirip gendang ramping adalah...', ans: 'Tifa', w: ['Sasando', 'Kecapi', 'Suling bambu'], exp: 'Tifa dimainkan dengan cara dipukul untuk mengiringi tarian adat Papua dan Maluku.' },
    { p: 'Makanan khas Palembang yang terbuat dari ikan giling dan sagu disajikan dengan kuah cuko adalah...', ans: 'Pempek', w: ['Gudeg', 'Kerak telor', 'Papeda'], exp: 'Pempek adalah ikon kuliner dari Palembang, Sumatra Selatan.' },
    { p: 'Makanan khas Papua dan Maluku yang terbuat dari olahan sagu bertekstur lembut kenyal seperti bubur bening adalah...', ans: 'Papeda', w: ['Gudeg', 'Rawon', 'Soto Betawi'], exp: 'Papeda biasanya disantap bersama ikan kuah kuning yang segar.' },
    { p: 'Apakah arti semboyan "Bhinneka Tunggal Ika" pada pita Garuda Pancasila?', ans: 'Berbeda-beda tetapi tetap satu jua', w: ['Bersatu untuk pulau yang sama saja', 'Satu bahasa tanpa budaya daerah', 'Semua daerah harus seragam sama'], exp: 'Meski beragam suku, agama, bahasa, dan budaya, kita tetap satu bangsa Indonesia.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `bn-2-${idx + 1}`,
      prompt: item.p,
      hint: 'Ingat asal daerah dari pulau, rumah adat, tarian, atau kulinernya.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  3: [
    { p: 'Berapa banyak sila dalam dasar negara Pancasila?', ans: '5 sila', w: ['3 sila', '4 sila', '6 sila'], exp: 'Panca artinya lima; Pancasila memiliki 5 sila dasar negara.' },
    { p: 'Pada perisai Garuda Pancasila, simbol BINTANG EMAS melambangkan sila keberapa?', ans: 'Sila ke-1 (Ketuhanan Yang Maha Esa)', w: ['Sila ke-2', 'Sila ke-3', 'Sila ke-5'], exp: 'Bintang emas berlatar hitam melambangkan sila pertama.' },
    { p: 'Simbol POHON BERINGIN pada perisai Garuda Pancasila melambangkan sila ke-3 yang berbunyi...', ans: 'Persatuan Indonesia', w: ['Kemanusiaan yang adil dan beradab', 'Keadilan sosial bagi seluruh rakyat Indonesia', 'Ketuhanan Yang Maha Esa'], exp: 'Pohon beringin berakar kuat dan rindang melambangkan naungan bagi seluruh rakyat Indonesia yang bersatu.' },
    { p: 'Simbol PADI DAN KAPAS pada Garuda Pancasila melambangkan kebutuhan dasar pangan dan sandang pada sila...', ans: 'Sila ke-5 (Keadilan Sosial bagi Seluruh Rakyat Indonesia)', w: ['Sila ke-1', 'Sila ke-2', 'Sila ke-4'], exp: 'Padi melambangkan pangan dan kapas melambangkan sandang (keadilan dan kemakmuran).' },
    { p: 'Mengapa Indonesia dikenal sebagai NEGARA MARITIM sekaligus NEGARA KEPULAUAN?', ans: 'Karena terdiri atas ribuan pulau yang dikelilingi lautan yang jauh lebih luas daripada daratannya', w: ['Karena semua penduduknya tinggal di atas kapal', 'Karena tidak memiliki gunung maupun sawah', 'Karena hanya memiliki satu pulau raksasa tanpa laut'], exp: 'Indonesia memiliki lebih dari 17.000 pulau dengan wilayah perairan laut sangat luas.' },
    { p: 'Tradisi gotong royong membersihkan lingkungan atau membangun rumah bersama warga mencerminkan nilai...', ans: 'Kebersamaan, kepedulian, dan persatuan', w: ['Keegoisan pribadi', 'Persaingan tidak sehat', 'Kemalasan bersama'], exp: 'Gotong royong adalah ciri khas budaya luhur Nusantara.' },
    { p: 'Siapakah pahlawan nasional pendiri Taman Siswa yang dikenal sebagai Bapak Pendidikan Nasional?', ans: 'Ki Hajar Dewantara', w: ['Pangeran Diponegoro', 'Pattimura', 'Cut Nyak Dien'], exp: 'Hari lahir Ki Hajar Dewantara (2 Mei) diperingati sebagai Hari Pendidikan Nasional.' },
    { p: 'Mengapa Indonesia dikenal sebagai paru-paru dunia dan negara agraris yang kaya?', ans: 'Memiliki hutan tropis luas dan tanah subur tempat tumbuh beragam tanaman pangan serta rempah', w: ['Karena tidak pernah turun hujan sepanjang tahun', 'Karena seluruh wilayahnya tertutup salju abadi', 'Karena tidak ada gunung berapi'], exp: 'Iklim tropis dan tanah vulkanik subur mendukung hutan dan pertanian Nusantara.' },
    { p: 'Suku apakah yang membangun rumah adat Tongkonan beratap melengkung seperti perahu di Sulawesi Selatan?', ans: 'Suku Toraja', w: ['Suku Dayak', 'Suku Asmat', 'Suku Baduy'], exp: 'Rumah Tongkonan menjadi pusat kehidupan dan tradisi masyarakat Toraja.' },
    { p: 'Peristiwa bersejarah tanggal 28 Oktober 1928 ketika pemuda dari berbagai daerah berikrar satu tanah air, satu bangsa, dan satu bahasa disebut...', ans: 'Sumpah Pemuda', w: ['Proklamasi Kemerdekaan', 'Bandung Lautan Api', 'Hari Kartini'], exp: 'Sumpah Pemuda menyatukan perjuangan seluruh pemuda Nusantara.' },
    { p: 'Candi Buddha terbesar di dunia yang dibangun pada masa Wangsa Syailendra di Magelang, Jawa Tengah, adalah...', ans: 'Candi Borobudur', w: ['Candi Prambanan', 'Candi Muara Takus', 'Candi Penataran'], exp: 'Candi Borobudur merupakan warisan budaya dunia yang megah.' },
    { p: 'Lagu daerah "Ampar-Ampar Pisang" berasal dari provinsi...', ans: 'Kalimantan Selatan', w: ['Papua', 'Sumatra Utara', 'Nusa Tenggara Barat'], exp: 'Ampar-Ampar Pisang adalah lagu rakyat berbahasa Banjar dari Kalimantan Selatan.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `bn-3-${idx + 1}`,
      prompt: item.p,
      hint: 'Hubungkan lambang Pancasila, tokoh pahlawan, serta makna budaya daerah.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  4: [
    { p: 'Indonesia terletak di antara dua samudra dan dua benua, yaitu...', ans: 'Samudra Hindia & Pasifik; Benua Asia & Australia', w: ['Samudra Atlantik & Arktik; Benua Eropa & Afrika', 'Samudra Pasifik & Atlantik; Benua Amerika & Asia', 'Samudra Hindia & Arktik; Benua Afrika & Australia'], exp: 'Letak geografis silang ini menjadikan Indonesia jalur perdagangan laut internasional sejak zaman dahulu.' },
    { p: 'Mengapa Indonesia hanya mengalami dua musim utama (hujan dan kemarau) sepanjang tahun?', ans: 'Karena Indonesia dilalui garis khatulistiwa sehingga beriklim tropis', w: ['Karena Indonesia dekat dengan Kutub Selatan', 'Karena angin tidak pernah bertiup di khatulistiwa', 'Karena semua pulau di Indonesia berukuran kecil'], exp: 'Wilayah khatulistiwa mendapat penyinaran matahari sepanjang tahun dengan dua musim angin monsun.' },
    { p: 'Pembagian waktu di Indonesia dibagi menjadi 3 zona: WIB, WITA, dan WIT. Provinsi Bali dan Kalimantan Timur termasuk zona...', ans: 'WITA (Waktu Indonesia Tengah)', w: ['WIB (Waktu Indonesia Barat)', 'WIT (Waktu Indonesia Timur)', 'GMT saja'], exp: 'WIB mencakup Sumatra, Jawa, Kalbar, Kalteng; WITA mencakup Bali, Nusa Tenggara, Kalsel, Kaltim, Kaltara, Sulawesi; WIT mencakup Maluku dan Papua.' },
    { p: 'Jika di Jakarta (WIB) menunjukkan pukul 08.00 pagi, pukul berapakah saat yang sama di Jayapura (WIT)?', ans: 'Pukul 10.00 pagi', w: ['Pukul 06.00 pagi', 'Pukul 09.00 pagi', 'Pukul 12.00 siang'], exp: 'WIT lebih cepat 2 jam daripada WIB, jadi 08.00 + 2 jam = 10.00 WIT.' },
    { p: 'Mengapa rempah-rempah seperti cengkih dan pala dari Kepulauan Maluku dahulu sangat terkenal di dunia?', ans: 'Digunakan sebagai penyedap masakan bernilai tinggi dan pengawet alami makanan', w: ['Karena dapat digunakan sebagai bahan bakar roket', 'Karena tumbuh di puncak gunung bersalju', 'Karena rasanya sangat pahit untuk cat dinding'], exp: 'Kepulauan Maluku dijuluki Kepulauan Rempah (Spice Islands) yang mendorong pelayaran dunia.' },
    { p: 'Cara menyelesaikan masalah di kelas secara adil dengan berdiskusi bersama untuk mencapai mufakat merupakan pengamalan sila ke...', ans: 'Sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan)', w: ['Sila ke-1', 'Sila ke-3', 'Sila ke-5'], exp: 'Musyawarah mufakat dilambangkan oleh Kepala Banteng pada sila keempat.' },
    { p: 'Apa yang dimaksud dengan semboyan Ki Hajar Dewantara "Tut Wuri Handayani"?', ans: 'Dari belakang seorang guru memberikan dorongan dan arahan', w: ['Di depan selalu memaksa semua anak diam', 'Di tengah-tengah meninggalkan murid sendiri', 'Hanya belajar di dalam kelas tanpa bermain'], exp: 'Semboyan lengkapnya: Ing Ngarso Sung Tulodo, Ing Madyo Mangun Karso, Tut Wuri Handayani.' },
    { p: 'Candi Hindu terbesar di Indonesia yang terkenal dengan kisah Ramayana dan terletak dekat Yogyakarta adalah...', ans: 'Candi Prambanan', w: ['Candi Borobudur', 'Candi Mendut', 'Candi Singosari'], exp: 'Kompleks Candi Prambanan didedikasikan bagi Trimurti (Siwa, Wisnu, Brahma).' },
    { p: 'Apa makna kata "Nusantara" yang pertama kali terkenal sejak masa Majapahit (Sumpah Palapa Gajah Mada)?', ans: 'Kepulauan di luar atau seluruh gugusan pulau yang menyatu dalam satu kesatuan wilayah', w: ['Hanya satu kota di dekat pantai', 'Gunung tertinggi di Pulau Jawa', 'Nama jenis kapal kayu kecil'], exp: 'Nusa berarti pulau dan antara berarti seberang/penghubung.' },
    { p: 'Mengapa wayang kulit ditetapkan UNESCO sebagai warisan budaya dunia asal Indonesia?', ans: 'Memadukan seni ukir kulit, sastra, musik gamelan, dan pesan moral kehidupan', w: ['Karena dimainkan di bawah air laut', 'Karena hanya terbuat dari lembaran plastik modern', 'Karena berdurasi 5 menit tanpa cerita'], exp: 'Pertunjukan wayang yang dipimpin dalang mengajarkan kebijaksanaan dan budi pekerti.' },
    { p: 'Di perairan Sulawesi Utara terdapat taman laut dunia yang terkenal dengan keindahan terumbu karangnya, yaitu...', ans: 'Taman Nasional Bunaken', w: ['Danau Toba', 'Gunung Rinjani', 'Kawah Ijen'], exp: 'Bunaken di Manado memiliki keanekaragaman karang dan ikan hias laut kelas dunia.' },
    { p: 'Pasar terapung tempat penjual dan pembeli bertransaksi dari atas perahu jukung merupakan budaya khas sungai di...', ans: 'Banjarmasin (Kalimantan Selatan)', w: ['Bandung (Jawa Barat)', 'Denpasar (Bali)', 'Makassar (Sulawesi Selatan)'], exp: 'Sungai Barito dan anak sungainya menjadi jalur kehidupan ekonomi masyarakat Banjar.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `bn-4-${idx + 1}`,
      prompt: item.p,
      hint: 'Perhatikan letak geografis, pembagian waktu, dan nilai sejarah Nusantara.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  5: [
    makeSelectQ({
      id: 'bn-5-1',
      prompt: 'Pecahkan teka-teki warisan budaya Indonesia berikut dari 3 petunjuknya!',
      hint: 'Sistem pengairan sawah tradisional yang dipimpin bersama secara adil di Bali.',
      explanation: 'Subak di Bali diakui UNESCO karena memadukan teknik pengairan adil dan filosofi harmoni Tri Hita Karana.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Aku sistem irigasi persawahan tradisional berusia ratusan tahun dari Bali.',
          'Aku mengatur pembagian air secara adil bagi seluruh petani berterasering.',
          'UNESCO mengakuiku karena mencerminkan harmoni manusia, alam, dan Sang Pencipta.',
        ],
      },
      options: buildTextOptions('Sistem irigasi Subak', ['Rumah Tongkonan', 'Pasar Terapung', 'Benteng Keraton']),
    }),
    makeSelectQ({
      id: 'bn-5-2',
      prompt: 'Tebak kapal layar legendaris Nusantara dari 3 petunjuk sejarahnya!',
      hint: 'Dibuat oleh pelaut Bugis–Makassar dan mampu mengarungi samudra tanpa paku besi di lambung awal.',
      explanation: 'Kapal Pinisi khas Sulawesi Selatan merupakan mahakarya perkapalan Nusantara yang mendunia.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Aku adalah kapal layar tradisional berlambung kayu yang tangguh.',
          'Seni pembuatanku berasal dari masyarakat Bugis–Makassar di Sulawesi Selatan.',
          'Aku memiliki dua tiang layar utama dan tujuh layar khas penjelajah samudra.',
        ],
      },
      options: buildTextOptions('Kapal Pinisi', ['Perahu Jukung', 'Kapal Selam', 'Rakit Bambu']),
    }),
    makeSelectQ({
      id: 'bn-5-3',
      prompt: 'Garis imajiner Wallace dan Weber di Indonesia menjelaskan suatu keunikan geografi-biologi, yaitu...',
      hint: 'Bandingkan jenis hewan di Sumatra/Kalimantan (gajah, orangutan) dengan di Papua (cenderawasih, kanguru pohon).',
      explanation: 'Garis Wallace & Weber membagi fauna Indonesia menjadi tipe Asiatis (barat), Peralihan (tengah), dan Australis (timur).',
      options: buildTextOptions(
        'Pembagian wilayah persebaran fauna khas Asia (barat), Peralihan (tengah), dan Australia (timur)',
        ['Batas pembagian tiga zona waktu WIB, WITA, WIT', 'Jalur letak seluruh gunung berapi di Bali saja', 'Garis batas jumlah curah hujan di kota Jakarta']
      ),
    }),
    makeSelectQ({
      id: 'bn-5-4',
      prompt: 'Sebuah penerbangan berangkat dari Denpasar (WITA) pukul 09.00 menuju Jakarta (WIB) selama 1 jam 50 menit. Pukul berapakah pesawat mendarat di waktu Jakarta (WIB)?',
      hint: 'Ubah waktu berangkat ke WIB dulu (WIB lebih lambat 1 jam dari WITA), baru tambah lama terbang!',
      explanation: '09.00 WITA = 08.00 WIB. Ditambah 1 jam 50 menit = 09.50 WIB.',
      options: buildTextOptions('Pukul 09.50 WIB', ['Pukul 10.50 WIB', 'Pukul 11.50 WIB', 'Pukul 08.50 WIB']),
    }),
    makeSequenceQ({
      id: 'bn-5-5',
      prompt: 'Susun urutan posisi 4 pulau besar Indonesia ini mulai dari yang paling BARAT ke paling TIMUR!',
      hint: 'Mulai dari Sumatra hingga Papua.',
      explanation: 'Dari barat ke timur: Sumatra → Jawa → Sulawesi → Papua.',
      targetSequence: ['Sumatra', 'Jawa', 'Sulawesi', 'Papua'],
    }),
    makeSelectQ({
      id: 'bn-5-6',
      prompt: 'Mengapa Indonesia berada di jalur "Ring of Fire" (Cincin Api Pasifik) membawa sekaligus berkah dan kewaspadaan?',
      hint: 'Pikirkan dampak gunung berapi terhadap tanah dan bencana geologi.',
      explanation: 'Gunung berapi menyuburkan tanah dan memberi energi panas bumi, namun menuntut kesiapsiagaan gempa dan erupsi.',
      options: buildTextOptions(
        'Tanah menjadi subur dan kaya panas bumi, namun warga harus siap siaga terhadap gempa dan erupsi',
        ['Semua gunung menjadi dingin dan tidak pernah mengeluarkan abu', 'Air laut menghilang di sekitar pulau Jawa', 'Hanya menyebabkan pelangi setiap malam']
      ),
    }),
    makeSelectQ({
      id: 'bn-5-7',
      prompt: 'Tebak danau vulkanik-tektonik raksasa di Indonesia dari 3 petunjuknya!',
      hint: 'Di tengahnya terdapat Pulau Samosir.',
      explanation: 'Danau Toba di Sumatra Utara adalah danau kaldera vulkanik terbesar di dunia dengan Pulau Samosir di tengahnya.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Aku adalah danau kaldera raksasa di Provinsi Sumatra Utara.',
          'Aku terbentuk dari letusan gunung api purba puluhan ribu tahun lalu.',
          'Di tengah perairanku terdapat sebuah pulau bernama Pulau Samosir.',
        ],
      },
      options: buildTextOptions('Danau Toba', ['Danau Sentani', 'Danau Kelimutu', 'Danau Singkarak']),
    }),
    makeSelectQ({
      id: 'bn-5-8',
      prompt: 'Dalam semangat Pancasila, jika di lingkungan rumah warga sedang bermusyawarah dan usul kita tidak terpilih oleh mayoritas, sikap dewasa yang tepat adalah...',
      hint: 'Utamakan persatuan dan hasil keputusan bersama.',
      explanation: 'Menghormati dan melaksanakan keputusan musyawarah dengan lapang dada adalah inti demokrasi Pancasila.',
      options: buildTextOptions(
        'Menerima hasil musyawarah dengan lapang dada dan ikut melaksanakannya bersama',
        ['Menolak bekerja sama karena usul sendiri kalah', 'Membuat aturan terpisah sendiri', 'Meninggalkan lingkungan saat kerja bakti']
      ),
    }),
    makeSelectQ({
      id: 'bn-5-9',
      prompt: 'Mengapa bahasa daerah yang jumlahnya ratusan di Indonesia harus tetap dipelajari dan dilestarikan di samping Bahasa Indonesia?',
      hint: 'Hubungkan bahasa daerah dengan kearifan lokal dan jati diri budaya.',
      explanation: 'Bahasa daerah menyimpan pengetahuan lokal, sastra, dan nilai budaya luhur setiap suku yang memperkaya khazanah bangsa.',
      options: buildTextOptions(
        'Karena bahasa daerah adalah kekayaan budaya yang menyimpan kearifan lokal dan jati diri Nusantara',
        ['Agar orang antardaerah tidak perlu berkomunikasi lagi', 'Karena Bahasa Indonesia tidak dipakai di sekolah', 'Supaya setiap suku membuat negara sendiri']
      ),
    }),
    makeSelectQ({
      id: 'bn-5-10',
      prompt: 'Pecahkan teka-teki tokoh pahlawan wanita pejuang pendidikan ini dari 3 petunjuknya!',
      hint: 'Lahir pada 21 April dan menulis surat-surat gagasan "Habis Gelap Terbitlah Terang".',
      explanation: 'R.A. Kartini memperjuangkan hak pendidikan bagi kaum perempuan Indonesia.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Aku berasal dari Jepara, Jawa Tengah.',
          'Aku memperjuangkan hak perempuan untuk memperoleh pendidikan.',
          'Kumpulan suratku dibukukan dengan judul "Habis Gelap Terbitlah Terang".',
        ],
      },
      options: buildTextOptions('R.A. Kartini', ['Cut Nyak Dien', 'Dewi Sartika', 'Fatmawati']),
    }),
    makeSelectQ({
      id: 'bn-5-11',
      prompt: 'Apakah kepanjangan dan peran penting dari semboyan daerah Sunda/Nusantara atau filosofi "Silih Asah, Silih Asih, Silih Asuh"?',
      hint: 'Asah = saling mendidik, Asih = saling menyayangi, Asuh = saling menjaga.',
      explanation: 'Ketiganya mengajarkan masyarakat untuk saling mencerdaskan, menyayangi, dan membimbing dengan damai.',
      options: buildTextOptions(
        'Saling mencerdaskan (asah), saling menyayangi (asih), dan saling membimbing menjaga (asuh)',
        ['Saling bersaing keras tanpa peduli sesama', 'Saling menutup diri dari tamu luar daerah', 'Hanya mementingkan keuntungan pribadi']
      ),
    }),
    makeSelectQ({
      id: 'bn-5-12',
      prompt: 'Bagaimana peran generasi muda masa kini untuk mengenalkan budaya Nusantara ke dunia secara bijak?',
      hint: 'Manfaatkan kreativitas, karya digital, dan kecintaan pada produk dalam negeri.',
      explanation: 'Mempelajari seni daerah, bangga memakai batik, dan membuat karya kreatif digital positif menjaga budaya tetap hidup di era modern.',
      options: buildTextOptions(
        'Mempelajari budaya lokal, bangga memakai produk Nusantara, dan berkarya kreatif secara digital',
        ['Melupakan lagu daerah dan hanya meniru budaya luar', 'Mencoret-coret dinding situs cagar budaya', 'Menganggap kesenian tradisional hanya untuk orang tua']
      ),
    }),
  ],
};

const KNOWLEDGE_BANKS: Record<string, QBankByLevel> = {
  'hewan-habitat': HEWAN_HABITAT,
  'alam-tumbuhan': ALAM_TUMBUHAN,
  'tata-surya': TATA_SURYA,
  'profesi-alat': PROFESI_ALAT,
  'tubuh-kesehatan': TUBUH_KESEHATAN,
  'budaya-nusantara': BUDAYA_NUSANTARA,
};

export function getKnowledgeBank(gameId: string, level: 1 | 2 | 3 | 4 | 5): QuestionItem[] | null {
  return KNOWLEDGE_BANKS[gameId]?.[level] ?? null;
}
