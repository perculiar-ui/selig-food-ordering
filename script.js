/* ============================================================
   SELIG HOTEL MOSHI - DIGITAL MENU & WHATSAPP ORDERING
   File: script.js

   QUICK MAP OF THIS FILE
   1. MENU      - all dishes, drinks and prices
   2. IMAGES    - >>> IMAGE POINT #3: ADD YOUR MENU PHOTOS HERE <<<
   3. SETTINGS  - WhatsApp phone number, cart, helpers
   4. RENDER    - builds the category tabs and menu cards
   5. CART      - add / remove items, totals
   6. WHATSAPP  - sends the order
   ============================================================ */


/* ============================================================
   1. MENU DATA
   Format of every line:  ["Item name", price]
   (Only edit names/prices here. Do not add photos here.)
   ============================================================ */

const MENU = {

    // ---------- Chicken & Seafood ----------
    "Chicken & Seafood": [
        ["Chicken Stew", 10000],
        ["Local Chicken", 12000],
        ["Chicken Nuggets", 10000],
        ["Fish Fingers", 15000],
        ["Butter Chicken", 12000],
        ["Fish Fillet", 15000],
        ["Moshi Chicken", 10000],
        ["Fish Masala or Curry", 15000],
        ["Chicken Makange", 10000],
        ["Chicken Chowmen", 10000],
        ["Fish Makange", 20000],
        ["Whole Fish", 20000]
    ],

    // ---------- Troupers ----------
    "Troupers": [
        ["Selig Chicken Trouper", 14000],
        ["Selig Fish Trouper", 20000],
        ["Selig Beef Trouper", 12000]
    ],

    // ---------- Pizzas ----------
    "Pizzas": [
        ["Mexicana Pizza", 12000],
        ["Club Pizza", 15000],
        ["Chicken Pizza", 12000],
        ["Margarita Pizza", 8000],
        ["Sausage Pizza", 12000],
        ["Vegetarian Pizza", 10000],
        ["Meat Feast Pizza", 20000],
        ["Chicken and Mushroom Pizza", 13000],
        ["Sea Food Pizza", 15000]
    ],

    // ---------- Burgers ----------
    "Burgers": [
        ["Selig Open Beef Burger", 12000],
        ["Steak and Onion", 10000],
        ["Selig Original Beef Burger", 15000],
        ["Egg and Tomato", 8000],
        ["Selig Original Chicken Burger", 10000],
        ["Vegetable Burger", 8000],
        ["Fresh Vegetable Burger", 8000]
    ],

    // ---------- Desserts ----------
    "Desserts": [
        ["Assorted Ice Cream", 6000],
        ["Banana Split", 8000]
    ],

    // ---------- Sandwiches ----------
    "Sandwiches": [
        ["Chicken and Mayonnaise", 10000],
        ["Chicken Club", 12000]
    ],

    // ---------- Additional Seafood & Vegetarian Dishes ----------
    "Additional Seafood & Vegetarian Dishes": [
        ["Steamed Vegetable", 8000],
        ["Garlic Pasta/Macaron", 10000],
        ["Vegetable Pasta", 8000],
        ["King Fish", 17000],
        ["Spaghetti Bolognese", 12000],
        ["Vegetable Curry", 8000],
        ["Vegetable Superghet", 8000],
        ["Vegetables in Coconut Sauce", 8000],
        ["Vegetable Chowmen", 8000]
    ],

    // ---------- Soft Drinks ----------
    "Soft Drinks": [
        ["Assorted soda", 1000],
        ["Fresh glass of juice", 4000],
        ["Mineral water 0.5L", 1000],
        ["Mineral water 1.5L", 2000],
        ["Red Bull", 6000],
        ["Grand Malt", 5000],
        ["Africa Fruit 0.5L", 5000],
        ["Ceres juice 1L", 5000],
        ["Sayona juice 1L", 5000],
        ["Bavaria 0.0% non-alcohol", 5000]
    ],

    // ---------- Local Beer ----------
    "Local Beer": [
        ["Safari Lager small", 3000],
        ["Kilimanjaro small", 3000],
        ["Serengeti Lite small", 3000],
        ["Guinness Smooth small", 3000],
        ["Castle Lite small", 3000],
        ["Flying Fish", 5000],
        ["Kilimanjaro Lite", 3000]
    ],

    // ---------- Imported Beer ----------
    "Imported Beer": [
        ["Heineken", 5000],
        ["Windhoek", 5000],
        ["Savanna", 6000],
        ["Desperados", 6000],
        ["Budweiser", 5000]
    ],

    // ---------- Whisky ----------
    "Whisky": [
        ["Drants single", 3000],
        ["Grants 200ml", 20000],
        ["Jack Daniel's single", 5000],
        ["Jack Daniel's 200ml", 25000],
        ["J&B single", 3000],
        ["J&B 250ml", 15000],
        ["Teachers single", 3000],
        ["Teachers 250ml", 12000],
        ["JW Red Label single", 3000],
        ["JW Red Label 2000ml", 15000],
        ["Famous Grouse single", 3000],
        ["Ballantine's single", 5000],
        ["Ballantine's small", 15000],
        ["VAT 69 single", 3000],
        ["Hennessy V.S.P single", 10000],
        ["Hennessy V.C.O.P", 10000]
    ],

    // ---------- Brandy ----------
    "Brandy": [
        ["Valuer 200ml", 5000],
        ["Martell single", 5000],
        ["Napoleon single", 4000],
        ["Viceroy single", 3000],
        ["Hanson's Choice small", 6000],
        ["Hanson's Choice big", 12000]
    ],

    // ---------- Tequila ----------
    "Tequila": [
        ["Camino single", 3000]
    ],

    // ---------- Rum ----------
    "Rum": [
        ["Captain Morgan single", 4000],
        ["Captain Bae single", 4000]
    ],

    // ---------- Liqueur ----------
    "Liqueur": [
        ["Amarulla single", 4000],
        ["Small Amarula 375ml", 25000],
        ["Zappa Sabura single", 3000],
        ["Zanzi single", 3000],
        ["Zanzi small", 10000],
        ["Jaegermeister single", 5000],
        ["Campari single", 3000]
    ],

    // ---------- Gin ----------
    "Gin": [
        ["Gilbeys single", 4000],
        ["Gordon's single", 4000],
        ["Gordon's 200ml", 18000],
        ["Konyagi 200ml", 7000],
        ["Konyagi 500ml", 12000],
        ["K-vant 200ml", 6000]
    ],

    // ---------- Vodka ----------
    "Vodka": [
        ["Smirnoff vodka single", 4000],
        ["Smirnoff vodka 200ml", 12000],
        ["Absolut Vodka (Single)", 4000]
    ],

    // ---------- House Wines by Glass ----------
    "House Wines by Glass": [
        ["Overmeer Grand Cru White", 5000],
        ["Overmeer Red", 5000],
        ["Namaqua Red", 5000],
        ["Namaqua White", 5000],
        ["Drostdy-Hof Red", 5000],
        ["4th Street Red", 5000]
    ],

    // ---------- Wines by Bottle ----------
    "Wines by Bottle": [
        ["Sta Anna", 20000],
        ["Dodoma", 20000],
        ["Dompo", 20000],
        ["Alter", 20000],
        ["Robertson", 25000],
        ["Drostdy-Hof", 25000],
        ["Drostdy-Hof small", 12000],
        ["Image small", 6000],
        ["Four Cousins wine big", 30000],
        ["Four Cousins wine small", 16000],
        ["Tall Horse wine", 20000],
        ["Lion Hill wine", 15000],
        ["Serengeti wine", 25000]
    ],

    // ---------- Juices, Fruits & Hot Beverages ----------
    "Juices, Fruits & Hot Beverages": [
        ["Tropical juice", 4000],
        ["Apple juice", 5000],
        ["Carrot juice", 5000],
        ["Passion juice", 3000],
        ["Pineapple juice", 3000],
        ["Watermelon juice", 3000],
        ["Hibiscus juice", 2000],
        ["Tamarind juice", 2000],
        ["Fruit platter", 7000],
        ["Fruit salad", 4000],
        ["Herbal tea", 5000],
        ["Masala tea", 3000],
        ["Coffee milk", 3000],
        ["Cappuccino", 5000],
        ["Espresso", 5000],
        ["Café latte", 5000],
        ["Café mocha", 5000],
        ["Milo", 5000],
        ["Drinking chocolate", 5000],
        ["Milkshake", 10000],
        ["Smooth juice", 6000],
        ["Black tea", 3000],
        ["Ginger tea", 3000]
    ]
};

