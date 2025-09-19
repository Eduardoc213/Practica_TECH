module.exports = (sequelize, Sequelize) => {
  const Cliente = sequelize.define("cliente", {
    id_cliente: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nombre: {
      type: Sequelize.STRING,
      allowNull: false
    },
    telefono: {
      type: Sequelize.STRING,
      allowNull: false
    },
    correo: {
      type: Sequelize.STRING,
      allowNull: false
    }
  }, {
    timestamps: false // evita que agregue createdAt y updatedAt automáticamente
  });

  return Cliente;
};
