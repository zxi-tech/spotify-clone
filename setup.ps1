$ErrorActionPreference = "Stop"

Write-Host "=== PulseStream Local Setup ===" -ForegroundColor Yellow

# 1. Cek Prasyarat
foreach ($cmd in @("php", "composer", "npm")) {
    if (-not (Get-Command $cmd -ErrorAction SilentlyContinue)) {
        Write-Host "[ERROR] '$cmd' tidak ditemukan. Pastikan Laragon / PHP / Node.js sudah terinstal dan masuk PATH." -ForegroundColor Red
        exit 1
    }
}

# 2. Siapkan file .env
if (-not (Test-Path ".env")) {
    Copy-Item ".env.example" ".env"
    Write-Host "[OK] File .env berhasil dibuat dari .env.example" -ForegroundColor Green
} else {
    Write-Host "[SKIP] File .env sudah ada" -ForegroundColor DarkGray
}

# 3. Install Backend (Composer)
Write-Host "`n[1/5] Menginstal dependensi PHP (Composer)..." -ForegroundColor Cyan
composer install --no-interaction

# 4. Generate Key & Storage Symlink
Write-Host "`n[2/5] Konfigurasi APP_KEY & Storage Link..." -ForegroundColor Cyan
php artisan key:generate --ansi
php artisan storage:link --force

# 5. Migrasi Database & Seeder
Write-Host "`n[3/5] Menjalankan migrasi database & seeder..." -ForegroundColor Cyan
php artisan migrate --seed --ansi

# 6. Install Frontend (NPM)
Write-Host "`n[4/5] Menginstal dependensi Node.js (NPM)..." -ForegroundColor Cyan
npm install

# 7. Build Aset Frontend
Write-Host "`n[5/5] Mem-build aset React & Tailwind (Vite)..." -ForegroundColor Cyan
npm run build

Write-Host "`n=== Setup Selesai! ===" -ForegroundColor Green
Write-Host "Akses aplikasi melalui Laragon atau jalankan: php artisan serve" -ForegroundColor White