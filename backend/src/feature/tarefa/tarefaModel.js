import { DataTypes } from "sequelize";
import {conn} from "../../config/sequelize.js"

export const tarefaModel = conn.define(
    "tarefas",
  {
    tituloTarefa: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    descricaoTarefa: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    dataPrazo: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    status: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  }
)
