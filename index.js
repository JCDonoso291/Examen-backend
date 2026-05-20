import app from './src/app.js';

import {
  sequelize,
  probarConexion
} from './src/config/database.js';

//import './src/modelos/producto.js';

import './src/modelos/index.js'


const iniciarServidor = async () => {

  try {

    await probarConexion();

    await sequelize.sync({ force: false });

    console.log('Tablas sincronizadas');

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {

      console.log(`Servidor en http://localhost:${PORT}`);

    });

  } catch (error) {

    console.error('Error fatal:', error);

  }

};

iniciarServidor();