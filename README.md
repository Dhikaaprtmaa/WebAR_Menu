# Menu AR — Web Pilihan Menu

Ringkasan singkat: halaman ini menampilkan pilihan menu (Burger, Pizza, Strawberry Cake, Burrito, Creamed Ice Coffee, Coffee Latte). Klik sebuah kartu atau tombol "Buka AR" untuk membuka link AR yang sudah Anda sediakan.

Preview cepat:

1. Buka folder dan jalankan preview file `index.html` di browser.
2. Atau jalankan simple HTTP server dari command line:

```bash
cd "$(dirname "$(realpath "$0")")" || exit
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

Files:
- index.html — halaman utama
- styles.css — stylesheet
- script.js — interaksi (klik, keyboard, pencarian)

Images:
- Letakkan gambar menu di folder `assets/` dengan nama berikut (case-sensitive):
	- `burger.jpg` — Burger
	- `pizza.jpg` — Pizza
	- `strawberry_cake.jpg` — Strawberry Cake
	- `burrito.jpg` — Burrito
	- `ice_coffee.jpg` — Creamed Ice Coffee
	- `coffee_latte.jpg` — Coffee Latte

Gunakan format JPG/PNG/WebP. Jika Anda sudah mengupload gambar di folder tersebut, halaman akan menampilkannya otomatis.

Jika Anda ingin saya menambahkan gambar menu, animasi, atau meng-hosting file ini untuk demo, beri tahu saya.
