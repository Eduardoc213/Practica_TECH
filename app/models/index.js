// Cargamos el archivo de configuración que contiene los datos de conexión a la base de datos
const dbConfig = require("../config/db.config.js");

// Importamos Sequelize, el ORM que nos permite trabajar con PostgreSQL como objetos JS
const Sequelize = require("sequelize");

// Creamos una instancia de Sequelize con los parámetros de conexión, incluyendo SSL para NeonDB
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,            // Dirección del servidor (host) de la base de datos
  dialect: dbConfig.dialect,      // El tipo de base de datos, en este caso 'postgres'

  // Configuraciones específicas del dialecto (PostgreSQL), incluyendo la conexión segura SSL, Para Neon Debemos trabajarlo asi, anteriormente lo deje en el Pool y envio la correcion
  dialectOptions: {
    ssl: {
      require: true,              // Indica que la conexión debe usar SSL obligatoriamente
      rejectUnauthorized: false   // Acepta certificados autofirmados o no verificados (útil en entornos no productivos)
    }
  },

  // Configuración del pool de conexiones para optimizar el rendimiento
  pool: {
    max: dbConfig.pool.max,       // Máximo de conexiones simultáneas
    min: dbConfig.pool.min,       // Mínimo de conexiones
    acquire: dbConfig.pool.acquire, // Tiempo máximo para obtener una conexión antes de lanzar error
    idle: dbConfig.pool.idle      // Tiempo que una conexión puede estar inactiva antes de ser liberada
  }
});

// Creamos un objeto `db` que exportaremos para acceder a Sequelize y los modelos desde otras partes del proyecto
const db = {};

// Asignamos la clase Sequelize al objeto `db`, útil si se requiere usar métodos del ORM manualmente
db.Sequelize = Sequelize;
// Asignamos la instancia de conexión Sequelize con los parámetros definidos
db.sequelize = sequelize;

// Importamos el modelo de cliente desde la carpeta 'models' y lo registramos en el objeto `db`
// Le pasamos la instancia de conexión `sequelize` y la clase `Sequelize` como argumentos


// Aquí puedes seguir importando otros modelos de forma similar
// Ejemplo: db.productos = require("./producto.model.js")(sequelize, Sequelize);



// Importamos los modelos cliente, detalle_pedido, productos y pedidos desde la carpeta 'models' 
// y lo registramos en el objeto `db`

db.cliente = require("./cliente.model.js")(sequelize, Sequelize);
db.producto = require("./producto.model.js")(sequelize, Sequelize);
db.venta = require("./venta.model.js")(sequelize, Sequelize);

// Asignamos los modelos al objeto `db` para que puedan ser accedidos fácilmente

const Cliente = db.cliente;
const Producto = db.producto;
const Venta = db.venta;

// Definimos las relaciones entre los modelos


// Un cliente puede tener muchas ventas (relación uno a muchos)
Cliente.hasMany(Venta, { foreignKey: "id_cliente" });

// Cada venta pertenece a un solo cliente (relación muchos a uno)
Venta.belongsTo(Cliente, { foreignKey: "id_cliente" });

// Un producto puede estar presente en muchas ventas (relación uno a muchos)
Producto.hasMany(Venta, { foreignKey: "id_producto" });
Venta.belongsTo(Producto, { foreignKey: "id_producto" }); // Cambia "id_producto" si tu columna se llama diferente, por ejemplo "producto_id"
// Si tus modelos usan otro nombre (por ejemplo, "clienteId" o "cliente_id"), reemplaza "id_cliente" por el nombre correcto en ambos lugares.




// Exportamos el objeto `db` para que pueda ser usado por otros módulos (por ejemplo, en el `server.js`)
module.exports = db;
