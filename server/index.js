const express = require('express');
const app = express();
const mysql2 = require('mysql2/promise');
const cors = require("cors");
const authRoutes = require('./routes/auth');
const ExcelJS = require("exceljs");

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);

const dbSGC = mysql2.createPool({
  host: "localhost",
  user: "root",
  password: "admin123",
  database: "sgc",
  port: 3306,
});

// EMPLEADOS SGC 
app.get("/empleados", async (req, res) => {
  try {
    const [results] = await dbSGC.query('SELECT * FROM empleados');
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.post("/empleados/create", async (req, res) => {
  const { nomina, nombre, certificado, estandar, principios, enfoque, pensamiento, anpqp, npqp, csrs, requisitos, apqp, ppap, fma, spc, msa, reglas, auditor } = req.body;
  try {
    await dbSGC.query(
      `INSERT INTO empleados(nomina, nombre, certificado, iatf, iso19011, procesos, riesgos, anpqp, npqp, csrs, legales, apqp, ppap, fma, spc, msa, reglas, auditor)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [nomina, nombre, certificado, estandar, principios, enfoque, pensamiento, anpqp, npqp, csrs, requisitos, apqp, ppap, fma, spc, msa, reglas, auditor]
    );
    res.send("Empleado registrado con éxito");
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.put("/empleados/update", async (req, res) => {
  const { nomina, nombre, certificado, estandar, principios, enfoque, pensamiento, anpqp, npqp, csrs, requisitos, apqp, ppap, fma, spc, msa, reglas, auditor } = req.body;
  const sql = `UPDATE empleados SET  
                nombre=?, certificado=?, iatf=?, iso19011=?, procesos=?, riesgos=?, 
                anpqp=?, npqp=?, csrs=?, legales=?, apqp=?, ppap=?, fma=?, spc=?, msa=?, reglas=?, auditor=?
                WHERE nomina=?`;
  const values = [nombre, certificado, estandar, principios, enfoque, pensamiento, anpqp, npqp, csrs, requisitos, apqp, ppap, fma, spc, msa, reglas, auditor, nomina];
  try {
    await dbSGC.query(sql, values);
    res.send("Empleado actualizado con éxito");
  } catch (err) {
    console.error("Error al actualizar:", err);
    res.status(500).send("Error al actualizar el empleado");
  }
});

app.delete("/empleados/delete/:nomina", async (req, res) => {
  const nomina = req.params.nomina;
  try {
    const [result] = await dbSGC.query(`DELETE FROM empleados WHERE nomina = ?`, [nomina]);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al eliminar el empleado");
  }
});

// CAPACITACIONES de Auditorias
app.get("/capacitaciones/:nomina", async (req, res) => {
  const { nomina } = req.params;
  try {
    const [results] = await dbSGC.query('SELECT * FROM panelempleadoscap WHERE nomina = ?', [nomina]);
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.post("/capacitaciones", async (req, res) => {
  const {
    nomina, nombre, puesto, calificacion, dnc, tema,
    nombre_capacitacion, instructor, fecha
  } = req.body;
  try {
    await dbSGC.query(
      `INSERT INTO panelempleadoscap 
       (nomina, nombre, puesto, calificacion, dnc, tema, capacitacion, instructor, fecha)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [nomina, nombre, puesto, calificacion, dnc, tema, nombre_capacitacion, instructor, fecha]
    );
    res.send("Registro de capacitación guardado con éxito");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al guardar registro");
  }
});

app.delete("/capacitaciones/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await dbSGC.query(`DELETE FROM panelempleadoscap WHERE id = ?`, [id]);
    res.send("Registro de capacitación eliminado con éxito");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al eliminar registro");
  }
});

app.put("/capacitaciones/:id", async (req, res) => {
  const { id } = req.params;
  const {
    nomina, nombre, puesto, calificacion, dnc, tema,
    nombre_capacitacion, instructor, fecha
  } = req.body;

  // Formatear fecha para MySQL (sin la parte de hora)
  let fechaSQL = fecha;
  if (fecha && fecha.includes('T')) {
    fechaSQL = fecha.split('T')[0];
  }
  try {
    await dbSGC.query(
      `UPDATE panelempleadoscap SET 
          nomina = ?, 
          nombre = ?, 
          puesto = ?, 
          calificacion = ?, 
          dnc = ?, 
          tema = ?, 
          capacitacion = ?, 
          instructor = ?, 
          fecha = ?
       WHERE id = ?`,
      [nomina, nombre, puesto, calificacion, dnc, tema, nombre_capacitacion, instructor, fechaSQL, id]
    );
    res.send("Capacitación actualizada con éxito");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al actualizar la capacitación");
  }
});

// AUDITORES SEGUNDA PARTE
app.get("/auditores-segunda", async (req, res) => {
  try {
    const [results] = await dbSGC.query('SELECT * FROM auditoresegunda');
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al obtener auditores");
  }
});

app.post("/auditores-segunda/create", async (req, res) => {
  const {
    nomina, nombre, certificado, estandar, principios, enfoque, pensamiento,
    anpqp, npqp, csrs, apqp, ppap, fma, spc, msa, sliter, tornilleria
  } = req.body;

  try {
    await dbSGC.query(
      `INSERT INTO auditoresegunda
      (nomina, nombre, certificado, iatf, iso19011, procesos, riesgos, anpqp, npqp, csrs, apqp, ppap, fma, spc, msa, sliter, tornilleria)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [nomina, nombre, certificado, estandar, principios, enfoque, pensamiento, anpqp, npqp, csrs, apqp, ppap, fma, spc, msa, sliter, tornilleria]
    );
    res.send("Empleado registrado con éxito");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al registrar empleado");
  }
});

app.put("/auditores-segunda/update", async (req, res) => {
  const {
    nomina, nombre, certificado, estandar, principios, enfoque, pensamiento,
    anpqp, npqp, csrs, apqp, ppap, fma, spc, msa, sliter, tornilleria
  } = req.body;

  const sql = `
    UPDATE auditoresegunda SET  
    nombre=?, certificado=?, iatf=?, iso19011=?, procesos=?, riesgos=?, 
    anpqp=?, npqp=?, csrs=?, apqp=?, ppap=?, fma=?, spc=?, msa=?, sliter=?, tornilleria=?
    WHERE nomina=?
  `;

  const values = [nombre, certificado, estandar, principios, enfoque, pensamiento, anpqp, npqp, csrs, apqp, ppap, fma, spc, msa, sliter, tornilleria, nomina];

  try {
    await dbSGC.query(sql, values);
    res.send("Empleado actualizado con éxito");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al actualizar el empleado");
  }
});

app.delete("/auditores-segunda/delete/:nomina", async (req, res) => {
  const { nomina } = req.params;

  try {
    await dbSGC.query(`DELETE FROM auditoresegunda WHERE nomina = ?`, [nomina]);
    res.send("Empleado eliminado con éxito");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al eliminar el empleado");
  }
});

// Traer todas las capacitaciones de un auditor (por nómina)
app.get("/capacitaciones/:nomina", async (req, res) => {
  const { nomina } = req.params;

  try {
    const [results] = await dbSGC.query('SELECT * FROM panelempleadoscap WHERE nomina = ?', [nomina]);
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});
// Crea una capacitación nueva
app.post("/capacitaciones", async (req, res) => {
  const {
    nomina, nombre, puesto, calificacion, dnc, tema,
    nombre_capacitacion, instructor, fecha
  } = req.body;

  try {
    await dbSGC.query(
      `INSERT INTO panelempleadoscap 
      (nomina, nombre, puesto, calificacion, dnc, tema, capacitacion, instructor, fecha)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [nomina, nombre, puesto, calificacion, dnc, tema, nombre_capacitacion, instructor, fecha]
    );
    res.send("Registro de capacitación guardado con éxito");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al guardar registro");
  }
});

// Eliminar una capacitación por ID
app.delete("/capacitaciones/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await dbSGC.query(`DELETE FROM panelempleadoscap WHERE id = ?`, [id]);
    res.send("Registro de capacitación eliminado con éxito");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al eliminar registro");
  }
});

