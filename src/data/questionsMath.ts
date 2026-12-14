import { CountableObjectKey, QuestionItem } from '../types/game';
import {
  buildTextOptions,
  makeScatterQ,
  makeSelectQ,
  makeSequenceQ,
  shuffleList,
} from './questionUtils';

type QBankByLevel = Record<1 | 2 | 3 | 4 | 5, QuestionItem[]>;

const OBJECT_LABEL: Record<CountableObjectKey, string> = {
  apple: 'apel',
  banana: 'pisang',
  orange: 'jeruk',
  star: 'bintang',
  duck: 'bebek',
  book: 'buku',
  ball: 'bola',
  car: 'mobil',
  leaf: 'daun',
};

function makeShape2DOptions(correctKey: string, wrongKeys: string[]) {
  const labels: Record<string, string> = {
    square: 'Persegi',
    rectangle: 'Persegi Panjang',
    triangle: 'Segitiga',
    circle: 'Lingkaran',
    diamond: 'Belah Ketupat',
  };
  const all = shuffleList([
    { key: correctKey, isCorrect: true },
    ...wrongKeys.slice(0, 3).map((key) => ({ key, isCorrect: false })),
  ]);
  return all.map((item, idx) => ({
    id: `s2-${idx}-${item.key}`,
    label: labels[item.key] || item.key,
    visualType: 'shape-2d' as const,
    visualKey: item.key,
    isCorrect: item.isCorrect,
  }));
}

function makeShape3DOptions(correctKey: string, wrongKeys: string[]) {
  const labels: Record<string, string> = {
    cube: 'Kubus',
    sphere: 'Bola',
    cylinder: 'Tabung',
    cone: 'Kerucut',
  };
  const all = shuffleList([
    { key: correctKey, isCorrect: true },
    ...wrongKeys.slice(0, 3).map((key) => ({ key, isCorrect: false })),
  ]);
  return all.map((item, idx) => ({
    id: `s3-${idx}-${item.key}`,
    label: labels[item.key] || item.key,
    visualType: 'shape-3d' as const,
    visualKey: item.key,
    isCorrect: item.isCorrect,
  }));
}

const BERBURU_ANGKA: QBankByLevel = {
  1: [
    { n: 1, obj: 'apple', d: ['2', '3', '4', '5', '6'] },
    { n: 2, obj: 'duck', d: ['1', '3', '4', '5', '7'] },
    { n: 3, obj: 'star', d: ['1', '2', '4', '6', '8'] },
    { n: 4, obj: 'ball', d: ['2', '3', '5', '6', '9'] },
    { n: 5, obj: 'banana', d: ['3', '4', '6', '7', '8'] },
    { n: 6, obj: 'orange', d: ['4', '5', '7', '8', '9'] },
    { n: 7, obj: 'book', d: ['5', '6', '8', '9', '10'] },
    { n: 8, obj: 'car', d: ['4', '6', '7', '9', '10'] },
    { n: 9, obj: 'leaf', d: ['5', '7', '8', '10', '6'] },
    { n: 10, obj: 'star', d: ['6', '7', '8', '9', '5'] },
    { n: 3, obj: 'car', d: ['1', '2', '5', '7', '9'] },
    { n: 6, obj: 'apple', d: ['2', '4', '5', '8', '9'] },
  ].map((item, idx) =>
    makeScatterQ({
      id: `ba-1-${idx + 1}`,
      prompt: `Hitung ${OBJECT_LABEL[item.obj as CountableObjectKey]} di bawah, lalu jepit koin angka yang tepat!`,
      hint: `Jumlahkan semua ${OBJECT_LABEL[item.obj as CountableObjectKey]} yang terlihat.`,
      explanation: `Tepat! Banyaknya ${OBJECT_LABEL[item.obj as CountableObjectKey]} adalah ${item.n}.`,
      target: String(item.n),
      distractors: item.d,
      visualType: 'number-token',
      visualAid: {
        kind: 'count-apples',
        objectKey: item.obj as CountableObjectKey,
        totalCount: item.n,
      },
    })
  ),
  2: [
    { prompt: 'Jepit angka tepat SESUDAH 14!', t: '15', d: ['13', '16', '24', '12', '17'], exp: 'Setelah 14 adalah 15.' },
    { prompt: 'Tangkap angka tepat SEBELUM 22!', t: '21', d: ['20', '23', '12', '24', '19'], exp: 'Sebelum 22 adalah 21.' },
    { prompt: 'Jepit bilangan yang bernilai 2 puluhan + 7 satuan!', t: '27', d: ['72', '20', '17', '37', '28'], exp: '2 puluhan + 7 satuan = 27.' },
    { prompt: 'Tangkap bilangan paling BESAR di layar!', t: '38', d: ['19', '25', '31', '28', '14'], exp: 'Di antara pilihan, 38 adalah bilangan paling besar.' },
    { prompt: 'Jepit bilangan paling KECIL di layar!', t: '11', d: ['21', '19', '33', '25', '16'], exp: '11 memiliki nilai terkecil.' },
    { prompt: 'Tangkap angka yang berada di antara 28 dan 30!', t: '29', d: ['27', '31', '19', '39', '26'], exp: 'Di antara 28 dan 30 adalah 29.' },
    { prompt: 'Jepit hasil dari 10 + 6!', t: '16', d: ['15', '17', '61', '14', '26'], exp: '10 + 6 = 16.' },
    { prompt: 'Tangkap angka untuk nama bilangan "tiga puluh lima"!', t: '35', d: ['53', '25', '30', '34', '45'], exp: 'Tiga puluh lima ditulis 35.' },
    { prompt: 'Jepit hasil dari 20 - 5!', t: '15', d: ['14', '16', '25', '10', '18'], exp: '20 - 5 = 15.' },
    { prompt: 'Tangkap bilangan GENAP yang lebih besar dari 20!', t: '24', d: ['21', '23', '18', '25', '27'], exp: '24 adalah bilangan genap dan lebih besar dari 20.' },
    { prompt: 'Jepit bilangan GANJIL di antara 30 dan 34!', t: '33', d: ['30', '32', '34', '28', '36'], exp: 'Antara 30 dan 34, 33 adalah bilangan ganjil (selain 31).' },
    { prompt: 'Tangkap bilangan yang terdiri dari 4 puluhan dan 0 satuan!', t: '40', d: ['14', '4', '44', '30', '50'], exp: '4 puluhan + 0 satuan = 40.' },
  ].map((item, idx) =>
    makeScatterQ({
      id: `ba-2-${idx + 1}`,
      prompt: item.prompt,
      hint: 'Baca soal baik-baik lalu pilih satu angka yang tepat.',
      explanation: item.exp,
      target: item.t,
      distractors: item.d,
      visualType: 'number-token',
    })
  ),
  3: [
    { prompt: 'Tangkap hasil dari 25 + 17!', t: '42', d: ['32', '41', '43', '52', '38'], exp: '25 + 17 = 42.' },
    { prompt: 'Jepit hasil dari 50 - 18!', t: '32', d: ['42', '38', '22', '48', '34'], exp: '50 - 18 = 32.' },
    { prompt: 'Tangkap hasil perkalian 6 × 7!', t: '42', d: ['36', '48', '49', '35', '45'], exp: '6 × 7 = 42.' },
    { prompt: 'Jepit hasil pembagian 45 ÷ 5!', t: '9', d: ['7', '8', '10', '6', '5'], exp: '45 dibagi 5 sama dengan 9.' },
    { prompt: 'Tangkap angka yang hilang: ... + 14 = 30', t: '16', d: ['14', '15', '18', '24', '44'], exp: '30 - 14 = 16, jadi 16 + 14 = 30.' },
    { prompt: 'Jepit hasil dari 8 × 8!', t: '64', d: ['56', '72', '48', '68', '54'], exp: '8 × 8 = 64.' },
    { prompt: 'Tangkap hasil dari 72 ÷ 8!', t: '9', d: ['6', '7', '8', '10', '12'], exp: '72 ÷ 8 = 9 karena 8 × 9 = 72.' },
    { prompt: 'Jepit hasil dari 39 + 24!', t: '63', d: ['53', '62', '64', '54', '73'], exp: '39 + 24 = 63.' },
    { prompt: 'Tangkap angka yang hilang: 40 - ... = 27', t: '13', d: ['17', '23', '12', '14', '67'], exp: '40 - 27 = 13.' },
    { prompt: 'Jepit hasil dari 9 × 4!', t: '36', d: ['32', '40', '28', '45', '34'], exp: '9 × 4 = 36.' },
    { prompt: 'Tangkap hasil dari 54 ÷ 6!', t: '9', d: ['7', '8', '6', '11', '12'], exp: '54 ÷ 6 = 9.' },
    { prompt: 'Jepit bilangan yang merupakan kelipatan 7!', t: '49', d: ['45', '48', '52', '40', '54'], exp: '49 = 7 × 7 adalah kelipatan 7.' },
  ].map((item, idx) =>
    makeScatterQ({
      id: `ba-3-${idx + 1}`,
      prompt: item.prompt,
      hint: 'Hitung terlebih dahulu di kepala atau jari sebelum menjepit koin.',
      explanation: item.exp,
      target: item.t,
      distractors: item.d,
      visualType: 'number-token',
    })
  ),
  4: [
    { prompt: 'Keliling persegi yang panjang sisinya 9 cm adalah ... cm!', t: '36', d: ['18', '27', '81', '45', '32'], exp: 'Keliling persegi = 4 × sisi = 4 × 9 = 36 cm.' },
    { prompt: 'Ibu membeli 4 kotak kue. Tiap kotak berisi 12 kue. Jumlah kue seluruhnya?', t: '48', d: ['16', '36', '44', '52', '24'], exp: '4 × 12 = 48 kue.' },
    { prompt: 'Berapa menit dalam 1,5 jam?', t: '90', d: ['60', '75', '80', '120', '45'], exp: '1 jam = 60 menit, setengah jam = 30 menit, total 90 menit.' },
    { prompt: 'Keliling segitiga sama sisi dengan panjang sisi 15 cm adalah ... cm!', t: '45', d: ['30', '60', '35', '50', '25'], exp: 'Segitiga sama sisi punya 3 sisi sama: 3 × 15 = 45 cm.' },
    { prompt: 'Ada 96 kelereng dibagi rata ke dalam 8 kantong. Isi tiap kantong?', t: '12', d: ['10', '11', '14', '8', '16'], exp: '96 ÷ 8 = 12 kelereng per kantong.' },
    { prompt: 'Jepit bilangan yang merupakan faktor dari 36 selain 1, 2, 3, 4, 6, 9, 12, 36!', t: '18', d: ['14', '15', '16', '20', '24'], exp: '36 ÷ 18 = 2, sehingga 18 adalah faktor dari 36.' },
    { prompt: 'Luas persegi panjang dengan panjang 11 cm dan lebar 6 cm adalah ... cm²!', t: '66', d: ['17', '34', '55', '72', '60'], exp: 'Luas = panjang × lebar = 11 × 6 = 66 cm².' },
    { prompt: 'Dalam 3 minggu terdapat berapa hari?', t: '21', d: ['14', '28', '30', '18', '24'], exp: '1 minggu = 7 hari, jadi 3 minggu = 3 × 7 = 21 hari.' },
    { prompt: 'Raka menabung Rp2.000 per hari. Dalam 14 hari tabungannya menjadi ... ribu rupiah!', t: '28', d: ['14', '24', '30', '26', '32'], exp: '14 × 2 = 28 ribu rupiah (Rp28.000).' },
    { prompt: 'Hasil dari (18 + 12) × 3 adalah...', t: '90', d: ['54', '60', '72', '33', '84'], exp: 'Kerjakan dalam kurung dulu: 30 × 3 = 90.' },
    { prompt: 'Bilangan kuadrat yang berada di antara 60 dan 70 adalah...', t: '64', d: ['61', '62', '66', '68', '69'], exp: '8 × 8 = 64 adalah bilangan kuadrat.' },
    { prompt: 'Jika 3/4 jam setara dengan berapa menit?', t: '45', d: ['15', '30', '40', '50', '55'], exp: '(3/4) × 60 menit = 45 menit.' },
  ].map((item, idx) =>
    makeScatterQ({
      id: `ba-4-${idx + 1}`,
      prompt: item.prompt,
      hint: 'Ubah soal cerita menjadi kalimat matematika.',
      explanation: item.exp,
      target: item.t,
      distractors: item.d,
      visualType: 'number-token',
    })
  ),
  5: [
    makeScatterQ({
      id: 'ba-5-1',
      prompt: 'Jepit bilangan yang tepat sesuai 3 petunjuk logika berikut!',
      hint: 'Kelipatan 4 antara 30 dan 50 yang habis dibagi 9 adalah 36.',
      explanation: '36 habis dibagi 4 dan 9, serta berada antara 30 dan 50.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Aku berada di antara 30 dan 50.',
          'Aku habis dibagi 4 dan juga habis dibagi 9.',
          'Jika kedua angka penyusunku dijumlahkan hasilnya 9.',
        ],
      },
      target: '36',
      distractors: ['32', '40', '45', '48', '39'],
      visualType: 'number-token',
    }),
    makeScatterQ({
      id: 'ba-5-2',
      prompt: 'Tangkap hasil dari operasi campuran: 100 - 8 × 7 + 6!',
      hint: 'Ingat perkalian dikerjakan lebih dulu sebelum pengurangan dan penjumlahan.',
      explanation: '8 × 7 = 56. Lalu 100 - 56 + 6 = 44 + 6 = 50.',
      target: '50',
      distractors: ['40', '644', '46', '56', '60'],
      visualType: 'number-token',
    }),
    makeScatterQ({
      id: 'ba-5-3',
      prompt: 'Jepit bilangan prima terbesar di bawah 30!',
      hint: 'Cek angka ganjil mundur dari 29.',
      explanation: '29 hanya habis dibagi 1 dan 29, sehingga 29 adalah bilangan prima terbesar di bawah 30.',
      target: '29',
      distractors: ['27', '25', '23', '28', '21'],
      visualType: 'number-token',
    }),
    makeScatterQ({
      id: 'ba-5-4',
      prompt: 'Jika 25% dari 80 siswa menyukai Matematika, tangkap jumlah siswanya!',
      hint: '25% sama dengan seperempat (1/4).',
      explanation: '1/4 × 80 = 20 siswa.',
      target: '20',
      distractors: ['15', '25', '30', '40', '16'],
      visualType: 'number-token',
    }),
    makeScatterQ({
      id: 'ba-5-5',
      prompt: 'Tangkap nilai X jika 3 × X + 7 = 34!',
      hint: 'Kurangi 34 dengan 7 dulu, lalu bagi 3.',
      explanation: '3 × X = 34 - 7 = 27, sehingga X = 27 ÷ 3 = 9.',
      target: '9',
      distractors: ['7', '8', '10', '11', '12'],
      visualType: 'number-token',
    }),
    makeScatterQ({
      id: 'ba-5-6',
      prompt: 'Jepit hasil dari 15% dari 200!',
      hint: '10% dari 200 adalah 20, dan 5% adalah 10.',
      explanation: '15/100 × 200 = 15 × 2 = 30.',
      target: '30',
      distractors: ['15', '20', '25', '35', '40'],
      visualType: 'number-token',
    }),
    makeScatterQ({
      id: 'ba-5-7',
      prompt: 'Keliling persegi adalah 52 cm. Tangkap luas persegi tersebut (dalam cm²)!',
      hint: 'Cari panjang sisi dulu: 52 ÷ 4 = 13 cm.',
      explanation: 'Sisi = 52 ÷ 4 = 13 cm. Luas = 13 × 13 = 169 cm².',
      target: '169',
      distractors: ['144', '156', '196', '104', '208'],
      visualType: 'number-token',
    }),
    makeScatterQ({
      id: 'ba-5-8',
      prompt: 'Tangkap FPB dari 24 dan 36!',
      hint: 'Cari pembagi terbesar yang sama untuk 24 dan 36.',
      explanation: '24 = 12 × 2 dan 36 = 12 × 3, jadi FPB-nya 12.',
      target: '12',
      distractors: ['6', '8', '18', '24', '4'],
      visualType: 'number-token',
    }),
    makeScatterQ({
      id: 'ba-5-9',
      prompt: 'Rata-rata dari bilangan 14, 18, 20, dan 28 adalah...',
      hint: 'Jumlahkan keempat bilangan lalu bagi 4.',
      explanation: '(14 + 18 + 20 + 28) ÷ 4 = 80 ÷ 4 = 20.',
      target: '20',
      distractors: ['18', '19', '21', '22', '24'],
      visualType: 'number-token',
    }),
    makeScatterQ({
      id: 'ba-5-10',
      prompt: 'Jika 4 kotak sama berat memiliki massa total 72 kg, massa 3 kotak adalah ... kg!',
      hint: 'Cari massa 1 kotak terlebih dulu.',
      explanation: '1 kotak = 72 ÷ 4 = 18 kg. 3 kotak = 3 × 18 = 54 kg.',
      target: '54',
      distractors: ['18', '36', '48', '60', '56'],
      visualType: 'number-token',
    }),
    makeScatterQ({
      id: 'ba-5-11',
      prompt: 'Jepit bilangan yang tepat sesuai 3 petunjuk berikut!',
      hint: 'KPK dari 3 dan 7 adalah 21, kelipatannya 42.',
      explanation: '42 berada di antara 40 dan 50, genap, dan habis dibagi 3 maupun 7.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Aku bilangan genap antara 40 dan 50.',
          'Aku habis dibagi 3 dan habis dibagi 7.',
          'Setengah dari nilaiku adalah 21.',
        ],
      },
      target: '42',
      distractors: ['44', '46', '48', '40', '49'],
      visualType: 'number-token',
    }),
    makeScatterQ({
      id: 'ba-5-12',
      prompt: 'Tangkap hasil dari √100 + √64 - √9!',
      hint: '10 + 8 - 3.',
      explanation: '√100 = 10, √64 = 8, √9 = 3. Jadi 10 + 8 - 3 = 15.',
      target: '15',
      distractors: ['12', '18', '21', '14', '16'],
      visualType: 'number-token',
    }),
  ],
};

