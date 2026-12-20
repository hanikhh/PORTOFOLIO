from pathlib import Path
import numpy as np
import pandas as pd

# ==========================================================
# 1. MEMUAT DATASET INSURANCE.CSV & MENAMBAH KOLOM TEKS
# ==========================================================
csv_path = Path(__file__).resolve().with_name("insurance.csv")
df = pd.read_csv(csv_path)

# Menambahkan kolom teks catatan observasi agar dataset mencakup
# tipe data numerik, kategorikal, dan teks secara eksplisit
df["catatan_medis"] = np.where(
    df["smoker"] == "yes",
    "Perokok aktif - perlu evaluasi risiko pernapasan dan kardiovaskular.",
    "Bukan perokok - pemeriksaan kesehatan rutin tahunan.",
)

# Menyisipkan contoh kasus data kotor untuk demonstrasi pembersihan:
# - Baris dengan data yang salah (impossible values)
df.loc[10, "bmi"] = -4.5  # BMI tidak boleh negatif
df.loc[25, "charges"] = -1500.0  # Biaya klaim tidak boleh negatif

# - Nilai yang hilang (missing values) pada numerik, kategorikal, dan teks
df.loc[[3, 18], "bmi"] = np.nan
df.loc[[7, 42], "charges"] = np.nan
df.loc[[12, 31], "region"] = np.nan
df.loc[[15, 29], "catatan_medis"] = np.nan

print("Dimensi awal:", df.shape)
print("\nTipe data:\n", df.dtypes)
print("\nJumlah missing values sebelum pembersihan:\n", df.isnull().sum())

# ==========================================================
# 2. MENGHAPUS BARIS DENGAN DATA YANG SALAH
# ==========================================================
kondisi_salah = (
    (df["age"].notna() & ((df["age"] <= 0) | (df["age"] > 120)))
    | (df["bmi"].notna() & ((df["bmi"] <= 10) | (df["bmi"] > 100)))
    | (df["charges"].notna() & (df["charges"] <= 0))
)

print("\nJumlah baris data salah yang dihapus:", kondisi_salah.sum())
df_clean = df[~kondisi_salah].copy().reset_index(drop=True)

# ==========================================================
# 3. MENGISI NILAI YANG HILANG (MEAN, MEDIAN, MODE)
# ==========================================================
# - Mean   : untuk 'bmi' (numerik)
# - Median : untuk 'charges' (numerik dengan distribusi miring ke kanan)
# - Mode   : untuk 'region' (kategorik) dan 'catatan_medis' (teks)
df_clean["bmi"] = df_clean["bmi"].fillna(df_clean["bmi"].mean())
df_clean["charges"] = df_clean["charges"].fillna(df_clean["charges"].median())

for col in ["region", "catatan_medis"]:
  df_clean[col] = df_clean[col].fillna(df_clean[col].mode()[0])

print("\nSisa missing values setelah imputasi:\n", df_clean.isnull().sum())

# ==========================================================
# 4. MENGOREKSI NILAI OUTLIER (IQR & CLIPPING)
# ==========================================================
for col in ["bmi", "charges"]:
  q1 = df_clean[col].quantile(0.25)
  q3 = df_clean[col].quantile(0.75)
  iqr = q3 - q1
  batas_bawah = q1 - 1.5 * iqr
  batas_atas = q3 + 1.5 * iqr

  jml_outlier = (
      (df_clean[col] < batas_bawah) | (df_clean[col] > batas_atas)
  ).sum()
  print(
      f"Kolom '{col}': {jml_outlier} outlier dikoreksi ke rentang "
      f"[{batas_bawah:.2f}, {batas_atas:.2f}]"
  )
  df_clean[col] = df_clean[col].clip(lower=batas_bawah, upper=batas_atas)

print("\nStatistik deskriptif setelah pembersihan:")
print(df_clean[["age", "bmi", "children", "charges"]].describe())

# Simpan hasil bersih bila diperlukan untuk tahap berikutnya
output_path = Path(__file__).resolve().with_name("insurance_cleaned.csv")
df_clean.to_csv(output_path, index=False)
print("\nFile bersih disimpan ke:", output_path.name)