#!/usr/bin/env bash
# One-time setup on an Oracle Cloud VM (Ubuntu 22.04/24.04 or Oracle Linux 8/9; x86 or Ampere ARM).
# Usage (as a user with sudo, from the repo root):
#   ./deploy/setup-vm.sh            (asks for the DuckDNS domain and token)
#   USE_NGINX=1 ./deploy/setup-vm.sh   (the VM already runs nginx for other sites: adds one server block
#                                      + a certbot certificate; no Caddy, DuckDNS updater or firewall changes.
#                                      Needs nginx, certbot and Node 22+ installed, and DNS already pointing here)
# Before running: in the Oracle console, add ingress rules for TCP 80 and 443 (source 0.0.0.0/0)
# to the subnet's security list. This script opens the VM's own firewall.
set -euo pipefail
# Asks for anything not given, so the token never has to be typed into a chat or saved in shell history.
if [ -z "${DOMAIN:-}" ]; then read -rp "DuckDNS domain (e.g. mypanchang.duckdns.org): " DOMAIN; fi
if [ -z "${USE_NGINX:-}" ] && [ -z "${DUCKDNS_TOKEN:-}" ]; then read -rsp "DuckDNS token (hidden): " DUCKDNS_TOKEN; echo; fi
case "$DOMAIN" in *.duckdns.org) ;; *) DOMAIN="$DOMAIN.duckdns.org" ;; esac
REPO_DIR="$(cd "$(dirname "$0")/.." && pwd)"
WEB=/var/www/panchang
SUB="${DOMAIN%%.duckdns.org}"

site_config() {
  echo "== site config"
  # rebuild.sh swaps whole folders, so the site lives in a folder this user owns; $WEB is a link to it.
  sudo mkdir -p /srv/panchang "$(dirname "$WEB")"
  if [ -d "$WEB" ] && [ ! -L "$WEB" ]; then sudo mv -T "$WEB" /srv/panchang/site; fi
  sudo chown -R "$USER" /srv/panchang
  sudo ln -sfnT /srv/panchang/site "$WEB"
  # PATH: node may come from nvm, which systemd does not know about. Re-run this script if node moves.
  printf '%s\n' "SITE_URL=https://${DOMAIN}" "REPO_DIR=${REPO_DIR}" "WEB=/srv/panchang/site" \
    "PATH=$(dirname "$(readlink -f "$(command -v node)")"):/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin" \
    | sudo tee /etc/default/panchang >/dev/null
}

install_timer() {
  echo "== daily rebuild at 00:05 IST"
  sed -e "s#{USER}#${USER}#g" -e "s#{REPO_DIR}#${REPO_DIR}#g" "$REPO_DIR/deploy/panchang-rebuild.service" | sudo tee /etc/systemd/system/panchang-rebuild.service >/dev/null
  sudo cp "$REPO_DIR/deploy/panchang-rebuild.timer" /etc/systemd/system/
  sudo systemctl daemon-reload && sudo systemctl enable --now panchang-rebuild.timer
}

if [ -n "${USE_NGINX:-}" ]; then
  for c in nginx certbot node; do command -v $c >/dev/null || { echo "USE_NGINX=1 needs $c installed"; exit 1; }; done
  [ "$(node -p 'process.versions.node.split(".")[0]')" -ge 22 ] || { echo "Node 22+ needed, found $(node -v)"; exit 1; }
  site_config
  echo "== build"
  "$REPO_DIR/deploy/rebuild.sh"
  echo "== nginx server block"
  CONF=/etc/nginx/sites-available/panchang
  # Keep an existing file: certbot has added the HTTPS lines to it.
  if [ -e "$CONF" ]; then echo "$CONF exists, leaving it as it is"
  else sed "s/{DOMAIN}/${DOMAIN}/g" "$REPO_DIR/deploy/nginx-panchang.conf" | sudo tee "$CONF" >/dev/null; fi
  sudo ln -sfn "$CONF" /etc/nginx/sites-enabled/panchang
  # A broken file left enabled would stop nginx (and the other sites) at its next restart.
  if ! sudo nginx -t; then sudo rm /etc/nginx/sites-enabled/panchang; echo "nginx config test failed; site not enabled"; exit 1; fi
  sudo systemctl reload nginx
  echo "== HTTPS certificate (certbot renews it automatically)"
  sudo certbot --nginx -d "$DOMAIN" --redirect --keep-until-expiring
  sudo nginx -t
  install_timer
  echo "Done. Open https://${DOMAIN}/"
  exit 0
fi

if command -v apt-get >/dev/null; then PM=apt; else PM=dnf; fi
echo "== packages ($PM)"
if [ $PM = apt ]; then
  sudo apt-get update -y
  sudo apt-get install -y curl git rsync ca-certificates gnupg debian-keyring debian-archive-keyring apt-transport-https
  if ! command -v node >/dev/null || [ "$(node -v | cut -c2-3)" -lt 22 ]; then
    curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash - && sudo apt-get install -y nodejs
  fi
  if ! command -v caddy >/dev/null; then
    curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
    curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy-stable.list >/dev/null
    sudo apt-get update -y && sudo apt-get install -y caddy
  fi
else
  sudo dnf install -y curl git rsync
  if ! command -v node >/dev/null || [ "$(node -v | cut -c2-3)" -lt 22 ]; then
    curl -fsSL https://rpm.nodesource.com/setup_22.x | sudo bash - && sudo dnf install -y nodejs
  fi
  if ! command -v caddy >/dev/null; then sudo dnf install -y 'dnf-command(copr)' && sudo dnf copr enable -y @caddy/caddy && sudo dnf install -y caddy; fi
fi

echo "== firewall (Oracle images block 80/443 inside the VM too)"
if command -v firewall-cmd >/dev/null && sudo firewall-cmd --state >/dev/null 2>&1; then
  sudo firewall-cmd --permanent --add-service=http --add-service=https && sudo firewall-cmd --reload
else
  for p in 80 443; do sudo iptables -C INPUT -p tcp --dport $p -j ACCEPT 2>/dev/null || sudo iptables -I INPUT 1 -m state --state NEW -p tcp --dport $p -j ACCEPT; done
  if command -v netfilter-persistent >/dev/null; then sudo netfilter-persistent save; else sudo apt-get install -y iptables-persistent && sudo netfilter-persistent save; fi
fi

echo "== DuckDNS: point $DOMAIN at this VM, refresh every 5 minutes"
sudo mkdir -p /opt/duckdns
echo "curl -fsS 'https://www.duckdns.org/update?domains=${SUB}&token=${DUCKDNS_TOKEN}&ip=' -o /opt/duckdns/last.log" | sudo tee /opt/duckdns/update.sh >/dev/null
sudo chmod 700 /opt/duckdns/update.sh && sudo /opt/duckdns/update.sh && echo " duckdns: $(cat /opt/duckdns/last.log)"
echo "*/5 * * * * root /opt/duckdns/update.sh" | sudo tee /etc/cron.d/duckdns >/dev/null

site_config

echo "== Caddy (HTTPS certificate from Let's Encrypt, automatic)"
sed "s/{DOMAIN}/${DOMAIN}/g" "$REPO_DIR/deploy/Caddyfile" | sudo tee /etc/caddy/Caddyfile >/dev/null
sudo systemctl enable --now caddy && sudo systemctl reload caddy

install_timer

echo "== first build"
"$REPO_DIR/deploy/rebuild.sh"
echo "Done. Open https://${DOMAIN}/ (the certificate can take a minute on first visit)."
