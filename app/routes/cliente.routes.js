module.exports = app => {
    const cliente = require("../controllers/cliente.controller.js");
    var router = require("express").Router();
    // Create a new Cliente
    router.post("/create/", cliente.create);
    // Retrieve all Clientes
    router.get("/", cliente.findAll);
    // Retrieve all published Clientes

    // Retrieve a single Cliente with id
    router.get("/:id", cliente.findOne);

    // Update a Cliente with id
    router.put("/update/:id", cliente.update);
    // Delete a Cliente with id
    router.delete("/delete/:id", cliente.delete);
    // Delete all Clientes
    //router.delete("/delete/", cliente.deleteAll);
    // Podemos utilizar como una ocpion app.use("EndPoint",router" para simplicar el URI
    // Ej.  http://localhost:Puerto/api/cliente/
    app.use("/api/cliente", router);
};