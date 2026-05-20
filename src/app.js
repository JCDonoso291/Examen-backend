import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

import rutas from './rutas/index.js';

const app = express();

app.use(cors());

app.use(morgan('dev'));

app.use(express.json());

app.use('/', rutas);

export default app;
