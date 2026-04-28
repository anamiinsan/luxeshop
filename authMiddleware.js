const Product = require('../models/Product');

exports.getProducts = async (req, res, next) => {
  try {
    const { search, category, minPrice, maxPrice, page = 1, limit = 9 } = req.query;
    const query = {};
    if (search) query.name = { $regex: search, $options: 'i' };
    if (category && category !== 'all') query.category = category;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .skip((page - 1) * limit)
      .limit(Number(limit));
    res.json({ products, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) { next(err); }
};

exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) { next(err); }
};

exports.seedProducts = async (req, res, next) => {
  try {
    const count = await Product.countDocuments();
    if (count > 0) return res.json({ message: 'Already seeded' });
    const products = [
      { name: 'Premium Wireless Headphones', price: 2999, description: 'Crystal clear sound with active noise cancellation. 30-hour battery life, foldable design, and premium build quality for audiophiles.', category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', stock: 25 },
      { name: 'Minimalist Leather Watch', price: 4599, description: 'Handcrafted genuine leather strap with sapphire crystal glass. Water resistant to 50m. A timeless piece for modern professionals.', category: 'Fashion', imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', stock: 12 },
      { name: 'Mechanical Keyboard RGB', price: 3499, description: 'Full mechanical switches with per-key RGB lighting. Tactile typing experience with aluminum frame and detachable USB-C cable.', category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500', stock: 18 },
      { name: 'Running Shoes Pro', price: 1899, description: 'Lightweight and breathable with responsive foam cushioning. Designed for marathon runners and casual joggers alike.', category: 'Sports', imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', stock: 40 },
      { name: 'Ceramic Coffee Mug Set', price: 799, description: 'Set of 4 handmade ceramic mugs with matte finish. Microwave and dishwasher safe. Perfect gift for coffee enthusiasts.', category: 'Home', imageUrl: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500', stock: 60 },
      { name: 'Ultrabook Laptop Sleeve', price: 649, description: 'Water-resistant neoprene sleeve for 13-15 inch laptops. Soft inner lining protects against scratches with a magnetic closure.', category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500', stock: 35 },
      { name: 'Yoga Mat Premium', price: 1299, description: 'Eco-friendly natural rubber with alignment lines. Non-slip surface, 6mm thickness for joint support. Includes carrying strap.', category: 'Sports', imageUrl: 'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=500', stock: 22 },
      { name: 'Scented Soy Candle Collection', price: 549, description: 'Set of 3 luxury soy wax candles in lavender, vanilla, and sandalwood. 40-hour burn time each. Handpoured in small batches.', category: 'Home', imageUrl: 'https://images.unsplash.com/photo-1602607144145-7b8023a6de53?w=500', stock: 80 },
      { name: 'Polarized Sunglasses', price: 1599, description: 'UV400 protection with polarized lenses. Lightweight titanium frame with spring hinges. Unisex design for all face shapes.', category: 'Fashion', imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500', stock: 30 },
      { name: 'Portable Bluetooth Speaker', price: 2199, description: 'IP67 waterproof with 360-degree surround sound. 20-hour playtime, built-in mic for calls. Perfect for outdoor adventures.', category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500', stock: 15 },
      { name: 'Linen Throw Blanket', price: 1099, description: 'Soft woven linen blend throw for cozy evenings. Machine washable, available in 6 neutral tones. 130x170cm generous size.', category: 'Home', imageUrl: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=500', stock: 45 },
      { name: 'Protein Shaker Bottle', price: 399, description: 'BPA-free 700ml bottle with mixing ball. Leakproof lid, measurement markings, and wide mouth for easy cleaning.', category: 'Sports', imageUrl: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=500', stock: 100 }
    ];
    await Product.insertMany(products);
    res.json({ message: 'Products seeded successfully', count: products.length });
  } catch (err) { next(err); }
};
