import { Elysia } from 'elysia';
import pool from '../database';

export const foldersRoutes = new Elysia({ prefix: '/folders' })
    .get('/', async () => {
        try {
            const [rows] = await pool.query('SELECT * FROM folder WHERE parent_folder is NULL');
            return rows;
        } catch (error) {
            console.error('Error saat mengambil data folder:', error);
            return new Response('Terjadi kesalahan server.', { status: 500 });
        }
    })
    .get('/:id', async ({ params }) => {
        const { id } = params;
        try {
            const [rows] = await pool.query('SELECT * FROM folder WHERE parent_folder = ?', [id]);
            if (rows !== null) {
                return rows;
            }
            return new Response('Folder tidak ditemukan.', { status: 404 });
        } catch (error) {
            console.error('Error saat mengambil data folder:', error);
            return new Response('Terjadi kesalahan server.', { status: 500 });
        }
    });