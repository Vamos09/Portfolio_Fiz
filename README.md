# Ahmad Hafizuddin — Portfolio
Buka `index.html` terus dalam browser. Semua kandungan boleh diubah di bahagian atas `script.js`.
- Gambar profil: letak `assets/profile.png` (auto ganti placeholder)
- Gambar sijil: letak sijil SKM di `assets/certificate-skm.jpg`; klik imej sijil pada laman untuk besarkan
- Tambah projek: dalam `script.js`, cari `const PORTFOLIO = [` dan tampal salinan template di bawah penanda `ADD NEW PORTFOLIO ITEMS` sebelum `END ADD AREA`. Tukar `id` kepada nilai unik dan isi tajuk, penerangan, ciri, tag serta pautan projek.
- Gambar projek: letak fail dalam `assets/` dan gunakan laluannya dalam `images`, contohnya `assets/nama-projek.png`. Imej kad mengekalkan nisbah asal dan tidak dipotong.
- Penapis projek: nilai `groups` mesti sepadan dengan `Web System`, `Website`, `Apps`, `Figma` atau `Mobile`. Letak `links: [["Nama butang", "URL"]]` untuk butang ke projek; gunakan `links: []` jika tiada pautan.
- Portfolio mengandungi lima kad `Sample` untuk menguji skrol mendatar pada desktop dan mobile; buang atau gantikan sebelum diterbitkan.
- Borang contact: tanpa `FORM_ENDPOINT`, borang membuka draf emel untuk disemak dan dihantar oleh pelawat. Isi URL Formspree untuk penghantaran terus.
- Push ke GitHub: dari root repo, jalankan `git add portfolio/script.js portfolio/assets/nama-projek.png`, `git commit -m "Add portfolio project"`, kemudian `git push`.
- Publish: upload ke GitHub, Settings > Pages > main / root
