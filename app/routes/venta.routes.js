module.exports = app => {
    const venta = require("../controllers/venta.controller.js");
    var router = require("express").Router();
    // Create a new venta
    router.post("/create/", venta.create);
    // Retrieve all ventas
    router.get("/", venta.findAll);
    // Retrieve all published ventas

    // Retrieve a single venta with id
    router.get("/:id", venta.findOne);

    // Update a venta with id
    router.put("/update/:id", venta.update);
    // Delete a venta with id
    router.delete("/delete/:id", venta.delete);
    // Delete all ventas
    //router.delete("/delete/", venta.deleteAll);
    // Podemos utilizar como una ocpion app.use("EndPoint",router" para simplicar el URI
    // Ej.  http://localhost:Puerto/api/venta/
    app.use("/api/venta", router);
};