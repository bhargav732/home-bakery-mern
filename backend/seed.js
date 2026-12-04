// const mongoose = require('mongoose');
require('dotenv').config();

const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const User = require('./models/User');
const Product = require('./models/Product');
const Ingredient = require('./models/Ingredient');
const Order = require('./models/Order');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/home_bakery';

const users = [
  { name: 'Head Baker', email: 'baker@homebakery.com', password: 'baker123', phone: '9876543210', role: 'baker' },
  ...[
    ['Aarav Patel', 'aarav.patel@example.com', '9876501001'],
    ['Diya Shah', 'diya.shah@example.com', '9876501002'],
    ['Vivaan Mehta', 'vivaan.mehta@example.com', '9876501003'],
    ['Anaya Desai', 'anaya.desai@example.com', '9876501004'],
    ['Reyansh Joshi', 'reyansh.joshi@example.com', '9876501005'],
    ['Isha Trivedi', 'isha.trivedi@example.com', '9876501006'],
    ['Advik Rao', 'advik.rao@example.com', '9876501007'],
    ['Myra Kapoor', 'myra.kapoor@example.com', '9876501008'],
    ['Kabir Nair', 'kabir.nair@example.com', '9876501009'],
    ['Sara Khan', 'sara.khan@example.com', '9876501010'],
    ['Arjun Shah', 'arjun.shah@example.com', '9876501011'],
    ['Kiara Patel', 'kiara.patel@example.com', '9876501012'],
    ['Rudra Joshi', 'rudra.joshi@example.com', '9876501013'],
    ['Aanya Mehta', 'aanya.mehta@example.com', '9876501014'],
    ['Ishaan Desai', 'ishaan.desai@example.com', '9876501015'],
    ['Zara Merchant', 'zara.merchant@example.com', '9876501016'],
    ['Dhruv Shah', 'dhruv.shah@example.com', '9876501017'],
    ['Navya Rao', 'navya.rao@example.com', '9876501018'],
    ['Atharv Patel', 'atharv.patel@example.com', '9876501019'],
    ['Pari Mehta', 'pari.mehta@example.com', '9876501020'],
    ['Kian Desai', 'kian.desai@example.com', '9876501021'],
    ['Riya Kapoor', 'riya.kapoor@example.com', '9876501022'],
    ['Yash Trivedi', 'yash.trivedi@example.com', '9876501023'],
    ['Mira Nair', 'mira.nair@example.com', '9876501024']
  ].map(([name, email, phone]) => ({ name, email, password: 'customer123', phone, role: 'customer' }))
];

