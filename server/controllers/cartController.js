const Cart = require('../models/Cart');
const Product = require('../models/Product');

// @desc    Get current user's cart items
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res) => {
  try {
    const cartItems = await Cart.find({ userId: req.user._id })
      .populate('productId', 'title price image category stock');

    res.json({ success: true, count: cartItems.length, data: cartItems });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const qty = Number(quantity) || 1;

    if (!productId) {
      return res.status(400).json({ success: false, message: 'Product ID is required' });
    }

    // Verify product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Verify stock
    if (product.stock < qty) {
      return res.status(400).json({ success: false, message: `Only ${product.stock} items in stock` });
    }

    // Check if item is already in cart
    let cartItem = await Cart.findOne({ userId: req.user._id, productId });

    if (cartItem) {
      // Increment quantity
      const newQty = cartItem.quantity + qty;
      if (product.stock < newQty) {
        return res.status(400).json({ success: false, message: `Cannot add more. Insufficient stock (Available: ${product.stock})` });
      }
      cartItem.quantity = newQty;
      await cartItem.save();
    } else {
      // Create new cart entry
      cartItem = await Cart.create({
        userId: req.user._id,
        productId,
        quantity: qty,
      });
    }

    const updatedCart = await Cart.find({ userId: req.user._id })
      .populate('productId', 'title price image category stock');

    res.status(201).json({ success: true, message: 'Item added to cart', data: updatedCart });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/:id
// @access  Private
const updateCartQuantity = async (req, res) => {
  try {
    const { quantity } = req.body;
    const qty = Number(quantity);

    if (isNaN(qty) || qty < 1) {
      return res.status(400).json({ success: false, message: 'Please provide a valid quantity of 1 or more' });
    }

    const cartItem = await Cart.findById(req.params.id);

    if (!cartItem) {
      return res.status(404).json({ success: false, message: 'Cart item not found' });
    }

    // Confirm ownership
    if (cartItem.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    // Verify product stock
    const product = await Product.findById(cartItem.productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product associated with this cart item not found' });
    }

    if (product.stock < qty) {
      return res.status(400).json({ success: false, message: `Only ${product.stock} items are available in stock` });
    }

    cartItem.quantity = qty;
    await cartItem.save();

    const updatedCart = await Cart.find({ userId: req.user._id })
      .populate('productId', 'title price image category stock');

    res.json({ success: true, message: 'Cart updated', data: updatedCart });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:id
// @access  Private
const removeFromCart = async (req, res) => {
  try {
    const cartItem = await Cart.findById(req.params.id);

    if (!cartItem) {
      return res.status(404).json({ success: false, message: 'Cart item not found' });
    }

    // Confirm ownership
    if (cartItem.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    await Cart.findByIdAndDelete(req.params.id);

    const updatedCart = await Cart.find({ userId: req.user._id })
      .populate('productId', 'title price image category stock');

    res.json({ success: true, message: 'Item removed from cart', data: updatedCart });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartQuantity,
  removeFromCart,
};
