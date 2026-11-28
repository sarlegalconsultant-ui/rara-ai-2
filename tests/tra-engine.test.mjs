// Uji otomatis mesin intent + format + parser Tanya Rara.
// Mesin diekstrak langsung dari app.jsx (antara penanda TRA ENGINE) supaya
// kontrak backend dan renderer tetap satu sumber.
// Jalankan: node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = fs.readFileSync(path.join(root, 'app.jsx'), 'utf8');
const start = source.indexOf('// --- TRA ENGINE:START ---');
const end = source.indexOf('// --- TRA ENGINE:END ---');
assert.ok(start !== -1 && end > start, 'penanda TRA ENGINE tidak ditemukan di app.jsx');
const engineSource = source.slice(start, end);
const TraEngine = vm.runInNewContext(engineSource + '\n;TraEngine;', {});

const TABLE = [
    '| Aspek Pembeda | PKWT | PKWTT |',
    '| --- | --- | --- |',
    '| Jangka Waktu | Terbatas pada jangka waktu tertentu [1] | Tidak dibatasi waktu |',
    '| Masa Percobaan | Tidak diperbolehkan | Maksimal 3 bulan |'
].join('\n');

// ---------- 1. Intent & format ----------
test('deteksi intent: tabel vs penjelasan vs daftar vs kronologi vs hitungan vs draf', () => {
    const cases = [
        ['Buatkan tabel perbedaan PKWT dan PKWTT.', 'table', 'table_generation'],
        ['buatkan perbedaan pkwt dan pkwt menggunakan tabel', 'table', 'table_generation'],
        ['Jelaskan perbedaan PKWT dan PKWTT.', 'text', 'legal_explanation'],
        ['Buatkan daftar dokumen yang dibutuhkan untuk pendirian PT.', 'list', 'list_generation'],
        ['Bandingkan ketentuan dalam dua peraturan ini.', 'comparison', 'legal_comparison'],
        ['Buatkan kronologi proses PHK.', 'timeline', 'timeline'],
        ['Hitungkan denda keterlambatan sebesar 3% dari sisa outstanding.', 'calculation', 'legal_calculation'],
        ['Buatkan draft perjanjian penyelesaian utang.', 'document', 'legal_drafting'],
        ['Jelaskan Pasal tersebut.', 'text', 'legal_explanation'],
        ['Buatkan tabel perbandingan, lalu jelaskan kesimpulannya.', 'table', 'table_generation'],
        ['Analisis risiko hukum dari klausul penalti ini.', 'risk', 'risk_assessment'],
        ['Terjemahkan pasal ini ke dalam bahasa Inggris.', 'translation', 'translation'],
        ['Ringkas dokumen kontrak ini.', 'summary', 'document_summary']
    ];
    cases.forEach(([question, outputType, intent]) => {
        const spec = TraEngine.detectIntent(question);
        assert.equal(spec.output_type, outputType, 'format untuk: ' + question);
        assert.equal(spec.intent, intent, 'intent untuk: ' + question);
    });
});

test('deteksi intent tidak memaksa format pada pertanyaan sederhana', () => {
    const spec = TraEngine.detectIntent('Apa kabar, Rara?');
    assert.equal(spec.output_type, 'text');
    assert.equal(spec.explicit, false);
});

test('instruksi format memuat kontrak metadata dan aturan tabel per baris', () => {
    const spec = TraEngine.detectIntent('Buatkan tabel perbedaan PKWT dan PKWTT.');
    const directive = TraEngine.formatDirective(spec);
    assert.match(directive, /<<rara output=table title="judul singkat">>/);
    assert.match(directive, /baris pemisah \(---\)/);
    assert.match(directive, /JANGAN menulis seluruh tabel dalam satu baris/);
    assert.match(directive, /Jangan mengarang nomor pasal/);

    const narrative = TraEngine.formatDirective(TraEngine.detectIntent('Jelaskan Pasal 81.'));
    assert.doesNotMatch(narrative, /<<rara output=/);
    assert.match(narrative, /Jangan memaksakan tabel/);
});

