import type { SQLiteDBConnection } from '@capacitor-community/sqlite';
import { ahoraTijuana } from '@/utils/fechaTijuana';

interface Migracion {
    version: number;
    nombre: string;
    ejecutar: (db: SQLiteDBConnection) => Promise<void>;
}


async function existeColumna(db: SQLiteDBConnection, tabla:string, columna: string) {
    const {values} = await db.query(`PRAGMA table_info(${tabla})`);
    return (values ?? []).some((column:any)=> column.name === columna);
}


const MIGRACIONES: Migracion[] = [
    {
        version: 1,
        nombre: 'precio_unitario_en_detalles',
        async ejecutar(db) {
            if (!(await existeColumna(db, 'detalle_venta', 'precio_unitario'))){
                await db.execute('ALTER TABLE detalle_venta ADD COLUMN precio_unitario REAL;', false);
            }
                        if (!(await existeColumna(db, 'detalle_compra', 'costo_unitario'))){
                await db.execute('ALTER TABLE detalle_compra ADD COLUMN costo_unitario REAL;', false);
            }

            await db.run(
        `UPDATE detalle_venta
           SET precio_unitario = COALESCE(ROUND(subtotal / NULLIF(cantidad, 0), 2), 0)
         WHERE precio_unitario IS NULL;`, [], false
      );
      await db.run(
        `UPDATE detalle_compra
           SET costo_unitario = COALESCE(ROUND(subtotal / NULLIF(cantidad, 0), 2), 0)
         WHERE costo_unitario IS NULL;`, [], false
      );

      /* await db.execute(`
        CREATE INDEX IF NOT EXISTS idx_detalle_venta_venta ON detalle_venta(venta);
        CREATE INDEX IF NOT EXISTS idx_detalle_compra_compra ON detalle_compra(compra);
      `, false); */

        },
        
    }
]


export async function ejecutarMigraciones(db: SQLiteDBConnection): Promise<boolean> {
  await db.execute(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      version INTEGER PRIMARY KEY,
      nombre TEXT NOT NULL,
      aplicada_en TEXT NOT NULL
    );
  `);

  const { values } = await db.query(
    'SELECT COALESCE(MAX(version), 0) AS version FROM schema_migrations;'
  );
  const versionActual = Number(values?.[0]?.version ?? 0);

  let aplicadas = false;

  for (const migracion of [...MIGRACIONES].sort((a, b) => a.version - b.version)) {
    if (migracion.version <= versionActual) continue;

    await db.beginTransaction();
    try {
      await migracion.ejecutar(db);
      await db.run(
        'INSERT INTO schema_migrations (version, nombre, aplicada_en) VALUES (?, ?, ?);',
        [migracion.version, migracion.nombre, ahoraTijuana()],
        false
      );
      await db.commitTransaction();
      aplicadas = true;
    } catch (error) {
      await db.rollbackTransaction();
      throw new Error(`Falló la migración ${migracion.version} (${migracion.nombre}): ${error}`);
    }
  }

  return aplicadas;
}