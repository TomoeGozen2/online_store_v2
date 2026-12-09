
import Cart from "../models/Cart.js";
import itemModel from "../models/item.js";

// Add item to cart
export const addToCart = async (req, res) => {
    try {
        const { productId } = req.body;

        // Find the user's existing cart
        let cart = await Cart.findOne({ user: req.user._id });

        // If no cart exists, create one
        if (!cart) {
            cart = await Cart.create({
                user: req.user._id,
                items: []
            });
        }

        // Check if the product exists
        const product = await itemModel.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // Check if product is already in cart
        const existingItem = cart.items.find(
            item => item.product.toString() === productId
        );

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.items.push({
                product: productId,
                quantity: 1
            });
        }

        await cart.save();

        res.status(200).json({
            message: "Item added to cart",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

export const getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user._id })
            .populate("items.product");

        if (!cart) {
            return res.status(200).json({
                user: req.user._id,
                items: [],
                totalPrice: 0
            });
        }

        // Calculate total price
        const totalPrice = cart.items.reduce((total, item) => {
            return total + (item.product.price * item.quantity);
        }, 0);

        res.status(200).json({
            cart,
            totalPrice
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Remove item from cart
export const removeFromCart = async (req, res) => {
    try {
        const { productId } = req.body;

        // Find the user's cart
        const cart = await Cart.findOne({ user: req.user._id });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        // Remove the product from the cart
        cart.items = cart.items.filter(
            item => item.product.toString() !== productId
        );

        await cart.save();

        res.status(200).json({
            message: "Item removed from cart",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
