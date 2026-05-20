const cds = require("@sap/cds");
const { fetchData } = require('./libs/handleconnection');

module.exports = (async srv => {
    let { Products, Employees } = srv.entities;
    srv.on("READ", [Products, Employees], fetchData);
});