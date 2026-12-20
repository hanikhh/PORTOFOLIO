from pathlib import Path
import pandas as pd

rows = [
    (
        1,
        "Pengiriman",
        5,
        "Barang sampai lebih cepat dari estimasi dan kemasan sangat rapi.",
    ),
    (
        2,
        "Kualitas Produk",
        1,
        "Produk rusak saat diterima, tombol tidak berfungsi sama sekali.",
    ),
    (3, "Harga", 4, "Harga sepadan dengan kualitas bahan yang didapat."),
    (4, "Pelayanan", 2, "CS lambat merespons saat ditanya soal status resi."),
    (5, "Pengiriman", 5, "Kurir ramah dan paket tiba dalam kondisi utuh."),
    (
        6,
        "Kualitas Produk",
        2,
        "Warna agak berbeda dari foto dan jahitan kurang rapi.",
    ),
    (7, "Harga", 1, "Terlalu mahal untuk kualitas yang sangat standar."),
    (
        8,
        "Pelayanan",
        5,
        "Admin membantu proses penukaran ukuran dengan sangat cepat.",
    ),
    (9, "Pengiriman", 3, "Pengiriman standar, sesuai jadwal estimasi."),
    (
        10,
        "Kualitas Produk",
        5,
        "Bahan tebal, nyaman dipakai, dan sangat memuaskan.",
    ),
    (11, "Pelayanan", 1, "Komplain belum ditanggapi setelah dua hari."),
    (12, "Harga", 5, "Dapat promo diskon dan kualitas barang tetap bagus."),
    (13, "Pengiriman", 2, "Resi baru terupdate setelah tiga hari pesanan dibuat."),
    (14, "Kualitas Produk", 4, "Fungsi berjalan baik, hanya dus sedikit penyok."),
    (15, "Pelayanan", 4, "Respon cukup ramah dan informatif."),
    (16, "Harga", 3, "Harga biasa saja, tidak terlalu murah maupun mahal."),
    (17, "Pengiriman", 1, "Paket nyasar ke alamat lain dan terlambat seminggu."),
    (
        18,
        "Kualitas Produk",
        5,
        "Sangat bagus, sesuai ekspektasi dan awet digunakan.",
    ),
    (19, "Pelayanan", 3, "Penanganan cukup, meski harus menunggu antrean."),
    (20, "Harga", 2, "Kurang worth it dibanding produk sejenis di toko lain."),
]

df = pd.DataFrame(rows, columns=["id_ulasan", "aspek", "rating", "teks_ulasan"])


def tetapkan_sentimen(rating):
  if rating >= 4:
    return "Positif"
  elif rating == 3:
    return "Netral"
  return "Negatif"


def tetapkan_prioritas(row):
  if row["label_sentimen"] == "Negatif":
    if row["aspek"] in ["Kualitas Produk", "Pengiriman"]:
      return "Tinggi"
    return "Sedang"
  elif row["label_sentimen"] == "Netral":
    return "Rendah"
  return "Tidak Perlu"


df["label_sentimen"] = df["rating"].apply(tetapkan_sentimen)
df["prioritas_tindak_lanjut"] = df.apply(tetapkan_prioritas, axis=1)

print("=== HASIL PELABELAN (10 BARIS PERTAMA) ===")
print(df.head(10).to_string(index=False))

print("\n=== DISTRIBUSI LABEL SENTIMEN ===")
print(df["label_sentimen"].value_counts())

print("\n=== DISTRIBUSI PRIORITAS TINDAK LANJUT ===")
print(df["prioritas_tindak_lanjut"].value_counts())

print("\n=== TABULASI SILANG SENTIMEN VS PRIORITAS ===")
urutan_prioritas = ["Tidak Perlu", "Rendah", "Sedang", "Tinggi"]
tabulasi_silang = pd.crosstab(df["label_sentimen"], df["prioritas_tindak_lanjut"])
print(tabulasi_silang.reindex(columns=urutan_prioritas, fill_value=0))

sesuai_sentimen = (
    ((df["rating"] >= 4) & (df["label_sentimen"] == "Positif"))
    | ((df["rating"] == 3) & (df["label_sentimen"] == "Netral"))
    | ((df["rating"] <= 2) & (df["label_sentimen"] == "Negatif"))
).all()

sesuai_prioritas = (
    df["prioritas_tindak_lanjut"]
    .isin(["Tinggi", "Sedang", "Rendah", "Tidak Perlu"])
    .all()
)
tidak_ada_kosong = (
    df[["label_sentimen", "prioritas_tindak_lanjut"]].isnull().sum().sum() == 0
)

print(f"\nAudit SOP -> Sentimen sesuai: {sesuai_sentimen} | "
      f"Prioritas valid: {sesuai_prioritas} | Tanpa nilai kosong: {tidak_ada_kosong}")

out_path = Path(__file__).resolve().with_name("ulasan_pelanggan_berlabel.csv")
df.to_csv(out_path, index=False)