# VPS Deploy (Ubuntu 22/24)

1. Server basics
   sudo apt update && sudo apt upgrade -y
   sudo apt install -y nginx mariadb-server ufw fail2ban certbot python3-certbot-nginx
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash - && sudo apt install -y nodejs && sudo npm i -g pm2
   sudo ufw allow OpenSSH && sudo ufw allow 'Nginx Full' && sudo ufw enable
   (SSH: use key login, disable root/password login in /etc/ssh/sshd_config)

2. Database (listens on localhost only by default - keep it that way)
   sudo mysql_secure_installation
   sudo mysql -e "CREATE DATABASE studydb CHARACTER SET utf8mb4; CREATE USER 'studyuser'@'localhost' IDENTIFIED BY 'STRONG_PASS'; GRANT ALL ON studydb.* TO 'studyuser'@'localhost';"

3. App
   Upload project to /var/www/studysite, then:
   cd /var/www/studysite && cp .env.example .env && nano .env     # set DB pass, JWT_SECRET (openssl rand -hex 48), ADMIN_PASS
   sudo mkdir -p /var/www/studysite-uploads && sudo chown $USER /var/www/studysite-uploads
   npm install && npm run setup && npm run build
   pm2 start npm --name studysite -- start && pm2 save && pm2 startup
   chmod 600 .env

4. Nginx  (/etc/nginx/sites-available/studysite -> symlink to sites-enabled)
   server {
     server_name yourdomain.com www.yourdomain.com;
     client_max_body_size 6m;
     location / {
       proxy_pass http://127.0.0.1:3000;
       proxy_set_header Host $host;
       proxy_set_header X-Real-IP $remote_addr;
       proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
       proxy_set_header X-Forwarded-Proto $scheme;
     }
   }
   sudo nginx -t && sudo systemctl reload nginx
   Point domain A record to VPS IP, then: sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

5. First login: https://yourdomain.com/admin/login  (ADMIN_USER / ADMIN_PASS from .env)
   You are forced to set your own username/password immediately.

Backup: mysqldump studydb > backup.sql  and copy /var/www/studysite-uploads
