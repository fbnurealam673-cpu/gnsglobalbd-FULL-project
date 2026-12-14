# Local run (Windows, VS Code)
1. Start MySQL (XAMPP -> Start MySQL). In phpMyAdmin > SQL tab, run the contents of database.sql
2. Open THIS folder in VS Code terminal (you must see package.json here):
   npm install
   npm run setup      (creates tables + admin + sample blog posts)
   npm run dev
3. Site:  http://localhost:3000
   Admin: http://localhost:3000/admin/login   admin / Temp@12345  (you must set your own password on first login)
   Student: http://localhost:3000/student/register

Live server: change DB_PASS, JWT_SECRET, ADMIN_PASS in .env first. See DEPLOY.md.

## What's new
- Header has exactly 4 pages: Home, Blog, Student Visa, Contact (no dropdowns). Rename labels in Admin -> Settings.
- Log In / Register open as a popup on every page.
- WordPress-style admin at /admin: Dashboard, Posts, Media, Pages (Home / Blog / Visa / Contact), Applications, Messages, Settings, Profile.
- All uploaded images are saved in the MySQL `media` table. Run `npm run setup` once after updating (creates the table).
- If a big image upload fails on XAMPP, set max_allowed_packet=16M in my.ini (MySQL section) and restart MySQL.

## Update 3
- Home: scroll animations, animated counters (editable in Admin -> Pages -> Home -> Numbers band), review slider with left/right arrows.
- Google reviews: Admin -> Settings -> Google Reviews (Place ID + API key, then "Save & test connection").
- Blog: click a card to open the full post page (image, content, share, previous/next, related).
- Contact: map from an address or pasted embed code (Admin -> Pages -> Contact page -> Map location).
- No new tables. Just copy the new files, run `npm install` (nothing new) and `npm run dev`.
