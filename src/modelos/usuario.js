import { DataTypes } from 'sequelize';

import { sequelize } from '../config/database.js';

const Usuario = sequelize.define('Usuario', {

  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique:true
  },

  password: {
    type: DataTypes.STRING,
    allowNull: false
  },

  nombreUsuario: {
    type: DataTypes.STRING,
    allowNull: false
  },
    fechaNacimiento: {
    type: DataTypes.DATEONLY,
    allowNull: false
  }
});

export default Usuario;
