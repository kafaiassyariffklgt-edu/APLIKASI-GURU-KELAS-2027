# Buku RPH: cara pasang
1. Google Sheet baharu > Extensions > Apps Script. Tampal Code.gs, pilih fungsi `setup`, Run, benarkan akses. Salin kedua-dua token daripada log.
2. Tab TETAPAN:
   - NAMA_PROGRAM, NAMA_GURU
   - URL_RPT: https://kafaiassyariffklgt-edu.github.io/API-RPT-2027
   - URL_TAKWIM: https://kafaiassyariffklgt-edu.github.io/API-takwim_sekolah_selangor_2027/takwim.json
2b. Tab TEMPLAT (dijana oleh setup): lajur subjek, objektif, aktiviti, refleksi. Placeholder: {tajuk}, {tajuk_kecil}, {subjek}, {kelas}, {tahun}, {masa}, {minit}, {kurikulum}. Baris subjek `*` jadi fallback. Jana RPH akan isi objektif/aktiviti/refleksi guna templat ini (status kekal Draf; guru boleh edit).
3. Tab JADUAL: File > Import > jadual.csv > Replace current sheet. Matikan "Convert text to numbers, dates".
4. Menu Buku RPH (muat semula Sheet) > Semak sistem. Baca tab LOG.
5. Apps Script > Deploy > New deployment > Web app. Execute as: Me. Access: Anyone. Salin URL /exec.
6. Muat naik index.html, sw.js, manifest.webmanifest, icon.svg ke repo GitHub Pages baharu.
7. Buka di telefon > Tetapan > URL dan token > Sambung. Kemudian "Add to Home screen".

Selepas ubah Code.gs, deploy versi baharu. Jangan letak token dalam repo. Satu Sheet untuk seorang guru.
