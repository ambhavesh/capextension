const cds = require("@sap/cds");

const fetchData = async (req) => {
    let db = await cds.connect.to('Northwind');
    return db.run(req.query);
};

module.exports = { fetchData };