// ---------- 2. Kontrak output: metadata ----------
test('metadata format dibaca dan dibersihkan dari isi jawaban', () => {
    const result = TraEngine.parseEnvelope('<<rara output=table title="Perbandingan PKWT dan PKWTT">>\n' + TABLE);
    assert.equal(result.envelope.output_type, 'table');
    assert.equal(result.envelope.title, 'Perbandingan PKWT dan PKWTT');
    assert.ok(result.body.startsWith('| Aspek Pembeda'));
    assert.doesNotMatch(result.body, /<<rara/);
});

test('metadata rusak/asing tidak ikut tampil ke pengguna', () => {
    const result = TraEngine.parseEnvelope('<<rara output=comparison_table>>\nJawaban.');
    assert.equal(result.envelope.output_type, 'comparison');
    assert.equal(result.body, 'Jawaban.');
    assert.equal(TraEngine.parseEnvelope('<<rara format=table>>\nJawaban.').body, 'Jawaban.');
});

// ---------- 3. Tabel markdown ----------
test('tabel markdown standar diparse menjadi kolom dan baris', () => {
    const blocks = TraEngine.parseBlocks(TABLE);
    assert.equal(blocks.length, 1);
    assert.equal(blocks[0].type, 'table');
    assert.deepEqual(Array.from(blocks[0].columns), ['Aspek Pembeda', 'PKWT', 'PKWTT']);
    assert.equal(blocks[0].rows.length, 2);
    assert.match(blocks[0].rows[0][1], /\[1\]/);
});

test('tabel tanpa baris pemisah tetap dikenali (header + data)', () => {
    const blocks = TraEngine.parseBlocks('| Aspek | PKWT | PKWTT |\n| Jangka waktu | Terbatas | Tidak terbatas |');
    assert.equal(blocks[0].type, 'table');
    assert.equal(blocks[0].rows.length, 1);
});

test('tabel dengan baris kosong di antaranya tidak terpotong', () => {
    const blocks = TraEngine.parseBlocks('| A | B |\n| --- | --- |\n| 1 | 2 |\n\n| 3 | 4 |');
    assert.equal(blocks.length, 1);
    assert.equal(blocks[0].rows.length, 2);
});

test('tabel tanpa pipa luar dan sel berisi pipa ter-escape tetap benar', () => {
    const blocks = TraEngine.parseBlocks('Aspek | Nilai | Catatan\n--- | --- | ---\nDenda | 3% | a \\| b');
    assert.equal(blocks[0].type, 'table');
    assert.deepEqual(Array.from(blocks[0].columns), ['Aspek', 'Nilai', 'Catatan']);
    assert.equal(blocks[0].rows[0][2], 'a | b');
});

test('jawaban satu baris bergaya tabel tidak dianggap tabel dan pipanya tidak tampil mentah', () => {
    const broken = '| Aspek Pembeda | PKWT | PKWTT | to Perusahaan** yang menyebut kompensasi.';
    const blocks = TraEngine.parseBlocks(broken);
    assert.equal(blocks[0].type, 'paragraph');
    const html = TraEngine.blockToHtml(blocks[0]);
    assert.doesNotMatch(html, /^\|/);
    assert.doesNotMatch(html, /\| Aspek/);
    assert.match(html, /Aspek Pembeda · PKWT · PKWTT/);
});

test('baris dengan dua pipa dalam kalimat biasa tidak dijadikan tabel', () => {
    const blocks = TraEngine.parseBlocks('Rasio A | B pada kontrak ini adalah 1:2.');
    assert.equal(blocks[0].type, 'paragraph');
});

// ---------- 4. Teks terstruktur ----------
test('heading, paragraf, daftar bernomor, bullet, dan kutipan diparse', () => {
    const blocks = TraEngine.parseBlocks([
        '## Kesimpulan',
        'PKWT dibatasi waktu.',
        '',
        '1. Siapkan dokumen.',
        '2. Daftarkan ke instansi.',
        '',
        '- Poin tambahan',
        '- Poin kedua',
        '',
        '> Kutipan pasal'
    ].join('\n'));
    const types = blocks.map(block => block.type).join(',');
    assert.equal(types, 'heading,paragraph,list,list,quote');
    assert.equal(blocks[2].ordered, true);
    assert.equal(blocks[2].items.length, 2);
    assert.equal(blocks[3].ordered, false);
    assert.equal(blocks[4].text, 'Kutipan pasal');
});