// Actualizar una capacitación por ID
app.put("/capacitaciones/:id", async (req, res) => {
  const { id } = req.params;
  const {
    nomina, nombre, puesto, calificacion, dnc, tema,
    nombre_capacitacion, instructor, fecha
  } = req.body;

  let fechaSQL = fecha;
  if (fecha && fecha.includes('T')) {
    fechaSQL = fecha.split('T')[0];
  }

  try {
    await dbSGC.query(
      `UPDATE panelempleadoscap SET 
        nomina = ?, 
        nombre = ?, 
        puesto = ?, 
        calificacion = ?, 
        dnc = ?, 
        tema = ?, 
        capacitacion = ?, 
        instructor = ?, 
        fecha = ?
      WHERE id = ?`,
      [nomina, nombre, puesto, calificacion, dnc, tema, nombre_capacitacion, instructor, fechaSQL, id]
    );
    res.send("Capacitación actualizada con éxito");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al actualizar la capacitación");
  }
});
// PRODUCTO
app.get("/producto", async (req, res) => {
  try {
    const [results] = await dbSGC.query('SELECT * FROM producto');
    res.send(results);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error");
  }
});

app.post("/producto/create", async (req, res) => {
  const { nomina, nombre, certificado, estandar, principios, metrologia, mmc, normas, especiales, conforme } = req.body;
  try {
    await dbSGC.query(
      'INSERT INTO producto (nomina,nombre,certificado,iatf,iso19011,metrologia,mmc,normas,especiales,conforme) VALUES(?,?,?,?,?,?,?,?,?,?)',
      [nomina, nombre, certificado, estandar, principios, metrologia, mmc, normas, especiales, conforme]
    );
    res.send("Empleado registrado con exito");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error");
  }
});

