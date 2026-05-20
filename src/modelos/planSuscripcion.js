import { DataTypes } from 'sequelize';

import { sequelize } from '../config/database.js';

const PlanSuscripcion = sequelize.define('PlanSuscripcion', {

  Nombre: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  precioMensual: {
    type: DataTypes.DECIMAL(10,2),
    //allowNull: false
  },

  calidadAudio: {
    type: DataTypes.STRING,
    //allowNull: false
  },
    limiteDispositivos: {
    type: DataTypes.INTEGER,
    //allowNull: false
  }
});

export default PlanSuscripcion;
