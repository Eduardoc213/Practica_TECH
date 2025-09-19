// importamos db los modelos en este caso si tenemos uno o mas, se puede referenciar db."nombreModelo".   
const db = require("../models");
const Cliente = db.cliente;
const Op = db.Sequelize.Op; 

// Create and Save a new cliente
exports.create = (req, res) => {
    // Validamos que dentro del  request no venga vacio el nombre, de lo contrario returna error
    if (!req.body.nombre) {
        res.status(400).send({
            message: "Content can not be empty!" + " " + err.message
        });
        return;
    }

    // Create a cliente, definiendo una variable con la estructura del reques para luego solo ser enviada como parametro mas adelante. 
    const cliente = {
        id_cliente: req.body.id_cliente, // si no viene el id_cliente se autoincrementa por defecto
        nombre: req.body.nombre,
        telefono: req.body.telefono,
        correo: req.body.correo // utilizando ? nos ayuda a indicar que el paramatro puede ser opcional dado que si no viene, le podemos asignar un valor default

        
    };

    // Save a new cliente into the database
    Cliente.create(cliente)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                     "Some error occurred while creating the Cliente." + err.message
            });
        });
};

// Retrieve all Clientes from the database.
exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    Cliente.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    "Some error occurred while retrieving Clientes." + err.message
            });
        });
};

// Find a single Cliente with an id
exports.findOne = (req, res) => {
    const id = req.params.id;

    Cliente.findByPk(id)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving cliente with id=" + id
            });
        });
};

// Update a Cliente by the id in the request
exports.update = (req, res) => {
    const id = req.params.id;

    Cliente.update(req.body, {
        where: { id_cliente: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Cliente was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update Cliente with id=${id}. Maybe Cliente was not found or req.body is empty!` + " " + err.message
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating Cliente with id=" + id + " " + err.message
            });
        });
};

// Delete a Cliente with the specified id in the request
exports.delete = (req, res) => {
    const id = req.params.id;
    // utilizamos el metodo destroy para eliminar el objeto mandamos la condicionante where id = parametro que recibimos
    Cliente.destroy({
        where: { id_cliente: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Cliente was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete Cliente with id=${id}. El cliente no fue encontrado!` + " " + err.message
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete Cliente with id=" + id + " " + err.message
            });
        });
};

// Delete all Clientes from the database.
exports.deleteAll = (req, res) => {
    Cliente.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} Clientes were deleted successfully!` });
        })
        .catch(err => {
            res.status(500).send({
                message:
                    "Some error occurred while removing all Clientes." + " " + err.message
            });
        });
};