app.put("/producto/update", async (req, res) => {
  const { nomina, nombre, certificado, estandar, principios, metrologia, mmc, normas, especiales, conforme } = req.body;
  const sql = `
    UPDATE producto SET  
    nombre=?, certificado=?, iatf=?, iso19011=?, metrologia=?, mmc=?, normas=?, especiales=?, conforme=?
    WHERE nomina=?
  `;
  const values = [nombre, certificado, estandar, principios, metrologia, mmc, normas, especiales, conforme, nomina];
  try {
    await dbSGC.query(sql, values);
    res.send("Empleado actualizado con éxito");
  } catch (err) {
    console.error("Error al actualizar:", err);
    res.status(500).send("Error al actualizar el empleado");
  }
});

app.delete("/producto/delete/:nomina", async (req, res) => {
  const nomina = req.params.nomina;
  try {
    await dbSGC.query(`DELETE FROM producto WHERE nomina = ?`, [nomina]);
    res.send("Empleado eliminado con éxito");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al eliminar el empleado");
  }
});

// PROCESO
app.get("/proceso", async (req, res) => {
  try {
    const [results] = await dbSGC.query('SELECT * FROM proceso');
    res.send(results);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error");
  }
});

app.post("/proceso/create", async (req, res) => {
  const { nomina, nombre, certificado, estandar, principios, enfoque, pensamiento, metrologia, csrs, fma, inspeccion, ensamble, tuerca, co2, trf, tdm, prg, especiales } = req.body;
  try {
    await dbSGC.query(
      'INSERT INTO proceso (nomina,nombre,certificado,iatf,iso19011,procesos,riesgos,metrologia,csrs,fma,inspeccion,ensamble,tuerca,co2,trf,tdm,prg,especiales) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',
      [nomina, nombre, certificado, estandar, principios, enfoque, pensamiento, metrologia, csrs, fma, inspeccion, ensamble, tuerca, co2, trf, tdm, prg, especiales]
    );
    res.send("Empleado registrado con exito");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error");
  }
});

