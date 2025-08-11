import express from 'express'
import Router1 from './router_post_tlunot.js';
import Router2 from './router_get_alltlunot.js';
import { connectDb } from '../DB/connect.js';
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = express()
server.use(express.json())
server.use(express.urlencoded({ extended: true })) 
server.use(express.static(path.join(__dirname, '../')))
server.use('/post',Router1)
server.use('/get',Router2)

connectDb().then(() => {
  server.listen(3000, () => {
    console.log('Listening on port 3000 ...');
  });
});