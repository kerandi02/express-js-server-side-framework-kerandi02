// routes/products.js
const express = require('express');
const router = express.Router();

// ✅ Corrected relative paths
const productsController = require('../controllers/productsController');
const { requireApiKey } = require('../middleware/auth');
const { validateProductBody, validateProductUpdate, validateProductId } = require('../middleware/validators');
const asyncWrapper = require('../utils/asyncWrapper');

// 🟢 Public endpoints
router.get('/', asyncWrapper(productsController.listProducts));          // filter, pagination, search
router.get('/stats', asyncWrapper(productsController.getStats));         // stats
router.get('/:id', validateProductId, asyncWrapper(productsController.getProductById));

// 🔒 Protected endpoints (require API key)
router.post('/', requireApiKey, validateProductBody, asyncWrapper(productsController.createProduct));
router.put('/:id', requireApiKey, validateProductId, validateProductUpdate, asyncWrapper(productsController.updateProduct));
router.delete('/:id', requireApiKey, validateProductId, asyncWrapper(productsController.deleteProduct));

// ✅ Correct export statement
module.exports = router;