const AYO_BERHITUNG: QBankByLevel = {
  1: (
    [
      { n: 3, obj: 'apple', w: ['2', '4', '5'] },
      { n: 5, obj: 'banana', w: ['4', '6', '7'] },
      { n: 4, obj: 'duck', w: ['3', '5', '6'] },
      { n: 6, obj: 'star', w: ['5', '7', '8'] },
      { n: 2, obj: 'car', w: ['1', '3', '4'] },
      { n: 7, obj: 'orange', w: ['6', '8', '9'] },
      { n: 8, obj: 'ball', w: ['7', '9', '10'] },
      { n: 9, obj: 'leaf', w: ['7', '8', '10'] },
      { n: 10, obj: 'book', w: ['8', '9', '6'] },
      { n: 5, obj: 'car', w: ['3', '4', '6'] },
      { n: 6, obj: 'duck', w: ['4', '5', '7'] },
      { n: 8, obj: 'banana', w: ['6', '7', '9'] },
    ] as Array<{ n: number; obj: CountableObjectKey; w: string[] }>
  ).map((item, idx) =>
    makeSelectQ({
      id: `ab-1-${idx + 1}`,
      prompt: `Hitung dengan cermat, ada berapa ${OBJECT_LABEL[item.obj]} semuanya?`,
      hint: `Hitung pelan-pelan setiap gambar ${OBJECT_LABEL[item.obj]}.`,
      explanation: `Jumlah seluruh ${OBJECT_LABEL[item.obj]} adalah ${item.n}.`,
      visualAid: { kind: 'count-apples', objectKey: item.obj, totalCount: item.n },
      options: buildTextOptions(String(item.n), item.w, 'number-token'),
    })
  ),
  2: (
    [
      { l: 5, r: 4, lo: 'apple', ro: 'orange', ask: 'total', ans: '9', w: ['8', '10', '7'] },
      { l: 6, r: 5, lo: 'banana', ro: 'star', ask: 'total', ans: '11', w: ['10', '12', '9'] },
      { l: 7, r: 3, lo: 'duck', ro: 'ball', ask: 'more', ans: 'Kelompok A (7)', w: ['Kelompok B (3)', 'Sama banyak', 'Tidak ada'] },
      { l: 4, r: 8, lo: 'book', ro: 'car', ask: 'more', ans: 'Kelompok B (8)', w: ['Kelompok A (4)', 'Sama banyak', 'Selisih 2'] },
      { l: 8, r: 5, lo: 'leaf', ro: 'apple', ask: 'diff', ans: '3', w: ['2', '4', '13'] },
      { l: 9, r: 4, lo: 'star', ro: 'duck', ask: 'diff', ans: '5', w: ['4', '6', '13'] },
      { l: 6, r: 7, lo: 'ball', ro: 'orange', ask: 'total', ans: '13', w: ['12', '14', '11'] },
      { l: 8, r: 7, lo: 'car', ro: 'book', ask: 'total', ans: '15', w: ['14', '16', '13'] },
      { l: 7, r: 7, lo: 'apple', ro: 'banana', ask: 'more', ans: 'Sama banyak (7)', w: ['Kelompok A lebih banyak', 'Kelompok B lebih banyak', 'Selisih 1'] },
      { l: 9, r: 6, lo: 'orange', ro: 'leaf', ask: 'diff', ans: '3', w: ['2', '4', '15'] },
      { l: 4, r: 9, lo: 'duck', ro: 'star', ask: 'total', ans: '13', w: ['12', '14', '11'] },
      { l: 5, r: 7, lo: 'book', ro: 'ball', ask: 'total', ans: '12', w: ['11', '13', '10'] },
    ] as Array<{
      l: number;
      r: number;
      lo: CountableObjectKey;
      ro: CountableObjectKey;
      ask: 'total' | 'more' | 'diff';
      ans: string;
      w: string[];
    }>
  ).map((item, idx) => {
    const ln = OBJECT_LABEL[item.lo];
    const rn = OBJECT_LABEL[item.ro];
    const prompt =
      item.ask === 'total'
        ? `Berapa jumlah seluruh ${ln} dan ${rn} jika digabungkan?`
        : item.ask === 'more'
          ? `Manakah yang jumlahnya lebih banyak: ${ln} atau ${rn}?`
          : `Berapa selisih banyaknya ${ln} (${item.l}) dan ${rn} (${item.r})?`;
    const exp =
      item.ask === 'total'
        ? `${item.l} ${ln} + ${item.r} ${rn} = ${item.l + item.r} benda.`
        : item.ask === 'more'
          ? `Kelompok A memiliki ${item.l} ${ln} dan Kelompok B memiliki ${item.r} ${rn}.`
          : `Selisihnya adalah ${item.l} - ${item.r} = ${item.l - item.r}.`;
    return makeSelectQ({
      id: `ab-2-${idx + 1}`,
      prompt,
      hint: `Hitung kedua kelompok terlebih dahulu (${item.l} dan ${item.r}).`,
      explanation: exp,
      visualAid: {
        kind: 'compare-groups',
        objectKey: item.lo,
        rightObjectKey: item.ro,
        leftCount: item.l,
        rightCount: item.r,
        leftLabel: `Kelompok A (${item.l} ${ln})`,
        rightLabel: `Kelompok B (${item.r} ${rn})`,
      },
      options: buildTextOptions(item.ans, item.w),
    });
  }),
  3: [
    { g: 4, s: 2, w: ['6', '10', '12'] },
    { g: 3, s: 3, w: ['6', '12', '15'] },
    { g: 4, s: 3, w: ['9', '15', '16'] },
    { g: 5, s: 2, w: ['8', '12', '15'] },
    { g: 3, s: 4, w: ['8', '14', '16'] },
    { g: 4, s: 4, w: ['12', '14', '20'] },
    { g: 5, s: 3, w: ['12', '18', '20'] },
    { g: 3, s: 5, w: ['10', '12', '20'] },
    { g: 4, s: 5, w: ['15', '24', '25'] },
    { g: 5, s: 4, w: ['16', '24', '25'] },
    { g: 6, s: 2, w: ['10', '14', '16'] },
    { g: 5, s: 5, w: ['20', '24', '30'] },
  ].map((item, idx) =>
    makeSelectQ({
      id: `ab-3-${idx + 1}`,
      prompt: `Hitung berhitung lompat! Ada ${item.g} kelompok, tiap kelompok berisi ${item.s} koin. Totalnya ada...`,
      hint: `Hitung loncat ${item.s} sebanyak ${item.g} kali.`,
      explanation: `${item.g} kelompok × ${item.s} koin = ${item.g * item.s} koin.`,
      visualAid: { kind: 'multiplication-groups', groups: item.g, groupSize: item.s },
      options: buildTextOptions(String(item.g * item.s), item.w, 'number-token'),
    })
  ),
  4: [
    { p: 'Di rak perpustakaan ada 24 buku cerita dan 18 buku sains. Berapa jumlah buku di rak itu?', ans: '42 buku', w: ['32 buku', '40 buku', '44 buku'], exp: '24 + 18 = 42 buku.' },
    { p: 'Pak Ali memanen 50 buah jeruk, lalu 16 jeruk dibagikan kepada tetangga. Sisa jeruk Pak Ali adalah...', ans: '34 jeruk', w: ['36 jeruk', '44 jeruk', '66 jeruk'], exp: '50 - 16 = 34 jeruk.' },
    { p: 'Di kelas terdapat 6 baris kursi. Setiap baris berisi 5 kursi. Banyak kursi seluruhnya adalah...', ans: '30 kursi', w: ['11 kursi', '25 kursi', '35 kursi'], exp: '6 × 5 = 30 kursi.' },
    { p: 'Sebuah bus membawa 36 penumpang. Di halte pertama turun 9 orang dan naik 7 orang. Berapa penumpang sekarang?', ans: '34 orang', w: ['32 orang', '38 orang', '40 orang'], exp: '36 - 9 + 7 = 27 + 7 = 34 orang.' },
    { p: 'Ibu menyiapkan 45 kue donat untuk 5 piring sama banyak. Setiap piring berisi...', ans: '9 donat', w: ['8 donat', '10 donat', '7 donat'], exp: '45 ÷ 5 = 9 donat.' },
    { p: 'Panjang pita Mira 65 cm, sedangkan pita Lani 48 cm. Berapa cm selisih panjang pita keduanya?', ans: '17 cm', w: ['13 cm', '23 cm', '27 cm'], exp: '65 - 48 = 17 cm.' },
    { p: 'Setiap hari Andi minum 8 gelas air putih. Dalam 7 hari berapa gelas air yang diminum Andi?', ans: '56 gelas', w: ['48 gelas', '54 gelas', '64 gelas'], exp: '8 × 7 = 56 gelas.' },
    { p: 'Di kebun ada 28 ayam dan 15 bebek. Berapa banyak seluruh unggas di kebun?', ans: '43 unggas', w: ['33 unggas', '41 unggas', '45 unggas'], exp: '28 + 15 = 43 unggas.' },
    { p: 'Kakak punya 60 stiker. Ia memberi 18 stiker kepada adik dan 12 stiker kepada teman. Sisa stiker kakak?', ans: '30 stiker', w: ['28 stiker', '32 stiker', '42 stiker'], exp: '60 - 18 - 12 = 30 stiker.' },
    { p: 'Ada 4 kantong kelereng. Tiga kantong berisi 10 butir dan satu kantong berisi 6 butir. Jumlah seluruhnya?', ans: '36 butir', w: ['30 butir', '40 butir', '26 butir'], exp: '(3 × 10) + 6 = 30 + 6 = 36 butir.' },
    { p: 'Harga satu buku tulis Rp4.000. Jika Edo membeli 6 buku tulis, berapa yang harus dibayar?', ans: 'Rp24.000', w: ['Rp20.000', 'Rp28.000', 'Rp18.000'], exp: '6 × Rp4.000 = Rp24.000.' },
    { p: 'Di kolam ada 32 ikan mas, lalu ditambah 19 ikan koi. Berapa jumlah ikan seluruhnya?', ans: '51 ikan', w: ['41 ikan', '50 ikan', '49 ikan'], exp: '32 + 19 = 51 ikan.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `ab-4-${idx + 1}`,
      prompt: item.p,
      hint: 'Catat angka pentingnya dan tentukan operasinya (+, -, ×, atau ÷).',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  5: [
    { p: 'Jumlah dua bilangan adalah 40, dan selisihnya adalah 8. Berapakah bilangan yang lebih BESAR?', ans: '24', w: ['16', '22', '26'], exp: '(40 + 8) ÷ 2 = 24, dan bilangan lainnya 16 (24 + 16 = 40, selisih 8).' },
    { p: 'Di sebuah tempat parkir terdapat 8 mobil (beroda 4) dan 5 sepeda motor (beroda 2). Hitung total seluruh roda kendaraan!', ans: '42 roda', w: ['32 roda', '36 roda', '40 roda'], exp: '(8 × 4) + (5 × 2) = 32 + 10 = 42 roda.' },
    { p: 'Sebuah toko menjual 3 kotak besar pulpen (isi 12 buah per kotak) dan 4 kotak kecil (isi 6 buah per kotak). Total pulpen terjual?', ans: '60 pulpen', w: ['48 pulpen', '54 pulpen', '64 pulpen'], exp: '(3 × 12) + (4 × 6) = 36 + 24 = 60 pulpen.' },
    { p: 'Usia Dika sekarang 9 tahun. Tiga tahun lagi usia ayah 4 kali usia Dika saat itu. Berapa usia ayah tiga tahun lagi?', ans: '48 tahun', w: ['36 tahun', '44 tahun', '52 tahun'], exp: 'Usia Dika 3 tahun lagi = 9 + 3 = 12 tahun. Usia ayah = 4 × 12 = 48 tahun.' },
    { p: 'Sebuah tangga memiliki 15 anak tangga. Rani berdiri tepat di anak tangga tengah-tengah. Di anak tangga nomor berapa Rani berdiri?', ans: 'Anak tangga ke-8', w: ['Anak tangga ke-7', 'Anak tangga ke-9', 'Anak tangga ke-6'], exp: 'Dari 1 sampai 15, posisi tengahnya adalah (1 + 15) ÷ 2 = anak tangga ke-8.' },
    { p: 'Sebanyak 72 buah apel dikemas menjadi 6 dus sama banyak. Jika 2 dus terjual, berapa sisa apel yang belum terjual?', ans: '48 apel', w: ['24 apel', '36 apel', '60 apel'], exp: 'Tiap dus = 72 ÷ 6 = 12 apel. Sisa 4 dus = 4 × 12 = 48 apel.' },
    { p: 'Panjang pita merah 2 meter dan pita biru 150 cm. Berapa cm total panjang kedua pita tersebut?', ans: '350 cm', w: ['152 cm', '250 cm', '300 cm'], exp: '2 meter = 200 cm, sehingga 200 + 150 = 350 cm.' },
    { p: 'Pada perlombaan lari, Tono menyalip pelari urutan ke-2 tepat sebelum garis finis. Di urutan ke berapa Tono sekarang?', ans: 'Urutan ke-2', w: ['Urutan ke-1', 'Urutan ke-3', 'Urutan ke-4'], exp: 'Jika menyalip pelari posisi ke-2, Tono menggantikan posisinya yaitu urutan ke-2!' },
    { p: 'Dalam keranjang ada 30 buah. Sebanyak 1/2 bagian adalah apel, 1/3 bagian adalah jeruk, dan sisanya pisang. Berapa banyak pisang?', ans: '5 pisang', w: ['10 pisang', '15 pisang', '6 pisang'], exp: 'Apel = 1/2 × 30 = 15, Jeruk = 1/3 × 30 = 10. Sisa pisang = 30 - 15 - 10 = 5.' },
    { p: 'Sebuah papan kayu sepanjang 180 cm dipotong menjadi beberapa bagian sama panjang masing-masing 30 cm. Ada berapa kali pemotongan yang dilakukan?', ans: '5 kali potong', w: ['6 kali potong', '4 kali potong', '7 kali potong'], exp: '180 ÷ 30 = 6 bagian kayu. Untuk mendapat 6 bagian cukup memotong 5 kali!' },
    { p: 'Jika A + A = 18 dan A + B = 23, berapakah nilai A × B?', ans: '126', w: ['90', '117', '144'], exp: 'A = 18 ÷ 2 = 9. B = 23 - 9 = 14. Maka A × B = 9 × 14 = 126.' },
    { p: 'Setiap 15 menit sebuah jam berdentang satu kali. Dari pukul 08.00 hingga pukul 10.00 (termasuk kedua ujungnya), berapa kali jam berdentang?', ans: '9 kali', w: ['8 kali', '7 kali', '10 kali'], exp: '2 jam = 120 menit -> 120 ÷ 15 = 8 selang + 1 di awal (08.00) = 9 kali.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `ab-5-${idx + 1}`,
      prompt: item.p,
      hint: 'Pecahkan soal langkah demi langkah dan cek logikanya kembali.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
};

const PENJUMLAHAN: QBankByLevel = {
  1: [
    { l: 2, r: 1, obj: 'apple' as CountableObjectKey, w: ['2', '4', '5'] },
    { l: 2, r: 2, obj: 'banana' as CountableObjectKey, w: ['3', '5', '6'] },
    { l: 3, r: 2, obj: 'orange' as CountableObjectKey, w: ['4', '6', '7'] },
    { l: 3, r: 3, obj: 'star' as CountableObjectKey, w: ['5', '7', '8'] },
    { l: 4, r: 2, obj: 'duck' as CountableObjectKey, w: ['5', '7', '8'] },
    { l: 4, r: 3, obj: 'ball' as CountableObjectKey, w: ['6', '8', '9'] },
    { l: 5, r: 2, obj: 'car' as CountableObjectKey, w: ['6', '8', '9'] },
    { l: 5, r: 3, obj: 'book' as CountableObjectKey, w: ['7', '9', '10'] },
    { l: 4, r: 4, obj: 'leaf' as CountableObjectKey, w: ['7', '9', '10'] },
    { l: 5, r: 4, obj: 'apple' as CountableObjectKey, w: ['8', '10', '7'] },
    { l: 6, r: 3, obj: 'star' as CountableObjectKey, w: ['8', '10', '7'] },
    { l: 5, r: 5, obj: 'orange' as CountableObjectKey, w: ['8', '9', '11'] },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pj-1-${idx + 1}`,
      prompt: `Berapa hasil penjumlahan ${item.l} + ${item.r}?`,
      hint: `Gabungkan seluruh gambar ${OBJECT_LABEL[item.obj]} di kiri dan di kanan.`,
      explanation: `${item.l} + ${item.r} = ${item.l + item.r}.`,
      visualAid: {
        kind: 'addition-apples',
        objectKey: item.obj,
        leftCount: item.l,
        rightCount: item.r,
      },
      options: buildTextOptions(String(item.l + item.r), item.w, 'number-token'),
    })
  ),
  2: [
    [8, 6], [9, 5], [7, 8], [11, 6], [12, 7], [13, 5],
    [14, 6], [15, 8], [16, 7], [18, 5], [17, 9], [19, 8],
  ].map(([a, b], idx) => {
    const sum = a + b;
    return makeSelectQ({
      id: `pj-2-${idx + 1}`,
      prompt: `Hitung penjumlahan berikut: ${a} + ${b} = ...`,
      hint: `Simpan angka ${a} di kepala, lalu hitung maju sebanyak ${b}.`,
      explanation: `${a} + ${b} = ${sum}.`,
      options: buildTextOptions(String(sum), [String(sum - 1), String(sum + 1), String(sum + 2)], 'number-token'),
    });
  }),
  3: [
    { p: '36 + 27 = ...', ans: '63', w: ['53', '62', '73'], exp: '36 + 27 = 63 (satuan 6+7=13, simpan 1 ke puluhan).' },
    { p: '48 + 35 = ...', ans: '83', w: ['73', '82', '93'], exp: '48 + 35 = 83.' },
    { p: '57 + 29 = ...', ans: '86', w: ['76', '85', '96'], exp: '57 + 29 = 86.' },
    { p: 'Lengkapi angka yang hilang: 24 + ... = 50', ans: '26', w: ['24', '36', '16'], exp: '50 - 24 = 26, sehingga 24 + 26 = 50.' },
    { p: 'Lengkapi angka yang hilang: ... + 38 = 75', ans: '37', w: ['47', '33', '27'], exp: '75 - 38 = 37.' },
    { p: '64 + 28 = ...', ans: '92', w: ['82', '91', '94'], exp: '64 + 28 = 92.' },
    { p: '45 + 47 = ...', ans: '92', w: ['82', '90', '94'], exp: '45 + 47 = 92.' },
    { p: 'Lengkapi angka yang hilang: 19 + ... = 61', ans: '42', w: ['32', '41', '52'], exp: '61 - 19 = 42.' },
    { p: '58 + 34 = ...', ans: '92', w: ['82', '93', '84'], exp: '58 + 34 = 92.' },
    { p: '39 + 46 = ...', ans: '85', w: ['75', '84', '95'], exp: '39 + 46 = 85.' },
    { p: 'Lengkapi angka yang hilang: ... + 29 = 84', ans: '55', w: ['65', '54', '45'], exp: '84 - 29 = 55.' },
    { p: '49 + 51 = ...', ans: '100', w: ['90', '99', '110'], exp: '49 + 51 = 100.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pj-3-${idx + 1}`,
      prompt: item.p,
      hint: 'Jumlahkan satuan dengan satuan, lalu puluhan dengan puluhan.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w, 'number-token'),
    })
  ),
  4: [
    { p: 'Toko buah memiliki 135 apel merah dan 148 apel hijau. Berapa jumlah semua apel di toko itu?', ans: '283 apel', w: ['273 apel', '281 apel', '383 apel'], exp: '135 + 148 = 283 apel.' },
    { p: 'Sekolah Nusantara memiliki 164 siswa laki-laki dan 159 siswa perempuan. Berapa total siswa seluruhnya?', ans: '323 siswa', w: ['313 siswa', '322 siswa', '223 siswa'], exp: '164 + 159 = 323 siswa.' },
    { p: 'Pada hari Sabtu museum dikunjungi 245 orang dan hari Minggu 375 orang. Total pengunjung dua hari tersebut?', ans: '620 orang', w: ['520 orang', '610 orang', '510 orang'], exp: '245 + 375 = 620 orang.' },
    { p: 'Di gudang ada 280 kg beras. Pagi ini datang kiriman baru sebanyak 165 kg. Jumlah beras sekarang adalah...', ans: '445 kg', w: ['345 kg', '435 kg', '455 kg'], exp: '280 + 165 = 445 kg.' },
    { p: 'Koko membaca 128 halaman buku kemarin dan 147 halaman hari ini. Berapa halaman yang sudah dibaca Koko?', ans: '275 halaman', w: ['265 halaman', '274 halaman', '375 halaman'], exp: '128 + 147 = 275 halaman.' },
    { p: 'Di perpustakaan terdapat 326 buku fiksi dan 284 buku pelajaran. Total buku keduanya adalah...', ans: '610 buku', w: ['510 buku', '600 buku', '620 buku'], exp: '326 + 284 = 610 buku.' },
    { p: 'Petani memetik 176 mangga pada pagi hari dan 158 mangga pada sore hari. Total hasil panennya adalah...', ans: '334 mangga', w: ['324 mangga', '234 mangga', '344 mangga'], exp: '176 + 158 = 334 mangga.' },
    { p: 'Jarak rumah Andi ke taman 450 meter, lalu ke sekolah 385 meter lagi. Total jarak yang ditempuh Andi?', ans: '835 meter', w: ['735 meter', '825 meter', '935 meter'], exp: '450 + 385 = 835 meter.' },
    { p: 'Desa Sukamaju menanam 275 bibit pohon di bulan Januari dan 345 bibit di bulan Februari. Total bibit pohon?', ans: '620 bibit', w: ['520 bibit', '610 bibit', '630 bibit'], exp: '275 + 345 = 620 bibit.' },
    { p: 'Budi mengumpulkan 189 tutup botol daur ulang dan Sinta 236 tutup botol. Total gabungan mereka?', ans: '425 buah', w: ['325 buah', '415 buah', '435 buah'], exp: '189 + 236 = 425 buah.' },
    { p: 'Kereta A mengangkut 348 penumpang dan Kereta B mengangkut 267 penumpang. Jumlah penumpang keduanya?', ans: '615 orang', w: ['515 orang', '605 orang', '625 orang'], exp: '348 + 267 = 615 orang.' },
    { p: 'Di acara bazar terkumpul sumbangan Rp450.000 di pagi hari dan Rp375.000 di siang hari. Total sumbangan?', ans: 'Rp825.000', w: ['Rp725.000', 'Rp815.000', 'Rp925.000'], exp: '450.000 + 375.000 = Rp825.000.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pj-4-${idx + 1}`,
      prompt: item.p,
      hint: 'Susun ratusan, puluhan, dan satuan sejajar lurus saat menjumlahkan.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  5: [
    { p: 'Hitung penjumlahan berantai dengan cepat: 27 + 48 + 73 + 52 = ...', ans: '200', w: ['180', '190', '210'], exp: 'Pasangkan yang genap puluhan: (27 + 73) + (48 + 52) = 100 + 100 = 200.' },
    { p: 'Jumlah 5 bilangan berurutan adalah 55. Berapakah bilangan yang paling TENGAH?', ans: '11', w: ['9', '10', '12'], exp: 'Bilangan tengah = 55 ÷ 5 = 11 (bilangannya: 9, 10, 11, 12, 13).' },
    { p: 'Hitung jumlah deret berikut: 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 10 = ...', ans: '55', w: ['45', '50', '60'], exp: '(1+10) + (2+9) + (3+8) + (4+7) + (5+6) = 5 × 11 = 55.' },
    { p: 'Hitung cepat: 199 + 298 + 303 = ...', ans: '800', w: ['790', '810', '700'], exp: '(200 - 1) + (300 - 2) + (300 + 3) = 800.' },
    { p: 'Jika A + B = 64 dan B + C = 86 serta A = 28, berapakah hasil A + B + C?', ans: '114', w: ['104', '122', '150'], exp: 'A = 28, maka B = 64 - 28 = 36, C = 86 - 36 = 50. Total 28 + 36 + 50 = 114.' },
    { p: 'Jumlah dua bilangan ganjil berurutan adalah 48. Bilangan yang lebih besar adalah...', ans: '25', w: ['23', '27', '29'], exp: '23 + 25 = 48, jadi bilangan yang lebih besar adalah 25.' },
    { p: 'Dalam 3 hari berturut-turut, kunjungan website naik 45 pengunjung tiap hari. Jika hari pertama 120 pengunjung, berapa total pengunjung selama 3 hari?', ans: '495 orang', w: ['360 orang', '450 orang', '510 orang'], exp: '120 + 165 + 210 = 495 orang.' },
    { p: 'Sebuah perpustakaan menambah koleksi: 145 buku sains, 238 buku cerita, dan 155 buku sejarah. Hitung total penambahan buku!', ans: '538 buku', w: ['528 buku', '438 buku', '548 buku'], exp: '(145 + 155) + 238 = 300 + 238 = 538 buku.' },
    { p: 'Jumlah ketiga sudut pada setiap segitiga adalah 180°. Jika dua sudutnya 55° dan 65°, berapa besar sudut ketiga?', ans: '60°', w: ['50°', '70°', '45°'], exp: '55 + 65 = 120°, sehingga sudut ketiga = 180 - 120 = 60°.' },
    { p: 'Berapakah hasil dari 125 + 375 + 250 + 250?', ans: '1.000', w: ['900', '950', '1.100'], exp: '(125 + 375) + (250 + 250) = 500 + 500 = 1.000.' },
    { p: 'Bilangan P lebih besar 19 dari Q. Jika Q = 86, berapakah hasil P + Q?', ans: '191', w: ['172', '181', '195'], exp: 'P = 86 + 19 = 105. Jadi P + Q = 105 + 86 = 191.' },
    { p: 'Hitung jumlah semua bilangan genap dari 2 sampai 14: 2 + 4 + 6 + 8 + 10 + 12 + 14!', ans: '56', w: ['48', '52', '64'], exp: '(2+14) + (4+12) + (6+10) + 8 = 16 + 16 + 16 + 8 = 56.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pj-5-${idx + 1}`,
      prompt: item.p,
      hint: 'Kelompokkan pasangan bilangan yang mudah membentuk puluhan atau ratusan!',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
};

const PENGURANGAN: QBankByLevel = {
  1: [
    { l: 4, r: 1, obj: 'apple' as CountableObjectKey, w: ['2', '4', '5'] },
    { l: 5, r: 2, obj: 'banana' as CountableObjectKey, w: ['2', '4', '7'] },
    { l: 6, r: 2, obj: 'orange' as CountableObjectKey, w: ['3', '5', '8'] },
    { l: 6, r: 3, obj: 'star' as CountableObjectKey, w: ['2', '4', '5'] },
    { l: 7, r: 2, obj: 'duck' as CountableObjectKey, w: ['4', '6', '9'] },
    { l: 7, r: 3, obj: 'ball' as CountableObjectKey, w: ['3', '5', '6'] },
    { l: 8, r: 3, obj: 'car' as CountableObjectKey, w: ['4', '6', '7'] },
    { l: 8, r: 4, obj: 'book' as CountableObjectKey, w: ['3', '5', '6'] },
    { l: 9, r: 3, obj: 'leaf' as CountableObjectKey, w: ['5', '7', '8'] },
    { l: 9, r: 4, obj: 'apple' as CountableObjectKey, w: ['4', '6', '7'] },
    { l: 10, r: 3, obj: 'star' as CountableObjectKey, w: ['6', '8', '9'] },
    { l: 10, r: 4, obj: 'duck' as CountableObjectKey, w: ['5', '7', '8'] },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pg-1-${idx + 1}`,
      prompt: `Dari ${item.l} ${OBJECT_LABEL[item.obj]}, sebanyak ${item.r} dicoret. Berapa sisanya?`,
      hint: `Hitung hanya ${OBJECT_LABEL[item.obj]} yang TIDAK bertanda silang.`,
      explanation: `${item.l} - ${item.r} = ${item.l - item.r}.`,
      visualAid: {
        kind: 'subtraction-apples',
        objectKey: item.obj,
        leftCount: item.l,
        rightCount: item.r,
      },
      options: buildTextOptions(String(item.l - item.r), item.w, 'number-token'),
    })
  ),
  2: [
    [14, 5], [16, 7], [18, 9], [19, 6], [20, 8], [21, 5],
    [22, 7], [24, 9], [25, 6], [23, 8], [17, 9], [25, 11],
  ].map(([a, b], idx) => {
    const res = a - b;
    return makeSelectQ({
      id: `pg-2-${idx + 1}`,
      prompt: `Hitung pengurangan berikut: ${a} - ${b} = ...`,
      hint: `Hitung mundur sebanyak ${b} langkah dari ${a}.`,
      explanation: `${a} - ${b} = ${res}.`,
      options: buildTextOptions(String(res), [String(res - 1), String(res + 1), String(res + 2)], 'number-token'),
    });
  }),
  3: [
    { p: '64 - 27 = ...', ans: '37', w: ['47', '33', '43'], exp: '64 - 27 = 37.' },
    { p: '72 - 38 = ...', ans: '34', w: ['44', '36', '46'], exp: '72 - 38 = 34.' },
    { p: '81 - 45 = ...', ans: '36', w: ['46', '34', '44'], exp: '81 - 45 = 36.' },
    { p: '90 - 36 = ...', ans: '54', w: ['64', '56', '44'], exp: '90 - 36 = 54.' },
    { p: 'Lengkapi angka yang hilang: 53 - ... = 28', ans: '25', w: ['35', '23', '15'], exp: '53 - 28 = 25.' },
    { p: 'Lengkapi angka yang hilang: ... - 19 = 46', ans: '65', w: ['27', '55', '75'], exp: '46 + 19 = 65, sehingga 65 - 19 = 46.' },
    { p: '75 - 49 = ...', ans: '26', w: ['36', '24', '34'], exp: '75 - 49 = 26.' },
    { p: '83 - 29 = ...', ans: '54', w: ['64', '56', '44'], exp: '83 - 29 = 54.' },
    { p: '100 - 47 = ...', ans: '53', w: ['63', '57', '43'], exp: '100 - 47 = 53.' },
    { p: 'Lengkapi angka yang hilang: 70 - ... = 34', ans: '36', w: ['46', '34', '26'], exp: '70 - 34 = 36.' },
    { p: '92 - 58 = ...', ans: '34', w: ['44', '36', '46'], exp: '92 - 58 = 34.' },
    { p: '61 - 24 = ...', ans: '37', w: ['47', '33', '43'], exp: '61 - 24 = 37.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pg-3-${idx + 1}`,
      prompt: item.p,
      hint: 'Jika satuan atas lebih kecil, pinjam 1 puluhan (10) dari angka di sebelahnya.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w, 'number-token'),
    })
  ),
  4: [
    { p: 'Ibu memiliki 250 gram gula, lalu dipakai membuat kue sebanyak 125 gram. Sisa gula ibu adalah...', ans: '125 gram', w: ['135 gram', '115 gram', '175 gram'], exp: '250 - 125 = 125 gram.' },
    { p: 'Dalam lomba lari jarak 400 meter, Edo sudah menempuh 265 meter. Berapa meter lagi jarak ke garis finis?', ans: '135 meter', w: ['145 meter', '235 meter', '165 meter'], exp: '400 - 265 = 135 meter.' },
    { p: 'Jumlah penduduk Desa Mawar 520 orang dan Desa Melati 385 orang. Berapa selisih penduduk kedua desa?', ans: '135 orang', w: ['145 orang', '235 orang', '165 orang'], exp: '520 - 385 = 135 orang.' },
    { p: 'Panitia mencetak 350 tiket acara, dan sudah terjual 278 tiket. Berapa tiket yang tersisa?', ans: '72 tiket', w: ['82 tiket', '62 tiket', '172 tiket'], exp: '350 - 278 = 72 tiket.' },
    { p: 'Tinggi pohon mangga 320 cm dan pohon jambu 195 cm. Berapa cm selisih tinggi kedua pohon?', ans: '125 cm', w: ['135 cm', '225 cm', '115 cm'], exp: '320 - 195 = 125 cm.' },
    { p: 'Tono membawa uang Rp50.000 ke toko buku. Ia membeli buku seharga Rp32.500. Berapa uang kembaliannya?', ans: 'Rp17.500', w: ['Rp18.500', 'Rp27.500', 'Rp16.500'], exp: '50.000 - 32.500 = Rp17.500.' },
    { p: 'Sebuah buku memiliki 240 halaman. Sari sudah membaca 156 halaman. Berapa halaman yang belum dibaca?', ans: '84 halaman', w: ['94 halaman', '74 halaman', '184 halaman'], exp: '240 - 156 = 84 halaman.' },
    { p: 'Di penampungan air terdapat 450 liter air. Sebanyak 185 liter dipakai menyiram taman. Sisa air adalah...', ans: '265 liter', w: ['275 liter', '365 liter', '255 liter'], exp: '450 - 185 = 265 liter.' },
    { p: 'Keranjang buah awalnya berisi 312 jeruk, kemudian 147 jeruk dikirim ke pasar. Sisa jeruk adalah...', ans: '165 jeruk', w: ['175 jeruk', '265 jeruk', '155 jeruk'], exp: '312 - 147 = 165 jeruk.' },
    { p: 'Usia kakek 68 tahun dan usia cucunya 12 tahun. Berapa tahun selisih usia mereka?', ans: '56 tahun', w: ['54 tahun', '58 tahun', '46 tahun'], exp: '68 - 12 = 56 tahun.' },
    { p: 'Pak Budi memanen 415 kg jagung, lalu 269 kg dijual. Sisa jagung yang disimpan di lumbung?', ans: '146 kg', w: ['156 kg', '246 kg', '136 kg'], exp: '415 - 269 = 146 kg.' },
    { p: 'Sebuah tangki bensin penuh berisi 60 liter. Setelah perjalanan, tersisa 23 liter. Berapa liter bensin yang terpakai?', ans: '37 liter', w: ['47 liter', '33 liter', '43 liter'], exp: '60 - 23 = 37 liter.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pg-4-${idx + 1}`,
      prompt: item.p,
      hint: 'Kurangkan bilangan besar dengan bilangan pengurangnya secara teliti.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  5: [
    { p: 'Sebuah toko memiliki 350 kue. Pagi hari terjual 128 kue dan siang hari terjual lagi 94 kue. Berapa sisa kue di sore hari?', ans: '128 kue', w: ['118 kue', '138 kue', '222 kue'], exp: '350 - (128 + 94) = 350 - 222 = 128 kue.' },
    { p: 'Rina memiliki uang Rp100.000. Ia membeli tas Rp58.000 dan kotak pensil Rp24.500. Berapa sisa uang Rina?', ans: 'Rp17.500', w: ['Rp18.500', 'Rp27.500', 'Rp16.500'], exp: '100.000 - (58.000 + 24.500) = 100.000 - 82.500 = Rp17.500.' },
    { p: 'Jika 500 - P = 186, berapakah hasil dari P - 14?', ans: '300', w: ['314', '286', '328'], exp: 'P = 500 - 186 = 314. Maka P - 14 = 314 - 14 = 300.' },
    { p: 'Hitung cepat: 1.000 - 399 - 201 = ...', ans: '400', w: ['398', '402', '500'], exp: '399 + 201 = 600, maka 1.000 - 600 = 400.' },
    { p: 'Dalam suatu ujian dengan 40 soal, 36 dijawab oleh Budi, tetapi 5 di antaranya salah. Berapa banyak soal yang TIDAK dijawab maupun salah?', ans: '9 soal', w: ['4 soal', '5 soal', '31 soal'], exp: 'Tidak dijawab = 40 - 36 = 4 soal. Salah = 5 soal. Total tidak benar = 4 + 5 = 9 soal.' },
    { p: 'Besar suhu awal 24°C. Setelah dimasukkan ke lemari pendingin suhunya turun 29°C. Suhu sekarang menjadi...', ans: '-5°C', w: ['5°C', '-4°C', '-6°C'], exp: '24 - 29 = -5°C.' },
    { p: 'Sebuah botol berisi 750 ml air. Budi menuang 225 ml ke gelas pertama dan 195 ml ke gelas kedua. Sisa air di botol?', ans: '330 ml', w: ['320 ml', '340 ml', '420 ml'], exp: '750 - (225 + 195) = 750 - 420 = 330 ml.' },
    { p: 'Selisih dua bilangan adalah 27. Jika bilangan yang lebih kecil adalah 68, berapakah bilangan yang lebih besar?', ans: '95', w: ['41', '85', '105'], exp: 'Bilangan besar - 68 = 27, sehingga bilangan besar = 68 + 27 = 95.' },
    { p: 'Pak Hasan punya 480 kg padi. Ia menjual 195 kg, lalu memanen lagi 115 kg. Berapa kg padi Pak Hasan sekarang?', ans: '400 kg', w: ['285 kg', '390 kg', '410 kg'], exp: '480 - 195 + 115 = 285 + 115 = 400 kg.' },
    { p: 'Hitung hasil pengurangan beruntun: 850 - 275 - 125 = ...', ans: '450', w: ['400', '550', '425'], exp: '275 + 125 = 400, sehingga 850 - 400 = 450.' },
    { p: 'Dari bilangan 1.000, jika dikurangi oleh kelipatan 25 terbesar di bawah 100 (yaitu 75), hasilnya dibagi 5. Berapa hasilnya?', ans: '185', w: ['175', '195', '180'], exp: '(1.000 - 75) ÷ 5 = 925 ÷ 5 = 185.' },
    { p: 'Seorang pendaki berada di ketinggian 1.450 meter. Ia turun sejauh 580 meter lalu berhenti. Jika puncak ada di 2.000 m, seberapa jauh ia masih berada di bawah puncak?', ans: '1.130 meter', w: ['870 meter', '1.030 meter', '1.230 meter'], exp: 'Posisi sekarang = 1.450 - 580 = 870 m. Jarak ke puncak = 2.000 - 870 = 1.130 m.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pg-5-${idx + 1}`,
      prompt: item.p,
      hint: 'Gabungkan pengurangan bertahap atau hitung dulu jumlah yang dikurangi.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
};

const PERKALIAN: QBankByLevel = {
  1: [
    { g: 2, s: 2, w: ['2', '5', '6'] },
    { g: 2, s: 3, w: ['5', '7', '8'] },
    { g: 3, s: 2, w: ['5', '7', '9'] },
    { g: 2, s: 4, w: ['6', '9', '10'] },
    { g: 3, s: 3, w: ['6', '8', '12'] },
    { g: 2, s: 5, w: ['7', '12', '15'] },
    { g: 3, s: 4, w: ['7', '10', '16'] },
    { g: 4, s: 2, w: ['6', '10', '12'] },
    { g: 4, s: 3, w: ['7', '14', '16'] },
    { g: 3, s: 5, w: ['8', '12', '20'] },
    { g: 4, s: 4, w: ['8', '12', '20'] },
    { g: 5, s: 2, w: ['7', '12', '15'] },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pk-1-${idx + 1}`,
      prompt: `Ada ${item.g} kotak, tiap kotak berisi ${item.s} koin. Jadi ${item.g} × ${item.s} = ...`,
      hint: `Jumlahkan ${item.s} sebanyak ${item.g} kali.`,
      explanation: `${item.g} × ${item.s} = ${item.g * item.s}.`,
      visualAid: { kind: 'multiplication-groups', groups: item.g, groupSize: item.s },
      options: buildTextOptions(String(item.g * item.s), item.w, 'number-token'),
    })
  ),
  2: [
    [2, 6], [2, 8], [3, 6], [3, 7], [3, 9], [4, 5],
    [4, 6], [4, 7], [5, 4], [5, 6], [5, 8], [5, 9],
  ].map(([a, b], idx) => {
    const p = a * b;
    return makeSelectQ({
      id: `pk-2-${idx + 1}`,
      prompt: `Berapa hasil perkalian ${a} × ${b}?`,
      hint: `Hitung lompat ${b} sebanyak ${a} kali.`,
      explanation: `${a} × ${b} = ${p}.`,
      options: buildTextOptions(String(p), [String(p - a), String(p + a), String(p + (a === 2 ? 4 : 2))], 'number-token'),
    });
  }),
  3: [
    { p: '6 × 6 = ...', ans: '36', w: ['30', '42', '32'], exp: '6 × 6 = 36.' },
    { p: '7 × 6 = ...', ans: '42', w: ['36', '48', '49'], exp: '7 × 6 = 42.' },
    { p: '7 × 8 = ...', ans: '56', w: ['48', '54', '64'], exp: '7 × 8 = 56.' },
    { p: '8 × 9 = ...', ans: '72', w: ['64', '81', '63'], exp: '8 × 9 = 72.' },
    { p: '9 × 9 = ...', ans: '81', w: ['72', '90', '79'], exp: '9 × 9 = 81.' },
    { p: 'Lengkapi angka yang hilang: ... × 7 = 49', ans: '7', w: ['6', '8', '9'], exp: '7 × 7 = 49.' },
    { p: 'Lengkapi angka yang hilang: 8 × ... = 48', ans: '6', w: ['5', '7', '8'], exp: '8 × 6 = 48.' },
    { p: '6 × 9 = ...', ans: '54', w: ['48', '56', '63'], exp: '6 × 9 = 54.' },
    { p: 'Lengkapi angka yang hilang: ... × 9 = 63', ans: '7', w: ['6', '8', '9'], exp: '7 × 9 = 63.' },
    { p: '7 × 7 = ...', ans: '49', w: ['42', '56', '47'], exp: '7 × 7 = 49.' },
    { p: '9 × 5 = ...', ans: '45', w: ['40', '50', '35'], exp: '9 × 5 = 45.' },
    { p: '8 × 4 = ...', ans: '32', w: ['28', '36', '24'], exp: '8 × 4 = 32.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pk-3-${idx + 1}`,
      prompt: item.p,
      hint: 'Ingat tabel perkalian atau gunakan penjumlahan berulang.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w, 'number-token'),
    })
  ),
  4: [
    { p: 'Ada 8 mobil mainan berbaris rapi. Jika setiap mobil memiliki 4 roda, berapa total rodanya?', ans: '32 roda', w: ['24 roda', '28 roda', '36 roda'], exp: '8 × 4 = 32 roda.' },
    { p: 'Ibu membeli 6 pak pensil. Tiap pak berisi 12 pensil. Berapa jumlah pensil seluruhnya?', ans: '72 pensil', w: ['60 pensil', '66 pensil', '84 pensil'], exp: '6 × 12 = 72 pensil.' },
    { p: 'Dalam 1 hari ada 24 jam. Berapa jam dalam 3 hari?', ans: '72 jam', w: ['48 jam', '64 jam', '96 jam'], exp: '3 × 24 = 72 jam.' },
    { p: 'Seorang pelari berlatih 9 putaran lapangan setiap hari. Dalam 1 minggu (7 hari), berapa total putarannya?', ans: '63 putaran', w: ['54 putaran', '56 putaran', '72 putaran'], exp: '9 × 7 = 63 putaran.' },
    { p: 'Di aula ada 9 baris kursi. Setiap baris terisi 11 kursi. Berapa seluruh kursi di aula?', ans: '99 kursi', w: ['88 kursi', '90 kursi', '108 kursi'], exp: '9 × 11 = 99 kursi.' },
    { p: 'Harga 1 tiket taman bermain Rp15.000. Jika membeli 4 tiket, total yang harus dibayar?', ans: 'Rp60.000', w: ['Rp45.000', 'Rp50.000', 'Rp75.000'], exp: '4 × Rp15.000 = Rp60.000.' },
    { p: 'Sebuah gedung memiliki 7 lantai dan setiap lantai punya 8 jendela depan. Berapa banyak jendela depan gedung itu?', ans: '56 jendela', w: ['48 jendela', '54 jendela', '64 jendela'], exp: '7 × 8 = 56 jendela.' },
    { p: 'Koko menyusun 5 rak buku, setiap rak memuat 14 buku cerita. Jumlah seluruh buku adalah...', ans: '70 buku', w: ['60 buku', '65 buku', '75 buku'], exp: '5 × 14 = 70 buku.' },
    { p: 'Setiap kantong berisi 15 butir kelereng. Jika ada 6 kantong, total kelerengnya adalah...', ans: '90 butir', w: ['75 butir', '80 butir', '105 butir'], exp: '6 × 15 = 90 butir.' },
    { p: 'Ada 4 tim pramuka. Tiap tim beranggotakan 13 siswa. Berapa seluruh anggota pramuka?', ans: '52 siswa', w: ['42 siswa', '48 siswa', '56 siswa'], exp: '4 × 13 = 52 siswa.' },
    { p: 'Seekor kelinci melompat sejauh 80 cm setiap kali lompat. Berapa cm jarak tempuh dalam 5 kali lompatan?', ans: '400 cm', w: ['350 cm', '450 cm', '500 cm'], exp: '5 × 80 = 400 cm.' },
    { p: 'Satu kotak berisi 25 buah stiker. Jika Edo memiliki 4 kotak, berapa banyak stiker Edo?', ans: '100 stiker', w: ['75 stiker', '80 stiker', '125 stiker'], exp: '4 × 25 = 100 stiker.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pk-4-${idx + 1}`,
      prompt: item.p,
      hint: 'Kalikan jumlah kelompok dengan isi tiap kelompoknya.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  5: [
    { p: 'Hitung cepat perkalian berikut: 24 × 15 = ...', ans: '360', w: ['240', '320', '380'], exp: '24 × 15 = (24 × 10) + (24 × 5) = 240 + 120 = 360.' },
    { p: 'Hitung perkalian tiga bilangan: 25 × 7 × 4 = ...', ans: '700', w: ['600', '750', '800'], exp: 'Kalikan 25 × 4 = 100 lebih dulu, lalu 100 × 7 = 700.' },
    { p: 'Hasil dari 16 × 18 adalah...', ans: '288', w: ['268', '278', '298'], exp: '16 × 18 = (16 × 10) + (16 × 8) = 160 + 128 = 288.' },
    { p: 'Sebuah kebun memiliki 12 baris pohon jeruk, masing-masing 15 pohon. Jika tiap pohon berbuah 10 jeruk, total jeruk di kebun?', ans: '1.800 jeruk', w: ['1.200 jeruk', '1.500 jeruk', '2.000 jeruk'], exp: '12 × 15 = 180 pohon. Total jeruk = 180 × 10 = 1.800 jeruk.' },
    { p: 'Berapakah hasil dari 125 × 8?', ans: '1.000', w: ['800', '900', '1.200'], exp: '125 × 8 = 1.000 (sering dipakai untuk menyederhanakan perkalian).' },
    { p: 'Jika A × B = 48 dan A + B = 14 (dengan A > B), berapakah nilai A - B?', ans: '2', w: ['4', '6', '8'], exp: 'Dua bilangan yang hasil kalinya 48 dan jumlahnya 14 adalah 8 dan 6. Selisihnya 8 - 6 = 2.' },
    { p: 'Hitung dengan sifat distributif: (37 × 6) + (37 × 4) = ...', ans: '370', w: ['340', '360', '740'], exp: '37 × (6 + 4) = 37 × 10 = 370.' },
    { p: 'Dalam 1 menit jantung berdetak sekitar 75 kali. Berapa kali jantung berdetak dalam 12 menit?', ans: '900 kali', w: ['750 kali', '850 kali', '950 kali'], exp: '75 × 12 = (75 × 4) × 3 = 300 × 3 = 900 kali.' },
    { p: 'Luas tanah persegi panjang adalah 18 m × 14 m. Berapa meter persegi luasnya?', ans: '252 m²', w: ['232 m²', '242 m²', '262 m²'], exp: '18 × 14 = 252 m².' },
    { p: 'Hitung cepat: 50 × 19 × 2 = ...', ans: '1.900', w: ['950', '1.800', '2.000'], exp: '(50 × 2) × 19 = 100 × 19 = 1.900.' },
    { p: 'Jika 1 rim kertas berisi 500 lembar, berapa lembar dalam 7 rim?', ans: '3.500 lembar', w: ['3.000 lembar', '4.000 lembar', '3.250 lembar'], exp: '7 × 500 = 3.500 lembar.' },
    { p: 'Sebuah gedung parkir punya 4 lantai. Tiap lantai menampung 18 baris mobil, masing-masing 5 mobil. Kapasitas maksimal gedung itu?', ans: '360 mobil', w: ['280 mobil', '320 mobil', '400 mobil'], exp: '4 × 5 × 18 = 20 × 18 = 360 mobil.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pk-5-${idx + 1}`,
      prompt: item.p,
      hint: 'Gunakan pengelompokan bilangan yang menghasilkan 10, 100, atau 1.000 agar lebih mudah.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
};

const PEMBAGIAN: QBankByLevel = {
  1: [
    { tot: 4, g: 2, obj: 'apple' as CountableObjectKey, w: ['1', '3', '4'] },
    { tot: 6, g: 2, obj: 'banana' as CountableObjectKey, w: ['2', '4', '5'] },
    { tot: 6, g: 3, obj: 'orange' as CountableObjectKey, w: ['1', '3', '4'] },
    { tot: 8, g: 2, obj: 'star' as CountableObjectKey, w: ['2', '3', '5'] },
    { tot: 9, g: 3, obj: 'duck' as CountableObjectKey, w: ['2', '4', '5'] },
    { tot: 10, g: 2, obj: 'ball' as CountableObjectKey, w: ['4', '6', '3'] },
    { tot: 12, g: 3, obj: 'book' as CountableObjectKey, w: ['3', '5', '6'] },
    { tot: 8, g: 4, obj: 'car' as CountableObjectKey, w: ['1', '3', '4'] },
    { tot: 12, g: 4, obj: 'leaf' as CountableObjectKey, w: ['2', '4', '6'] },
    { tot: 10, g: 5, obj: 'apple' as CountableObjectKey, w: ['1', '3', '4'] },
    { tot: 12, g: 2, obj: 'star' as CountableObjectKey, w: ['4', '5', '7'] },
    { tot: 15, g: 3, obj: 'banana' as CountableObjectKey, w: ['3', '4', '6'] },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pb-1-${idx + 1}`,
      prompt: `Bagikan ${item.tot} ${OBJECT_LABEL[item.obj]} sama rata ke dalam ${item.g} keranjang. Tiap keranjang berisi...`,
      hint: `Cari angka yang jika dikali ${item.g} hasilnya ${item.tot}.`,
      explanation: `${item.tot} ÷ ${item.g} = ${item.tot / item.g} ${OBJECT_LABEL[item.obj]} per keranjang.`,
      visualAid: {
        kind: 'division-baskets',
        objectKey: item.obj,
        totalCount: item.tot,
        groups: item.g,
      },
      options: buildTextOptions(String(item.tot / item.g), item.w, 'number-token'),
    })
  ),
  2: [
    [16, 4], [18, 3], [20, 4], [20, 5], [24, 4], [25, 5],
    [14, 2], [18, 2], [21, 3], [24, 3], [30, 5], [35, 5],
  ].map(([tot, div], idx) => {
    const res = tot / div;
    return makeSelectQ({
      id: `pb-2-${idx + 1}`,
      prompt: `Hitung pembagian berikut: ${tot} ÷ ${div} = ...`,
      hint: `${div} dikali berapa yang hasilnya ${tot}?`,
      explanation: `${tot} ÷ ${div} = ${res}, karena ${div} × ${res} = ${tot}.`,
      options: buildTextOptions(String(res), [String(res - 1), String(res + 1), String(res + 2)], 'number-token'),
    });
  }),
  3: [
    { p: '42 ÷ 6 = ...', ans: '7', w: ['6', '8', '9'], exp: '42 ÷ 6 = 7 karena 6 × 7 = 42.' },
    { p: '56 ÷ 8 = ...', ans: '7', w: ['6', '8', '9'], exp: '56 ÷ 8 = 7.' },
    { p: '63 ÷ 7 = ...', ans: '9', w: ['7', '8', '6'], exp: '63 ÷ 7 = 9.' },
    { p: '72 ÷ 9 = ...', ans: '8', w: ['7', '9', '6'], exp: '72 ÷ 9 = 8.' },
    { p: 'Lengkapi angka yang hilang: 48 ÷ ... = 8', ans: '6', w: ['5', '7', '8'], exp: '48 ÷ 6 = 8.' },
    { p: 'Lengkapi angka yang hilang: ... ÷ 6 = 9', ans: '54', w: ['48', '56', '63'], exp: '9 × 6 = 54, jadi 54 ÷ 6 = 9.' },
    { p: '81 ÷ 9 = ...', ans: '9', w: ['7', '8', '10'], exp: '81 ÷ 9 = 9.' },
    { p: '64 ÷ 8 = ...', ans: '8', w: ['6', '7', '9'], exp: '64 ÷ 8 = 8.' },
    { p: 'Lengkapi angka yang hilang: 54 ÷ ... = 6', ans: '9', w: ['7', '8', '6'], exp: '54 ÷ 9 = 6.' },
    { p: '70 ÷ 7 = ...', ans: '10', w: ['7', '9', '11'], exp: '70 ÷ 7 = 10.' },
    { p: '96 ÷ 8 = ...', ans: '12', w: ['10', '11', '14'], exp: '96 ÷ 8 = 12.' },
    { p: '84 ÷ 7 = ...', ans: '12', w: ['10', '11', '13'], exp: '84 ÷ 7 = 12.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pb-3-${idx + 1}`,
      prompt: item.p,
      hint: 'Gunakan perkalian kebalikannya untuk mengecek jawabanmu!',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w, 'number-token'),
    })
  ),
  4: [
    { p: 'Ibu guru membagikan 72 pensil sama banyak kepada 9 kelompok siswa. Tiap kelompok mendapat...', ans: '8 pensil', w: ['7 pensil', '9 pensil', '6 pensil'], exp: '72 ÷ 9 = 8 pensil.' },
    { p: 'Sebanyak 84 kue dimasukkan ke dalam 7 kotak sama rata. Berapa kue di setiap kotak?', ans: '12 kue', w: ['10 kue', '11 kue', '14 kue'], exp: '84 ÷ 7 = 12 kue.' },
    { p: 'Ada 96 siswa yang akan naik perahu wisata. Satu perahu muat 8 siswa. Berapa perahu yang dibutuhkan?', ans: '12 perahu', w: ['10 perahu', '11 perahu', '14 perahu'], exp: '96 ÷ 8 = 12 perahu.' },
    { p: 'Ayah memiliki 105 kg beras yang dikemas ke dalam 5 karung sama berat. Berat tiap karung adalah...', ans: '21 kg', w: ['15 kg', '20 kg', '25 kg'], exp: '105 ÷ 5 = 21 kg.' },
    { p: 'Terdapat 108 buah jeruk yang disusun sama banyak dalam 9 keranjang. Berapa isi per keranjang?', ans: '12 jeruk', w: ['9 jeruk', '11 jeruk', '13 jeruk'], exp: '108 ÷ 9 = 12 jeruk.' },
    { p: 'Sari membaca buku setebal 120 halaman dalam waktu 6 hari dengan jumlah halaman sama tiap hari. Berapa halaman per hari?', ans: '20 halaman', w: ['15 halaman', '24 halaman', '30 halaman'], exp: '120 ÷ 6 = 20 halaman/hari.' },
    { p: 'Uang sebesar Rp75.000 dibagikan rata kepada 5 anak. Berapa rupiah yang diterima masing-masing anak?', ans: 'Rp15.000', w: ['Rp12.500', 'Rp20.000', 'Rp25.000'], exp: '75.000 ÷ 5 = Rp15.000.' },
    { p: 'Sebuah tali panjangnya 144 cm dipotong menjadi 6 bagian sama panjang. Panjang tiap potongan adalah...', ans: '24 cm', w: ['22 cm', '26 cm', '18 cm'], exp: '144 ÷ 6 = 24 cm.' },
    { p: 'Di acara tanam pohon, 136 bibit dibagikan sama rata ke 8 regu pelajar. Tiap regu menanam...', ans: '17 bibit', w: ['16 bibit', '18 bibit', '19 bibit'], exp: '136 ÷ 8 = 17 bibit.' },
    { p: 'Beni menempuh jarak 180 km dalam 3 jam dengan mobil berkecepatan tetap. Berapa km jarak per jam?', ans: '60 km', w: ['50 km', '70 km', '90 km'], exp: '180 ÷ 3 = 60 km/jam.' },
    { p: 'Sebanyak 112 buah donat dikemas ke kotak isi 8 buah. Berapa banyak kotak yang penuh?', ans: '14 kotak', w: ['12 kotak', '13 kotak', '16 kotak'], exp: '112 ÷ 8 = 14 kotak.' },
    { p: 'Taman sekolah memiliki 128 bunga yang ditanam rapi dalam 4 petak sama banyak. Tiap petak berisi...', ans: '32 bunga', w: ['28 bunga', '34 bunga', '36 bunga'], exp: '128 ÷ 4 = 32 bunga.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pb-4-${idx + 1}`,
      prompt: item.p,
      hint: 'Bagi jumlah keseluruhan secara merata dengan banyaknya wadah atau kelompok.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  5: [
    { p: 'Sebanyak 29 permen dibagikan sama rata ke 4 anak sebanyak mungkin. Berapa permen SISANYA yang tidak terbagi rata?', ans: '1 permen', w: ['2 permen', '3 permen', '0 permen'], exp: '29 ÷ 4 = 7 sisa 1 (karena 4 × 7 = 28, sisa 29 - 28 = 1).' },
    { p: 'Hitung hasil dari: (144 ÷ 12) + (96 ÷ 8) = ...', ans: '24', w: ['20', '22', '26'], exp: '144 ÷ 12 = 12 dan 96 ÷ 8 = 12, maka 12 + 12 = 24.' },
    { p: 'Sebuah bus pariwisata muat 32 penumpang. Jika 140 siswa akan berangkat wisata, berapa bus MINIMAL yang harus disewa?', ans: '5 bus', w: ['4 bus', '3 bus', '6 bus'], exp: '4 bus hanya muat 128 orang (kurang 12), jadi harus menyewa 5 bus agar semua ikut.' },
    { p: 'Jika P ÷ 15 = 12, berapakah hasil dari P ÷ 9?', ans: '20', w: ['15', '18', '24'], exp: 'P = 15 × 12 = 180. Maka 180 ÷ 9 = 20.' },
    { p: 'Ibu memiliki 250 kue. Sebanyak 34 kue disimpan, sisanya dibagi rata ke dalam 9 stoples. Isi tiap stoples?', ans: '24 kue', w: ['22 kue', '26 kue', '28 kue'], exp: '250 - 34 = 216 kue. Lalu 216 ÷ 9 = 24 kue per stoples.' },
    { p: 'Sebuah mesin mencetak 360 halaman dalam 6 menit. Berapa halaman yang dicetak mesin itu dalam 1 detik?', ans: '1 halaman', w: ['2 halaman', '3 halaman', '6 halaman'], exp: '6 menit = 360 detik. Jadi 360 halaman ÷ 360 detik = 1 halaman/detik.' },
    { p: 'Hitung pembagian bertingkat: 480 ÷ 8 ÷ 5 = ...', ans: '12', w: ['10', '15', '20'], exp: '480 ÷ 8 = 60, lalu 60 ÷ 5 = 12.' },
    { p: '55 buku akan dimasukkan ke kardus berkapasitas 8 buku. Berapa buku yang ada di kardus TERAKHIR (tidak penuh)?', ans: '7 buku', w: ['6 buku', '5 buku', '1 buku'], exp: '6 kardus penuh = 48 buku, sisanya 55 - 48 = 7 buku di kardus ketujuh.' },
    { p: 'Rata-rata berat 4 karung beras adalah 25 kg. Jika digabung 1 karung lagi berat rata-rata tetap 25 kg, berapakah berat karung ke-5?', ans: '25 kg', w: ['20 kg', '30 kg', '50 kg'], exp: 'Agar rata-rata tetap 25 kg, karung ke-5 harus tepat seberat 25 kg.' },
    { p: 'Hitung hasil dari 625 ÷ 25 = ...', ans: '25', w: ['15', '20', '35'], exp: '25 × 25 = 625, jadi 625 ÷ 25 = 25.' },
    { p: 'Jika 180 menit diubah ke jam adalah 3 jam, maka 450 menit setara dengan ... jam.', ans: '7,5 jam', w: ['6,5 jam', '7 jam', '8 jam'], exp: '450 ÷ 60 = 7 sisa 30 menit = 7,5 jam.' },
    { p: 'Sebanyak 420 botol air mineral dikemas dalam kardus berisi 24 botol dan sisa botol ditaruh terpisah. Ada berapa kardus penuh?', ans: '17 kardus', w: ['16 kardus', '18 kardus', '15 kardus'], exp: '17 × 24 = 408 botol (sisa 12 botol), sehingga terbentuk 17 kardus penuh.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pb-5-${idx + 1}`,
      prompt: item.p,
      hint: 'Perhatikan apakah soal menanyakan hasil bagi, sisa, atau pembulatan ke atas.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
};

const BANGUN_DATAR: QBankByLevel = {
  1: [
    { p: 'Pilih gambar bangun datar SEGITIGA!', c: 'triangle', w: ['square', 'circle', 'rectangle'], exp: 'Segitiga memiliki 3 sisi lurus.' },
    { p: 'Mana gambar bangun datar LINGKARAN?', c: 'circle', w: ['triangle', 'square', 'diamond'], exp: 'Lingkaran berbentuk bulat tanpa sudut.' },
    { p: 'Pilih gambar bangun datar PERSEGI!', c: 'square', w: ['rectangle', 'triangle', 'circle'], exp: 'Persegi memiliki 4 sisi yang sama panjang.' },
    { p: 'Mana gambar bangun datar PERSEGI PANJANG?', c: 'rectangle', w: ['square', 'diamond', 'triangle'], exp: 'Persegi panjang punya 2 pasang sisi berhadapan sama panjang.' },
    { p: 'Pilih gambar bangun datar BELAH KETUPAT!', c: 'diamond', w: ['square', 'triangle', 'circle'], exp: 'Belah ketupat memiliki 4 sisi sama panjang berbentuk miring seperti ketupat.' },
    { p: 'Bangun datar manakah yang TIDAK memiliki titik sudut?', c: 'circle', w: ['square', 'triangle', 'rectangle'], exp: 'Lingkaran tersusun dari garis lengkung tertutup tanpa sudut.' },
    { p: 'Bangun datar manakah yang hanya punya 3 sisi?', c: 'triangle', w: ['square', 'rectangle', 'diamond'], exp: 'Segitiga selalu mempunyai tepat 3 sisi.' },
    { p: 'Pilih bangun datar bersegi empat yang keempat sisinya tegak lurus dan SAMA PANJANG!', c: 'square', w: ['rectangle', 'triangle', 'circle'], exp: 'Persegi memiliki 4 sisi sama panjang dan 4 sudut siku-siku.' },
    { p: 'Pilih bangun yang bentuknya seperti layang miring simetris (ketupat)!', c: 'diamond', w: ['circle', 'rectangle', 'triangle'], exp: 'Itulah bentuk belah ketupat.' },
    { p: 'Mana bangun datar berbentuk bulat sempurna seperti koin?', c: 'circle', w: ['diamond', 'square', 'triangle'], exp: 'Koin dan roda berbentuk lingkaran.' },
    { p: 'Pilih bangun yang menyerupai pintu atau papan tulis memanjang!', c: 'rectangle', w: ['circle', 'triangle', 'diamond'], exp: 'Papan tulis umumnya berbentuk persegi panjang.' },
    { p: 'Pilih bangun yang bentuknya seperti atap tenda atau potongan pizza!', c: 'triangle', w: ['square', 'circle', 'rectangle'], exp: 'Atap tenda tampak depan berbentuk segitiga.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `bd-1-${idx + 1}`,
      prompt: item.p,
      hint: 'Amati bentuk sisi dan jumlah sudut masing-masing gambar.',
      explanation: item.exp,
      options: makeShape2DOptions(item.c, item.w),
    })
  ),
  2: [
    { p: 'Bentuk permukaan roda sepeda dan koin logam adalah...', ans: 'Lingkaran', w: ['Persegi', 'Segitiga', 'Belah ketupat'], exp: 'Roda dan koin berbentuk lingkaran agar dapat berputar rata.' },
    { p: 'Papan tulis di kelas dan pintu rumah umumnya berbentuk...', ans: 'Persegi panjang', w: ['Lingkaran', 'Segitiga', 'Trapesium'], exp: 'Papan tulis dan pintu memiliki dua sisi panjang dan dua sisi lebih pendek (persegi panjang).' },
    { p: 'Potongan pizza dan rambu peringatan jalan biasanya berbentuk...', ans: 'Segitiga', w: ['Lingkaran', 'Persegi', 'Persegi panjang'], exp: 'Potongan pizza dan banyak rambu peringatan berbentuk segitiga.' },
    { p: 'Ubin keramik lantai yang semua sisinya sama panjang berbentuk...', ans: 'Persegi', w: ['Segitiga', 'Lingkaran', 'Layang-layang'], exp: 'Ubin lantai simetris 4 sisi sama panjang berbentuk persegi.' },
    { p: 'Ketupat saat hari raya tampak depan berbentuk...', ans: 'Belah ketupat', w: ['Lingkaran', 'Segitiga', 'Persegi panjang'], exp: 'Sesuai namanya, ketupat berbentuk belah ketupat.' },
    { p: 'Permukaan jam dinding bulat dan piring makan berbentuk...', ans: 'Lingkaran', w: ['Persegi', 'Segitiga', 'Belah ketupat'], exp: 'Jam dinding bulat dan piring berbentuk lingkaran.' },
    { p: 'Halaman buku tulis dan layar televisi biasanya berbentuk...', ans: 'Persegi panjang', w: ['Lingkaran', 'Segitiga', 'Belah ketupat'], exp: 'Buku dan layar TV berbentuk persegi panjang.' },
    { p: 'Gantungan baju bagian atas atau layar perahu layar sering berbentuk...', ans: 'Segitiga', w: ['Persegi', 'Lingkaran', 'Segi enam'], exp: 'Layar perahu dan gantungan baju memiliki 3 sisi (segitiga).' },
    { p: 'Kertas origami lipat sebelum dilipat berbentuk...', ans: 'Persegi', w: ['Lingkaran', 'Segitiga', 'Oval'], exp: 'Kertas origami memiliki 4 sisi sama panjang yaitu persegi.' },
    { p: 'Bentuk rambu lalu lintas "Dilarang Masuk" yang bulat adalah...', ans: 'Lingkaran', w: ['Segitiga', 'Persegi', 'Belah ketupat'], exp: 'Rambu larangan berbentuk lingkaran.' },
    { p: 'Papan catur yang keempat sisinya sama panjang berbentuk...', ans: 'Persegi', w: ['Segitiga', 'Lingkaran', 'Oval'], exp: 'Papan catur berukuran 8×8 kotak sama panjang sehingga berbentuk persegi.' },
    { p: 'Lapangan sepak bola tampak dari atas berbentuk...', ans: 'Persegi panjang', w: ['Lingkaran', 'Segitiga', 'Segi lima'], exp: 'Lapangan sepak bola berbentuk persegi panjang.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `bd-2-${idx + 1}`,
      prompt: item.p,
      hint: 'Bayangkan bentuk benda tersebut jika dilihat dari depan.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  3: [
    { p: 'Berapa jumlah sisi dan titik sudut pada SEGITIGA?', ans: '3 sisi dan 3 titik sudut', w: ['4 sisi dan 4 titik sudut', '3 sisi dan 4 titik sudut', '2 sisi dan 3 titik sudut'], exp: 'Segitiga memiliki 3 sisi dan 3 titik sudut.' },
    { p: 'Berapa jumlah titik sudut pada LINGKARAN?', ans: '0 (tidak punya sudut)', w: ['1 titik sudut', '2 titik sudut', '4 titik sudut'], exp: 'Lingkaran hanya memiliki 1 sisi lengkung dan 0 titik sudut.' },
    { p: 'Berapa jumlah sudut siku-siku (90°) pada bangun PERSEGI?', ans: '4 sudut siku-siku', w: ['2 sudut siku-siku', '3 sudut siku-siku', '0 sudut siku-siku'], exp: 'Keempat sudut pada persegi dan persegi panjang adalah siku-siku (90°).' },
    { p: 'Bangun datar manakah yang memiliki 5 sisi dan 5 titik sudut?', ans: 'Segi lima (Pentagon)', w: ['Segi empat', 'Segi enam', 'Segitiga'], exp: 'Pentagon atau segi lima memiliki 5 sisi dan 5 sudut.' },
    { p: 'Sarang lebah berbentuk SEGI ENAM (heksagon). Ada berapa sisinya?', ans: '6 sisi', w: ['5 sisi', '7 sisi', '8 sisi'], exp: 'Segi enam memiliki 6 sisi dan 6 titik sudut.' },
    { p: 'Bangun segi empat yang memiliki tepat 1 pasang sisi sejajar adalah...', ans: 'Trapesium', w: ['Persegi', 'Lingkaran', 'Segitiga'], exp: 'Trapesium selalu memiliki sepasang sisi sejajar yang berbeda panjang.' },
    { p: 'Segitiga yang ketiga sisinya memiliki panjang sama disebut...', ans: 'Segitiga sama sisi', w: ['Segitiga sembarang', 'Segitiga siku-siku', 'Segitiga tumpul'], exp: 'Segitiga sama sisi memiliki 3 sisi sama panjang dan 3 sudut 60°.' },
    { p: 'Bangun layang-layang memiliki berapa diagonal yang saling berpotongan tegak lurus?', ans: '2 diagonal', w: ['1 diagonal', '3 diagonal', '4 diagonal'], exp: 'Setiap segi empat termasuk layang-layang memiliki 2 diagonal.' },
    { p: 'Pada PERSEGI PANJANG, sisi-sisi yang saling berhadapan bersifat...', ans: 'Sama panjang dan sejajar', w: ['Selalu berbeda panjang', 'Membentuk sudut lancip', 'Melengkung'], exp: 'Persegi panjang mempunyai 2 pasang sisi berhadapan yang sejajar dan sama panjang.' },
    { p: 'Jumlah sumbu simetri lipat pada bangun PERSEGI adalah...', ans: '4 sumbu simetri', w: ['2 sumbu simetri', '1 sumbu simetri', '3 sumbu simetri'], exp: 'Persegi dapat dilipat simetris secara vertikal, horizontal, dan 2 diagonal (4 sumbu).' },
    { p: 'Jumlah sumbu simetri lipat pada PERSEGI PANJANG adalah...', ans: '2 sumbu simetri', w: ['4 sumbu simetri', '1 sumbu simetri', '3 sumbu simetri'], exp: 'Persegi panjang hanya memiliki 2 sumbu simetri (vertikal dan horizontal).' },
    { p: 'Bangun segi delapan (oktagon) memiliki berapa titik sudut?', ans: '8 titik sudut', w: ['6 titik sudut', '7 titik sudut', '10 titik sudut'], exp: 'Oktagon memiliki 8 sisi dan 8 titik sudut.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `bd-3-${idx + 1}`,
      prompt: item.p,
      hint: 'Ingat ciri jumlah sisi, sudut, dan simetri bangun datar.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  4: [
    { p: 'Hitung KELILING persegi yang memiliki panjang sisi 8 cm!', ans: '32 cm', w: ['16 cm', '24 cm', '64 cm'], exp: 'Keliling persegi = 4 × 8 cm = 32 cm.' },
    { p: 'Hitung KELILING persegi panjang dengan panjang 12 cm dan lebar 5 cm!', ans: '34 cm', w: ['17 cm', '29 cm', '60 cm'], exp: 'Keliling = 2 × (12 + 5) = 2 × 17 = 34 cm.' },
    { p: 'Hitung LUAS persegi yang panjang sisinya 7 cm!', ans: '49 cm²', w: ['28 cm²', '14 cm²', '21 cm²'], exp: 'Luas persegi = sisi × sisi = 7 × 7 = 49 cm².' },
    { p: 'Hitung LUAS persegi panjang dengan panjang 9 cm dan lebar 4 cm!', ans: '36 cm²', w: ['13 cm²', '26 cm²', '32 cm²'], exp: 'Luas = 9 × 4 = 36 cm².' },
    { p: 'Keliling sebuah segitiga dengan panjang sisi 6 cm, 8 cm, dan 10 cm adalah...', ans: '24 cm', w: ['14 cm', '48 cm', '20 cm'], exp: 'Keliling segitiga = 6 + 8 + 10 = 24 cm.' },
    { p: 'Sebuah taman berbentuk persegi mempunyai keliling 40 m. Berapa meter panjang satu sisi taman itu?', ans: '10 m', w: ['8 m', '20 m', '16 m'], exp: 'Sisi = Keliling ÷ 4 = 40 ÷ 4 = 10 m.' },
    { p: 'Luas segitiga dengan panjang alas 10 cm dan tinggi 6 cm adalah...', ans: '30 cm²', w: ['60 cm²', '16 cm²', '32 cm²'], exp: 'Luas segitiga = ½ × alas × tinggi = ½ × 10 × 6 = 30 cm².' },
    { p: 'Sebuah buku gambar memiliki luas 120 cm². Jika panjangnya 15 cm, berapa cm lebarnya?', ans: '8 cm', w: ['6 cm', '10 cm', '12 cm'], exp: 'Lebar = Luas ÷ panjang = 120 ÷ 15 = 8 cm.' },
    { p: 'Hitung luas bangun jajargenjang dengan alas 12 cm dan tinggi 7 cm!', ans: '84 cm²', w: ['19 cm²', '38 cm²', '42 cm²'], exp: 'Luas jajargenjang = alas × tinggi = 12 × 7 = 84 cm².' },
    { p: 'Papan tulis panjangnya 200 cm dan lebarnya 100 cm. Berapa cm keliling papan tulis itu?', ans: '600 cm', w: ['300 cm', '400 cm', '500 cm'], exp: 'Keliling = 2 × (200 + 100) = 600 cm.' },
    { p: 'Besar total keempat sudut dalam setiap bangun segi empat selalu sama dengan...', ans: '360°', w: ['180°', '270°', '90°'], exp: 'Setiap segi empat memiliki jumlah sudut dalam 360°.' },
    { p: 'Sebuah persegi panjang kelilingnya 30 cm. Jika panjangnya 9 cm, berapa cm lebarnya?', ans: '6 cm', w: ['21 cm', '12 cm', '5 cm'], exp: 'Setengah keliling = 30 ÷ 2 = 15 cm. Lebar = 15 - 9 = 6 cm.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `bd-4-${idx + 1}`,
      prompt: item.p,
      hint: 'Keliling = jumlah seluruh sisi luar; Luas persegi panjang = p × l.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  5: [
    makeSelectQ({
      id: 'bd-5-1',
      prompt: 'Tebak bangun datar dari 3 petunjuk sifat geometri ini!',
      hint: 'Cari segi empat dengan 4 sisi sama panjang tetapi sudutnya TIDAK harus siku-siku.',
      explanation: 'Belah ketupat memiliki 4 sisi sama panjang, diagonal saling tegak lurus, namun sudutnya tidak harus 90°.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Keempat sisiku sama panjang.',
          'Kedua diagonalku saling berpotongan tegak lurus.',
          'Sudut-sudutku tidak harus siku-siku (90°).',
        ],
      },
      options: buildTextOptions('Belah ketupat', ['Persegi panjang', 'Trapesium', 'Segitiga sama kaki']),
    }),
    makeSelectQ({
      id: 'bd-5-2',
      prompt: 'Sebuah taman persegi sisi 10 m ditempeli kolam persegi kecil sisi 4 m di sudutnya. Berapa luas area taman di LUAR kolam?',
      hint: 'Luas taman utuh dikurangi luas kolam.',
      explanation: 'Luas taman = 10×10 = 100 m². Luas kolam = 4×4 = 16 m². Sisa = 100 - 16 = 84 m².',
      options: buildTextOptions('84 m²', ['60 m²', '96 m²', '116 m²']),
    }),
    makeSelectQ({
      id: 'bd-5-3',
      prompt: 'Jika jari-jari (r) sebuah lingkaran adalah 7 cm (π = 22/7), berapakah keliling lingkaran tersebut?',
      hint: 'Gunakan rumus K = 2 × π × r.',
      explanation: 'K = 2 × (22/7) × 7 = 44 cm.',
      options: buildTextOptions('44 cm', ['22 cm', '154 cm', '14 cm']),
    }),
    makeSelectQ({
      id: 'bd-5-4',
      prompt: 'Berapakah luas lingkaran dengan jari-jari 7 cm (π = 22/7)?',
      hint: 'Gunakan rumus L = π × r × r.',
      explanation: 'L = (22/7) × 7 × 7 = 22 × 7 = 154 cm².',
      options: buildTextOptions('154 cm²', ['44 cm²', '77 cm²', '308 cm²']),
    }),
    makeSelectQ({
      id: 'bd-5-5',
      prompt: 'Dua bangun datar ditempel: persegi panjang (8 × 5 cm) dan persegi (sisi 5 cm). Berapa total luas gabungan keduanya?',
      hint: 'Jumlahkan luas persegi panjang dan luas persegi.',
      explanation: 'Luas = (8 × 5) + (5 × 5) = 40 + 25 = 65 cm².',
      options: buildTextOptions('65 cm²', ['40 cm²', '50 cm²', '75 cm²']),
    }),
    makeSelectQ({
      id: 'bd-5-6',
      prompt: 'Sebuah kawat sepanjang 60 cm ditekuk membentuk persegi. Berapakah luas persegi yang terbentuk?',
      hint: 'Cari panjang sisi dulu: 60 ÷ 4.',
      explanation: 'Sisi = 60 ÷ 4 = 15 cm. Luas = 15 × 15 = 225 cm².',
      options: buildTextOptions('225 cm²', ['150 cm²', '240 cm²', '900 cm²']),
    }),
    makeSelectQ({
      id: 'bd-5-7',
      prompt: 'Pada trapesium sama kaki, jika panjang sisi sejajarnya 10 cm dan 16 cm dengan tinggi 6 cm, berapa luasnya?',
      hint: 'Luas trapesium = ½ × (jumlah sisi sejajar) × tinggi.',
      explanation: 'L = ½ × (10 + 16) × 6 = ½ × 26 × 6 = 78 cm².',
      options: buildTextOptions('78 cm²', ['156 cm²', '60 cm²', '96 cm²']),
    }),
    makeSelectQ({
      id: 'bd-5-8',
      prompt: 'Sebuah segitiga siku-siku memiliki dua sudut yang besarnya 90° dan 35°. Berapakah besar sudut ketiga?',
      hint: 'Jumlah ketiga sudut segitiga adalah 180°.',
      explanation: '180° - 90° - 35° = 55°.',
      options: buildTextOptions('55°', ['45°', '65°', '35°']),
    }),
    makeSelectQ({
      id: 'bd-5-9',
      prompt: 'Sebuah lapangan persegi panjang berukuran 20 m × 12 m dipasangi pagar kawat sekelilingnya 2 lapis. Berapa meter kawat yang dibutuhkan?',
      hint: 'Hitung 1 kali keliling lalu kalikan 2.',
      explanation: 'Keliling = 2 × (20 + 12) = 64 m. Dua lapis = 2 × 64 = 128 m.',
      options: buildTextOptions('128 m', ['64 m', '240 m', '480 m']),
    }),
    makeSelectQ({
      id: 'bd-5-10',
      prompt: 'Jika panjang sisi persegi diperbesar 2 kali lipat, luasnya menjadi berapa kali lipat luas semula?',
      hint: 'Coba misalkan sisi awal 3 cm menjadi 6 cm, bandingkan luasnya!',
      explanation: 'Jika sisi 2×, maka luas = (2s) × (2s) = 4s², yaitu menjadi 4 kali lipat.',
      options: buildTextOptions('4 kali lipat', ['2 kali lipat', '6 kali lipat', '8 kali lipat']),
    }),
    makeSelectQ({
      id: 'bd-5-11',
      prompt: 'Luas belah ketupat dengan panjang diagonal 12 cm dan 10 cm adalah...',
      hint: 'Luas belah ketupat = ½ × d₁ × d₂.',
      explanation: 'L = ½ × 12 × 10 = 60 cm².',
      options: buildTextOptions('60 cm²', ['120 cm²', '22 cm²', '44 cm²']),
    }),
    makeSelectQ({
      id: 'bd-5-12',
      prompt: 'Ruang tamu berukuran 4 m × 3 m akan dipasangi ubin persegi berukuran sisi 50 cm (0,5 m). Berapa banyak ubin yang diperlukan?',
      hint: 'Luas ruangan 12 m² dibagi luas 1 ubin (0,5 × 0,5 = 0,25 m²).',
      explanation: '1 m² butuh 4 ubin berukuran 50×50 cm. Untuk 12 m² butuh 12 × 4 = 48 ubin.',
      options: buildTextOptions('48 ubin', ['24 ubin', '36 ubin', '60 ubin']),
    }),
  ],
};

const BANGUN_RUANG: QBankByLevel = {
  1: [
    { p: 'Pilih bangun ruang 3D KUBUS!', c: 'cube', w: ['sphere', 'cylinder', 'cone'], exp: 'Kubus memiliki 6 sisi berbentuk persegi.' },
    { p: 'Mana bangun ruang 3D BOLA?', c: 'sphere', w: ['cube', 'cylinder', 'cone'], exp: 'Bola berbentuk bulat 3D sempurna.' },
    { p: 'Pilih bangun ruang 3D TABUNG!', c: 'cylinder', w: ['cube', 'sphere', 'cone'], exp: 'Tabung memiliki alas dan tutup berbentuk lingkaran.' },
    { p: 'Mana bangun ruang 3D KERUCUT?', c: 'cone', w: ['cube', 'sphere', 'cylinder'], exp: 'Kerucut memiliki alas lingkaran dan ujung lancip di atas.' },
    { p: 'Bangun ruang mana yang bentuknya seperti dadu permainan ular tangga?', c: 'cube', w: ['cone', 'sphere', 'cylinder'], exp: 'Dadu berbentuk kubus.' },
    { p: 'Bangun ruang mana yang bentuknya seperti topi ulang tahun?', c: 'cone', w: ['cube', 'cylinder', 'sphere'], exp: 'Topi ulang tahun berbentuk kerucut.' },
    { p: 'Bangun ruang mana yang bisa menggelinding ke segala arah?', c: 'sphere', w: ['cube', 'cone', 'cylinder'], exp: 'Bola dapat menggelinding bebas ke segala arah.' },
    { p: 'Bangun ruang mana yang bentuknya seperti kaleng susu atau drum?', c: 'cylinder', w: ['cone', 'cube', 'sphere'], exp: 'Kaleng susu berbentuk tabung.' },
    { p: 'Bangun ruang mana yang punya titik puncak runcing di atas?', c: 'cone', w: ['sphere', 'cylinder', 'cube'], exp: 'Kerucut memiliki satu titik puncak di atasnya.' },
    { p: 'Pilih bangun ruang yang seluruh sisinya rata dan datar (tidak melengkung)!', c: 'cube', w: ['sphere', 'cylinder', 'cone'], exp: 'Semua sisi kubus berbentuk datar persegi.' },
    { p: 'Pilih bangun ruang yang punya 2 lingkaran datar di atas dan bawah!', c: 'cylinder', w: ['cone', 'sphere', 'cube'], exp: 'Tabung punya alas dan tutup lingkaran.' },
    { p: 'Pilih bangun ruang yang tidak punya rusuk dan tidak punya sudut sama sekali!', c: 'sphere', w: ['cube', 'cone', 'cylinder'], exp: 'Bola hanya memiliki 1 sisi lengkung penuh.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `br-1-${idx + 1}`,
      prompt: item.p,
      hint: 'Amati bentuk benda 3D tersebut.',
      explanation: item.exp,
      options: makeShape3DOptions(item.c, item.w),
    })
  ),
  2: [
    { p: 'Kelereng, bola basket, dan buah jeruk utuh menyerupai bangun ruang...', ans: 'Bola', w: ['Kubus', 'Tabung', 'Kerucut'], exp: 'Benda bulat 3 dimensi menyerupai bola.' },
    { p: 'Kotak rubik 3×3 dan dadu permainan berbentuk bangun ruang...', ans: 'Kubus', w: ['Tabung', 'Bola', 'Kerucut'], exp: 'Rubik dan dadu memiliki 6 sisi persegi yang sama (kubus).' },
    { p: 'Celengan kaleng, gelas, dan pipa air berbentuk bangun ruang...', ans: 'Tabung', w: ['Kubus', 'Kerucut', 'Bola'], exp: 'Gelas dan kaleng berpenampang lingkaran memanjang disebut tabung.' },
    { p: 'Nasi tumpeng dan cone es krim berbentuk bangun ruang...', ans: 'Kerucut', w: ['Tabung', 'Bola', 'Balok'], exp: 'Nasi tumpeng dan cone es krim meruncing dari alas lingkaran (kerucut).' },
    { p: 'Kotak sepatu, lemari pakaian, dan batu bata berbentuk bangun ruang...', ans: 'Balok', w: ['Kubus', 'Tabung', 'Kerucut'], exp: 'Kotak sepatu memiliki sisi persegi panjang berbeda ukuran sehingga disebut balok.' },
    { p: 'Piramida Mesir memiliki alas segi empat dan 4 sisi tegak segitiga yang bertemu di puncak. Bentuknya adalah...', ans: 'Limas segi empat', w: ['Tabung', 'Bola', 'Kubus'], exp: 'Piramida adalah contoh nyata limas segi empat.' },
    { p: 'Tenda kemah pramuka yang ujung depan-belakangnya segitiga berbentuk...', ans: 'Prisma segitiga', w: ['Kerucut', 'Bola', 'Kubus'], exp: 'Tenda kemah berbentuk prisma segitiga.' },
    { p: 'Baterai silinder (AA) dan batang pensil bulat belum diraut berbentuk...', ans: 'Tabung', w: ['Kerucut', 'Kubus', 'Bola'], exp: 'Baterai silinder berbentuk tabung.' },
    { p: 'Kotak kado yang semua panjang sisinya 15 cm berbentuk...', ans: 'Kubus', w: ['Balok', 'Tabung', 'Kerucut'], exp: 'Karena semua sisinya sama panjang, kotak kado itu berbentuk kubus.' },
    { p: 'Pembatas jalan (traffic cone) berwarna oranye berbentuk...', ans: 'Kerucut', w: ['Balok', 'Kubus', 'Tabung'], exp: 'Pembatas jalan mengerucut ke atas sehingga berbentuk kerucut.' },
    { p: 'Planet Bumi dan Bulan berbentuk hampir seperti...', ans: 'Bola', w: ['Kubus', 'Kerucut', 'Tabung'], exp: 'Planet dan bintang berbentuk bulat seperti bola.' },
    { p: 'Penghapus kotak memanjang dan akuarium kaca biasanya berbentuk...', ans: 'Balok', w: ['Kerucut', 'Bola', 'Tabung'], exp: 'Akuarium kotak memanjang berbentuk balok.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `br-2-${idx + 1}`,
      prompt: item.p,
      hint: 'Bayangkan bentuk 3 dimensi benda tersebut.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  3: [
    { p: 'Berapa jumlah sisi datar pada bangun ruang KUBUS?', ans: '6 sisi', w: ['4 sisi', '8 sisi', '12 sisi'], exp: 'Kubus memiliki 6 sisi berbentuk persegi (bawah, atas, depan, belakang, kiri, kanan).' },
    { p: 'Berapa jumlah rusuk pada bangun ruang BALOK dan KUBUS?', ans: '12 rusuk', w: ['6 rusuk', '8 rusuk', '10 rusuk'], exp: 'Kubus dan balok sama-sama memiliki 12 rusuk dan 8 titik sudut.' },
    { p: 'Berapa jumlah titik sudut pada bangun ruang KUBUS?', ans: '8 titik sudut', w: ['4 titik sudut', '6 titik sudut', '12 titik sudut'], exp: 'Kubus memiliki 8 titik sudut di keempat sudut atas dan keempat sudut bawah.' },
    { p: 'Bangun ruang TABUNG memiliki berapa banyak sisi seluruhnya?', ans: '3 sisi', w: ['2 sisi', '4 sisi', '5 sisi'], exp: 'Tabung punya 3 sisi: 1 alas lingkaran, 1 tutup lingkaran, dan 1 selimut lengkung.' },
    { p: 'Bangun ruang KERUCUT memiliki berapa titik sudut (titik puncak)?', ans: '1 titik puncak', w: ['0 titik sudut', '2 titik sudut', '3 titik sudut'], exp: 'Kerucut hanya memiliki 1 titik puncak lancip.' },
    { p: 'Berapa jumlah sisi pada bangun PRISMA SEGITIGA?', ans: '5 sisi', w: ['4 sisi', '6 sisi', '3 sisi'], exp: 'Prisma segitiga punya 2 sisi segitiga (alas & tutup) + 3 sisi tegak = 5 sisi.' },
    { p: 'Berapa jumlah sisi pada LIMAS SEGI EMPAT (seperti piramida)?', ans: '5 sisi', w: ['4 sisi', '6 sisi', '8 sisi'], exp: 'Limas segi empat punya 1 alas segi empat + 4 sisi tegak segitiga = 5 sisi.' },
    { p: 'Berapa jumlah rusuk pada TABUNG?', ans: '2 rusuk lengkung', w: ['0 rusuk', '4 rusuk', '1 rusuk'], exp: 'Tabung punya 2 rusuk lengkung di tepi alas dan tepi tutupnya.' },
    { p: 'Bangun ruang apakah yang seluruh sisinya berupa persegi yang kongruen (sama besar)?', ans: 'Kubus', w: ['Balok', 'Tabung', 'Limas'], exp: 'Hanya kubus yang keenam sisinya tepat sama besar berbentuk persegi.' },
    { p: 'Selimut tabung jika dibuka dan dibentangkan datar akan berbentuk bangun datar...', ans: 'Persegi panjang', w: ['Segitiga', 'Lingkaran', 'Trapesium'], exp: 'Selimut tabung membentuk persegi panjang saat direbahkan.' },
    { p: 'Apa perbedaan utama antara BALOK dan KUBUS?', ans: 'Balok sisi-sisinya boleh persegi panjang, kubus semuanya persegi', w: ['Balok punya 8 sisi, kubus 6 sisi', 'Kubus tidak punya rusuk', 'Balok berbentuk bulat'], exp: 'Keduanya punya 6 sisi, 12 rusuk, 8 sudut, tetapi kubus semua sisinya persegi sama besar.' },
    { p: 'Berapa jumlah rusuk pada LIMAS SEGI EMPAT?', ans: '8 rusuk', w: ['4 rusuk', '6 rusuk', '12 rusuk'], exp: '4 rusuk alas + 4 rusuk tegak = 8 rusuk.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `br-3-${idx + 1}`,
      prompt: item.p,
      hint: 'Hitung bagian alas, tutup, dan dinding sisi tegaknya.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  4: [
    { p: 'Jaring-jaring KUBUS tersusun dari 6 buah bangun datar berbentuk...', ans: 'Persegi sama besar', w: ['Segitiga sama sisi', 'Lingkaran', 'Persegi panjang berbeda'], exp: 'Keenam sisi kubus adalah persegi sama ukuran.' },
    { p: 'Jaring-jaring TABUNG terdiri dari dua lingkaran dan satu...', ans: 'Persegi panjang', w: ['Segitiga', 'Lingkaran ketiga', 'Belah ketupat'], exp: 'Jaring-jaring tabung tersusun atas 2 lingkaran dan 1 persegi panjang (selimut).' },
    { p: 'Hitung VOLUME kubus yang memiliki panjang rusuk 5 cm!', ans: '125 cm³', w: ['25 cm³', '75 cm³', '150 cm³'], exp: 'Volume kubus = s × s × s = 5 × 5 × 5 = 125 cm³.' },
    { p: 'Hitung VOLUME balok dengan panjang 8 cm, lebar 4 cm, dan tinggi 3 cm!', ans: '96 cm³', w: ['15 cm³', '32 cm³', '64 cm³'], exp: 'Volume balok = p × l × t = 8 × 4 × 3 = 96 cm³.' },
    { p: 'Berapakah panjang seluruh rusuk sebuah KUBUS yang panjang satu rusuknya 6 cm?', ans: '72 cm', w: ['36 cm', '48 cm', '216 cm'], exp: 'Kubus punya 12 rusuk sama panjang: 12 × 6 = 72 cm.' },
    { p: 'Sebuah balok memiliki panjang 10 cm, lebar 5 cm, dan tinggi 4 cm. Berapa jumlah panjang seluruh rusuknya?', ans: '76 cm', w: ['19 cm', '38 cm', '200 cm'], exp: 'Total rusuk = 4 × (10 + 5 + 4) = 4 × 19 = 76 cm.' },
    { p: 'Hitung LUAS PERMUKAAN kubus yang panjang rusuknya 4 cm!', ans: '96 cm²', w: ['16 cm²', '64 cm²', '48 cm²'], exp: 'Luas 1 sisi = 4×4 = 16 cm². Ada 6 sisi: 6 × 16 = 96 cm².' },
    { p: 'Jaring-jaring LIMAS SEGI EMPAT terdiri atas satu persegi dan empat buah...', ans: 'Segitiga', w: ['Persegi panjang', 'Lingkaran', 'Trapesium'], exp: 'Sisi tegak limas selalu berbentuk segitiga yang bertemu di titik puncak.' },
    { p: 'Sebuah kotak kubus bervolume 64 cm³. Berapakah panjang rusuk kubus itu?', ans: '4 cm', w: ['8 cm', '6 cm', '16 cm'], exp: '4 × 4 × 4 = 64, sehingga panjang rusuknya 4 cm.' },
    { p: 'Bangun ruang PRISMA SEGITIGA memiliki berapa jumlah titik sudut?', ans: '6 titik sudut', w: ['3 titik sudut', '5 titik sudut', '8 titik sudut'], exp: '3 titik sudut di alas + 3 titik sudut di tutup = 6 titik sudut.' },
    { p: 'Sebuah bak mandi balok berukuran 10 dm × 6 dm × 5 dm. Berapa liter air untuk mengisinya penuh? (1 dm³ = 1 liter)', ans: '300 liter', w: ['210 liter', '150 liter', '600 liter'], exp: 'Volume = 10 × 6 × 5 = 300 dm³ = 300 liter.' },
    { p: 'Panjang kawat 120 cm dipakai membuat satu kerangka kubus. Berapa cm panjang rusuk kubus itu?', ans: '10 cm', w: ['12 cm', '15 cm', '20 cm'], exp: '120 cm ÷ 12 rusuk = 10 cm.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `br-4-${idx + 1}`,
      prompt: item.p,
      hint: 'Volume kubus = s³, Volume balok = p × l × t.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  5: [
    makeSelectQ({
      id: 'br-5-1',
      prompt: 'Tebak bangun ruang rahasia dari 3 petunjuk sifat geometri ini!',
      hint: 'Hitung jumlah sisi datar dan lengkungnya.',
      explanation: 'Tabung punya 2 sisi datar lingkaran (alas dan tutup), 1 sisi lengkung, dan tidak memiliki titik sudut.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Aku punya 2 sisi datar berbentuk lingkaran yang kongruen.',
          'Aku memiliki 1 sisi lengkung sebagai selimut.',
          'Aku sama sekali tidak mempunyai titik sudut.',
        ],
      },
      options: buildTextOptions('Tabung', ['Kerucut', 'Prisma segitiga', 'Bola']),
    }),
    makeSelectQ({
      id: 'br-5-2',
      prompt: 'Sebuah akuarium balok berukuran panjang 50 cm, lebar 30 cm, dan tinggi 40 cm diisi air 3/4 bagian. Berapa liter air di dalamnya? (1.000 cm³ = 1 liter)',
      hint: 'Hitung volume penuh dulu, lalu kalikan 3/4.',
      explanation: 'Volume penuh = 50×30×40 = 60.000 cm³ = 60 liter. Tiga perempatnya = 3/4 × 60 = 45 liter.',
      options: buildTextOptions('45 liter', ['60 liter', '30 liter', '40 liter']),
    }),
    makeSelectQ({
      id: 'br-5-3',
      prompt: 'Berapakah volume tabung dengan jari-jari alas 7 cm dan tinggi 10 cm (π = 22/7)?',
      hint: 'Volume tabung = Luas alas lingkaran × tinggi = π × r² × t.',
      explanation: 'V = (22/7) × 7 × 7 × 10 = 154 × 10 = 1.540 cm³.',
      options: buildTextOptions('1.540 cm³', ['440 cm³', '770 cm³', '2.200 cm³']),
    }),
    makeSelectQ({
      id: 'br-5-4',
      prompt: 'Hitung LUAS PERMUKAAN balok berukuran 10 cm × 6 cm × 4 cm!',
      hint: 'Lp = 2 × (p×l + p×t + l×t).',
      explanation: 'Lp = 2 × (60 + 40 + 24) = 2 × 124 = 248 cm².',
      options: buildTextOptions('248 cm²', ['124 cm²', '240 cm²', '224 cm²']),
    }),
    makeSelectQ({
      id: 'br-5-5',
      prompt: 'Berapa banyak kubus kecil berukuran rusuk 2 cm yang dapat dimasukkan tepat ke dalam kotak kubus besar berukuran rusuk 8 cm?',
      hint: 'Hitung volume besar dibagi volume kecil, atau (8÷2)³.',
      explanation: 'Setiap sisi muat 8÷2 = 4 kubus kecil, sehingga total = 4 × 4 × 4 = 64 kubus kecil.',
      options: buildTextOptions('64 kubus kecil', ['16 kubus kecil', '32 kubus kecil', '4 kubus kecil']),
    }),
    makeSelectQ({
      id: 'br-5-6',
      prompt: 'Sebuah prisma segitiga alasnya siku-siku dengan sisi siku-siku 6 cm dan 8 cm. Jika tinggi prisma 12 cm, berapa volumenya?',
      hint: 'V = Luas alas segitiga × tinggi prisma.',
      explanation: 'Luas alas = ½ × 6 × 8 = 24 cm². Volume = 24 × 12 = 288 cm³.',
      options: buildTextOptions('288 cm³', ['576 cm³', '144 cm³', '240 cm³']),
    }),
    makeSelectQ({
      id: 'br-5-7',
      prompt: 'Sebuah limas memiliki alas persegi bersisi 6 cm dan tinggi limas 10 cm. Berapa volumenya?',
      hint: 'Volume limas = 1/3 × Luas alas × tinggi.',
      explanation: 'V = (1/3) × (6 × 6) × 10 = (1/3) × 360 = 120 cm³.',
      options: buildTextOptions('120 cm³', ['360 cm³', '180 cm³', '60 cm³']),
    }),
    makeSelectQ({
      id: 'br-5-8',
      prompt: 'Sebuah kardus balok bervolume 720 cm³ memiliki panjang 12 cm dan lebar 6 cm. Berapa cm tinggi kardus itu?',
      hint: 'Tinggi = Volume ÷ (panjang × lebar).',
      explanation: 'Tinggi = 720 ÷ (12 × 6) = 720 ÷ 72 = 10 cm.',
      options: buildTextOptions('10 cm', ['8 cm', '12 cm', '15 cm']),
    }),
    makeSelectQ({
      id: 'br-5-9',
      prompt: 'Jika panjang rusuk kubus menjadi 2 kali lipat, volumenya menjadi berapa kali lipat volume awal?',
      hint: '(2s) × (2s) × (2s) = ...',
      explanation: 'Volume = (2s)³ = 8s³, menjadi 8 kali lipat!',
      options: buildTextOptions('8 kali lipat', ['2 kali lipat', '4 kali lipat', '6 kali lipat']),
    }),
    makeSelectQ({
      id: 'br-5-10',
      prompt: 'Tebak bangun ruang dari 3 petunjuk berikut!',
      hint: 'Alasnya segiempat, semua sisi tegaknya bertemu di satu titik.',
      explanation: 'Limas segi empat mempunyai 5 sisi, 8 rusuk, dan 5 titik sudut (termasuk puncak).',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          'Alasnya berbentuk segi empat dan puncaknya lancip.',
          'Aku punya tepat 5 sisi dan 8 rusuk.',
          'Bentuk nyataku mirip Piramida Mesir.',
        ],
      },
      options: buildTextOptions('Limas segi empat', ['Prisma segitiga', 'Kerucut', 'Balok']),
    }),
    makeSelectQ({
      id: 'br-5-11',
      prompt: 'Luas permukaan kubus adalah 150 cm². Berapa volume kubus tersebut?',
      hint: 'Cari luas 1 sisi dulu: 150 ÷ 6 = 25 cm².',
      explanation: 'Luas 1 sisi = 25 cm², berarti rusuk s = 5 cm. Volume = 5³ = 125 cm³.',
      options: buildTextOptions('125 cm³', ['100 cm³', '150 cm³', '216 cm³']),
    }),
    makeSelectQ({
      id: 'br-5-12',
      prompt: 'Sebuah wadah kerucut dan wadah tabung punya alas serta tinggi sama. Berapa kali menuang kerucut penuh untuk memenuhi tabung itu?',
      hint: 'Volume kerucut adalah 1/3 dari volume tabung berpenampang dan tinggi sama.',
      explanation: 'Karena V kerucut = 1/3 V tabung, dibutuhkan tepat 3 kali tuangan.',
      options: buildTextOptions('3 kali', ['2 kali', '4 kali', '6 kali']),
    }),
  ],
};

const PECAHAN: QBankByLevel = {
  1: [
    { num: 1, den: 2, ans: '1/2', w: ['1/3', '1/4', '2/2'], exp: '1 bagian oranye dari 2 bagian sama besar ditulis 1/2 (setengah).' },
    { num: 1, den: 3, ans: '1/3', w: ['1/2', '1/4', '2/3'], exp: '1 bagian oranye dari 3 bagian sama besar ditulis 1/3 (sepertiga).' },
    { num: 1, den: 4, ans: '1/4', w: ['1/2', '1/3', '3/4'], exp: '1 bagian oranye dari 4 bagian sama besar ditulis 1/4 (seperempat).' },
    { num: 2, den: 4, ans: '2/4', w: ['1/4', '3/4', '2/3'], exp: '2 bagian berwarna dari 4 bagian sama besar ditulis 2/4.' },
    { num: 2, den: 3, ans: '2/3', w: ['1/3', '2/4', '3/4'], exp: '2 bagian berwarna dari 3 bagian sama besar ditulis 2/3.' },
    { num: 3, den: 4, ans: '3/4', w: ['1/4', '2/4', '3/5'], exp: '3 bagian berwarna dari 4 bagian sama besar ditulis 3/4.' },
    { num: 1, den: 5, ans: '1/5', w: ['1/4', '2/5', '1/6'], exp: '1 bagian dari 5 bagian sama besar adalah 1/5.' },
    { num: 1, den: 6, ans: '1/6', w: ['1/4', '1/5', '2/6'], exp: '1 bagian dari 6 bagian sama besar adalah 1/6.' },
    { num: 2, den: 5, ans: '2/5', w: ['2/4', '3/5', '1/5'], exp: '2 bagian dari 5 bagian sama besar adalah 2/5.' },
    { num: 3, den: 6, ans: '3/6', w: ['2/6', '4/6', '3/4'], exp: '3 bagian dari 6 bagian sama besar adalah 3/6.' },
    { num: 1, den: 8, ans: '1/8', w: ['1/4', '1/6', '2/8'], exp: '1 bagian dari 8 bagian sama besar adalah 1/8.' },
    { num: 3, den: 5, ans: '3/5', w: ['2/5', '4/5', '3/6'], exp: '3 bagian berwarna dari 5 bagian sama besar adalah 3/5.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pc-1-${idx + 1}`,
      prompt: 'Berapa nilai pecahan yang ditunjukkan bagian kue berwarna oranye?',
      hint: 'Hitung bagian oranye sebagai angka atas (pembilang), dan total semua potong sebagai angka bawah (penyebut).',
      explanation: item.exp,
      visualAid: { kind: 'fraction-prompt', fractionNum: item.num, fractionDen: item.den },
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  2: [
    { num: 4, den: 5, p: 'Pada pecahan 4/5 di gambar, manakah yang merupakan PEMBILANG (bagian yang diarsir)?', ans: '4', w: ['5', '9', '1'], exp: 'Angka di bagian atas (4) disebut pembilang; angka di bawah (5) disebut penyebut.' },
    { num: 5, den: 8, p: 'Pada gambar pecahan 5/8, manakah yang merupakan PENYEBUT (jumlah seluruh potongan)?', ans: '8', w: ['5', '3', '13'], exp: 'Penyebut menunjukkan jumlah seluruh potongan sama besar, yaitu 8.' },
    { num: 3, den: 8, p: 'Berapa pecahan yang ditunjukkan bagian berwarna oranye?', ans: '3/8', w: ['5/8', '3/6', '3/5'], exp: 'Ada 3 potongan oranye dari total 8 potongan (3/8).' },
    { num: 5, den: 6, p: 'Bagian kue oranye sudah dimakan, sisanya yang putih belum dimakan. Berapa pecahan bagian yang BELUM dimakan?', ans: '1/6', w: ['5/6', '2/6', '1/5'], exp: 'Dari 6 potong kue, 5 berwarna oranye dan 1 masih putih, jadi sisanya 1/6.' },
    { num: 3, den: 4, p: 'Kue dipotong 4, sebanyak 3 potong berwarna oranye. Berapa bagian kue yang masih PUTIH?', ans: '1/4', w: ['3/4', '2/4', '1/3'], exp: '4/4 - 3/4 = 1/4 bagian berwarna putih.' },
    { num: 4, den: 6, p: 'Pecahan yang ditunjukkan oleh bagian oranye pada gambar adalah...', ans: '4/6', w: ['2/6', '4/5', '3/6'], exp: '4 bagian berwarna oranye dari 6 bagian sama besar = 4/6.' },
    { num: 7, den: 8, p: 'Kue dibagi 8 potong. Jika 7 potong oranye diambil, berapa sisa kue putihnya?', ans: '1/8', w: ['7/8', '2/8', '1/7'], exp: 'Tersisa 1 dari 8 bagian, yaitu 1/8.' },
    { num: 2, den: 6, p: 'Pecahan 2/6 memiliki pembilang 2. Berapakah selisih penyebut dan pembilangnya?', ans: '4', w: ['2', '6', '8'], exp: 'Penyebut (6) - Pembilang (2) = 4.' },
    { num: 3, den: 5, p: 'Jika 3/5 bagian pizza sudah dimakan, berapa bagian pizza yang masih tersisa?', ans: '2/5', w: ['3/5', '1/5', '4/5'], exp: '5/5 - 3/5 = 2/5 bagian pizza tersisa.' },
    { num: 5, den: 8, p: 'Berapa bagian yang berwarna oranye pada lingkaran ini?', ans: '5/8', w: ['3/8', '5/6', '4/8'], exp: 'Terdapat 5 potong oranye dari total 8 potong = 5/8.' },
    { num: 4, den: 8, p: 'Kue dibagi 8 bagian dan 4 bagian diwarnai oranye. Bagian yang diwarnai tepat sama besar dengan...', ans: 'Setengah kue (1/2)', w: ['Seperempat kue (1/4)', 'Sepertiga kue (1/3)', 'Seluruh kue (1)'], exp: '4 dari 8 potongan tepat separuh lingkaran, yaitu 1/2.' },
    { num: 2, den: 3, p: 'Pada pecahan 2/3, angka 3 berada di bawah garis pecahan yang disebut...', ans: 'Penyebut', w: ['Pembilang', 'Hasil bagi', 'Satuan'], exp: 'Angka di bawah disebut penyebut, angka di atas disebut pembilang.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pc-2-${idx + 1}`,
      prompt: item.p,
      hint: 'Ingat: Pembilang = angka atas (yang dipilih), Penyebut = angka bawah (total seluruh bagian).',
      explanation: item.exp,
      visualAid: { kind: 'fraction-prompt', fractionNum: item.num, fractionDen: item.den },
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  3: [
    { p: 'Manakah pecahan yang nilainya LEBIH BESAR: 3/5 atau 2/5?', ans: '3/5', w: ['2/5', 'Sama besar', '1/5'], exp: 'Jika penyebut sama (5), pembilang lebih besar berarti nilainya lebih besar (3/5 > 2/5).' },
    { p: 'Manakah pecahan yang nilainya LEBIH BESAR: 1/2 atau 1/4?', ans: '1/2', w: ['1/4', 'Sama besar', '1/8'], exp: 'Kue dibagi 2 tentu potongannya lebih besar daripada dibagi 4! Jadi 1/2 > 1/4.' },
    { p: 'Manakah pecahan yang nilainya PALING KECIL?', ans: '1/8', w: ['1/2', '1/3', '1/4'], exp: 'Semakin banyak pembaginya (penyebut besar), semakin kecil ukuran tiap potongnya: 1/8 paling kecil.' },
    { p: 'Tanda perbandingan yang tepat untuk 4/7 ... 6/7 adalah...', ans: '<', w: ['>', '=', '≥'], exp: '4/7 lebih kecil dari 6/7, ditulis 4/7 < 6/7.' },
    { p: 'Tanda perbandingan yang tepat untuk 1/3 ... 1/5 adalah...', ans: '>', w: ['<', '=', '≤'], exp: '1 bagian dari 3 lebih besar daripada 1 bagian dari 5, jadi 1/3 > 1/5.' },
    { p: 'Hasil penjumlahan 2/6 + 3/6 = ...', ans: '5/6', w: ['5/12', '1/6', '6/6'], exp: 'Jika penyebut sama, jumlahkan pembilangnya saja: (2 + 3)/6 = 5/6.' },
    { p: 'Hasil pengurangan 7/8 - 3/8 = ...', ans: '4/8', w: ['4/0', '10/8', '3/8'], exp: '(7 - 3)/8 = 4/8.' },
    { p: 'Hasil penjumlahan 1/4 + 2/4 = ...', ans: '3/4', w: ['3/8', '2/4', '1/4'], exp: '(1 + 2)/4 = 3/4.' },
    { p: 'Hasil pengurangan 5/9 - 2/9 = ...', ans: '3/9', w: ['3/0', '7/9', '2/9'], exp: '(5 - 2)/9 = 3/9.' },
    { p: 'Dari pecahan 3/8, 7/8, 5/8, dan 1/8, manakah yang PALING BESAR?', ans: '7/8', w: ['1/8', '3/8', '5/8'], exp: 'Penyebut semuanya 8, sehingga pembilang terbesar yaitu 7/8 paling besar.' },
    { p: 'Andi makan 2/7 kue dan Budi makan 4/7 kue. Berapa bagian kue yang dimakan keduanya?', ans: '6/7', w: ['6/14', '2/7', '5/7'], exp: '2/7 + 4/7 = 6/7 bagian kue.' },
    { p: 'Ibu memiliki 1 kue utuh (8/8), lalu 5/8 bagian dimakan. Sisa kue ibu adalah...', ans: '3/8', w: ['4/8', '5/8', '2/8'], exp: '8/8 - 5/8 = 3/8.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pc-3-${idx + 1}`,
      prompt: item.p,
      hint: 'Samakan penyebut atau bayangkan ukuran potongan kuenya.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  4: [
    { p: 'Pecahan manakah yang SENILAI dengan 1/2?', ans: '3/6', w: ['2/6', '3/4', '2/5'], exp: '1/2 jika pembilang dan penyebut dikali 3 menjadi 3/6.' },
    { p: 'Pecahan manakah yang SENILAI dengan 2/3?', ans: '4/6', w: ['3/6', '4/9', '2/6'], exp: '2/3 dikalikan 2/2 menghasilkan 4/6.' },
    { p: 'Bentuk pecahan PALING SEDERHANA dari 6/8 adalah...', ans: '3/4', w: ['2/4', '3/8', '2/3'], exp: 'Bagi pembilang dan penyebut dengan FPB-nya (2): 6÷2 / 8÷2 = 3/4.' },
    { p: 'Bentuk paling sederhana dari pecahan 8/12 adalah...', ans: '2/3', w: ['4/6', '3/4', '1/3'], exp: 'Bagi pembilang dan penyebut dengan 4: 8÷4 / 12÷4 = 2/3.' },
    { p: 'Hitung penjumlahan beda penyebut: 1/2 + 1/4 = ...', ans: '3/4', w: ['2/6', '2/4', '1/6'], exp: 'Ubah 1/2 menjadi 2/4, lalu 2/4 + 1/4 = 3/4.' },
    { p: 'Hitung pengurangan beda penyebut: 3/4 - 1/2 = ...', ans: '1/4', w: ['2/2', '2/4', '1/2'], exp: '3/4 - 2/4 = 1/4.' },
    { p: 'Hitung penjumlahan: 1/3 + 1/6 = ...', ans: '3/6 (atau 1/2)', w: ['2/9', '2/6', '4/6'], exp: 'Ubah 1/3 menjadi 2/6, lalu 2/6 + 1/6 = 3/6 = 1/2.' },
    makeSequenceQ({
      id: 'pc-4-8',
      prompt: 'Urutkan pecahan berikut dari yang TERKECIL hingga TERBESAR!',
      hint: 'Ingat semakin besar penyebut pada pembilang 1, nilainya semakin kecil.',
      explanation: 'Urutan dari terkecil ke terbesar adalah 1/6, 1/4, 1/3, 1/2.',
      targetSequence: ['1/6', '1/4', '1/3', '1/2'],
    }),
    { p: 'Rani memiliki 24 permen. Sebanyak 1/3 bagian diberikan kepada adiknya. Berapa permen yang diberikan?', ans: '8 permen', w: ['6 permen', '12 permen', '3 permen'], exp: '1/3 × 24 = 24 ÷ 3 = 8 permen.' },
    { p: 'Dari 20 siswa kelas 4, sebanyak 3/4 bagian gemar olahraga. Berapa banyak siswa yang gemar olahraga?', ans: '15 siswa', w: ['10 siswa', '12 siswa', '16 siswa'], exp: '3/4 × 20 = 3 × 5 = 15 siswa.' },
    { p: 'Pecahan manakah yang nilainya SAMA dengan 3/4?', ans: '9/12', w: ['6/12', '8/12', '6/9'], exp: '3/4 dikali 3/3 = 9/12.' },
    { p: 'Ayah memiliki pita 10 meter. Sebanyak 2/5 bagian dipakai membungkus kado. Berapa meter pita yang tersisa?', ans: '6 meter', w: ['4 meter', '5 meter', '8 meter'], exp: 'Dipakai 2/5 × 10 = 4 meter, sehingga sisanya 10 - 4 = 6 meter.' },
  ].map((item, idx) =>
    'id' in item
      ? item
      : makeSelectQ({
          id: `pc-4-${idx + 1}`,
          prompt: item.p,
          hint: 'Samakan penyebut atau kalikan pecahan dengan jumlah benda seluruhnya.',
          explanation: item.exp,
          options: buildTextOptions(item.ans, item.w),
        })
  ),
  5: [
    { p: 'Ubah pecahan 1/4 menjadi bilangan DESIMAL!', ans: '0,25', w: ['0,5', '0,4', '0,75'], exp: '1/4 = 25/100 = 0,25.' },
    { p: 'Ubah pecahan 3/4 menjadi bentuk PERSEN (%)!', ans: '75%', w: ['25%', '50%', '34%'], exp: '3/4 × 100% = 75%.' },
    { p: 'Hitung hasil penjumlahan pecahan campuran: 1 1/2 + 2 1/4 = ...', ans: '3 3/4', w: ['3 1/2', '3 2/6', '4 1/4'], exp: '(1 + 2) + (2/4 + 1/4) = 3 3/4.' },
    { p: 'Hitung hasil pengurangan: 2 1/3 - 1/6 = ...', ans: '2 1/6', w: ['2', '1 5/6', '2 2/6'], exp: '1/3 = 2/6, maka 2 2/6 - 1/6 = 2 1/6.' },
    { p: 'Hasil perkalian pecahan 2/3 × 3/4 adalah...', ans: '1/2 (atau 6/12)', w: ['5/7', '6/7', '2/4'], exp: '(2×3)/(3×4) = 6/12 = 1/2.' },
    { p: 'Hasil pembagian pecahan 1/2 ÷ 1/4 adalah...', ans: '2', w: ['1/8', '1/2', '4'], exp: 'Membagi dengan 1/4 sama dengan mengalikan 4/1: (1/2) × 4 = 2.' },
    { p: 'Manakah yang nilainya PALING BESAR di antara 0,6 ; 2/3 ; 65% ; dan 3/5?', ans: '2/3 (≈ 0,667)', w: ['0,6', '65% (0,65)', '3/5 (0,6)'], exp: '2/3 ≈ 0,667 lebih besar dari 0,65 (65%) dan 0,60 (3/5).' },
    { p: 'Ubah pecahan campuran 3 2/5 menjadi pecahan biasa!', ans: '17/5', w: ['15/5', '10/5', '13/5'], exp: '(3 × 5 + 2)/5 = 17/5.' },
    { p: 'Sebuah tangki berisi 120 liter air. Hari Senin terpakai 1/3 bagian, lalu Selasa terpakai 1/4 dari SISANYA. Berapa liter air yang tersisa?', ans: '60 liter', w: ['50 liter', '70 liter', '80 liter'], exp: 'Senin sisa = 120 - 40 = 80 liter. Selasa terpakai = 1/4 × 80 = 20 liter. Sisa akhir = 60 liter.' },
    { p: 'Harga tas Rp200.000 mendapat diskon 20%. Berapa rupiah harga yang harus dibayar setelah diskon?', ans: 'Rp160.000', w: ['Rp180.000', 'Rp40.000', 'Rp150.000'], exp: 'Diskon = 20% × 200.000 = Rp40.000. Harga bayar = 200.000 - 40.000 = Rp160.000.' },
    { p: 'Hitung hasil dari 0,75 + 1/2 - 25%!', ans: '1 (atau 1,0)', w: ['0,5', '1,25', '0,75'], exp: 'Ubah ke desimal: 0,75 + 0,50 - 0,25 = 1,00.' },
    { p: 'Jika 3/5 dari suatu bilangan adalah 36, berapakah bilangan tersebut?', ans: '60', w: ['48', '54', '72'], exp: '1/5 bagian = 36 ÷ 3 = 12. Maka 5/5 (bilangan utuh) = 5 × 12 = 60.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pc-5-${idx + 1}`,
      prompt: item.p,
      hint: 'Ubah pecahan ke bentuk yang seragam (pecahan senilai, desimal, atau persen).',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
};

const POLA_BILANGAN: QBankByLevel = {
  1: [
    { seq: ['1', '2', '3', '4', '?'], ans: '5', w: ['6', '7', '3'], exp: 'Pola bertambah 1 (+1): setelah 4 adalah 5.' },
    { seq: ['2', '4', '6', '?', '10'], ans: '8', w: ['7', '9', '12'], exp: 'Pola bilangan genap bertambah 2 (+2): 6 + 2 = 8.' },
    { seq: ['1', '3', '5', '?', '9'], ans: '7', w: ['6', '8', '10'], exp: 'Pola bilangan ganjil bertambah 2 (+2): 5 + 2 = 7.' },
    { seq: ['5', '6', '7', '?', '9'], ans: '8', w: ['10', '6', '4'], exp: 'Pola bertambah 1 (+1): 7 + 1 = 8.' },
    { seq: ['4', '6', '8', '10', '?'], ans: '12', w: ['11', '14', '13'], exp: 'Pola bertambah 2 (+2): 10 + 2 = 12.' },
    { seq: ['10', '9', '8', '?', '6'], ans: '7', w: ['5', '11', '9'], exp: 'Pola hitung mundur berkurang 1 (-1): 8 - 1 = 7.' },
    { seq: ['3', '5', '7', '9', '?'], ans: '11', w: ['10', '12', '13'], exp: 'Pola bertambah 2 (+2): 9 + 2 = 11.' },
    { seq: ['6', '7', '8', '9', '?'], ans: '10', w: ['11', '12', '7'], exp: 'Pola bertambah 1 (+1): 9 + 1 = 10.' },
    { seq: ['8', '7', '6', '?', '4'], ans: '5', w: ['3', '9', '7'], exp: 'Pola berkurang 1 (-1): 6 - 1 = 5.' },
    { seq: ['10', '12', '14', '?', '18'], ans: '16', w: ['15', '17', '20'], exp: 'Pola bertambah 2 (+2): 14 + 2 = 16.' },
    { seq: ['11', '13', '15', '?', '19'], ans: '17', w: ['16', '18', '21'], exp: 'Pola bertambah 2 (+2): 15 + 2 = 17.' },
    { seq: ['14', '13', '12', '?', '10'], ans: '11', w: ['9', '13', '15'], exp: 'Pola berkurang 1 (-1): 12 - 1 = 11.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pl-1-${idx + 1}`,
      prompt: 'Angka berapa yang menggantikan tanda tanya (?) pada pola kereta ini?',
      hint: 'Amati selisih antar dua angka yang bersebelahan.',
      explanation: item.exp,
      visualAid: { kind: 'pattern-sequence', sequenceItems: item.seq },
      options: buildTextOptions(item.ans, item.w, 'number-token'),
    })
  ),
  2: [
    { seq: ['3', '6', '9', '?', '15'], ans: '12', w: ['10', '11', '14'], exp: 'Pola lompat +3: 9 + 3 = 12.' },
    { seq: ['5', '10', '15', '20', '?'], ans: '25', w: ['22', '30', '24'], exp: 'Pola lompat +5: 20 + 5 = 25.' },
    { seq: ['10', '20', '30', '?', '50'], ans: '40', w: ['35', '45', '60'], exp: 'Pola lompat +10: 30 + 10 = 40.' },
    { seq: ['4', '8', '12', '?', '20'], ans: '16', w: ['14', '15', '18'], exp: 'Pola lompat +4: 12 + 4 = 16.' },
    { seq: ['7', '10', '13', '16', '?'], ans: '19', w: ['18', '20', '21'], exp: 'Pola bertambah 3 (+3): 16 + 3 = 19.' },
    { seq: ['15', '20', '25', '?', '35'], ans: '30', w: ['28', '32', '40'], exp: 'Pola bertambah 5 (+5): 25 + 5 = 30.' },
    { seq: ['6', '12', '18', '?', '30'], ans: '24', w: ['20', '22', '26'], exp: 'Pola lompat +6: 18 + 6 = 24.' },
    { seq: ['12', '15', '18', '21', '?'], ans: '24', w: ['23', '25', '27'], exp: 'Pola bertambah 3 (+3): 21 + 3 = 24.' },
    { seq: ['25', '35', '45', '?', '65'], ans: '55', w: ['50', '60', '70'], exp: 'Pola bertambah 10 (+10): 45 + 10 = 55.' },
    { seq: ['9', '13', '17', '21', '?'], ans: '25', w: ['23', '24', '26'], exp: 'Pola bertambah 4 (+4): 21 + 4 = 25.' },
    { seq: ['11', '16', '21', '?', '31'], ans: '26', w: ['24', '25', '28'], exp: 'Pola bertambah 5 (+5): 21 + 5 = 26.' },
    { seq: ['20', '24', '28', '32', '?'], ans: '36', w: ['34', '35', '40'], exp: 'Pola bertambah 4 (+4): 32 + 4 = 36.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pl-2-${idx + 1}`,
      prompt: 'Temukan angka yang tepat untuk melengkapi pola loncat berikut!',
      hint: 'Hitung berapa langkah penambahan dari satu gerbong ke gerbong berikutnya.',
      explanation: item.exp,
      visualAid: { kind: 'pattern-sequence', sequenceItems: item.seq },
      options: buildTextOptions(item.ans, item.w, 'number-token'),
    })
  ),
  3: [
    { seq: ['30', '27', '24', '?', '18'], ans: '21', w: ['22', '20', '19'], exp: 'Pola berkurang 3 (-3): 24 - 3 = 21.' },
    { seq: ['50', '45', '40', '?', '30'], ans: '35', w: ['38', '32', '25'], exp: 'Pola berkurang 5 (-5): 40 - 5 = 35.' },
    { seq: ['90', '80', '70', '60', '?'], ans: '50', w: ['55', '40', '45'], exp: 'Pola berkurang 10 (-10): 60 - 10 = 50.' },
    { seq: ['44', '40', '36', '?', '28'], ans: '32', w: ['34', '30', '33'], exp: 'Pola berkurang 4 (-4): 36 - 4 = 32.' },
    { seq: ['28', '21', '14', '?'], ans: '7', w: ['10', '8', '0'], exp: 'Pola berkurang 7 (-7): 14 - 7 = 7.' },
    { seq: ['64', '58', '52', '?', '40'], ans: '46', w: ['48', '44', '50'], exp: 'Pola berkurang 6 (-6): 52 - 6 = 46.' },
    makeSequenceQ({
      id: 'pl-3-7',
      prompt: 'Susun kartu angka berikut agar membentuk pola lompat +5 yang benar!',
      hint: 'Mulai dari angka terkecil lalu tambah 5 terus.',
      explanation: 'Pola lompat +5 yang benar: 15, 20, 25, 30.',
      targetSequence: ['15', '20', '25', '30'],
    }),
    makeSequenceQ({
      id: 'pl-3-8',
      prompt: 'Susun kartu angka berikut agar membentuk pola mundur -4 yang benar!',
      hint: 'Mulai dari bilangan terbesar 40 lalu kurangi 4 terus.',
      explanation: 'Pola turun -4 yang benar: 40, 36, 32, 28.',
      targetSequence: ['40', '36', '32', '28'],
    }),
    { seq: ['75', '66', '57', '?', '39'], ans: '48', w: ['49', '46', '50'], exp: 'Pola berkurang 9 (-9): 57 - 9 = 48.' },
    { seq: ['100', '85', '70', '?', '40'], ans: '55', w: ['60', '50', '45'], exp: 'Pola berkurang 15 (-15): 70 - 15 = 55.' },
    { seq: ['43', '38', '33', '28', '?'], ans: '23', w: ['24', '22', '25'], exp: 'Pola berkurang 5 (-5): 28 - 5 = 23.' },
    { seq: ['88', '80', '72', '?', '56'], ans: '64', w: ['66', '62', '60'], exp: 'Pola berkurang 8 (-8): 72 - 8 = 64.' },
  ].map((item, idx) =>
    'id' in item
      ? item
      : makeSelectQ({
          id: `pl-3-${idx + 1}`,
          prompt: 'Lengkapi pola bilangan menurun berikut!',
          hint: 'Perhatikan berapa bilangan dikurangi setiap langkahnya.',
          explanation: item.exp,
          visualAid: { kind: 'pattern-sequence', sequenceItems: item.seq },
          options: buildTextOptions(item.ans, item.w, 'number-token'),
        })
  ),
  4: [
    { seq: ['2', '4', '8', '16', '?'], ans: '32', w: ['24', '28', '64'], exp: 'Pola dikali 2 (×2): 16 × 2 = 32.' },
    { seq: ['1', '3', '9', '27', '?'], ans: '81', w: ['54', '36', '90'], exp: 'Pola dikali 3 (×3): 27 × 3 = 81.' },
    { seq: ['1', '2', '4', '7', '11', '?'], ans: '16', w: ['14', '15', '18'], exp: 'Selisihnya bertambah teratur: +1, +2, +3, +4, +5 -> 11 + 5 = 16.' },
    { seq: ['3', '5', '9', '15', '23', '?'], ans: '33', w: ['31', '35', '29'], exp: 'Selisih bertambah genap: +2, +4, +6, +8, +10 -> 23 + 10 = 33.' },
    { seq: ['80', '40', '20', '10', '?'], ans: '5', w: ['0', '2', '8'], exp: 'Pola dibagi 2 (÷2): 10 ÷ 2 = 5.' },
    { seq: ['5', '10', '20', '40', '?'], ans: '80', w: ['60', '70', '100'], exp: 'Pola dikali 2 (×2): 40 × 2 = 80.' },
    { seq: ['2', '3', '5', '8', '12', '?'], ans: '17', w: ['15', '16', '18'], exp: 'Penambahannya +1, +2, +3, +4, +5 -> 12 + 5 = 17.' },
    { seq: ['100', '98', '94', '88', '80', '?'], ans: '70', w: ['72', '68', '74'], exp: 'Pengurangannya bertingkat: -2, -4, -6, -8, -10 -> 80 - 10 = 70.' },
    { seq: ['3', '6', '12', '24', '?'], ans: '48', w: ['36', '42', '50'], exp: 'Pola dikali 2 (×2): 24 × 2 = 48.' },
    { seq: ['243', '81', '27', '9', '?'], ans: '3', w: ['1', '6', '0'], exp: 'Pola dibagi 3 (÷3): 9 ÷ 3 = 3.' },
    { seq: ['10', '11', '13', '16', '20', '?'], ans: '25', w: ['24', '26', '23'], exp: 'Penambahan bertingkat +1, +2, +3, +4, +5 -> 20 + 5 = 25.' },
    { seq: ['4', '12', '36', '?'], ans: '108', w: ['72', '96', '112'], exp: 'Pola dikali 3 (×3): 36 × 3 = 108.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pl-4-${idx + 1}`,
      prompt: 'Amati perubahan antar angkanya! Bilangan berikutnya pada pola ini adalah...',
      hint: 'Cek apakah dikali (×), dibagi (÷), atau selisihnya bertambah setiap langkah.',
      explanation: item.exp,
      visualAid: { kind: 'pattern-sequence', sequenceItems: item.seq },
      options: buildTextOptions(item.ans, item.w, 'number-token'),
    })
  ),
  5: [
    { seq: ['1', '4', '9', '16', '25', '?'], ans: '36', w: ['32', '35', '49'], exp: 'Ini adalah pola bilangan kuadrat: 1², 2², 3², 4², 5², 6² = 36.' },
    { seq: ['1', '1', '2', '3', '5', '8', '?'], ans: '13', w: ['11', '12', '15'], exp: 'Barisan Fibonacci: tiap angka adalah jumlah 2 angka sebelumnya (5 + 8 = 13).' },
    { seq: ['2', '10', '4', '12', '6', '14', '?'], ans: '8', w: ['16', '10', '12'], exp: 'Pola selang-seling! Posisi ganjil: 2, 4, 6, 8 (+2); posisi genap: 10, 12, 14.' },
    { seq: ['1', '3', '6', '10', '15', '?'], ans: '21', w: ['18', '20', '25'], exp: 'Pola bilangan segitiga (+2, +3, +4, +5, +6): 15 + 6 = 21.' },
    { seq: ['3', '4', '7', '11', '18', '?'], ans: '29', w: ['25', '27', '31'], exp: 'Seperti Fibonacci, jumlah dua angka sebelumnya: 11 + 18 = 29.' },
    { seq: ['100', '5', '90', '10', '80', '15', '?'], ans: '70', w: ['20', '60', '75'], exp: 'Pola selang-seling: 100, 90, 80, 70 (-10) dan 5, 10, 15 (+5).' },
    { seq: ['2', '6', '12', '20', '30', '?'], ans: '42', w: ['40', '44', '38'], exp: '1×2, 2×3, 3×4, 4×5, 5×6, maka berikutnya 6×7 = 42.' },
    { seq: ['1', '8', '27', '64', '?'], ans: '125', w: ['100', '120', '216'], exp: 'Pola pangkat tiga (kubik): 1³, 2³, 3³, 4³, 5³ = 125.' },
    { seq: ['5', '7', '14', '16', '32', '34', '?'], ans: '68', w: ['36', '64', '70'], exp: 'Aturannya bergantian (+2, ×2): 5+2=7, 7×2=14, 14+2=16, 16×2=32, 32+2=34, 34×2=68.' },
    { seq: ['4', '9', '16', '25', '?', '49'], ans: '36', w: ['32', '34', '40'], exp: 'Bilangan kuadrat 2², 3², 4², 5², 6² = 36, 7².' },
    { seq: ['2', '5', '11', '23', '47', '?'], ans: '95', w: ['71', '94', '96'], exp: 'Aturannya (×2 + 1): 47 × 2 + 1 = 94 + 1 = 95.' },
    { seq: ['81', '72', '64', '57', '51', '?'], ans: '46', w: ['45', '44', '48'], exp: 'Pengurangannya mengecil: -9, -8, -7, -6, -5 -> 51 - 5 = 46.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `pl-5-${idx + 1}`,
      prompt: 'Pecahkan aturan pola tingkat Master berikut! Angka pengganti (?) adalah...',
      hint: 'Coba periksa pola selang-seling, kuadrat, Fibonacci, atau aturan ganda.',
      explanation: item.exp,
      visualAid: { kind: 'pattern-sequence', sequenceItems: item.seq },
      options: buildTextOptions(item.ans, item.w, 'number-token'),
    })
  ),
};

const TANTANGAN_MATEMATIKA: QBankByLevel = {
  1: [
    makeSelectQ({
      id: 'tm-1-1',
      prompt: 'Hitung jumlah bola pada gambar di bawah ini!',
      hint: 'Hitung satu demi satu bola birunya.',
      explanation: 'Ada 7 bola pada gambar.',
      visualAid: { kind: 'count-apples', objectKey: 'ball', totalCount: 7 },
      options: buildTextOptions('7', ['6', '8', '9'], 'number-token'),
    }),
    makeSelectQ({
      id: 'tm-1-2',
      prompt: 'Koko punya 3 pisang dan diberi 2 pisang lagi. Berapa semuanya?',
      hint: 'Gabungkan 3 + 2.',
      explanation: '3 + 2 = 5 pisang.',
      visualAid: { kind: 'addition-apples', objectKey: 'banana', leftCount: 3, rightCount: 2 },
      options: buildTextOptions('5', ['4', '6', '3'], 'number-token'),
    }),
    makeSelectQ({
      id: 'tm-1-3',
      prompt: 'Ada 6 bintang, lalu 2 bintang dicoret. Berapa bintang yang tersisa?',
      hint: 'Hitung bintang yang tidak disilang.',
      explanation: '6 - 2 = 4 bintang.',
      visualAid: { kind: 'subtraction-apples', objectKey: 'star', leftCount: 6, rightCount: 2 },
      options: buildTextOptions('4', ['3', '5', '8'], 'number-token'),
    }),
    makeSelectQ({
      id: 'tm-1-4',
      prompt: 'Pilih bangun datar berbentuk LINGKARAN!',
      hint: 'Bentuknya bundar sempurna.',
      explanation: 'Lingkaran tidak memiliki titik sudut.',
      options: makeShape2DOptions('circle', ['square', 'triangle', 'rectangle']),
    }),
    makeSelectQ({
      id: 'tm-1-5',
      prompt: 'Angka apakah setelah angka 8?',
      hint: '7, 8, ...',
      explanation: 'Setelah angka 8 adalah 9.',
      options: buildTextOptions('9', ['7', '10', '6'], 'number-token'),
    }),
    makeSelectQ({
      id: 'tm-1-6',
      prompt: 'Pilih bangun ruang BOLA!',
      hint: 'Seperti bola untuk bermain sepak bola.',
      explanation: 'Bola adalah bangun ruang bulat 3D.',
      options: makeShape3DOptions('sphere', ['cube', 'cone', 'cylinder']),
    }),
    makeSelectQ({
      id: 'tm-1-7',
      prompt: 'Ada 5 mobil merah, lalu 1 mobil pergi (dicoret). Berapa sisa mobilnya?',
      hint: '5 dikurangi 1.',
      explanation: '5 - 1 = 4 mobil.',
      visualAid: { kind: 'subtraction-apples', objectKey: 'car', leftCount: 5, rightCount: 1 },
      options: buildTextOptions('4', ['3', '5', '6'], 'number-token'),
    }),
    makeSelectQ({
      id: 'tm-1-8',
      prompt: 'Berapa jumlah bebek di bawah ini?',
      hint: 'Hitung bebek kuning satu per satu.',
      explanation: 'Jumlah bebek pada gambar adalah 6.',
      visualAid: { kind: 'count-apples', objectKey: 'duck', totalCount: 6 },
      options: buildTextOptions('6', ['5', '7', '4'], 'number-token'),
    }),
    makeSelectQ({
      id: 'tm-1-9',
      prompt: '4 apel + 4 apel = ... apel',
      hint: 'Hitung jumlah apel di kiri dan di kanan.',
      explanation: '4 + 4 = 8 apel.',
      visualAid: { kind: 'addition-apples', objectKey: 'apple', leftCount: 4, rightCount: 4 },
      options: buildTextOptions('8', ['6', '7', '9'], 'number-token'),
    }),
    makeSelectQ({
      id: 'tm-1-10',
      prompt: 'Angka mana yang lebih BESAR: 5 atau 9?',
      hint: '9 berada lebih jauh saat berhitung maju.',
      explanation: '9 lebih besar daripada 5.',
      options: buildTextOptions('9', ['5', 'Sama besar', '3'], 'number-token'),
    }),
    makeSelectQ({
      id: 'tm-1-11',
      prompt: 'Lengkapi urutan angka: 1, 2, 3, ..., 5',
      hint: 'Angka di antara 3 dan 5.',
      explanation: 'Angka di antara 3 dan 5 adalah 4.',
      visualAid: { kind: 'pattern-sequence', sequenceItems: ['1', '2', '3', '?', '5'] },
      options: buildTextOptions('4', ['6', '2', '7'], 'number-token'),
    }),
    makeSelectQ({
      id: 'tm-1-12',
      prompt: 'Pilih bangun datar SEGITIGA!',
      hint: 'Bangun datar dengan 3 sisi lurus.',
      explanation: 'Segitiga memiliki 3 sisi dan 3 sudut.',
      options: makeShape2DOptions('triangle', ['circle', 'square', 'diamond']),
    }),
  ],
  2: [
    makeSelectQ({
      id: 'tm-2-1',
      prompt: 'Kelompok manakah yang memiliki jumlah benda lebih banyak?',
      hint: 'Bandingkan 7 buku dengan 5 jeruk.',
      explanation: 'Kelompok A memiliki 7 buku, lebih banyak dari 5 jeruk.',
      visualAid: {
        kind: 'compare-groups',
        objectKey: 'book',
        rightObjectKey: 'orange',
        leftCount: 7,
        rightCount: 5,
        leftLabel: 'Kelompok A (7 buku)',
        rightLabel: 'Kelompok B (5 jeruk)',
      },
      options: buildTextOptions('Kelompok A (7)', ['Kelompok B (5)', 'Sama banyak', 'Selisih 3']),
    }),
    makeSequenceQ({
      id: 'tm-2-2',
      prompt: 'Urutkan bilangan berikut dari yang TERKECIL ke TERBESAR!',
      hint: 'Mulai dari angka paling kecil.',
      explanation: 'Urutan yang benar adalah 12, 18, 25, 31.',
      targetSequence: ['12', '18', '25', '31'],
    }),
    makeSelectQ({
      id: 'tm-2-3',
      prompt: 'Hasil dari 14 + 9 adalah...',
      hint: '14 + 6 = 20, tambah 3 lagi.',
      explanation: '14 + 9 = 23.',
      options: buildTextOptions('23', ['21', '22', '24'], 'number-token'),
    }),
    makeSelectQ({
      id: 'tm-2-4',
      prompt: 'Hasil dari 25 - 8 adalah...',
      hint: 'Hitung mundur 8 langkah dari 25.',
      explanation: '25 - 8 = 17.',
      options: buildTextOptions('17', ['16', '18', '19'], 'number-token'),
    }),
    makeSelectQ({
      id: 'tm-2-5',
      prompt: 'Bagikan 12 apel sama rata ke 3 keranjang. Berapa apel di tiap keranjang?',
      hint: '12 dibagi 3.',
      explanation: '12 ÷ 3 = 4 apel per keranjang.',
      visualAid: { kind: 'division-baskets', objectKey: 'apple', totalCount: 12, groups: 3 },
      options: buildTextOptions('4', ['3', '5', '6'], 'number-token'),
    }),
    makeSelectQ({
      id: 'tm-2-6',
      prompt: 'Ada 4 kotak, tiap kotak berisi 3 koin. Berapa jumlah semua koin?',
      hint: '4 × 3 atau 3 + 3 + 3 + 3.',
      explanation: '4 × 3 = 12 koin.',
      visualAid: { kind: 'multiplication-groups', groups: 4, groupSize: 3 },
      options: buildTextOptions('12', ['7', '10', '15'], 'number-token'),
    }),
    makeSelectQ({
      id: 'tm-2-7',
      prompt: 'Benda manakah yang berbentuk TABUNG?',
      hint: 'Alas dan tutupnya lingkaran memanjang ke atas.',
      explanation: 'Kaleng susu memiliki bentuk tabung.',
      options: buildTextOptions('Kaleng susu', ['Dadu', 'Kelereng', 'Topi kerucut']),
    }),
    makeSelectQ({
      id: 'tm-2-8',
      prompt: 'Pecahan yang ditunjukkan oleh bagian oranye pada gambar adalah...',
      hint: 'Hitung bagian oranye dan total seluruh potongannya.',
      explanation: '1 bagian oranye dari 4 bagian sama besar ditulis 1/4.',
      visualAid: { kind: 'fraction-prompt', fractionNum: 1, fractionDen: 4 },
      options: buildTextOptions('1/4', ['1/2', '1/3', '3/4']),
    }),
    makeSelectQ({
      id: 'tm-2-9',
      prompt: 'Lengkapi pola lompat 5 berikut: 5, 10, 15, ?, 25',
      hint: '15 ditambah 5.',
      explanation: '15 + 5 = 20.',
      visualAid: { kind: 'pattern-sequence', sequenceItems: ['5', '10', '15', '?', '25'] },
      options: buildTextOptions('20', ['18', '22', '30'], 'number-token'),
    }),
    makeSelectQ({
      id: 'tm-2-10',
      prompt: 'Angka 3 pada bilangan 38 menempati nilai tempat...',
      hint: 'Angka di sebelah kiri pada bilangan 2 digit.',
      explanation: 'Angka 3 bernilai 30, menempati nilai tempat puluhan.',
      options: buildTextOptions('Puluhan', ['Satuan', 'Ratusan', 'Ribuan']),
    }),
    makeSequenceQ({
      id: 'tm-2-11',
      prompt: 'Urutkan bilangan berikut dari yang PALING BESAR ke PALING KECIL!',
      hint: 'Mulai dari angka yang paling besar.',
      explanation: 'Urutan turunnya adalah 45, 39, 27, 14.',
      targetSequence: ['45', '39', '27', '14'],
    }),
    makeSelectQ({
      id: 'tm-2-12',
      prompt: 'Panjang pensil Beni 16 cm dan pensil Sari 11 cm. Berapa cm selisihnya?',
      hint: 'Kurangkan 16 dengan 11.',
      explanation: '16 - 11 = 5 cm.',
      options: buildTextOptions('5 cm', ['4 cm', '6 cm', '27 cm']),
    }),
  ],
  3: [
    { p: 'Hitung operasi campuran berikut: 24 + 6 × 3 = ...', ans: '42', w: ['90', '33', '48'], exp: 'Kerjakan perkalian dulu: 6 × 3 = 18. Lalu 24 + 18 = 42.' },
    { p: 'Hitung operasi dengan kurung: (35 - 15) ÷ 4 = ...', ans: '5', w: ['20', '31', '4'], exp: 'Kerjakan dalam kurung dulu: 35 - 15 = 20, lalu 20 ÷ 4 = 5.' },
    { p: 'Pukul 07.30 pagi, Rani mulai belajar selama 2 jam. Pukul berapa Rani selesai belajar?', ans: '09.30', w: ['08.30', '10.00', '09.00'], exp: '07.30 + 2 jam = 09.30.' },
    { p: 'Berat 1 kantong beras 3 kg. Berapa gram berat beras tersebut? (1 kg = 1.000 gram)', ans: '3.000 gram', w: ['300 gram', '30 gram', '30.000 gram'], exp: '3 × 1.000 = 3.000 gram.' },
    { p: 'Panjang pita 4 meter. Berapa sentimeter panjang pita itu? (1 m = 100 cm)', ans: '400 cm', w: ['40 cm', '4.000 cm', '140 cm'], exp: '4 × 100 cm = 400 cm.' },
    { p: 'Ibu memberi uang saku Rp10.000. Budi membeli roti Rp3.500 dan susu Rp4.000. Berapa sisa uang Budi?', ans: 'Rp2.500', w: ['Rp3.500', 'Rp1.500', 'Rp7.500'], exp: '10.000 - (3.500 + 4.000) = 10.000 - 7.500 = Rp2.500.' },
    { p: 'Berapa nilai pecahan 2/5 + 2/5?', ans: '4/5', w: ['4/10', '3/5', '5/5'], exp: 'Penyebut sama (5), jumlahkan pembilangnya: 2 + 2 = 4, hasilnya 4/5.' },
    { p: 'Keliling persegi dengan panjang sisi 12 cm adalah...', ans: '48 cm', w: ['24 cm', '36 cm', '144 cm'], exp: 'Keliling = 4 × 12 = 48 cm.' },
    { p: 'Berapa hasil dari 56 ÷ 7 + 18?', ans: '26', w: ['24', '28', '32'], exp: '56 ÷ 7 = 8, lalu 8 + 18 = 26.' },
    { p: 'Jarum panjang jam menunjuk angka 6 dan jarum pendek di antara 4 dan 5. Pukul berapa saat itu?', ans: '04.30', w: ['05.30', '06.04', '04.06'], exp: 'Jarum pendek lewat angka 4 dan jarum panjang di 6 (30 menit) = pukul 04.30.' },
    { p: 'Besar satu putaran penuh jarum menit (60 menit) setara dengan ... detik.', ans: '3.600 detik', w: ['600 detik', '1.800 detik', '6.000 detik'], exp: '60 menit × 60 detik = 3.600 detik.' },
    { p: 'Manakah yang lebih berat: 2 kg kapas atau 2.000 gram besi?', ans: 'Sama berat', w: ['2 kg kapas lebih berat', '2.000 gram besi lebih berat', 'Tidak bisa dibandingkan'], exp: '2 kg = 2.000 gram, sehingga keduanya tepat sama berat!' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `tm-3-${idx + 1}`,
      prompt: item.p,
      hint: 'Dahulukan tanda kurung, lalu ×/÷, barulah +/−.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  4: [
    { p: 'Koko berangkat naik sepeda pukul 06.45 dan tiba di sekolah pukul 07.10. Berapa menit lama perjalanannya?', ans: '25 menit', w: ['15 menit', '35 menit', '20 menit'], exp: 'Dari 06.45 ke 07.00 adalah 15 menit, ditambah 10 menit = 25 menit.' },
    { p: 'Sebuah kebun persegi panjang memiliki panjang 18 m dan lebar 12 m. Di sekelilingnya ditanami pohon tiap jarak 3 m. Berapa pohon dibutuhkan?', ans: '20 pohon', w: ['10 pohon', '30 pohon', '24 pohon'], exp: 'Keliling = 2×(18+12) = 60 m. Jumlah pohon = 60 ÷ 3 = 20 pohon.' },
    { p: 'Uang Siti Rp50.000. Ia membeli 3 buku masing-masing Rp8.000 dan 2 pulpen masing-masing Rp4.500. Berapa uang kembalian Siti?', ans: 'Rp17.000', w: ['Rp15.000', 'Rp19.000', 'Rp27.000'], exp: 'Total belanja = (3×8.000) + (2×4.500) = 24.000 + 9.000 = 33.000. Kembalian = 50.000 - 33.000 = Rp17.000.' },
    { p: 'Sebuah balok kayu berukuran panjang 12 cm, lebar 5 cm, dan tinggi 4 cm. Berapa volumenya?', ans: '240 cm³', w: ['120 cm³', '200 cm³', '60 cm³'], exp: 'Volume = 12 × 5 × 4 = 240 cm³.' },
    { p: 'Dari 32 murid di kelas, 3/8 bagian mengikuti klub sains. Berapa banyak murid di klub sains?', ans: '12 murid', w: ['8 murid', '16 murid', '18 murid'], exp: '(3/8) × 32 = 3 × 4 = 12 murid.' },
    { p: 'Sebuah kereta melaju dengan kecepatan 70 km/jam selama 3,5 jam. Berapa km jarak yang ditempuhnya?', ans: '245 km', w: ['210 km', '235 km', '280 km'], exp: 'Jarak = 70 × 3,5 = 210 + 35 = 245 km.' },
    { p: 'Lima kotak apel beratnya sama, totalnya 65 kg. Berapa berat 8 kotak apel sejenis?', ans: '104 kg', w: ['96 kg', '112 kg', '80 kg'], exp: '1 kotak = 65 ÷ 5 = 13 kg. Jadi 8 kotak = 8 × 13 = 104 kg.' },
    { p: 'Hitung hasil dari: (120 ÷ 6) × 4 - 15 = ...', ans: '65', w: ['75', '55', '80'], exp: '20 × 4 - 15 = 80 - 15 = 65.' },
    { p: 'Sebuah botol air 1,5 liter dituangkan ke gelas-gelas berkapasitas 250 ml. Berapa gelas yang penuh terisi?', ans: '6 gelas', w: ['4 gelas', '5 gelas', '8 gelas'], exp: '1,5 liter = 1.500 ml. Maka 1.500 ÷ 250 = 6 gelas.' },
    { p: 'Keliling persegi adalah 64 cm. Berapa luas persegi tersebut?', ans: '256 cm²', w: ['128 cm²', '196 cm²', '225 cm²'], exp: 'Sisi = 64 ÷ 4 = 16 cm. Luas = 16 × 16 = 256 cm².' },
    { p: 'Dalam suatu lomba, Bima mendapat nilai 82, 90, 88, dan 100. Berapakah nilai rata-rata Bima?', ans: '90', w: ['88', '92', '86'], exp: '(82 + 90 + 88 + 100) ÷ 4 = 360 ÷ 4 = 90.' },
    { p: 'Perbandingan kelereng Andi dan Budi adalah 2 : 3. Jika jumlah kelereng keduanya 35 butir, berapa kelereng Budi?', ans: '21 butir', w: ['14 butir', '15 butir', '24 butir'], exp: 'Total bagian = 2 + 3 = 5. Budi = (3/5) × 35 = 21 butir.' },
  ].map((item, idx) =>
    makeSelectQ({
      id: `tm-4-${idx + 1}`,
      prompt: item.p,
      hint: 'Uraikan soal menjadi 2 langkah hitungan yang jelas.',
      explanation: item.exp,
      options: buildTextOptions(item.ans, item.w),
    })
  ),
  5: [
    makeSelectQ({
      id: 'tm-5-1',
      prompt: 'Pecahkan teka-teki harga benda ini: 2 buku + 1 pensil = Rp14.000, sedangkan 1 buku + 1 pensil = Rp9.000. Berapa harga 1 pensil?',
      hint: 'Selisih kedua kalimat belanja adalah tepat harga 1 buku!',
      explanation: 'Harga 1 buku = 14.000 - 9.000 = Rp5.000. Maka harga 1 pensil = 9.000 - 5.000 = Rp4.000.',
      visualAid: {
        kind: 'clue-cards',
        clues: [
          '2 buku + 1 pensil berharga Rp14.000.',
          '1 buku + 1 pensil berharga Rp9.000.',
          'Berapa harga 1 buah pensil?',
        ],
      },
      options: buildTextOptions('Rp4.000', ['Rp5.000', 'Rp3.000', 'Rp6.000']),
    }),
    makeSelectQ({
      id: 'tm-5-2',
      prompt: 'Sebuah toko memberi diskon 25% untuk jaket seharga Rp240.000. Berapa harga jaket setelah diskon?',
      hint: '25% = 1/4 dari harga awal.',
      explanation: 'Diskon = 1/4 × 240.000 = Rp60.000. Harga bayar = 240.000 - 60.000 = Rp180.000.',
      options: buildTextOptions('Rp180.000', ['Rp160.000', 'Rp200.000', 'Rp60.000']),
    }),
    makeSelectQ({
      id: 'tm-5-3',
      prompt: 'Jumlah umur Ayah dan Ibu saat ini 72 tahun. Jika perbandingan umur Ayah : Ibu adalah 5 : 4, berapa umur Ayah?',
      hint: 'Total bagian = 5 + 4 = 9 bagian.',
      explanation: '1 bagian = 72 ÷ 9 = 8 tahun. Umur Ayah = 5 × 8 = 40 tahun.',
      options: buildTextOptions('40 tahun', ['32 tahun', '36 tahun', '45 tahun']),
    }),
    makeSelectQ({
      id: 'tm-5-4',
      prompt: 'Hitung hasil dari: 3/4 + 0,5 - 25% = ...',
      hint: 'Ubah semuanya menjadi bentuk desimal atau persen.',
      explanation: '0,75 + 0,50 - 0,25 = 1,00 (atau 1).',
      options: buildTextOptions('1', ['0,75', '1,25', '0,5']),
    }),
    makeSelectQ({
      id: 'tm-5-5',
      prompt: 'Jarak dua kota pada peta adalah 6 cm dengan skala 1 : 500.000. Berapa km jarak sebenarnya kedua kota itu?',
      hint: '6 × 500.000 cm lalu bagi 100.000 untuk mengubah cm menjadi km.',
      explanation: '6 × 500.000 cm = 3.000.000 cm = 30 km.',
      options: buildTextOptions('30 km', ['3 km', '300 km', '15 km']),
    }),
    makeSelectQ({
      id: 'tm-5-6',
      prompt: 'Sebuah kolam berbentuk balok (panjang 4 m, lebar 2 m, kedalaman 1,5 m) diisi air penuh oleh pompa berdebit 1.000 liter/jam. Berapa jam kolam penuh?',
      hint: '1 m³ = 1.000 liter.',
      explanation: 'Volume = 4 × 2 × 1,5 = 12 m³ = 12.000 liter. Waktu = 12.000 ÷ 1.000 = 12 jam.',
      options: buildTextOptions('12 jam', ['6 jam', '8 jam', '15 jam']),
    }),
    makeSelectQ({
      id: 'tm-5-7',
      prompt: 'Dalam lomba matematika, jawaban benar bernilai +4, salah -1, dan tidak dijawab 0. Dari 25 soal, Rina benar 19 dan salah 4 (sisanya kosong). Berapa skor Rina?',
      hint: 'Skor = (19 × 4) - (4 × 1).',
      explanation: '(19 × 4) - 4 = 76 - 4 = 72.',
      options: buildTextOptions('72', ['76', '68', '80'], 'number-token'),
    }),
    makeSelectQ({
      id: 'tm-5-8',
      prompt: 'Rata-rata nilai 4 anak adalah 80. Ketika nilai Dika digabungkan, rata-rata 5 anak menjadi 82. Berapa nilai Dika?',
      hint: 'Jumlah nilai 5 anak dikurangi jumlah nilai 4 anak.',
      explanation: 'Total 5 anak = 5 × 82 = 410. Total 4 anak = 4 × 80 = 320. Nilai Dika = 410 - 320 = 90.',
      options: buildTextOptions('90', ['84', '86', '92'], 'number-token'),
    }),
    makeSelectQ({
      id: 'tm-5-9',
      prompt: 'Sebuah kereta berangkat pukul 08.20 menempuh jarak 210 km dengan kecepatan 60 km/jam. Pukul berapa kereta tiba?',
      hint: 'Waktu tempuh = 210 ÷ 60 = 3,5 jam (3 jam 30 menit).',
      explanation: '08.20 + 3 jam 30 menit = pukul 11.50.',
      options: buildTextOptions('11.50', ['11.20', '12.10', '10.50']),
    }),
    makeSelectQ({
      id: 'tm-5-10',
      prompt: 'Pecahkan teka-teki bilangan ini: Jika X adalah bilangan yang memenuhi (X ÷ 4) + 13 = 25, berapakah 2 × X?',
      hint: 'Cari X terlebih dulu dengan mundur dari 25 - 13.',
      explanation: 'X ÷ 4 = 12 -> X = 48. Maka 2 × X = 2 × 48 = 96.',
      options: buildTextOptions('96', ['48', '72', '100'], 'number-token'),
    }),
    makeSelectQ({
      id: 'tm-5-11',
      prompt: 'Di sebuah ruangan terdapat 6 orang dan setiap orang berjabat tangan tepat satu kali dengan setiap orang lainnya. Berapa jumlah jabat tangan seluruhnya?',
      hint: 'Orang ke-1 jabat 5 orang, ke-2 jabat 4 orang baru, dst: 5+4+3+2+1.',
      explanation: '5 + 4 + 3 + 2 + 1 = 15 jabat tangan.',
      options: buildTextOptions('15 kali', ['12 kali', '30 kali', '18 kali']),
    }),
    makeSelectQ({
      id: 'tm-5-12',
      prompt: 'Sebuah taman lingkaran berjari-jari 14 m akan ditanami rumput. Berapa luas area rumputnya? (π = 22/7)',
      hint: 'Luas lingkaran = π × r × r.',
      explanation: 'L = (22/7) × 14 × 14 = 22 × 2 × 14 = 616 m².',
      options: buildTextOptions('616 m²', ['88 m²', '308 m²', '440 m²']),
    }),
  ],
};

const MATH_BANKS: Record<string, QBankByLevel> = {
  'berburu-angka': BERBURU_ANGKA,
  'ayo-berhitung': AYO_BERHITUNG,
  penjumlahan: PENJUMLAHAN,
  pengurangan: PENGURANGAN,
  perkalian: PERKALIAN,
  pembagian: PEMBAGIAN,
  'bangun-datar': BANGUN_DATAR,
  'bangun-ruang': BANGUN_RUANG,
  pecahan: PECAHAN,
  'pola-bilangan': POLA_BILANGAN,
  'tantangan-matematika': TANTANGAN_MATEMATIKA,
};

export function getMathBank(gameId: string, level: 1 | 2 | 3 | 4 | 5): QuestionItem[] | null {
  return MATH_BANKS[gameId]?.[level] ?? null;
}
