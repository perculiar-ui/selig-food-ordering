// Set the restaurant WhatsApp number below (international format, digits only).
// Tanzania example: 2557XXXXXXXX. Do not include +, spaces or dashes.
const WHATSAPP_NUMBER = "255658122728";
const MENU = [{"category": "Chicken & Seafood", "items": [{"name": "Chicken Stew", "price": 10000}, {"name": "Local Chicken", "price": 12000}, {"name": "Chicken Nuggets", "price": 10000}, {"name": "Fish Fingers", "price": 15000}, {"name": "Butter Chicken", "price": 12000}, {"name": "Fish Fillet", "price": 15000}, {"name": "Moshi Chicken", "price": 10000}, {"name": "Fish Masala or Curry", "price": 15000}, {"name": "Chicken Makange", "price": 10000}, {"name": "Chicken Chowmen", "price": 10000}, {"name": "Fish Makange", "price": 20000}, {"name": "Whole Fish", "price": 20000}]}, {"category": "Troupers", "items": [{"name": "Selig Chicken Trouper", "price": 14000}, {"name": "Selig Fish Trouper", "price": 20000}, {"name": "Selig Beef Trouper", "price": 12000}]}, {"category": "Pizzas", "items": [{"name": "Mexicana Pizza", "price": 12000}, {"name": "Club Pizza", "price": 15000}, {"name": "Chicken Pizza", "price": 12000}, {"name": "Margarita Pizza", "price": 8000}, {"name": "Sausage Pizza", "price": 12000}, {"name": "Vegetarian Pizza", "price": 10000}, {"name": "Meat Feast Pizza", "price": 20000}, {"name": "Chicken and Mushroom Pizza", "price": 13000}, {"name": "Sea Food Pizza", "price": 15000}]}, {"category": "Burgers", "items": [{"name": "Selig Open Beef Burger", "price": 12000}, {"name": "Steak and Onion", "price": 10000}, {"name": "Selig Original Beef Burger", "price": 15000}, {"name": "Egg and Tomato", "price": 8000}, {"name": "Selig Original Chicken Burger", "price": 10000}, {"name": "Vegetable Burger", "price": 8000}, {"name": "Fresh Vegetable Burger", "price": 8000}]}, {"category": "Desserts", "items": [{"name": "Assorted Ice Cream", "price": 6000}, {"name": "Banana Split", "price": 8000}]}, {"category": "Sandwiches", "items": [{"name": "Chicken and Mayonnaise", "price": 10000}, {"name": "Chicken Club", "price": 12000}]}, {"category": "Additional Seafood & Vegetarian Dishes", "items": [{"name": "Steamed Vegetable", "price": 8000}, {"name": "Garlic Pasta/Macaron", "price": 10000}, {"name": "Vegetable Pasta", "price": 8000}, {"name": "King Fish", "price": 17000}, {"name": "Spaghetti Bolognese", "price": 12000}, {"name": "Vegetable Curry", "price": 8000}, {"name": "Vegetable Superghet", "price": 8000}, {"name": "Vegetables in Coconut Sauce", "price": 8000}, {"name": "Vegetable Chowmen", "price": 8000}]}, {"category": "Soft Drinks", "items": [{"name": "Assorted soda", "price": 1000}, {"name": "Fresh glass of juice", "price": 4000}, {"name": "Mineral water 0.5L", "price": 1000}, {"name": "Mineral water 1.5L", "price": 2000}, {"name": "Red Bull", "price": 6000}, {"name": "Grand Malt", "price": 5000}, {"name": "Africa Fruit 0.5L", "price": 5000}, {"name": "Ceres juice 1L", "price": 5000}, {"name": "Sayona juice 1L", "price": 5000}, {"name": "Bavaria 0.0% non-alcohol", "price": 5000}]}, {"category": "Local Beer", "items": [{"name": "Safari Lager small", "price": 3000}, {"name": "Kilimanjaro small", "price": 3000}, {"name": "Serengeti Lite small", "price": 3000}, {"name": "Guinness Smooth small", "price": 3000}, {"name": "Castle Lite small", "price": 3000}, {"name": "Flying Fish", "price": 5000}, {"name": "Kilimanjaro Lite", "price": 3000}]}, {"category": "Imported Beer", "items": [{"name": "Heineken", "price": 5000}, {"name": "Windhoek", "price": 5000}, {"name": "Savanna", "price": 6000}, {"name": "Desperados", "price": 6000}, {"name": "Budweiser", "price": 5000}]}, {"category": "Whisky", "items": [{"name": "Drants single", "price": 3000}, {"name": "Grants 200ml", "price": 20000}, {"name": "Jack Daniel's single", "price": 5000}, {"name": "Jack Daniel's 200ml", "price": 25000}, {"name": "J&B single", "price": 3000}, {"name": "J&B 250ml", "price": 15000}, {"name": "Teachers single", "price": 3000}, {"name": "Teachers 250ml", "price": 12000}, {"name": "JW Red Label single", "price": 3000}, {"name": "JW Red Label 2000ml", "price": 15000}, {"name": "Famous Grouse single", "price": 3000}, {"name": "Ballantine's single", "price": 5000}, {"name": "Ballantine's small", "price": 15000}, {"name": "VAT 69 single", "price": 3000}, {"name": "Hennessy V.S.P single", "price": 10000}, {"name": "Hennessy V.C.O.P", "price": 10000}]}, {"category": "Brandy", "items": [{"name": "Valuer 200ml", "price": 5000}, {"name": "Martell single", "price": 5000}, {"name": "Napoleon single", "price": 4000}, {"name": "Viceroy single", "price": 3000}, {"name": "Hanson's Choice small", "price": 6000}, {"name": "Hanson's Choice big", "price": 12000}]}, {"category": "Tequila", "items": [{"name": "Camino single", "price": 3000}]}, {"category": "Rum", "items": [{"name": "Captain Morgan single", "price": 4000}, {"name": "Captain Bae single", "price": 4000}]}, {"category": "Liqueur", "items": [{"name": "Amarulla single", "price": 4000}, {"name": "Small Amarula 375ml", "price": 25000}, {"name": "Zappa Sabura single", "price": 3000}, {"name": "Zanzi single", "price": 3000}, {"name": "Zanzi small", "price": 10000}, {"name": "Jaegermeister single", "price": 5000}, {"name": "Campari single", "price": 3000}]}, {"category": "Gin", "items": [{"name": "Gilbeys single", "price": 4000}, {"name": "Gordon's single", "price": 4000}, {"name": "Gordon's 200ml", "price": 18000}, {"name": "Konyagi 200ml", "price": 7000}, {"name": "Konyagi 500ml", "price": 12000}, {"name": "K-vant 200ml", "price": 6000}]}, {"category": "Vodka", "items": [{"name": "Smirnoff vodka single", "price": 4000}, {"name": "Smirnoff vodka 200ml", "price": 12000}, {"name": "Absolut Vodka (Single)", "price": 4000}]}, {"category": "House Wines by Glass", "items": [{"name": "Overmeer Grand Cru White", "price": 5000}, {"name": "Overmeer Red", "price": 5000}, {"name": "Namaqua Red", "price": 5000}, {"name": "Namaqua White", "price": 5000}, {"name": "Drostdy-Hof Red", "price": 5000}, {"name": "4th Street Red", "price": 5000}]}, {"category": "Wines by Bottle", "items": [{"name": "Sta Anna", "price": 20000}, {"name": "Dodoma", "price": 20000}, {"name": "Dompo", "price": 20000}, {"name": "Alter", "price": 20000}, {"name": "Robertson", "price": 25000}, {"name": "Drostdy-Hof", "price": 25000}, {"name": "Drostdy-Hof small", "price": 12000}, {"name": "Image small", "price": 6000}, {"name": "Four Cousins wine big", "price": 30000}, {"name": "Four Cousins wine small", "price": 16000}, {"name": "Tall Horse wine", "price": 20000}, {"name": "Lion Hill wine", "price": 15000}, {"name": "Serengeti wine", "price": 25000}]}, {"category": "Juices, Fruits & Hot Beverages", "items": [{"name": "Tropical juice", "price": 4000}, {"name": "Apple juice", "price": 5000}, {"name": "Carrot juice", "price": 5000}, {"name": "Passion juice", "price": 3000}, {"name": "Pineapple juice", "price": 3000}, {"name": "Watermelon juice", "price": 3000}, {"name": "Hibiscus juice", "price": 2000}, {"name": "Tamarind juice", "price": 2000}, {"name": "Fruit platter", "price": 7000}, {"name": "Fruit salad", "price": 4000}, {"name": "Herbal tea", "price": 5000}, {"name": "Masala tea", "price": 3000}, {"name": "Coffee milk", "price": 3000}, {"name": "Cappuccino", "price": 5000}, {"name": "Espresso", "price": 5000}, {"name": "Café latte", "price": 5000}, {"name": "Café mocha", "price": 5000}, {"name": "Milo", "price": 5000}, {"name": "Drinking chocolate", "price": 5000}, {"name": "Milkshake", "price": 10000}, {"name": "Smooth juice", "price": 6000}, {"name": "Black tea", "price": 3000}, {"name": "Ginger tea", "price": 3000}]}];
const CART_STORAGE_KEY = "seligHotelOrderCart";
const cart = new Map();
try {
  const saved = JSON.parse(sessionStorage.getItem(CART_STORAGE_KEY) || "[]");
  saved.forEach(item => { if (item && item.name && item.qty > 0) cart.set(item.name, item); });
} catch (e) { console.warn("Could not restore cart", e); }
function saveCartForThisTab() {
  try { sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify([...cart.values()])); }
  catch (e) { console.warn("Could not save cart", e); }
}
let activeCategory = "All";
const money = n => "TSh " + n.toLocaleString("en-US");
const categoryNav = document.getElementById("category-nav");
const menuList = document.getElementById("menu-list");
const searchInput = document.getElementById("search");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function renderCategories() {
  ["All", ...MENU.map(s => s.category)].forEach(category => {
    const button = document.createElement("button");
    button.type = "button"; button.textContent = category;
    button.className = activeCategory === category ? "active" : "";
    button.dataset.category = category; categoryNav.appendChild(button);
  });
}
function updateCategories() {
  categoryNav.innerHTML = "";
  renderCategories();
}
function renderMenu() {
  const q = searchInput.value.trim().toLowerCase();
  const sections = MENU.filter(s => activeCategory === "All" || s.category === activeCategory)
    .map(s => ({...s, items:s.items.filter(i => i.name.toLowerCase().includes(q))}))
    .filter(s => s.items.length);
  if (!sections.length) { menuList.innerHTML = '<p class="muted">No menu items found. Try another search.</p>'; return; }
  menuList.innerHTML = sections.map(s => `<article class="category-card"><h3>${escapeHtml(s.category)}</h3>
    ${s.items.map(i => `<div class="food-item"><div class="food-info"><span class="food-name">${escapeHtml(i.name)}</span><span class="food-price">${money(i.price)}</span></div>
    <button class="add-btn ${cart.has(i.name) ? "selected" : ""}" type="button" aria-label="Add ${escapeHtml(i.name)}" data-add="${escapeHtml(i.name)}" data-price="${i.price}">${cart.has(i.name) ? "✓" : "+"}</button></div>`).join("")}</article>`).join("");
}
function renderCart() {
  const entries = [...cart.values()];
  const count = entries.reduce((n,i) => n+i.qty,0);
  const total = entries.reduce((n,i) => n+i.qty*i.price,0);
  document.getElementById("cart-count").textContent = count;
  document.getElementById("total").textContent = money(total);
  const target = document.getElementById("cart-items");
  if (!entries.length) {
    target.innerHTML = '<div class="empty-cart"><span>＋</span><p>Your order is empty</p><small>Add something delicious from the menu.</small></div>'; return;
  }
  target.innerHTML = entries.map(i => `<div class="cart-row"><div><div class="cart-row-name">${escapeHtml(i.name)}</div><div class="cart-row-price">${money(i.price*i.qty)}</div></div>
    <div class="qty"><button type="button" data-change="${escapeHtml(i.name)}" data-delta="-1">−</button><span>${i.qty}</span><button type="button" data-change="${escapeHtml(i.name)}" data-delta="1">+</button></div></div>`).join("");
}
categoryNav.addEventListener("click", e => {
  const b = e.target.closest("[data-category]"); if (!b) return;
  activeCategory = b.dataset.category; updateCategories(); renderMenu();
});
menuList.addEventListener("click", e => {
  const b = e.target.closest("[data-add]"); if (!b) return;
  const name = b.dataset.add, old = cart.get(name);
  cart.set(name,{name,price:Number(b.dataset.price),qty:(old?.qty || 0)+1}); saveCartForThisTab(); renderCart(); renderMenu();
});
document.getElementById("cart-items").addEventListener("click", e => {
  const b = e.target.closest("[data-change]"); if (!b) return;
  const item = cart.get(b.dataset.change); item.qty += Number(b.dataset.delta);
  if (item.qty <= 0) cart.delete(item.name); saveCartForThisTab(); renderCart(); renderMenu();
});
searchInput.addEventListener("input", renderMenu);
/* OPTIONAL ORDER TYPE HANDLER: re-enable when the order type HTML fields are uncommented. */
document.getElementById("order-form").addEventListener("submit", e => {
  e.preventDefault();
  if (!cart.size) { alert("Please add at least one item to your order."); return; }
  if (WHATSAPP_NUMBER.includes("X")) { alert("Please set the restaurant WhatsApp number in script.js first."); return; }
  const name = document.getElementById("customer-name").value.trim();
  const phone = document.getElementById("customer-phone").value.trim();
  const notes = document.getElementById("notes").value.trim();
  const items = [...cart.values()], total = items.reduce((n,i)=>n+i.price*i.qty,0);
  const lines = ["*NEW ORDER — SELIG HOTEL MOSHI*","",`*Customer:* ${name}`,`*Phone:* ${phone}`,
    "","*ORDER ITEMS*",...items.map(i=>`• ${i.name} × ${i.qty} — ${money(i.price*i.qty)}`),"",`*ESTIMATED TOTAL: ${money(total)}*`,
    ...(notes ? ["",`*Instructions:* ${notes}`] : [])];
  const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
  window.open(url,"_blank","noopener");
});
renderCategories(); renderMenu(); renderCart();
