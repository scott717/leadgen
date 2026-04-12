# homeimprovement.bid (DreamHost PHP 8.4 Build)

This project is rebuilt to run on standard DreamHost PHP hosting (PHP 8.4), without Node.js build tooling.

## Directory layout
- `public/` → web root content
- `public/cincinnati-oh-roofing.php` → primary high-conversion landing page
- `public/api/lead.php` → lead intake endpoint
- `public/assets/` → CSS/JS assets
- `public/includes/` → shared layout, data, schema helpers
- `public/privacy-policy.php`, `public/terms-of-service.php` → legal pages

## Local run (PHP built-in server)
1. Ensure PHP 8.4+ is installed.
2. From repo root run:
   ```bash
   php -S 127.0.0.1:8080 -t public
   ```
3. Open:
   - `http://127.0.0.1:8080/cincinnati-oh-roofing.php`

## DreamHost deployment steps
1. In DreamHost Panel, ensure the domain/subdomain is configured for PHP 8.4.
2. Set the domain web directory to the contents of `public/` (or upload `public/` contents into the existing domain web root).
3. Upload files via SFTP/SSH:
   - `assets/`, `includes/`, `api/`, `cincinnati-oh-roofing.php`, `privacy-policy.php`, `terms-of-service.php`, `index.php`
4. Make sure `public/logs/` is writable by PHP user if using file lead logging.
5. Visit:
   - `https://your-domain.com/cincinnati-oh-roofing.php`
6. Test form submission and verify `logs/leads.log` entries.

## Production integration TODOs
- Replace file logging with MySQL inserts.
- Add transactional email notifications.
- Add CSRF token + honeypot and/or reCAPTCHA.
- Replace placeholder NAP, phone, and map embed with verified business details.
