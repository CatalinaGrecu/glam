import mysql from "mysql2/promise";
import { Produs } from "../types/Produs";
import { CategorieProduse } from "../types/CategorieProduse";
import { SubcategorieProduse } from "../types/SubcategorieProduse";

let pool: mysql.Pool;
if (!(global as any).mysqlPool) {
  (global as any).mysqlPool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: process.env.DB_PASSWORD || "1234",
    database: "gc_db",
  });
}
pool = (global as any).mysqlPool;

export const query = async (sql: string, params?: any[]) => {
  const conn = await pool.getConnection();
  try {
    const [result, _] = await conn.query(sql, params);
    return result;
  } catch (err: any) {
    // console.error("Database query error:", err);
    // console.error("SQL:", sql);
    // console.error("Params:", params);
    throw err; // Throw the error instead of returning empty array
  } finally {
    conn.release();
  }
};

const executeProcedure = async (sql: string, params?: any[]) => {
  const conn = await pool.getConnection();
  try {
    const [result, _] = await conn.execute(sql, params);
    return result;
  } catch (err: any) {
    if (err.code === "ER_SIGNAL_EXCEPTION") {
      return { error: err.message };
    }
    // console.error(err);
    return { error: "Database error: " + err.message };
  } finally {
    conn.release();
  }
};

// Product related functions

export const getProduse = async () => {
  const sql = "SELECT * FROM Produse";
  const result = await query(sql);
  return result as Produs[];
};

export const getProdus = async (id: number) => {
  const sql = "SELECT * FROM Produse WHERE IdProdus = ?";
  const result = await query(sql, [id]);
  // console.log(result);
  if (Array.isArray(result) && result.length != 0) return result[0] as Produs;

  return null;
};

export const getCategorii = async () => {
  const sql = "SELECT * FROM categorii_produse";
  const result = await query(sql);
  return result as CategorieProduse[];
};

export const getSubcategorii = async () => {
  const sql = "SELECT * FROM subcategorii_produse";
  const result = await query(sql);
  return result as SubcategorieProduse[];
};

// User related functions

export const creareUtilizator = async (
  Nume: string,
  Prenume: string,
  Telefon: string,
  email: string,
  Username: string,
  Parola: string,
  Adresa: string,
) => {
  // use stored procedure 'CreareUtilizator' with (Nume, Prenume, Telefon, email, Username, Parola, Adresa)
  // use execute function

  const sql = `CALL CreareUtilizator(?, ?, ?, ?, ?, ?, ?)`;

  const result = await executeProcedure(sql, [
    Nume,
    Prenume,
    Telefon,
    email,
    Username,
    Parola,
    Adresa,
  ]);

  // check for error
  if ((result as any).error) {
    return { success: false, error: (result as any).error };
  }

  return { success: true };
};

export const login = async (Username: string, Parola: string) => {
  // use stored procedure 'AutentificareUtilizator' with (Username, Parola)
  const sql = `CALL AutentificareUtilizator(?, ?)`;
  const result = await executeProcedure(sql, [Username, Parola]);

  // result contains 'Message' field and 'Result' field

  if ((result as any).error) {
    return { success: false, error: (result as any).error };
  }

  const rows = (result as any)[0];
  const resultRow = rows[0];

  if (Array.isArray(rows) && rows.length > 0) {
    const data = {
      success: resultRow.Result,
      message: resultRow.Mesaj,
      user: resultRow.IdUtilizator || null,
    };
    return data;
  } else {
    // No rows returned - something went wrong
    throw new Error("Eroare la baza de date.");
  }
};

export const getUserData = async (IdUtilizator: number) => {
  const sql = `CALL PreiaDateUtilizator(?)`;
  const result = await executeProcedure(sql, [IdUtilizator]);
  if ((result as any).error) {
    return { success: false, error: (result as any).error };
  }
  const rows = (result as any)[0];
  if (Array.isArray(rows) && rows.length > 0) {
    const user = rows[0];
    const userData = {
      IdUtilizator: user.IdUtilizator,
      Nume: user.Nume,
      Prenume: user.Prenume,
      Telefon: user.Telefon,
      email: user.email,
      Username: user.Username,
      Adresa: user.Adresa,
    };
    return { success: true, data: userData };
  }
  return { success: false, error: "User not found" };
};

export const updateUserData = async (
  IdUtilizator: number,
  Nume: string,
  Prenume: string,
  Telefon: string,
  email: string,
  Adresa: string,
) => {
  const sql = `CALL ActualizareDateUtilizator(?, ?, ?, ?, ?, ?)`;
  const result = await executeProcedure(sql, [
    IdUtilizator,
    Nume,
    Prenume,
    Telefon,
    email,
    Adresa,
  ]);

  if ((result as any).error) {
    return { success: false, error: (result as any).error };
  }
  return { success: true };
};

