import pandas as pd
from pathlib import Path

# 1. Membaca file CSV ke dalam DataFrame (tabel 2 dimensi di Pandas)
csv_path = Path(__file__).resolve().with_name("women_clothing_ecommerce_sales.csv")
df = pd.read_csv(csv_path)

# 2. Melihat jumlah baris dan kolom -> mengembalikan tuple (baris, kolom)
print("Ukuran data (baris, kolom):", df.shape)

# 3. Melihat 5 baris pertama agar tahu contoh isi tiap kolom
print("\n5 baris pertama:")
print(df.head())

# 4. Melihat tipe data & jumlah data non-kosong tiap kolom
print("\nInformasi tipe data:")
print(df.dtypes)

# 5. Statistik deskriptif untuk kolom numerik (count, mean, std, min, 25%, 50%, 75%, max)
print("\nStatistik deskriptif:")
print(df.describe())

# 6. Menghitung jumlah nilai unik tiap kolom (termasuk nilai kosong jika dropna=False)
print("\nJumlah nilai unik per kolom:")
for col in df.columns:
  print(f"- {col}: {df[col].nunique(dropna=False)}")

# 7. Cek jumlah nilai kosong (NaN) per kolom
print("\nJumlah missing values per kolom:")
print(df.isnull().sum())

# 8. Cek baris duplikat yang seluruh kolomnya sama persis
print("\nJumlah baris duplikat penuh:", df.duplicated().sum())

# 9. Cek konsistensi perhitungan revenue == unit_price * quantity
tidak_sesuai = df[df["revenue"] != df["unit_price"] * df["quantity"]]
print(
    "\nJumlah baris dengan revenue != unit_price * quantity:", len(tidak_sesuai)
)

# 10. Cek variasi kategori pada kolom 'size'
print("\nDistribusi nilai pada kolom 'size':")
print(df["size"].value_counts(dropna=False))