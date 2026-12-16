// Malý generátor QR kódů (bajtový režim, korekce chyb M, verze 1–10), aby web nepotřeboval další knihovnu.
// Postup podle normy ISO/IEC 18004, struktura podle známé implementace Project Nayuki (MIT).
// Vrací SVG cestu, kde jeden modul = 1 jednotka.

// Korekce M: počet ECC bajtů v bloku a počet bloků pro verze 1–10.
const ECC_NA_BLOK = [10, 16, 26, 18, 24, 16, 18, 22, 22, 26];
const POCET_BLOKU = [1, 1, 1, 2, 2, 4, 4, 4, 5, 5];

function rawModuly(ver) {
  let n = (16 * ver + 128) * ver + 64;
  if (ver >= 2) {
    const zarovnani = Math.floor(ver / 7) + 2;
    n -= (25 * zarovnani - 10) * zarovnani - 55;
    if (ver >= 7) n -= 36;
  }
  return n;
}

const datoveBajty = (ver) => Math.floor(rawModuly(ver) / 8) - ECC_NA_BLOK[ver - 1] * POCET_BLOKU[ver - 1];

// Násobení v GF(256) s polynomem 0x11D.
function nasob(x, y) {
  let z = 0;
  for (let i = 7; i >= 0; i--) {
    z = (z << 1) ^ ((z >>> 7) * 0x11d);
    z ^= ((y >>> i) & 1) * x;
  }
  return z & 0xff;
}

function rsDelitel(stupen) {
  const vysledek = new Array(stupen - 1).fill(0).concat([1]);
  let koren = 1;
  for (let i = 0; i < stupen; i++) {
    for (let j = 0; j < stupen; j++) {
      vysledek[j] = nasob(vysledek[j], koren);
      if (j + 1 < stupen) vysledek[j] ^= vysledek[j + 1];
    }
    koren = nasob(koren, 0x02);
  }
  return vysledek;
}

function rsZbytek(data, delitel) {
  const vysledek = new Array(delitel.length).fill(0);
  for (const b of data) {
    const faktor = b ^ vysledek.shift();
    vysledek.push(0);
    delitel.forEach((c, i) => {
      vysledek[i] ^= nasob(c, faktor);
    });
  }
  return vysledek;
}

function poziceZarovnani(ver, velikost) {
  if (ver === 1) return [];
  const pocet = Math.floor(ver / 7) + 2;
  const krok = Math.floor((ver * 8 + pocet * 3 + 5) / (pocet * 4 - 4)) * 2;
  const vysledek = [];
  for (let i = 0; i < pocet - 1; i++) vysledek.push(velikost - 7 - i * krok);
  vysledek.push(6);
  return vysledek.reverse();
}