app.put("/proceso/update", async (req, res) => {
  const { nomina, nombre, certificado, estandar, principios, enfoque, pensamiento, metrologia, csrs, fma, inspeccion, ensamble, tuerca, co2, trf, tdm, prg, especiales } = req.body;
  const sql = `
    UPDATE proceso SET  
    nombre=?, certificado=?, iatf=?, iso19011=?, procesos=?, riesgos=?, metrologia=?, csrs=?, fma=?, inspeccion=?, ensamble=?, tuerca=?, co2=?, trf=?, tdm=?, prg=?, especiales=?
    WHERE nomina=?
  `;
  const values = [nombre, certificado, estandar, principios, enfoque, pensamiento, metrologia, csrs, fma, inspeccion, ensamble, tuerca, co2, trf, tdm, prg, especiales, nomina];
  try {
    await dbSGC.query(sql, values);
    res.send("Empleado actualizado con éxito");
  } catch (err) {
    console.error("Error al actualizar:", err);
    res.status(500).send("Error al actualizar el empleado");
  }
});

app.delete("/proceso/delete/:nomina", async (req, res) => {
  const nomina = req.params.nomina;
  try {
    await dbSGC.query(`DELETE FROM proceso WHERE nomina = ?`, [nomina]);
    res.send("Empleado eliminado con éxito");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al eliminar el empleado");
  }
});

// INVENTARIO ROLLOS

app.get("/rollos", async (req, res) => {
  try {
    const [results] = await dbSGC.query('SELECT * FROM rollos_acero');
    res.send(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message, sql: err.sql });
  }
});

