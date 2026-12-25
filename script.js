
const a = document.getElementById('a');
const b = document.getElementById('b');
const operasi = document.getElementById('operasi');

const layar = document.getElementById('hasil');
const prosesBiner = document.getElementById('prosesBiner');
const carryLayar = document.getElementById('carry');
const registerLayar = document.getElementById('register');

const tombolHitung = document.getElementById('simpan');
const tombolReset = document.getElementById('reset');

// Register penyimpan hasil
let register = null;

// Konversi angka ke biner 4-bit
const biner = n => (n & 15).toString(2).padStart(4, '0');

// Validasi input angka 0-15
const valid = input => {
  const n = Number(input.value);

  return input.value !== '' &&
    Number.isInteger(n) &&
    n >= 0 &&
    n <= 15;
};

// Daftar operasi
const daftar = {
  tambah: {
    simbol: '+',
    hitung: (x, y) => x + y
  },

  kurang: {
    simbol: '-',
    hitung: (x, y) => x - y
  },

  and: {
    simbol: 'AND',
    hitung: (x, y) => x & y
  },

  or: {
    simbol: 'OR',
    hitung: (x, y) => x | y
  },

  xor: {
    simbol: 'XOR',
    hitung: (x, y) => x ^ y
  }
};

// Animasi hasil
function animasi() {
  layar.animate(
    [
      { transform: 'scale(0.95)', opacity: 0.4 },
      { transform: 'scale(1)', opacity: 1 }
    ],
    { duration: 250 }
  );
}

// Proses perhitungan
function proses() {

  // Validasi angka
  if (!valid(a) || !valid(b)) {
    layar.textContent = 'Isi angka 0-15';
    layar.style.color = '#ff9b9b';

    prosesBiner.textContent = '-';
    carryLayar.textContent = '-';

    return;
  }

  const x = Number(a.value);
  const y = Number(b.value);

  const pilihan = operasi.value;
  const op = daftar[pilihan];

  // Perhitungan
  const mentah = op.hitung(x, y);

  // Hasil dibatasi 4-bit
  const hasil = mentah & 15;

  // Default carry dan borrow
  let carry = 0;
  let borrow = 0;

  // Menghitung carry penjumlahan
  if (pilihan === 'tambah') {
    carry = mentah > 15 ? 1 : 0;
  }

  // Menghitung borrow pengurangan
  if (pilihan === 'kurang') {
    borrow = x < y ? 1 : 0;
  }

  // Menampilkan hasil desimal dan biner
  layar.textContent = `${biner(hasil)} (${hasil})`;

  // Menampilkan proses operasi biner
  prosesBiner.textContent =
    `${biner(x)} ${op.simbol} ${biner(y)} = ${biner(hasil)}`;

  // Menampilkan carry atau borrow
  if (pilihan === 'tambah') {
    carryLayar.textContent = `Carry: ${carry}`;
  } else if (pilihan === 'kurang') {
    carryLayar.textContent = `Borrow: ${borrow}`;
  } else {
    carryLayar.textContent = 'Carry: 0';
  }

  // Simpan hasil ke register
  register = hasil;

  registerLayar.textContent =
    `${biner(register)} (${register})`;

  // Warna hasil normal
  layar.style.color = '#7df9c1';

  animasi();
}

// Tombol hitung
tombolHitung.addEventListener('click', proses);

// Tombol reset
tombolReset.addEventListener('click', () => {

  a.value = '';
  b.value = '';

  operasi.value = 'tambah';

  layar.textContent = '0000 (0)';
  prosesBiner.textContent = '0000';
  carryLayar.textContent = 'Carry: 0';

  // Kosongkan register
  register = null;
  registerLayar.textContent = 'Belum ada data';

  layar.style.color = '#7df9c1';

  a.focus();
});

// Tekan Enter untuk menghitung
[a, b].forEach(input => {
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      proses();
    }
  });
});
