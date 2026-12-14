import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from "@capacitor-community/sqlite";

const sqlite = new SQLiteConnection(CapacitorSQLite)
let dataBase: SQLiteDBConnection;

/* export async function initDB() : Promise<void> {
    dataBase = await sqlite.createConnection('sistema-ventas', false, 'no-encryption',1,false);
    await dataBase.open()
    await createTables()
}
 */
import { Capacitor } from '@capacitor/core';
import { ahoraTijuana } from '../utils/fechaTijuana';
import { ejecutarMigraciones } from "./migraciones";

export async function initDB() {
  if (Capacitor.getPlatform() === 'web') {
    await customElements.whenDefined('jeep-sqlite');
    await sqlite.initWebStore();
  }

  dataBase = await sqlite.createConnection('sistema-ventas', false, 'no-encryption',1,false);
  await dataBase.open();
  await createTables();
  const migraciones = await ejecutarMigraciones(dataBase)
  // await migrarFechasALocalTijuana();

  if (migraciones && Capacitor.getPlatform() ===  'web'){
    await sqlite.saveToStore('sistema-ventas')
  }
}

/* function tieneZonaHoraria(valor: string): boolean {
  return /[zZ]$|[+-]\d{2}:\d{2}$/.test(valor);
} */

/* async function migrarFechasALocalTijuana(): Promise<void> {
  const tablas = ['venta', 'compra'];
  let actualizados = 0;

  for (const tabla of tablas) {
    const { values } = await dataBase.query(`SELECT id, fechaYHora FROM ${tabla}`);

    for (const fila of values ?? []) {
      const valor = fila.fechaYHora as string | null;

      if (!valor || !tieneZonaHoraria(valor)) continue;

      const fecha = new Date(valor);
      if (Number.isNaN(fecha.getTime())) continue;

      await dataBase.run(
        `UPDATE ${tabla} SET fechaYHora = ? WHERE id = ?`,
        [ahoraTijuana(fecha), fila.id]
      );
      actualizados += 1;
    }
  }

  if (actualizados > 0 && Capacitor.getPlatform() === 'web') {
    await sqlite.saveToStore('sistema-ventas');
  }
} */

async function createTables() : Promise<void> {
    await dataBase.execute(`
        CREATE TABLE IF NOT EXISTS producto(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            precio REAL NOT NULL,
            stock INTEGER,
            descripcion TEXT 
        );

        CREATE TABLE IF NOT EXISTS venta(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            total REAL NOT NULL,
            notas TEXT,
            fechaYHora TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS materia(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            costo REAL NOT NULL,
            descripcion TEXT 
        );
        
        CREATE TABLE IF NOT EXISTS compra(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            total REAL NOT NULL,
            notas TEXT,
            fechaYHora TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS detalle_venta(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            venta INTEGER NOT NULL,
            producto INTEGER NOT NULL,
            cantidad INTEGER NOT NULL,
            subtotal REAL NOT NULL,
            FOREIGN KEY (venta) REFERENCES venta(id), 
            FOREIGN KEY (producto) REFERENCES producto(id)
        );

        CREATE TABLE IF NOT EXISTS detalle_compra(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            compra INTEGER NOT NULL,
            materia INTEGER NOT NULL,
            cantidad INTEGER NOT NULL,
            subtotal REAL NOT NULL,
            FOREIGN KEY (compra) REFERENCES compra(id), 
            FOREIGN KEY (materia) REFERENCES materia(id)
        );

        CREATE TABLE IF NOT EXISTS utilidad_periodo(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            venta TEXT NOT NULL, 
            compra TEXT NOT NULL,
            fechaInicio TEXT NOT NULL,
            fechaFin TEXT NOT NULL,
            totalVentas REAL NOT NULL,
            totalCompras REAL NOT NULL,
            utilidad REAL NOT NULL,
            margen REAL NOT NULL,
            fechaCreacion TEXT NOT NULL

        );

    `)
}
export async function exportarBaseDeDatos(): Promise<void> {
  if (Capacitor.getPlatform() !== 'web') {
    throw new Error('La exportación de la base de datos solo está disponible en web.');
  }

  const jeepSqlite = document.querySelector('jeep-sqlite');

  if (!jeepSqlite) {
    throw new Error('No se encontró el componente jeep-sqlite.');
  }

  jeepSqlite.shadowRoot?.querySelectorAll('#saveButton').forEach((button) => button.remove());

  await sqlite.saveToStore('sistema-ventas');
  await sqlite.saveToLocalDisk('sistema-ventas');

  await new Promise<void>((resolve, reject) => {
    const alGuardar = (event: Event) => {
      jeepSqlite.removeEventListener('jeepSqliteSaveDatabaseToDisk', alGuardar);

      const detail = (event as CustomEvent<{ db_name?: string; message?: string }>).detail;

      if (detail?.message) {
        reject(new Error(detail.message));
        return;
      }

      resolve();
    };

    jeepSqlite.addEventListener('jeepSqliteSaveDatabaseToDisk', alGuardar);

    const saveButton = jeepSqlite.shadowRoot?.querySelector<HTMLButtonElement>('#saveButton');

    if (!saveButton) {
      jeepSqlite.removeEventListener('jeepSqliteSaveDatabaseToDisk', alGuardar);
      reject(new Error('No se pudo iniciar la exportación de la base de datos.'));
      return;
    }

    saveButton.click();
  });
}

// revisar la venta y compra tal vez array?
export function getDataBase() : SQLiteDBConnection {
    return dataBase;
}