/* ============================================================
   2. IMAGES  >>> IMAGE POINT #3 - ADD YOUR MENU PHOTOS HERE <<<

   HOW TO ADD A PHOTO (3 easy steps):
   1) Create a folder called  images  next to index.html
   2) Put your photo in it, e.g.  images/chicken-stew.jpg
   3) Type the path between the quotes of that item below:

        "Chicken Stew": "images/chicken-stew.jpg",

   RULES:
   - The item name on the left must match the MENU name exactly.
   - Leave "" (empty) to keep the grey "IMAGE SPACE" box.
   - Keep the comma at the end of every line (except the last).
   - Recommended photo size: about 600 x 400 px (landscape).
   ============================================================ */

const IMAGES = {

    // ---------- Chicken & Seafood ----------
    "Chicken Stew": "images/chicken and seafood/chicken stew.jpg",
    "Local Chicken": "images/chicken and seafood/local chicken.jpeg",
    "Chicken Nuggets": "images/chicken and seafood/Chicken Nuggets.jpg",
    "Fish Fingers": "images/chicken and seafood/Fish Fingers.jpeg",
    "Butter Chicken": "images/chicken and seafood/Butter Chicken.jpg",
    "Fish Fillet": "images/chicken and seafood/Fish Fillet.jpeg",
    "Moshi Chicken": "images/chicken and seafood/Moshi Chicken.jpeg",
    "Fish Masala or Curry": "images/chicken and seafood/Fish Curry.jpeg",
    "Chicken Makange": "images/chicken and seafood/chicken makange.jpg",
    "Chicken Chowmen": "images/chicken and seafood/Chicken Chowmen.jpeg",
    "Fish Makange": "images/chicken and seafood/Fish Makange.jpeg",
    "Whole Fish": "images/chicken and seafood/Whole Fish.jpg",

    // ---------- Troupers ----------
    "Selig Chicken Trouper": "",
    "Selig Fish Trouper": "",
    "Selig Beef Trouper": "",

    // ---------- Pizzas ----------
    "Mexicana Pizza": "images/Pizzas/Mexicana Pizza.jpeg",
    "Club Pizza": "images/Pizzas/club pizza.jpeg",
    "Chicken Pizza": "images/Pizzas/chicken pizza.jpg",
    "Margarita Pizza": "images/Pizzas/margarita pizza.jpg",
    "Sausage Pizza": "images/Pizzas/sausage pizza.jpeg",
    "Vegetarian Pizza": "images/Pizzas/vegetarian pizza.jpeg",
    "Meat Feast Pizza": "images/Pizzas/meat feast pizza.jpg",
    "Chicken and Mushroom Pizza": "images/Pizzas/chicken and mushroom pizza.jpg",
    "Sea Food Pizza": "images/Pizzas/sea food pizza.jpeg",

    // ---------- Burgers ----------
    "Selig Open Beef Burger": "images/Burgers/open beef burger.jpeg",
    "Steak and Onion": "images/Burgers/steak and onion burger.jpeg",
    "Selig Original Beef Burger": "images/Burgers/original beef burger.jpeg",
    "Egg and Tomato": "images/Burgers/egg and tomato burger.jpeg",
    "Selig Original Chicken Burger": "images/Burgers/original chicken burger.jpeg",
    "Vegetable Burger": "images/Burgers/vegitable burger.jpeg",
    "Fresh Vegetable Burger": "images/Burgers/fresh vegitable burger.avif",

    // ---------- Desserts ----------
    "Assorted Ice Cream": "images/Dessert/assorted ice crem dessert.avif",
    "Banana Split": "images/Dessert/banana split dessert.jpg",

    // ---------- Sandwiches ----------
    "Chicken and Mayonnaise": "images/Sandwiches/chicken and mayonnaise sandwich.jpg",
    "Chicken Club": "images/Sandwiches/Chicken Club sandwich.avif",

    // ---------- Additional Seafood & Vegetarian Dishes ----------
    "Steamed Vegetable": "images/Additional Seafood & Vegetarian Dishes/steamed vegetable.jpeg",
    "Garlic Pasta/Macaron": "images/Additional Seafood & Vegetarian Dishes/Garlic Macaron.jpeg",
    "Vegetable Pasta": "images/Additional Seafood & Vegetarian Dishes/vegetable pasta.jpg",
    "King Fish": "",
    "Spaghetti Bolognese": "images/Additional Seafood & Vegetarian Dishes/Spaghetti Bolognese.jpeg",
    "Vegetable Curry": "images/Additional Seafood & Vegetarian Dishes/Vegetable Curry.jpeg",
    "Vegetable Superghet": "images/Additional Seafood & Vegetarian Dishes/Vegetable Superghet.jpeg",
    "Vegetables in Coconut Sauce": "images/Additional Seafood & Vegetarian Dishes/Vegetables in Coconut Sauce.jpeg",
    "Vegetable Chowmen": "images/Additional Seafood & Vegetarian Dishes/Vegetable Chowmen.jpeg",

    // ---------- Soft Drinks ----------
    "Assorted soda": "images/Soft Drinks/Assorted soda.jpeg",
    "Fresh glass of juice": "images/Soft Drinks/Fresh glass of juice.jpeg",
    "Mineral water 0.5L": "images/Soft Drinks/Mineral water 0.5L",
    "Mineral water 1.5L": "images/Soft Drinks/Mineral water 1.5L",
    "Red Bull": "images/Soft Drinks/Red Bull.avif",
    "Grand Malt": "images/Soft Drinks/Grand Malt.jpeg",
    "Africa Fruit 0.5L": "images/Soft Drinks/fruit juice 0.5L.jpg",
    "Ceres juice 1L": "images/Soft Drinks/Ceres juice 1.jpeg",
    "Sayona juice 1L": "images/Soft Drinks/Sayona juice 1L.jpeg",
    "Bavaria 0.0% non-alcohol": "images/Soft Drinks/Bavaria .jpeg",

    // ---------- Local Beer ----------
    "Safari Lager small": "images/Local Beer/Safari Lager small.jpeg",
    "Kilimanjaro small": "images/Local Beer/Kilimanjaro small.jpg",
    "Serengeti Lite small": "images/Local Beer/Serengeti Lite small.jpg",
    "Guinness Smooth small": "images/Local Beer/Guinness Smooth small.jpeg",
    "Castle Lite small": "images/Local Beer/Castle Lite small.png",
    "Flying Fish": "images/Local Beer/Flying Fish.png",
    "Kilimanjaro Lite": "images/Local Beer/Kilimanjaro Lite.jpg",

    // ---------- Imported Beer ----------
    "Heineken": "images/Imported Beer/heineken.jpg",
    "Windhoek": "images/Imported Beer/Windhoek.webp",
    "Savanna": "images/Imported Beer/Savanna.webp",
    "Desperados": "images/Imported Beer/Desperados.jpg",
    "Budweiser": "images/Imported Beer/Budweiser.jpg",

    // ---------- Whisky ----------
    "Drants single": "images/Whisky/Drants single.jpg",
    "Grants 200ml": "images/Whisky/Grants 200ml.webp",
    "Jack Daniel's single": "images/Whisky/Jack Daniel's single.avif",
    "Jack Daniel's 200ml": "images/Whisky/Jack Daniel's 200ml.webp",
    "J&B single": "images/Whisky/J&B single.webp",
    "J&B 250ml": "images/Whisky/J&B 250ml.webp",
    "Teachers single": "images/Whisky/Teachers single.jpeg",
    "Teachers 250ml": "images/Whisky/Teachers 250ml.webp",
    "JW Red Label single": "images/Whisky/JW Red Label single.jpeg",
    "JW Red Label 2000ml": "images/Whisky/JW Red Label 2000ml.jpeg",
    "Famous Grouse single": "images/Whisky/Famous Grouse single.webp",
    "Ballantine's single": "images/Whisky/Ballantine's single.jpeg",
    "Ballantine's small": "images/Whisky/Ballantine's small.jpg",
    "VAT 69 single": "images/Whisky/VAT 69 single.jpeg",
    "Hennessy V.S.P single": "images/Whisky/Hennessy V.S.P single .avif",
    "Hennessy V.C.O.P": "images/Whisky/Hennessy V.C.O.P .webp",

    // ---------- Brandy ----------
    "Valuer 200ml": "images/Brandy/valuer 200ml.jpeg",
    "Martell single": "images/Brandy/Martell single .avif",
    "Napoleon single": "images/Brandy/Napoleon single.webp",
    "Viceroy single": "images/Brandy/Viceroy single .jpg",
    "Hanson's Choice small": "images/Brandy/Hanson's Choice small.webp",
    "Hanson's Choice big": "images/Brandy/Hanson's Choice big.png",

    // ---------- Tequila ----------
    "Camino single": "images/Tequila/Camino single .jpeg",

    // ---------- Rum ----------
    "Captain Morgan single": "images/Rum/Captain Morgan single .webp",
    "Captain Bae single": "images/Rum/Captain Bae single.jpeg",

    // ---------- Liqueur ----------
    "Amarulla single": "images/Liqueur/Amarulla single.jpeg",
    "Small Amarula 375ml": "images/Liqueur/Small Amarula 375ml.jpeg",
    "Zappa Sabura single": "images/Liqueur/Zappa  single.jpeg",
    "Zanzi single": "images/Liqueur/Zanzi single.png",
    "Zanzi small": "images/Liqueur/Zanzi small.webp",
    "Jaegermeister single": "images/Liqueur/Jaegermeister single .jpg",
    "Campari single": "images/Liqueur/Campari single .webp",

    // ---------- Gin ----------
    "Gilbeys single": "images/Gin/Gilbeys single.avif",
    "Gordon's single": "images/Gin/Gordon's single.webp",
    "Gordon's 200ml": "images/Gin/Gordon's 200ml.jpeg",
    "Konyagi 200ml": "images/Gin/Konyagi 200ml.jpeg",
    "Konyagi 500ml": "images/Gin/Konyagi 500ml.jpeg",
    "K-vant 200ml": "images/Gin/K-vant 200ml.jpeg",

    // ---------- Vodka ----------
    "Smirnoff vodka single": "images/Vodka/Smirnoff vodka single.jpg",
    "Smirnoff vodka 200ml": "images/Vodka/Smirnoff vodka 200ml.jpeg",
    "Absolut Vodka (Single)": "images/Vodka/Absolut Vodka (Single).webp",

    // ---------- House Wines by Glass ----------
    "Overmeer Grand Cru White": "images/House Wines by Glass/Overmeer Grand Cru White.webp",
    "Overmeer Red": "images/House Wines by Glass/Overmeer Red.avif",
    "Namaqua Red": "images/House Wines by Glass/Namaqua Red.jpg",
    "Namaqua White": "images/House Wines by Glass/Namaqua White.webp",
    "Drostdy-Hof Red": "images/House Wines by Glass/Drostdy-Hof Red.jpeg",
    "4th Street Red": "images/House Wines by Glass/4th Street Red.jpeg",

    // ---------- Wines by Bottle ----------
    "Sta Anna": "images/Wines by Bottle/Sta Anna.jpeg",
    "Dodoma": "images/Wines by Bottle/Dodoma.jpeg",
    "Dompo": "images/Wines by Bottle/Dompo.avif",
    "Alter": "images/Wines by Bottle/Alter.png",
    "Robertson": "images/Wines by Bottle/Robertson.avif",
    "Drostdy-Hof": "images/Wines by Bottle/Drostdy-Hof.jpeg",
    "Drostdy-Hof small": "images/Wines by Bottle/Drostdy-Hof small.jpeg",
    "Image small": "images/Wines by Bottle/Image small.png",
    "Four Cousins wine big": "images/Wines by Bottle/Four Cousins wine big.jpg",
    "Four Cousins wine small": "images/Wines by Bottle/Four Cousins wine small.jpg",
    "Tall Horse wine": "images/Wines by Bottle/Tall Horse wine.jpeg",
    "Lion Hill wine": "images/Wines by Bottle/Lion Hill wine.jpeg",
    "Serengeti wine": "images/Wines by Bottle/Serengeti wine.jpeg",

    // ---------- Juices, Fruits & Hot Beverages ----------
    "Tropical juice": "images/Juices, Fruits & Hot Beverages/Tropical juice.jpg",
    "Apple juice": "images/Juices, Fruits & Hot Beverages/Apple juice.jpg",
    "Carrot juice": "images/Juices, Fruits & Hot Beverages/Carrot juice.jpeg",
    "Passion juice": "images/Juices, Fruits & Hot Beverages/Passion juice.jpeg",
    "Pineapple juice": "images/Juices, Fruits & Hot Beverages/Pineapple juice.jpeg",
    "Watermelon juice": "images/Juices, Fruits & Hot Beverages/Watermelon juice.jpeg",
    "Hibiscus juice": "images/Juices, Fruits & Hot Beverages/Hibiscus juice.jpeg",
    "Tamarind juice": "images/Juices, Fruits & Hot Beverages/Tamarind juice.jpeg",
    "Fruit platter": "images/Juices, Fruits & Hot Beverages/Fruit platter.jpg",
    "Fruit salad": "images/Juices, Fruits & Hot Beverages/Fruit salad.jpeg",
    "Herbal tea": "images/Juices, Fruits & Hot Beverages/Herbal tea.jpg",
    "Masala tea": "images/Juices, Fruits & Hot Beverages/Masala tea.jpeg",
    "Coffee milk": "images/Juices, Fruits & Hot Beverages/Coffee milk.jpeg",
    "Cappuccino": "images/Juices, Fruits & Hot Beverages/Cappuccino.jpeg",
    "Espresso": "images/Juices, Fruits & Hot Beverages/Espresso.jpg",
    "Café latte": "images/Juices, Fruits & Hot Beverages/Café latte.jpeg",
    "Café mocha": "images/Juices, Fruits & Hot Beverages/Café mocha.jpeg",
    "Milo": "images/Juices, Fruits & Hot Beverages/Milo.png",
    "Drinking chocolate": "images/Juices, Fruits & Hot Beverages/Drinking chocolate.jpg",
    "Milkshake": "images/Juices, Fruits & Hot Beverages/Milkshake.jpg",
    "Smooth juice": "images/Juices, Fruits & Hot Beverages/Smooth juice.jpeg",
    "Black tea": "images/Juices, Fruits & Hot Beverages/Black tea.avif",
    "Ginger tea": "images/Juices, Fruits & Hot Beverages/Ginger tea.png"
};


