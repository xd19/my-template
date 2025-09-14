const mysql = require('mysql2/promise');
const fs = require('fs');

async function exportToJson() {
  try {
   
    const conn = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '234422',   
      database: 'sensor'   
    });


    const [rows] = await conn.execute('SELECT * FROM sdata');

    fs.writeFileSync('sdata.json', JSON.stringify(rows, null, 2));

    console.log("✅ Export เสร็จแล้ว -> sdata.json");
    await conn.end();
  } catch (err) {
    console.error("❌ Error:", err);
  }
}

exportToJson();