app.post("/rollos/create", async (req, res) => {
  const { lote, peso, proveedor, estado, ubicacion, destino } = req.body;
  try {
    await dbSGC.query(
      `INSERT INTO rollos_acero (lote, peso, proveedor, estado, ubicacion, destino)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [lote, peso, proveedor, estado, ubicacion, destino]
    );
    res.send("Rollo registrado con éxito");
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message, sql: err.sql });
  }
});

app.put("/rollos/update/:lote", async (req, res) => {
  const { lote } = req.params;
  const { peso, proveedor, estado, ubicacion, destino } = req.body;
  try {
    await dbSGC.query(
      `UPDATE rollos_acero SET peso=?, proveedor=?, estado=?, ubicacion=?, destino=? WHERE lote=?`,
      [peso, proveedor, estado, ubicacion, destino, lote]
    );
    res.send("Rollo actualizado con éxito");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al actualizar el rollo");
  }
});

app.delete("/rollos/delete/:lote", async (req, res) => {
  const { lote } = req.params;
  try {
    await dbSGC.query("DELETE FROM rollos_acero WHERE lote = ?", [lote]);
    res.send("Rollo eliminado con éxito");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al eliminar el rollo");
  }
});

// === LOGIN === 

app.post("/inventario/login", async (req, res) => {
  const { usuario, password } = req.body;
  if (!usuario || !password) {
    return res.status(400).json({ error: "Faltan datos obligatorios" });
  }
  const conn = await dbSGC.getConnection();
  try {
    const [rows] = await conn.execute(
      "SELECT * FROM usuarioL WHERE usuario = ? AND password = ?",
      [usuario, password]
    );
    if (rows.length === 0) {
      return res.status(401).json({ error: "Usuario o contraseña incorrectos" });
    }
    res.json({ message: "Login exitoso", user: rows[0] });
  } catch (error) {
    console.error("Error al iniciar sesión:", error);
    res.status(500).json({ error: "Error al iniciar sesión" });
  } finally {
    conn.release();
  }
});

app.post("/inventario/registro", async (req, res) => {
  const { usuario, password } = req.body;
  if (!usuario || !password) {
    return res.status(400).json({ error: "Faltan datos obligatorios" });
  }
  const conn = await dbSGC.getConnection();
  try {
    // Verifica si el usuario ya existe
    const [existe] = await conn.execute(
      "SELECT id FROM usuarioL WHERE usuario = ?",
      [usuario]
    );
    if (existe.length > 0) {
      return res.status(409).json({ error: "El usuario ya existe" });
    }
    await conn.execute(
      "INSERT INTO usuarioL (usuario, password) VALUES (?, ?)",
      [usuario, password]
    );
    res.json({ message: "Usuario registrado correctamente" });
  } catch (error) {
    console.error("Error al registrar usuario:", error);
    res.status(500).json({ error: "Error al registrar usuario" });
  } finally {
    conn.release();
  }
});

// === PROGRAMACIÓN DE CAPACITACIONES ===

app.post("/capacitacion/programada", async (req, res) => {
  const { tema, fecha, fecha_programada, instructor, nomina } = req.body;
  const fechaCap = fecha || fecha_programada;

  if (!tema || !fechaCap || !instructor || !nomina) {
    return res.status(400).json({ error: "Faltan datos obligatorios" });
  }

  const conn = await dbSGC.getConnection();

  try {
    await conn.execute(
      `INSERT INTO capacitaciones_programadas (tema, fecha_programada, instructor, nomina)
       VALUES (?, ?, ?, ?)`,
      [tema.trim().toUpperCase(), fechaCap, instructor.trim(), nomina.trim()]
    );
    res.json({ message: "Capacitación programada correctamente" });
  } catch (err) {
    console.error("Error al guardar capacitación programada:", err);
    res.status(500).json({ error: "Error al guardar la programación" });
  } finally {
    conn.release();
  }
});

app.delete("/capacitacion/programada/:tema", async (req, res) => {
  let { tema } = req.params;
  tema = tema.trim().toUpperCase();

  const conn = await dbSGC.getConnection();

  try {
    const [result] = await conn.execute(
      "DELETE FROM capacitaciones_programadas WHERE tema = ?",
      [tema]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Capacitación no encontrada para eliminar" });
    }

    res.json({ ok: true, message: "Capacitación eliminada correctamente" });
  } catch (error) {
    console.error("Error al eliminar capacitación programada:", error);
    res.status(500).json({ error: "Error interno al eliminar capacitación programada" });
  } finally {
    conn.release();
  }
});

app.get("/capacitacion/programada", async (req, res) => {
  const { nomina } = req.query;
  if (!nomina) return res.status(400).json({ error: "Falta el parámetro de nómina" });

  const conn = await dbSGC.getConnection();
  try {
    const [rows] = await conn.execute(
      `SELECT id, tema, fecha_programada, instructor, fecha_registro, nomina 
       FROM capacitaciones_programadas 
       WHERE nomina = ?
       ORDER BY fecha_programada DESC`,
      [nomina.trim()]
    );
    res.json(rows);
  } catch (error) {
    console.error("Error al obtener capacitaciones programadas:", error);
    res.status(500).json({ error: "Error al consultar capacitaciones programadas" });
  } finally {
    conn.release();
  }
});

// === UTILIDADES PARA TEMAS Y SUBTEMAS ===

async function getOrCreateUsuario(conn, nomina, nombre, puesto) {
  const [rows] = await conn.execute("SELECT id FROM usuarios WHERE nomina = ?", [nomina]);
  if (rows.length > 0) return rows[0].id;
  const [result] = await conn.execute(
    "INSERT INTO usuarios (nomina, nombre, puesto) VALUES (?, ?, ?)",
    [nomina, nombre, puesto]
  );
  return result.insertId;
}

async function getOrCreateTema(conn, nombre) {
  const nombreLimpio = nombre.trim().toUpperCase();
  const [rows] = await conn.execute("SELECT id FROM temas WHERE nombre = ?", [nombreLimpio]);
  if (rows.length > 0) return rows[0].id;
  const [result] = await conn.execute("INSERT INTO temas (nombre) VALUES (?)", [nombreLimpio]);
  return result.insertId;
}

async function getOrCreateSubtema(conn, tema_id, nombre) {
  const nombreLimpio = nombre.trim().toUpperCase();
  const [rows] = await conn.execute(
    "SELECT id FROM subtemas WHERE nombre = ? AND tema_id = ?",
    [nombreLimpio, tema_id]
  );
  if (rows.length > 0) return rows[0].id;
  const [result] = await conn.execute(
    "INSERT INTO subtemas (tema_id, nombre) VALUES (?, ?)",
    [tema_id, nombreLimpio]
  );
  return result.insertId;
}

// === EVALUACIONES ===

app.post("/evaluacion", async (req, res) => {
  const conn = await dbSGC.getConnection();
  try {
    const { datosEmpleado, temas } = req.body;

    if (!datosEmpleado || !datosEmpleado.nomina || !datosEmpleado.nombre || !datosEmpleado.puesto) {
      return res.status(400).json({ error: "Faltan datos del empleado" });
    }

    const usuario_id = await getOrCreateUsuario(
      conn,
      datosEmpleado.nomina,
      datosEmpleado.nombre,
      datosEmpleado.puesto
    );

    for (const tema of temas) {
      const tema_id = await getOrCreateTema(conn, tema.nombre);

      await conn.execute(
        `DELETE FROM evaluaciones 
         WHERE usuario_id = ? AND tema_id = ?`,
        [usuario_id, tema_id]
      );

      for (const subtema of tema.subtemas) {
        const subtema_id = await getOrCreateSubtema(conn, tema_id, subtema.nombre);

        if (
          subtema.calificado ||
          subtema.fechaCapacitacion ||
          subtema.comentario ||
          subtema.competencia
        ) {
          await conn.execute(
            `INSERT INTO evaluaciones 
              (usuario_id, tema_id, subtema_id, calificado, fecha_capacitacion, comentario, competencia)
              VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
              usuario_id,
              tema_id,
              subtema_id,
              subtema.calificado ? 1 : 0,
              subtema.fechaCapacitacion
                ? subtema.fechaCapacitacion.substring(0, 10)
                : null,
              subtema.comentario || null,
              subtema.competencia || null,
            ]
          );
        }
      }
    }

    res.json({ ok: true });
  } catch (error) {
    console.error("Error al guardar evaluación:", error);
    res.status(500).json({ error: "Error interno al guardar la evaluación" });
  } finally {
    conn.release();
  }
});