/* ============================================================
   3. SETTINGS & HELPERS
   ============================================================ */

// WhatsApp number that receives the orders (country code, no + sign)
const PHONE = "255658122728";

// Items the customer has added: { "Item name": quantity }
const cart = {};

// Turns 10000 into "TSh 10,000"
const money = n => "TSh " + n.toLocaleString("en-US");

// Flat list of every item (used for totals and the order message)
const allItems = Object.entries(MENU).flatMap(([category, items]) =>
    items.map(([name, price]) => ({ category, name, price }))
);


/* ============================================================
   4. RENDER THE MENU
   ============================================================ */

function render() {
    const q = document.getElementById('search').value.trim().toLowerCase();

    // Category tabs
    document.getElementById('cats').innerHTML = Object.keys(MENU).map((c, i) =>
        `<button class="cat ${i === 0 ? 'active' : ''}" onclick="jump('${CSS.escape(c)}',this)">${c}</button>`
    ).join('');

    // Menu sections and item cards
    document.getElementById('sections').innerHTML = Object.entries(MENU).map(([cat, items]) => {

        const filtered = items.filter(([n]) => n.toLowerCase().includes(q));
        if (!filtered.length) return '';

        return `<section class="section" id="s-${slug(cat)}">
            <h3>${cat}</h3>
            <div class="grid">${filtered.map(([name, price]) => `
                <article class="item">

                    <!-- >>> IMAGE POINT #4 - ITEM PHOTO BOX <<<
                         Shows the photo from the IMAGES list above.
                         If no photo is set, the "IMAGE SPACE" box is shown. -->
                    <div class="photo">${IMAGES[name] ? `<img src="${IMAGES[name]}" alt="${name}" loading="lazy">` : 'IMAGE SPACE'}</div>

                    <div class="itembody">
                        <div>
                            <div class="name">${name}</div>
                            <div class="price">${money(price)}</div>
                        </div>
                        <button class="add" aria-label="Add ${name}" onclick="add('${esc(name)}',${price})">+</button>
                    </div>
                </article>`).join('')}
            </div>
        </section>`;

    }).join('') || '<p class="empty">No menu items match your search.</p>';
}

