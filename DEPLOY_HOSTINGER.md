# Deploy auf Hostinger (Next.js Standalone)

Diese App ist auf `output: "standalone"` konfiguriert und damit gut für einen VPS-Deploy geeignet.

## 1) Vorbereitungen lokal

1. `.env.production` anlegen:

```bash
NEXT_PUBLIC_SITE_URL=https://deine-domain.tld
```

2. Build erstellen:

```bash
npm ci
npm run build
```

3. Prüfen, dass diese Build-Artefakte existieren:

- `.next/standalone`
- `.next/static`
- `public`

## 2) VPS auf Hostinger vorbereiten

- Ubuntu LTS VPS
- Node.js 20+
- PM2 installieren

```bash
sudo apt update
sudo apt install -y curl
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm i -g pm2
```

## 3) Dateien hochladen

Empfohlen per Git oder `rsync`.

Wenn du nur das Build deployen willst, kopiere auf den Server:

- `.next/standalone/**`
- `.next/static/**` (nach `standalone/.next/static`)
- `public/**` (nach `standalone/public`)
- `.env.production` (als `.env` in `standalone`)

## 4) App starten

Im Ordner `.next/standalone`:

```bash
PORT=3000 pm2 start server.js --name darkline-site
pm2 save
pm2 startup
```

## 5) Reverse Proxy (Nginx)

Nginx-Block:

```nginx
server {
    server_name deine-domain.tld www.deine-domain.tld;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Danach HTTPS aktivieren (Let's Encrypt via Certbot).

## 6) Nach dem Go-live prüfen

- `https://deine-domain.tld/robots.txt`
- `https://deine-domain.tld/sitemap.xml`
- `/de`, `/en`, `/de/leistungen`, `/en/services`
- Kontaktlinks und rechtliche Seiten

## 7) Update-Workflow

Bei inhaltlichen Updates:

```bash
git pull
npm ci
npm run build
pm2 restart darkline-site
```

Tipp: Vor jedem Restart kurz `pm2 logs darkline-site` prüfen.
