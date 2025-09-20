const path = require("path");
// Conectar el controller al index
const index = (req, res) => {
    console.log(__dirname)
    res.sendFile(path.resolve(__dirname, '../../private/index.html'))
}

// Exportar al index
module.exports = {
    index
}