const products = [
  ['Belgian Dark Chocolate Truffle Cake', 'Rich dark chocolate sponge layered with smooth chocolate ganache.', 'Cakes', 950, '500g', ['Eggless Option'], 24],
  ['Classic Vanilla Bean Cake', 'Soft vanilla sponge finished with vanilla buttercream.', 'Cakes', 780, '500g', ['Vegetarian'], 24],
  ['Red Velvet Celebration Cake', 'Velvety cocoa sponge with cream cheese-style frosting.', 'Cakes', 1050, '500g', [], 24],
  ['Fresh Strawberry Cake', 'Vanilla sponge layered with strawberry cream and fruit.', 'Cakes', 990, '500g', [], 24],
  ['Pineapple Pastry Cake', 'Light sponge with pineapple compote and whipped cream.', 'Cakes', 850, '500g', [], 18],
  ['Artisan Sourdough Loaf', 'Naturally leavened country loaf with a crisp crust.', 'Bread', 260, 'loaf', ['Vegan', 'No Added Sugar'], 24],
  ['Whole Wheat Sandwich Bread', 'Soft whole wheat loaf for everyday sandwiches.', 'Bread', 180, 'loaf', ['Vegan'], 12],
  ['Garlic Herb Focaccia', 'Olive-oil focaccia topped with garlic and garden herbs.', 'Bread', 240, 'loaf', ['Vegan'], 12],
  ['Multigrain Bread', 'Hearty loaf made with a blend of grains and seeds.', 'Bread', 220, 'loaf', ['Vegan'], 14],
  ['Classic Butter Croissant', 'Flaky, laminated French butter pastry baked fresh.', 'Pastries', 110, 'piece', [], 12],
  ['Chocolate Croissant', 'Buttery pastry filled with dark chocolate.', 'Pastries', 140, 'piece', [], 12],
  ['Cinnamon Roll', 'Soft rolled dough with cinnamon sugar and glaze.', 'Pastries', 130, 'piece', [], 10],
  ['Blueberry Danish', 'Laminated pastry with blueberry filling.', 'Pastries', 150, 'piece', [], 12],
  ['Brown Butter Sea Salt Cookies', 'Chewy cookies with caramelized edges and chocolate chunks.', 'Cookies', 320, 'pack of 6', ['Eggless Option'], 6],
  ['Double Chocolate Cookies', 'Cocoa cookies loaded with dark chocolate chips.', 'Cookies', 300, 'pack of 6', [], 6],
  ['Oatmeal Raisin Cookies', 'Oat cookies with raisins and a hint of cinnamon.', 'Cookies', 280, 'pack of 6', ['Eggless Option'], 6],
  ['Almond Biscotti', 'Twice-baked crunchy almond biscuits.', 'Cookies', 250, 'pack of 8', [], 8],
  ['Classic Chocolate Cupcakes', 'Moist chocolate cupcakes with chocolate frosting.', 'Cupcakes', 360, 'box of 4', [], 8],
  ['Vanilla Sprinkle Cupcakes', 'Vanilla cupcakes topped with colorful sprinkles.', 'Cupcakes', 340, 'box of 4', ['Eggless Option'], 8],
  ['Red Velvet Cupcakes', 'Red velvet cupcakes with cream cheese-style topping.', 'Cupcakes', 390, 'box of 4', [], 8],
  ['Lemon Cupcakes', 'Bright lemon cupcakes with citrus buttercream.', 'Cupcakes', 350, 'box of 4', [], 8],
  ['Custom Birthday Cake', 'Made-to-order celebration cake with personalized message.', 'Custom', 1500, '1kg', ['Customizable'], 48],
  ['Designer Photo Cake', 'Custom cake decorated with an edible printed image.', 'Custom', 1800, '1kg', ['Customizable'], 48],
  ['Vegan Chocolate Cake', 'Dairy-free chocolate cake with rich cocoa frosting.', 'Custom', 1250, '1kg', ['Vegan', 'Dairy-Free'], 36],
  ['Gluten-Free Almond Cake', 'Almond-based cake prepared without wheat flour.', 'Custom', 1450, '1kg', ['Gluten-Free'], 36]
].map(([name, description, category, price, unit, dietaryTags, prepHours], i) => ({
  name, description, category, price, unit, dietaryTags, prepHours,
  imageUrl: '', isAvailable: i !== 16
}));

