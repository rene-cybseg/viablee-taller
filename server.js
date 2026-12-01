const express = require('express');
const mysql = require('mysql2/promise');
const fs = require('node:fs/promises');
const path = require('node:path');

const app = express();
const pool = mysql.createPool(process.env.MYSQL_URL || {
  host: process.env.MYSQLHOST || 'localhost',
  port: Number(process.env.MYSQLPORT || 3306),
  database: process.env.MYSQLDATABASE || 'viablee',
  user: process.env.MYSQLUSER, password: process.env.MYSQLPASSWORD
});
app.use(express.json({limit:'4kb'}));
app.use(express.static(path.join(__dirname,'public')));
app.post('/api/talleres/1/respuestas', async (req,res) => {
  const {alias,momento,posicion} = req.body || {};
  if (typeof alias !== 'string' || !/^[A-Za-z0-9_-]{2,24}$/.test(alias) ||
      !['inicio','cierre'].includes(momento) || !Number.isInteger(posicion) || Math.abs(posicion)>100) {
    return res.status(400).json({error:'Revisa el alias, el momento y la posición.'});
  }
  await pool.execute('INSERT INTO respuestas VALUES (1,?,?,?) ON DUPLICATE KEY UPDATE posicion=?',
    [alias,momento,posicion,posicion]);
  res.json({guardado:true});
});
app.get('/api/talleres/1/resultados', async (req,res) => {
  const [rows] = await pool.query(`SELECT alias,
    MAX(CASE WHEN momento='inicio' THEN posicion END) AS inicio,
    MAX(CASE WHEN momento='cierre' THEN posicion END) AS cierre
    FROM respuestas WHERE taller_id=1 GROUP BY alias ORDER BY alias`);
  res.set('Cache-Control','no-store').json(rows);
});
app.use((err,req,res,next) => {
  res.status(err.status || 503).json({error:'No se pudo completar la solicitud.'});
});
async function start(){
  const schema = await fs.readFile(path.join(__dirname,'schema.sql'),'utf8');
  for(const statement of schema.split(';').map(s=>s.trim()).filter(Boolean)){
    await pool.query(statement);
  }
  app.listen(Number(process.env.PORT || 3000),'0.0.0.0');
}
start().catch(err=>{console.error('Error al iniciar',err.code);process.exit(1)});
