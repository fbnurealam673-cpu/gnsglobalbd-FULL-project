const mysql = require('mysql2/promise'); const bcrypt = require('bcryptjs');
(async () => {
  const db = await mysql.createConnection({ host: process.env.DB_HOST, user: process.env.DB_USER, password: process.env.DB_PASS, database: process.env.DB_NAME });
  await db.query(`CREATE TABLE IF NOT EXISTS users(id INT AUTO_INCREMENT PRIMARY KEY, username VARCHAR(60) UNIQUE NOT NULL, pass_hash VARCHAR(100) NOT NULL, must_change TINYINT DEFAULT 1)`);
  await db.query(`CREATE TABLE IF NOT EXISTS settings(k VARCHAR(60) PRIMARY KEY, v LONGTEXT)`);
  await db.query(`CREATE TABLE IF NOT EXISTS posts(id INT AUTO_INCREMENT PRIMARY KEY, title VARCHAR(255), slug VARCHAR(255) UNIQUE, excerpt TEXT, image VARCHAR(255), body LONGTEXT, status ENUM('draft','published') DEFAULT 'draft', created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`);
  await db.query(`CREATE TABLE IF NOT EXISTS messages(id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(120), email VARCHAR(160), phone VARCHAR(40), message TEXT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`);
  await db.query(`CREATE TABLE IF NOT EXISTS login_attempts(id INT AUTO_INCREMENT PRIMARY KEY, ip VARCHAR(60), created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, INDEX(ip))`);
  try { await db.query("ALTER TABLE posts ADD COLUMN category VARCHAR(80) DEFAULT 'Visa Related'"); } catch {}
  for (const c of ['image_alt VARCHAR(200)', 'meta_title VARCHAR(160)', 'meta_description VARCHAR(320)']) { try { await db.query(`ALTER TABLE posts ADD COLUMN ${c} NULL`); } catch {} }
  await db.query(`CREATE TABLE IF NOT EXISTS students(id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(120), email VARCHAR(160) UNIQUE NOT NULL, phone VARCHAR(40), pass_hash VARCHAR(100) NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`);
  await db.query(`CREATE TABLE IF NOT EXISTS applications(id INT AUTO_INCREMENT PRIMARY KEY, student_id INT NOT NULL, tracking_id VARCHAR(20) UNIQUE, country VARCHAR(80), visa_type VARCHAR(80), university VARCHAR(160), course VARCHAR(160), intake VARCHAR(40), passport_no VARCHAR(40), dob VARCHAR(20), notes TEXT, status VARCHAR(40) DEFAULT 'Submitted', admin_note VARCHAR(500), created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, INDEX(student_id))`);
  await db.query(`CREATE TABLE IF NOT EXISTS media(id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(200), mime VARCHAR(60), size INT, data LONGBLOB, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`);
  const [u] = await db.query('SELECT id FROM users LIMIT 1');
  if (!u.length) { await db.query('INSERT INTO users(username,pass_hash,must_change) VALUES(?,?,1)', [process.env.ADMIN_USER, await bcrypt.hash(process.env.ADMIN_PASS, 12)]); console.log('Admin created:', process.env.ADMIN_USER); }
  const [pc] = await db.query('SELECT COUNT(*) n FROM posts');
  if (!pc[0].n) {
    const demo = [
      ['Malaysia Student Visa Requirements', 'malaysia-student-visa-requirements', 'Documents you need before you apply.', '<h2>Documents</h2><ul><li>Valid passport</li><li>Offer letter</li><li>Academic certificates</li><li>Bank statement</li></ul>', 'Visa Related'],
      ['Top Universities in Malaysia', 'top-universities-in-malaysia', 'A quick look at popular choices for international students.', '<p>Universiti Malaya, UTM, Taylor\'s University, UUM, MMU and INTEC are popular with students from Bangladesh.</p>', 'Universities'],
      ['Cost of Living in Malaysia', 'cost-of-living-in-malaysia', 'Monthly budget guide for students.', '<p>Living costs in Malaysia are affordable compared to many study destinations.</p>', 'Student Life'],
    ];
    for (const d of demo) await db.query("INSERT INTO posts(title,slug,excerpt,body,category,status) VALUES(?,?,?,?,?,'published')", d);
    console.log('Sample blog posts added');
  }
  console.log('Database ready'); await db.end();
})();




