// middleware/validators.js
const { ValidationError } = require('../errors/customErrors');

// Validator for creating a product (all required)
const validateProductBody = (req, res, next) => {
  let { name, description, price, category, inStock } = req.body;
  const errors = [];

  if (typeof name !== 'string' || !name.trim()) errors.push('name is required and must be a non-empty string');
  if (typeof description !== 'string') errors.push('description must be a string');

  // accept numeric strings for price too
  if (typeof price === 'string' && price.trim() !== '' && !Number.isNaN(Number(price))) {
    price = Number(price);
    req.body.price = price;
  }
  if (typeof price !== 'number' || Number.isNaN(price)) errors.push('price is required and must be a number');

  if (typeof category !== 'string' || !category.trim()) errors.push('category is required and must be a string');
  if (typeof inStock !== 'boolean' && typeof inStock !== 'undefined') errors.push('inStock must be a boolean if provided');

  if (errors.length) throw new ValidationError(errors.join('; '));
  next();
};

// Validator for updating a product (partial allowed)
const validateProductUpdate = (req, res, next) => {
  const { name, description, price, category, inStock } = req.body;
  const errors = [];

  if (
    typeof name === 'undefined' &&
    typeof description === 'undefined' &&
    typeof price === 'undefined' &&
    typeof category === 'undefined' &&
    typeof inStock === 'undefined'
  ) {
    throw new ValidationError('At least one field (name, description, price, category, inStock) is required to update');
  }

  if (typeof name !== 'undefined' && (typeof name !== 'string' || !name.trim())) errors.push('name must be a non-empty string');
  if (typeof description !== 'undefined' && typeof description !== 'string') errors.push('description must be a string');

  if (typeof price !== 'undefined') {
    // accept numeric strings for price too
    if (typeof price === 'string' && price.trim() !== '' && !Number.isNaN(Number(price))) {
      req.body.price = Number(price);
    }
    if (typeof req.body.price !== 'number' || Number.isNaN(req.body.price)) errors.push('price must be a number');
  }

  if (typeof category !== 'undefined' && (typeof category !== 'string' || !category.trim())) errors.push('category must be a string');
  if (typeof inStock !== 'undefined' && typeof inStock !== 'boolean') errors.push('inStock must be a boolean');

  if (errors.length) throw new ValidationError(errors.join('; '));
  next();
};

const validateProductId = (req, res, next) => {
  const id = req.params.id;
  if (!id) throw new ValidationError('id is required in params');
  next();
};

module.exports = { validateProductBody, validateProductUpdate, validateProductId };
