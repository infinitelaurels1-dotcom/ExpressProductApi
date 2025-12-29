const express = require('express');
const app = express();
app.listen(4000,()=> {
    console.log(`running on port 4000`);
});


// Middleware to parse JSON bodies
app.use(express.json());

// In-memory storage for products
let products = [];

// 1. Create a Product (POST)
app.post('/products', (req, res) => {
    const { name, price, category } = req.body;

    if (!name || !price) {
        return res.status(400).json({ message: 'Name and Price are required' });
    }

    const newProduct = {
        id: Date.now().toString(), // Simple unique ID generation
        name,
        price,
        category
    };

    products.push(newProduct);
    res.status(201).json({ message: 'Product created', product: newProduct });
});

// 2. Get All Products (GET)
app.get('/products', (req, res) => {
    res.json(products);
});

// 3. Get a Product by ID (GET)
app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id === req.params.id);

    if (!product) {
        return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
});

// 4. Update a Product (PUT)
app.put('/products/:id', (req, res) => {
    const { name, price, category } = req.body;
    const index = products.findIndex(p => p.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: 'Product not found' });
    }

    // Update fields only if provided, otherwise keep old value
    products[index] = {
        ...products[index],
        name: name || products[index].name,
        price: price || products[index].price,
        category: category || products[index].category
    };

    res.json({ message: 'Product updated', product: products[index] });
});

// 5. Delete a Product (DELETE)
app.delete('/products/:id', (req, res) => {
    const index = products.findIndex(p => p.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: 'Product not found' });
    }

    const deletedProduct = products.splice(index, 1);
    res.json({ message: 'Product deleted', product: deletedProduct[0] });
});

