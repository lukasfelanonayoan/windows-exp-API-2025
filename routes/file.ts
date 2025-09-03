import { Elysia } from 'elysia';
import pool from '../database';

export const filesRoutes = new Elysia({ prefix: '/files' })
    .get('/get-files/', async () => {
        try {
            const [rows] = await pool.query('SELECT * FROM file WHERE id_folder is NULL');
            return rows;
        } catch (error) {
            console.error('Error saat mengambil data folder:', error);
            return new Response('Terjadi kesalahan server.', { status: 500 });
        }
    })
    .get('/get-files/:id', async ({ params }) => {
        const { id } = params;
        try {
            const [rows] = await pool.query('SELECT * FROM file WHERE id_folder = ?', [id]);
            if (rows !== null) {
                return rows;
            }
            return new Response('File tidak ditemukan.', { status: 404 });
        } catch (error) {
            console.error('Error saat mengambil data file:', error);
            return new Response('Terjadi kesalahan server.', { status: 500 });
        }
    })
    .get('/download-files/:id', async ({ params }) => {
        const { id } = params;
        try {
            const [rows] = await pool.query('SELECT * FROM file WHERE id = ?', [id]);
            if (rows !== null) {
                return rows;
            }
            return new Response('File tidak ditemukan.', { status: 404 });
        } catch (error) {
            console.error('Error saat mengambil data file:', error);
            return new Response('Terjadi kesalahan server.', { status: 500 });
        }
    });;