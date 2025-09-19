// importamos db los modelos en este caso si tenemos uno o mas, se puede referenciar db."nombreModelo".   
const db = require("../models");
const Venta = db.venta;
const Op = db.Sequelize.Op; 

// Create and Save a new venta
exports.create = (req, res) => {
    // Validamos que dentro del  request no venga vacio el id_cliente, de lo contrario returna error
    if (!req.body.id_cliente) {
        res.status(400).send({
            message: "Content can not be empty!" + " " + err.message
        });
        return;
    }

    // Create a venta, definiendo una variable con la estructura del reques para luego solo ser enviada como parametro mas adelante. 
    const venta = {
        id_venta: req.body.id_venta, // si no viene el id_venta se autoincrementa por defecto
        id_cliente: req.body.id_cliente, 
        id_producto: req.body.id_producto,
        fecha_venta: req.body.fecha_venta,
        total: req.body.total
        //
        
    };

    // Save a new venta into the database
    Venta.create(venta)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                     "Some error occurred while creating a Venta." + err.message
            });
        });
};

// Retrieve all Ventas from the database.
exports.findAll = (req, res) => {
    const id_venta = req.query.id_venta;
    var condition = id_venta ? { id_venta: { [Op.iLike]: `%${id_venta}%` } } : null;

    Venta.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message:
                    "Some error occurred while retrieving Ventas." + err.message
            });
        });
};

// Find a single Venta with an id
exports.findOne = (req, res) => {
    const id = req.params.id;

    Venta.findByPk(id)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: "Error retrieving venta with id=" + id
            });
        });
};

// Update a Venta by the id in the request
exports.update = (req, res) => {
    const id = req.params.id;

    Venta.update(req.body, {
        where: { id_venta: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Venta was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update Venta with id=${id}. Maybe Venta was not found or req.body is empty!` + " " + err.message
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error updating Venta with id=" + id + " " + err.message
            });
        });
};

// Delete a Venta with the specified id in the request
exports.delete = (req, res) => {
    const id = req.params.id;
    // utilizamos el metodo destroy para eliminar el objeto mandamos la condicionante where id = parametro que recibimos
    Venta.destroy({
        where: { id_venta: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Venta was deleted successfully!"
                });
            } else {
                res.send({
                    message: `Cannot delete Venta with id=${id}. El venta no fue encontrado!` + " " + err.message
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Could not delete Venta with id=" + id + " " + err.message
            });
        });
};

// Delete all Ventas from the database.
exports.deleteAll = (req, res) => {
    Venta.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} Ventas were deleted successfully!` });
        })
        .catch(err => {
            res.status(500).send({
                message:
                    "Some error occurred while removing all Ventas." + " " + err.message
            });
        });
};