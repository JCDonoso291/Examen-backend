import { DataTypes } from 'sequelize';

import { sequelize } from '../config/database.js';

const Playlist = sequelize.define('Playlist', {

  nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  fechaCreacion: {
    type: DataTypes.DATE,
    //allowNull: false
  }
  
});

export default Playlist;
