# Jangan Keluar Saat Malam Satu Suro

Template cerita horor siluet 2D berdurasi tepat 15 menit. Cerita dapat diedit langsung pada `src/story.ts`.

## Pratinjau

Komposisi tersedia:

- `SatuSuro` — cerita utama, 15 menit, 1280×720, 30 fps
- `SatuSuroPreview` — pratinjau 15 detik
- `BisMalam` — contoh animasi sebelumnya

## Referensi karakter

Lembar referensi campuran tradisional dan modern tersedia di `references/character-board.svg`. Karakter utamanya:

- **Arga:** tokoh modern dengan kaos dan jaket
- **Ibu:** siluet tradisional dengan kebaya dan kain lurik
- **Penyeru:** tokoh supernatural bertopeng kosong dan kain terurai

## Persyaratan

- Node.js 24 atau lebih baru
- NPM

## Menjalankan proyek

```bash
npm install
npm run dev
```

## Merender video

```bash
npm run render:preview
npm run render:story
```

Hasil render tersimpan di direktori `out/`.