test('rincian menjorok menempel pada item daftar induknya', () => {
    const blocks = TraEngine.parseBlocks('1. Dokumen utama\n   - Lampiran KTP\n2. Dokumen kedua');
    const list = blocks.find(block => block.type === 'list');
    assert.equal(list.items.length, 2);
    assert.match(list.items[0], /Lampiran KTP/);
});

test('HTML blok aman (escape) dan mendukung bold/italic/kode', () => {
    const html = TraEngine.blockToHtml({ type: 'paragraph', text: '<script>alert(1)</script> **tebal** *miring* `kode`' });
    assert.doesNotMatch(html, /<script>/);
    assert.match(html, /&lt;script&gt;/);
    assert.match(html, /<strong>tebal<\/strong>/);
    assert.match(html, /<em>miring<\/em>/);
    assert.match(html, /<code>kode<\/code>/);
});

// ---------- 5. Validasi + pemilihan renderer ----------
test('format tabel tanpa tabel nyata jatuh ke renderer teks (degraded)', () => {
    const spec = TraEngine.detectIntent('Buatkan tabel perbedaan PKWT dan PKWTT.');
    const analyzed = TraEngine.analyze('Maaf, saya jelaskan dalam paragraf saja.', spec);
    assert.equal(analyzed.mode, 'text');
    assert.equal(analyzed.degraded, true);
});

test('format tabel dengan tabel valid memilih renderer tabel', () => {
    const spec = TraEngine.detectIntent('Buatkan tabel perbedaan PKWT dan PKWTT.');
    const analyzed = TraEngine.analyze('Berikut tabelnya.\n\n' + TABLE, spec);
    assert.equal(analyzed.mode, 'table');
    assert.equal(analyzed.degraded, false);
});

test('kronologi, perbandingan, risiko, perhitungan, dan dokumen memilih mode yang tepat', () => {
    const table = TABLE;
    assert.equal(TraEngine.analyze(table, { output_type: 'timeline' }).mode, 'timeline');
    assert.equal(TraEngine.analyze(table, { output_type: 'comparison' }).mode, 'comparison');
    assert.equal(TraEngine.analyze(table, { output_type: 'risk' }).mode, 'risk');
    assert.equal(TraEngine.analyze('## Parameter\n1. Nilai', { output_type: 'calculation' }).mode, 'calculation');
    assert.equal(TraEngine.analyze('# PERJANJIAN\n\nPara pihak...', { output_type: 'document' }).mode, 'document');
});

test('tabel yang muncul tanpa permintaan tetap dirender sebagai tabel', () => {
    const analyzed = TraEngine.analyze(TABLE, { output_type: 'text' });
    assert.equal(analyzed.mode, 'table');
});

// ---------- 6. Ekspor & sitasi ----------
test('tabel dapat diekspor ke markdown, TSV, dan HTML aksesibel', () => {
    const table = TraEngine.parseBlocks(TABLE)[0];
    const markdown = TraEngine.tableToMarkdown(table);
    assert.match(markdown, /^\| Aspek Pembeda \| PKWT \| PKWTT \|/);
    assert.match(markdown, /\| --- \| --- \| --- \|/);
    assert.equal(TraEngine.tableToTsv(table).split('\n')[0], 'Aspek Pembeda\tPKWT\tPKWTT');
    const html = TraEngine.tableToHtml(table, 'Perbandingan');
    assert.match(html, /<caption>Perbandingan<\/caption>/);
    assert.match(html, /<th scope="col">/);
});

test('nomor sitasi dikumpulkan unik dan sesuai urutan', () => {
    assert.deepEqual(Array.from(TraEngine.citedNumbers('a [2] b [1] c [2] d [12]')), [2, 1, 12]);
    assert.deepEqual(Array.from(TraEngine.citedNumbers('tanpa sitasi')), []);
});
