import { Elysia } from 'elysia';
import { cors } from '@elysiajs/cors';
import pool from "./database";

import { foldersRoutes } from './routes/folder';
import { filesRoutes } from './routes/file';

async function createTableIfNotExists() {
  const createTableFolder = `
    CREATE TABLE IF NOT EXISTS folder (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      parent_folder INT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  const createTableFile = `
    CREATE TABLE IF NOT EXISTS file (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      id_folder INT,
      path_file VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (id_folder) REFERENCES folder(id)
    );
  `;

  try {
    const [folderResult] = await pool.query(createTableFolder);
    console.log('Tabel "folder" berhasil dibuat atau sudah ada.');

    const [fileResult] = await pool.query(createTableFile);
    console.log('Tabel "file" berhasil dibuat atau sudah ada.');
  } catch (error) {
    console.error('Error saat membuat tabel:', error);
  } 
}

await createTableIfNotExists();

const app = new Elysia();

app.use(cors());

app.use(foldersRoutes);
app.use(filesRoutes);


app.listen(3000, ({ hostname, port }) => {
  console.log(`🦊 Elysia is running at http://${hostname}:${port}`);
});