const ingredients = [
  ['Bread Flour', 'kg', 12, 5, 65, 'Local Mill'],
  ['All-Purpose Flour', 'kg', 18, 6, 52, 'Shree Flour Traders'],
  ['Whole Wheat Flour', 'kg', 8, 4, 48, 'Shree Flour Traders'],
  ['Unsalted Cultured Butter', 'kg', 2.5, 3, 580, 'Dairy Fresh'],
  ['Belgian Dark Couverture', 'kg', 4, 2, 1100, 'Cocoa Craft'],
  ['Organic Castor Sugar', 'kg', 8, 3, 85, 'Sweet Pantry'],
  ['Brown Sugar', 'kg', 5, 2, 95, 'Sweet Pantry'],
  ['Cocoa Powder', 'kg', 3, 1.5, 420, 'Cocoa Craft'],
  ['Fresh Milk', 'L', 9, 4, 64, 'Daily Dairy'],
  ['Whipping Cream', 'L', 2, 3, 240, 'Daily Dairy'],
  ['Vanilla Extract', 'ml', 750, 250, 1.8, 'Bake Essentials'],
  ['Active Dry Yeast', 'pack', 18, 6, 28, 'Bake Essentials'],
  ['Baking Powder', 'kg', 1.2, 0.5, 190, 'Bake Essentials'],
  ['Baking Soda', 'kg', 0.8, 0.3, 110, 'Bake Essentials'],
  ['Fine Sea Salt', 'kg', 2, 0.5, 75, 'Spice Market'],
  ['Eggs', 'pcs', 90, 30, 7, 'Green Farm'],
  ['Almonds', 'kg', 1.5, 1, 720, 'Nut House'],
  ['Walnuts', 'kg', 1.2, 0.7, 680, 'Nut House'],
  ['Dark Chocolate Chips', 'kg', 2, 1, 560, 'Cocoa Craft'],
  ['Fresh Strawberries', 'kg', 1, 2, 260, 'City Fruit Market'],
  ['Blueberries', 'kg', 0.8, 1, 850, 'City Fruit Market'],
  ['Olive Oil', 'L', 3, 1, 520, 'Olive Pantry'],
  ['Cinnamon Powder', 'g', 400, 150, 0.65, 'Spice Market'],
  ['Cake Boards', 'pcs', 35, 15, 12, 'PackRight Supplies'],
  ['Cake Boxes', 'pack', 4, 5, 95, 'PackRight Supplies']
].map(([name, unit, quantityInStock, reorderLevel, costPerUnit, supplier]) => ({
  name, unit, quantityInStock, reorderLevel, costPerUnit, supplier
}));

const statuses = ['Pending', 'Confirmed', 'Baking', 'Ready', 'Delivered', 'Cancelled'];

async function seed() {
  await mongoose.connect(MONGO_URI);

  // This is a full demo reset: existing records in these four collections are deleted.
  await Promise.all([
    User.deleteMany({}),
    Product.deleteMany({}),
    Ingredient.deleteMany({}),
    Order.deleteMany({})
  ]);

  const createdUsers = await User.create(users);
  const createdProducts = await Product.create(products);
  await Ingredient.create(ingredients);

  const customers = createdUsers.filter((user) => user.role === 'customer');
  const orders = Array.from({ length: 25 }, (_, index) => {
    const productA = createdProducts[index % createdProducts.length];
    const productB = createdProducts[(index * 7 + 3) % createdProducts.length];
    const quantityA = (index % 3) + 1;
    const quantityB = index % 4 === 0 ? 1 : 0;
    const items = [
      { product: productA._id, name: productA.name, quantity: quantityA, price: productA.price },
      ...(quantityB ? [{ product: productB._id, name: productB.name, quantity: quantityB, price: productB.price }] : [])
    ];
    const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryType = index % 3 === 0 ? 'delivery' : 'pickup';
    const status = statuses[index % statuses.length];
    const scheduledDate = new Date();
    scheduledDate.setDate(scheduledDate.getDate() + (index % 14) - 3);
    scheduledDate.setHours(11 + (index % 8), 0, 0, 0);

    return {
      customer: customers[index % customers.length]._id,
      items,
      totalAmount,
      deliveryType,
      deliveryAddress: deliveryType === 'delivery' ? `${101 + index}, Sample Residency, Ahmedabad, Gujarat` : '',
      scheduledDate,
      customNotes: index % 5 === 0 ? 'Please add a short birthday message.' : '',
      status,
      paymentStatus: index % 2 === 0 ? 'Paid' : 'Unpaid'
    };
  });

  await Order.create(orders);

  console.log('Database seeded successfully:');
  console.log(`Users: ${users.length} (1 baker + 24 customers)`);
  console.log(`Products: ${products.length}`);
  console.log(`Ingredients: ${ingredients.length}`);
  console.log(`Orders: ${orders.length}`);
  console.log('Baker login: baker@homebakery.com / baker123');
  console.log('Customer login: aarav.patel@example.com / customer123');

  await mongoose.disconnect();
}

seed().catch(async (error) => {
  console.error('Seeding failed:', error);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});