app.get("/evaluaciones", async (req, res) => {
  const conn = await dbSGC.getConnection();
  try {
    const { nomina } = req.query;
    if (!nomina) {
      return res.status(400).json({ error: "Falta el parámetro de nómina" });
    }

    const [[usuario]] = await conn.execute("SELECT id FROM usuarios WHERE nomina = ?", [nomina]);
    if (!usuario) {
      return res.json([]);
    }

    const [rows] = await conn.execute(`
      SELECT 
        e.id,
        u.nomina,
        u.nombre AS nombre_usuario,
        u.puesto AS puesto,
        t.nombre AS tema,
        s.nombre AS subtema,
        e.calificado,
        e.fecha_capacitacion,
        e.comentario,
        e.competencia
      FROM evaluaciones e
      JOIN usuarios u ON e.usuario_id = u.id
      JOIN temas t ON e.tema_id = t.id
      JOIN subtemas s ON e.subtema_id = s.id
      WHERE e.usuario_id = ?
      ORDER BY e.id DESC
    `, [usuario.id]);
    res.json(rows);
  } catch (error) {
    console.error("Error al obtener historial:", error);
    res.status(500).json({ error: "Error interno al obtener historial" });
  } finally {
    conn.release();
  }
});

app.delete("/evaluacion/:nomina/:tema", async (req, res) => {
  const conn = await dbSGC.getConnection();
  try {
    const { nomina, tema } = req.params;
    const [[usuario]] = await conn.execute("SELECT id FROM usuarios WHERE nomina = ?", [nomina]);
    const [[temaRow]] = await conn.execute("SELECT id FROM temas WHERE nombre = ?", [tema]);
    if (!usuario || !temaRow) {
      return res.status(404).json({ error: "No encontrado (usuario o tema)" });
    }
    await conn.execute(
      "DELETE FROM evaluaciones WHERE usuario_id = ? AND tema_id = ?",
      [usuario.id, temaRow.id]
    );
    res.json({ ok: true });
  } catch (error) {
    console.error("Error al eliminar evaluación:", error);
    res.status(500).json({ error: "Error interno al eliminar evaluación" });
  } finally {
    conn.release();
  }
});