function slug(s) {
    return s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

function esc(s) {
    return s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function jump(cat, btn) {
    document.getElementById('s-' + slug(cat))?.scrollIntoView({ behavior: 'smooth' });
    document.querySelectorAll('.cat').forEach(x => x.classList.remove('active'));
    btn.classList.add('active');
}


/* ============================================================
   5. CART
   ============================================================ */

function add(name, price) {
    cart[name] = (cart[name] || 0) + 1;
    updateCart();
}

function change(name, delta) {
    cart[name] += delta;
    if (cart[name] <= 0) delete cart[name];
    updateCart();
}

function count() {
    return Object.values(cart).reduce((a, b) => a + b, 0);
}

function total() {
    return allItems.reduce((sum, x) => sum + (cart[x.name] || 0) * x.price, 0);
}

function updateCart() {
    document.getElementById('cartcount').textContent = count() + ' item' + (count() === 1 ? '' : 's');
    document.getElementById('carttotal').textContent = money(total());
    document.getElementById('grandtotal').textContent = money(total());

    document.getElementById('cartitems').innerHTML = allItems.filter(x => cart[x.name]).map(x => `
        <div class="cartrow">
            <div>
                <strong>${x.name}</strong>
                <div class="note">${money(x.price)} each</div>
            </div>
            <div class="qty">
                <button onclick="change('${esc(x.name)}',-1)">−</button>
                <strong>${cart[x.name]}</strong>
                <button onclick="change('${esc(x.name)}',1)">+</button>
            </div>
            <strong>${money(x.price * cart[x.name])}</strong>
        </div>`
    ).join('') || '<p class="empty">Your cart is empty. Add items from the menu to begin.</p>';
}

function openCart() {
    document.getElementById('overlay').classList.add('show');
}

function closeCart() {
    document.getElementById('overlay').classList.remove('show');
}

/* ============================================================
   UPDATE: CATEGORY TABS FOLLOW THE SCROLL
   ------------------------------------------------------------
   Paste this block at the VERY END of script.js
   (after render(); updateCart();).

   While the guest scrolls down the menu, the highlighted tab
   at the top changes to the group currently on screen, and the
   tab bar slides sideways so the active tab is always visible.
   ============================================================ */

// How far from the top of the screen a group must be
// before its tab becomes the active one (in pixels).
// Increase it if the tab changes too late, decrease if too early.
const TAB_SWITCH_OFFSET = 130;

let scrollTicking = false;

function updateActiveTab() {

    const sections = document.querySelectorAll('.section');
    const tabs = document.querySelectorAll('.cat');

    if (!sections.length || !tabs.length) return;

    // Find the last group whose top edge has passed the offset line
    let currentIndex = 0;

    sections.forEach((section, index) => {
        if (section.getBoundingClientRect().top <= TAB_SWITCH_OFFSET) {
            currentIndex = index;
        }
    });

    // At the very bottom of the page, highlight the last group
    const reachedBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;

    if (reachedBottom) currentIndex = sections.length - 1;

    // Match the section to its tab by id (works even while searching)
    const activeSectionId = sections[currentIndex].id;
    let activeTab = null;

    tabs.forEach(tab => {
        const tabSectionId = 's-' + slug(tab.textContent);
        const isActive = tabSectionId === activeSectionId;
        tab.classList.toggle('active', isActive);
        if (isActive) activeTab = tab;
    });

    // Slide the tab bar sideways so the active tab is in view
    if (activeTab) {
        const bar = document.getElementById('cats');
        const target = activeTab.offsetLeft - (bar.clientWidth / 2) + (activeTab.offsetWidth / 2);
        bar.scrollTo({ left: target, behavior: 'smooth' });
    }
}

// Run while scrolling (throttled so the page stays smooth)
window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
        updateActiveTab();
        scrollTicking = false;
    });
});

