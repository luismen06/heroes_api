import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config(); // Cargamos las variables por si acaso

// Pool es como un grupo de conexiones listas para usarse
export const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT) || 5432, // Convertimos a número
});

// Evento para saber cuando se conectó exitosamente
pool.on('connect', () => {
    console.log('✅ Conexión a Base de Datos exitosa');
});