app.get("/", (req, res) => {
  res.send("Backend DNC corriendo.");
});

app.get("/exportar-excel", async (req, res) => {
  const { nomina } = req.query;
  if (!nomina) return res.status(400).json({ error: "Falta el parámetro de nómina" });

  const conn = await dbSGC.getConnection();
  try {
    const [[usuario]] = await conn.execute("SELECT * FROM usuarios WHERE nomina = ?", [nomina]);
    if (!usuario) return res.status(404).json({ error: "Usuario no encontrado" });

    const [evaluaciones] = await conn.execute(`
      SELECT 
        t.nombre AS tema,
        s.nombre AS subtema,
        e.calificado,
        e.fecha_capacitacion,
        e.comentario,
        e.competencia
      FROM evaluaciones e
      JOIN temas t ON e.tema_id = t.id
      JOIN subtemas s ON e.subtema_id = s.id
      WHERE e.usuario_id = ?
      ORDER BY t.nombre, s.nombre`, [usuario.id]);

    // Crear workbook y worksheet
    const workbook = new ExcelJS.Workbook();
    const ws = workbook.addWorksheet("Evaluaciones");

    // CABECERA
    ws.addRow([
      "Nómina",
      "Nombre",
      "Puesto",
      "Tema",
      "Subtema",
      "Calificado",
      "Fecha capacitación",
      "Comentario",
      "Competencia",
    ]);

    // Estilo DE la cabecera
    ws.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" }, size: 13 };
    ws.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FF217346' }
    };
    ws.getRow(1).alignment = { vertical: 'middle', horizontal: 'center' };
    ws.getRow(1).border = {
      bottom: { style: 'thin', color: { argb: 'FFAAAAAA' } }
    };

    // Agregar los datos de la BD
    evaluaciones.forEach(ev => {
      ws.addRow([
        usuario.nomina,
        usuario.nombre,
        usuario.puesto,
        ev.tema,
        ev.subtema,
        (["DNC-C", "DNC-CH"].includes(ev.subtema) ? (ev.calificado ? "Sí" : "No") : ""),
        ev.fecha_capacitacion
          ? (typeof ev.fecha_capacitacion === 'string'
            ? ev.fecha_capacitacion
            : ev.fecha_capacitacion.toISOString().substring(0, 10))
          : "",
        ev.comentario || "",
        ev.competencia || "",
      ]);
    });

    // Ajuste de ancho de columnas automático
    ws.columns.forEach((column) => {
      let maxLength = 10;
      column.eachCell({ includeEmpty: true }, (cell) => {
        maxLength = Math.max(maxLength, (cell.value ? cell.value.toString().length : 0));
      });
      column.width = maxLength + 2;
    });

    // Rayado de las filas alternas
    ws.eachRow((row, rowNumber) => {
      if (rowNumber !== 1 && rowNumber % 2 === 0) {
        row.fill = {
          type: 'pattern',
          pattern: 'solid',
          fgColor: { argb: 'FFE9F7EF' }
        };
      }
    });
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=evaluaciones_${usuario.nomina}.xlsx`
    );
    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error("Error exportando a Excel:", error);
    res.status(500).json({ error: "Error interno al exportar a Excel" });
  } finally {
    conn.release();
  }
});

app.listen(3001, '0.0.0.0', () => {
  console.log('Server corriendo en el puerto 3001, accesible en red local');
});