export const updateUserPassword = async (
  IdUtilizator: number,
  ParolaVeche: string,
  ParolaNoua: string,
) => {

  // [DEBUG] display input parameters via logs to verify they are correct before calling the procedure
  // console.log(`Updating user password for ID: ${IdUtilizator}`);
  // console.log(`Old password: [${ParolaVeche}]`);
  // console.log(`New password: [${ParolaNoua}]`);

  const sql = `CALL ActualizareParolaUtilizator(?, ?, ?)`;
  const result = await executeProcedure(sql, [
    IdUtilizator,
    ParolaVeche,
    ParolaNoua,
  ]);

  if ((result as any).error) {
    return { success: false, error: (result as any).error };
  }
  return { success: true };
};

// Order related functions

export const creareComandaDirecta = async (
  IdUtilizator: number,
  _shippingAddress: string,
  totalPrice: number,
) => {
  const sql = `INSERT INTO Comenzi (IdUtilizator, DataComenzii, Stare, Pret) 
               VALUES (?, NOW(), 1, ?)`;
  try {
    const result = await query(sql, [IdUtilizator, totalPrice]);
    // console.log("Order created:", result);
    // Return the insert ID
    return { success: true, data: (result as any).insertId };
  } catch (err: any) {
    // console.error("Error creating order:", err);
    return { success: false, error: err.message };
  }
};

export const adaugareProdusInComandaDirecta = async (
  IdComanda: number,
  IdProdus: number,
  Cantitate: number,
) => {
  const sql = `INSERT INTO produse_comanda (IdComanda, IdProdus, Cantitate) 
               VALUES (?, ?, ?)`;
  try {
    await query(sql, [IdComanda, IdProdus, Cantitate]);
    // console.log("Product added to order:", result);
    return { success: true };
  } catch (err: any) {
    // console.error("Error adding product to order:", err);
    return { success: false, error: err.message };
  }
};

export const creareComanda = async (IdUtilizator: number) => {
  const sql = `CALL CreareComanda(?)`;
  const result = await executeProcedure(sql, [IdUtilizator]);
  if ((result as any).error) {
    return { success: false, error: (result as any).error };
  }
  return { success: true };
};

export const adaugareProdusInComanda = async (
  IdComanda: number,
  IdProdus: number,
  Cantitate: number,
) => {
  const sql = `CALL AdaugareProdusInComanda(?, ?, ?)`;
  const result = await executeProcedure(sql, [IdComanda, IdProdus, Cantitate]);
  if ((result as any).error) {
    return { success: false, error: (result as any).error };
  }
  return { success: true };
};

export const actualizareComanda = async (IdComanda: number, Status: number) => {
  const sql = `CALL SetareStareComanda(?, ?)`;
  const result = await executeProcedure(sql, [IdComanda, Status]);

  if ((result as any).error) {
    return { success: false, error: (result as any).error };
  }
  return { success: true };
};

export const getComenziUtilizator = async (IdUtilizator: number) => {
  const sql = `CALL PreiaComenziUtilizator(?)`;
  const result = await executeProcedure(sql, [IdUtilizator]);
  if ((result as any).error) {
    return { success: false, error: (result as any).error };
  }
  const rows = (result as any)[0];
  // each row contains IdComanda
  const comenzi = rows.map((row: any) => row.IdComanda);
  return { success: true, data: comenzi };
};

export const getDetaliiComanda = async (IdComanda: number) => {
  const sql = `CALL PreiaDetaliiComanda(?)`;
  const result = await executeProcedure(sql, [IdComanda]);
  if ((result as any).error) {
    return { success: false, error: (result as any).error };
  }
  const rows = (result as any)[0];
  // procedure returns: order status, order date, total amount
  const detaliiComanda = {
    status: rows[0].Status,
    data: rows[0].Data,
    total: rows[0].Pret,
  };
  return { success: true, data: detaliiComanda };
};

export const getProduseComanda = async (IdComanda: number) => {
  const sql = `CALL PreiaProduseComanda(?)`;
  const result = await executeProcedure(sql, [IdComanda]);
  if ((result as any).error) {
    return { success: false, error: (result as any).error };
  }
  const rows = (result as any)[0];
  // each row contains IdProdus, Cantitate
  const produse = rows.map((row: any) => ({
    id: row.IdProdus,
    cantitate: row.Cantitate,
  }));
  return { success: true, data: produse };
};
