@echo off
git pull origin main
composer install --no-interaction
npm install
php artisan migrate --ansi
npm run build
php artisan optimize:clear
echo === Update Selesai! ===
pause