module.exports = (sequelize, Sequelize) => {
  const Producto = sequelize.define("producto", {
    id_producto: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nombre: {
      type: Sequelize.STRING,
      allowNull: false
    },
    precio: {
      type: Sequelize.FLOAT,
      allowNull: false
    },
    stock: {
      type: Sequelize.INTEGER,
      allowNull: false
    }

  }, {
    timestamps: false // evita que agregue createdAt y updatedAt automáticamente
  });

  return Producto;
};
