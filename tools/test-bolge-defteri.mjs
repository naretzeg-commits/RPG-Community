import assert from 'node:assert/strict';
import { ORNEK_BOLGELER, bolgeEkle, bolgeSil, bolgeMarkdown, bolgeListeHtml } from '../assets/tools/bolge-defteri.js';

let liste = [...ORNEK_BOLGELER];
assert.equal(liste.length, 2);
liste = bolgeEkle(liste, { ad: 'Kuzey Boğazı', sahip: 'Liman Birliği', baskent: 'Fenerköy', kaynak: 'Balık', sinir: 'Deniz', durum: 'Sakin' });
assert.equal(liste.length, 3);
assert.ok(bolgeMarkdown(liste, 'Test Evreni').includes('Kuzey Boğazı'));
assert.ok(bolgeListeHtml(liste).includes('data-sil='));
liste = bolgeSil(liste, liste[2].id);
assert.equal(liste.length, 2);
console.log('Bölge defteri testi geçti');
