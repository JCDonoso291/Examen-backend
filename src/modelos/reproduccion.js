import { DataTypes } from 'sequelize';

import { sequelize } from '../config/database.js';

const Reproduccion = sequelize.define('Reproduccion', {

  fechaHora: {
    type: DataTypes.DATE,
    allowNull: false,
  },

  dispositivo: {
    type: DataTypes.STRING,
    //allowNull: false
  }
  
});

export default Reproduccion;
