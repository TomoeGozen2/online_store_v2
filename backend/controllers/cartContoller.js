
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
            //.create mongoose method means to create it
            cart = await Cart.create({
                user: req.user._id,
                items: []
            });
        }

        // Check if the product exists
        const product = await itemModel.findById(productId);
        //checks if the product was found
        //404 means not found
        if (!product) {
            //return here to stop the function since it woudnt exist
            return res.status(404).json({
                message: "Product not found"
            });
        }

        // check if product is already in cart
        //cart.items accessing items array in the users cart
        const existingItem = cart.items.find(
            //item.product is the product id of the item in the cart
            //toString bceause mongodb needs it to be in that format
            //basically this checks if the item in the cart is the same as the item in teh database
            item => item.product.toString() === productId
        );
        //exisiting item has the care item if it was found right
        if (existingItem) {
            //if its true add to the quantitiy. so liike in a normal cart it tells u how
            //much u have in there
            existingItem.quantity += 1;
            //else add the item to the cart
            //and set it to 1
        } else {
            cart.items.push({
                product: productId,
                quantity: 1
            });
        }
        //.save() add to mongoose document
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
        //.populate looks to the schema finds that cooresponding item
            .populate("items.product");

        if (!cart) {
            return res.status(200).json({
                user: req.user._id,
                items: [],
                totalPrice: 0
            });
        }

        // Calculate total price
        //.reduce takes an array and combines the results
        const totalPrice = cart.items.reduce((total, item) => {
            //self explanitory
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
