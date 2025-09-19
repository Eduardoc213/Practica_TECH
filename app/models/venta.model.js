module.exports = (sequelize, Sequelize) => {
  const Venta = sequelize.define("venta", {
    id_venta: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    id_cliente: {
      type: Sequelize.INTEGER,
      allowNull: false,
        references: {
        model: 'clientes',
        key: 'id_cliente'
      }
    },
    id_producto: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'productos',
        key: 'id_producto'
      }
    },
    fecha_venta: {
      type: Sequelize.DATE,
      allowNull: false
    },
    total: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false
    }

  }, {
    timestamps: false // evita que agregue createdAt y updatedAt automáticamente
  });

  return Venta;
};