// Run again after searching, because the tabs are rebuilt
document.getElementById('search').addEventListener('input', updateActiveTab);

// Run once when the page opens
updateActiveTab();

/* ============================================================
   6. SEND ORDER TO WHATSAPP
   ============================================================ */

function sendWhatsApp() {
    if (!count()) {
        alert('Please add at least one item to your order.');
        return;
    }

    const customer = document.getElementById('customer').value.trim();
    const room = document.getElementById('room').value.trim();

    if (!customer || !room) {
        alert('Please enter your name and room or table number.');
        return;
    }

    const lines = [
        '*SELIG HOTEL MOSHI — NEW ORDER*',
        '',
        `Customer: ${customer}`,
        `Room/Table: ${room}`,
        '',
        '*ORDER DETAILS*'
    ];

    allItems.filter(x => cart[x.name]).forEach(x =>
        lines.push(`${cart[x.name]} × ${x.name} — ${money(x.price * cart[x.name])}`)
    );

    lines.push('', `*TOTAL: ${money(total())}*`);

    const notes = document.getElementById('instructions').value.trim();
    if (notes) lines.push('', `Notes: ${notes}`);

    lines.push('', 'Please confirm availability and preparation time.');

    window.open('https://wa.me/' + PHONE + '?text=' + encodeURIComponent(lines.join('\n')), '_blank');
}


/* ============================================================
   START THE PAGE
   ============================================================ */

document.getElementById('search').addEventListener('input', render);

render();
updateCart();