const MASKY = [
  (x, y) => (x + y) % 2 === 0,
  (x, y) => y % 2 === 0,
  (x) => x % 3 === 0,
  (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
  (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
  (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
];

function zakoduj(text) {
  const bajty = Array.from(new TextEncoder().encode(text));
  let ver = 1;
  while (ver <= 10 && 4 + (ver < 10 ? 8 : 16) + bajty.length * 8 > datoveBajty(ver) * 8) ver++;
  if (ver > 10) throw new Error('Text je na QR kód příliš dlouhý');

  // Datové bity: režim, délka, bajty, zakončení a výplň.
  const bity = [];
  const pridej = (hodnota, delka) => {
    for (let i = delka - 1; i >= 0; i--) bity.push((hodnota >>> i) & 1);
  };
  pridej(0b0100, 4);
  pridej(bajty.length, ver < 10 ? 8 : 16);
  bajty.forEach((b) => pridej(b, 8));
  const kapacita = datoveBajty(ver) * 8;
  pridej(0, Math.min(4, kapacita - bity.length));
  pridej(0, (8 - (bity.length % 8)) % 8);
  for (let vypln = 0xec; bity.length < kapacita; vypln ^= 0xec ^ 0x11) pridej(vypln, 8);
  const data = [];
  for (let i = 0; i < bity.length; i += 8) data.push(parseInt(bity.slice(i, i + 8).join(''), 2));

  // Bloky s Reed–Solomonovou korekcí a jejich proložení.
  const pocetBloku = POCET_BLOKU[ver - 1];
  const eccDelka = ECC_NA_BLOK[ver - 1];
  const rawBajty = Math.floor(rawModuly(ver) / 8);
  const kratkych = pocetBloku - (rawBajty % pocetBloku);
  const kratkaDelka = Math.floor(rawBajty / pocetBloku);
  const delitel = rsDelitel(eccDelka);
  const bloky = [];
  for (let i = 0, k = 0; i < pocetBloku; i++) {
    const dat = data.slice(k, k + kratkaDelka - eccDelka + (i < kratkych ? 0 : 1));
    k += dat.length;
    const ecc = rsZbytek(dat, delitel);
    if (i < kratkych) dat.push(0);
    bloky.push(dat.concat(ecc));
  }
  const kodova = [];
  for (let i = 0; i < bloky[0].length; i++) {
    bloky.forEach((blok, j) => {
      if (i !== kratkaDelka - eccDelka || j >= kratkych) kodova.push(blok[i]);
    });
  }

  // Matice a funkční vzory.
  const velikost = ver * 4 + 17;
  const moduly = Array.from({ length: velikost }, () => new Array(velikost).fill(false));
  const funkcni = Array.from({ length: velikost }, () => new Array(velikost).fill(false));
  const nastav = (x, y, tmavy) => {
    moduly[y][x] = tmavy;
    funkcni[y][x] = true;
  };

  for (let i = 0; i < velikost; i++) {
    nastav(6, i, i % 2 === 0);
    nastav(i, 6, i % 2 === 0);
  }
  for (const [cx, cy] of [
    [3, 3],
    [velikost - 4, 3],
    [3, velikost - 4],
  ]) {
    for (let dy = -4; dy <= 4; dy++) {
      for (let dx = -4; dx <= 4; dx++) {
        const vzd = Math.max(Math.abs(dx), Math.abs(dy));
        const x = cx + dx;
        const y = cy + dy;
        if (x >= 0 && x < velikost && y >= 0 && y < velikost) nastav(x, y, vzd !== 2 && vzd !== 4);
      }
    }
  }
  const zarovnani = poziceZarovnani(ver, velikost);
  const posledni = zarovnani.length - 1;
  zarovnani.forEach((ax, i) => {
    zarovnani.forEach((ay, j) => {
      if ((i === 0 && j === 0) || (i === 0 && j === posledni) || (i === posledni && j === 0)) return;
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) nastav(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
      }
    });
  });

  const kresliFormat = (maska) => {
    const d = (0 << 3) | maska; // úroveň M má formátové bity 00
    let zb = d;
    for (let i = 0; i < 10; i++) zb = (zb << 1) ^ ((zb >>> 9) * 0x537);
    const b = ((d << 10) | zb) ^ 0x5412;
    const bit = (i) => ((b >>> i) & 1) !== 0;
    for (let i = 0; i <= 5; i++) nastav(8, i, bit(i));
    nastav(8, 7, bit(6));
    nastav(8, 8, bit(7));
    nastav(7, 8, bit(8));
    for (let i = 9; i < 15; i++) nastav(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) nastav(velikost - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i++) nastav(8, velikost - 15 + i, bit(i));
    nastav(8, velikost - 8, true);
  };
  kresliFormat(0);

  if (ver >= 7) {
    let zb = ver;
    for (let i = 0; i < 12; i++) zb = (zb << 1) ^ ((zb >>> 11) * 0x1f25);
    const b = (ver << 12) | zb;
    for (let i = 0; i < 18; i++) {
      const tmavy = ((b >>> i) & 1) !== 0;
      const a = velikost - 11 + (i % 3);
      const c = Math.floor(i / 3);
      nastav(a, c, tmavy);
      nastav(c, a, tmavy);
    }
  }

  // Rozmístění kódových slov cik-cak zdola nahoru.
  let i = 0;
  for (let vpravo = velikost - 1; vpravo >= 1; vpravo -= 2) {
    if (vpravo === 6) vpravo = 5;
    for (let svisle = 0; svisle < velikost; svisle++) {
      for (let j = 0; j < 2; j++) {
        const x = vpravo - j;
        const nahoru = ((vpravo + 1) & 2) === 0;
        const y = nahoru ? velikost - 1 - svisle : svisle;
        if (!funkcni[y][x] && i < kodova.length * 8) {
          moduly[y][x] = ((kodova[i >>> 3] >>> (7 - (i & 7))) & 1) !== 0;
          i++;
        }
      }
    }
  }

  // Vybereme masku s nejmenší penalizací.
  const sMaskou = (m) => moduly.map((radek, y) => radek.map((v, x) => (funkcni[y][x] ? v : v !== MASKY[m](x, y))));
  let nejlepsi = null;
  for (let m = 0; m < 8; m++) {
    kresliFormat(m);
    const mat = sMaskou(m);
    const p = penalizace(mat);
    if (!nejlepsi || p < nejlepsi.p) nejlepsi = { m, p };
  }
  kresliFormat(nejlepsi.m);
  return sMaskou(nejlepsi.m);
}

function penalizace(mat) {
  const n = mat.length;
  let p = 0;
  const radky = mat.map((r) => r.map(Number).join(''));
  const sloupce = mat[0].map((_, x) => mat.map((r) => Number(r[x])).join(''));
  for (const s of radky.concat(sloupce)) {
    for (const beh of s.match(/0{5,}|1{5,}/g) || []) p += beh.length - 2;
    p += [...s.matchAll(/(?=00001011101|10111010000)/g)].length * 40;
  }
  for (let y = 0; y < n - 1; y++) {
    for (let x = 0; x < n - 1; x++) {
      const c = mat[y][x];
      if (c === mat[y][x + 1] && c === mat[y + 1][x] && c === mat[y + 1][x + 1]) p += 3;
    }
  }
  const tmavych = mat.flat().filter(Boolean).length;
  p += Math.floor(Math.abs(tmavych * 20 - n * n * 10) / (n * n)) * 10;
  return p;
}

// Vrací { velikost, cesta } pro <svg viewBox={`0 0 ${velikost} ${velikost}`}><path d={cesta} /></svg>.
export function qrSvg(text) {
  const mat = zakoduj(text);
  let cesta = '';
  mat.forEach((radek, y) => {
    let x = 0;
    while (x < radek.length) {
      if (!radek[x]) {
        x++;
        continue;
      }
      const start = x;
      while (x < radek.length && radek[x]) x++;
      cesta += `M${start} ${y}h${x - start}v1h-${x - start}z`;
    }
  });
  return { velikost: mat.length, cesta };
}
