const carros = [
];

// Mostrar todos los carros
const index = (req, res) => {
  res.render("index24", { carros });
};
const create = (req, res) => {
  res.render("create24");
};

// Guardar nuevo carro
const store = (req, res) => {
  const { marca } = req.body;
  const nuevoCarro = {
    id: carros.length + 1,
    marca,
  };
  carros.push(nuevoCarro);
};

// Mostrar un carro específico
const show = (req, res) => {
  const { id } = req.params;
  const carro = carros.find(c => c.id === parseInt(id));
  if (!carro) {
    return res.status(404).send("Carro no encontrado");
  }
  res.render("show24", { carro });
};

module.exports = {
  index,
  create,
  store,
  show,
};
