// controllers/productsController.js
const { v4: uuidv4 } = require('uuid');
const { NotFoundError, ValidationError } = require('../errors/customErrors');
const { products } = require('../data/productsData');
const paginate = require('../utils/pagination');

const listProducts = async (req, res) => {
  // Query params: category, page, limit, search
  const { category, page = 1, limit = 10, search } = req.query;
  let results = [...products];

  if (category) {
    results = results.filter(p => p.category && p.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    results = results.filter(p => p.name.toLowerCase().includes(q));
  }

  const paginated = paginate(results, Number(page), Number(limit));

  res.json({
    total: results.length,
    page: Number(page),
    limit: Number(limit),
    data: paginated
  });
};

const getProductById = async (req, res) => {
  const id = req.params.id;
  const product = products.find(p => p.id === id);
  if (!product) throw new NotFoundError(`Product with id ${id} not found`);
  res.json(product);
};

const createProduct = async (req, res) => {
  const { name, description, price, category, inStock } = req.body;
  // Basic additional sanity check:
  if (typeof price !== 'number') throw new ValidationError('price must be a number');

  const newProduct = {
    id: uuidv4(),
    name,
    description,
    price,
    category,
    inStock: Boolean(inStock)
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
};

const updateProduct = async (req, res) => {
  const id = req.params.id;
  const productIndex = products.findIndex(p => p.id === id);
  if (productIndex === -1) throw new NotFoundError(`Product with id ${id} not found`);

  const { name, description, price, category, inStock } = req.body;
  const updated = Object.assign(products[productIndex], {
    name, description, price, category, inStock: Boolean(inStock)
  });
  res.json(updated);
};

const deleteProduct = async (req, res) => {
  const id = req.params.id;
  const idx = products.findIndex(p => p.id === id);
  if (idx === -1) throw new NotFoundError(`Product with id ${id} not found`);
  products.splice(idx, 1);
  res.status(204).send();
};

const getStats = async (req, res) => {
  // Count by category
  const counts = products.reduce((acc, p) => {
    const cat = p.category || 'uncategorized';
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});
  res.json({ total: products.length, countByCategory: counts });
};

module.exports = {
  listProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getStats
};
