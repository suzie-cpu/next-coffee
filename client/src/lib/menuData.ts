/**
 * NEXT COFFEE — MENU DATA
 * All menu categories and items based on the Next Coffee menu
 */

export type MenuCategory =
  | "Breakfast"
  | "Appetisers"
  | "Sandwiches"
  | "Wraps"
  | "Pasta"
  | "Pizza"
  | "Grills"
  | "Cakes"
  | "Drinks";

export interface MenuItem {
  name: string;
  description?: string;
  price?: string;
  badge?: string;
}

export const MENU_DATA: Record<MenuCategory, MenuItem[]> = {
  Breakfast: [
    { name: "Full English Breakfast", description: "Eggs, bacon, sausage, mushrooms, grilled tomato, toast & beans", price: "R145" },
    { name: "Eggs Benedict", description: "Poached eggs on toasted English muffin with hollandaise sauce & bacon", price: "R120" },
    { name: "Avocado Toast", description: "Smashed avocado on sourdough with poached eggs, chilli flakes & lemon", price: "R105", badge: "Popular" },
    { name: "Eggs on Toast", description: "Two eggs your way on toasted bread — scrambled, fried or poached", price: "R75" },
    { name: "French Toast", description: "Thick-cut brioche, cinnamon, powdered sugar, fresh berries & maple syrup", price: "R95" },
    { name: "Granola Bowl", description: "House granola, Greek yoghurt, seasonal fruit & honey drizzle", price: "R85", badge: "Healthy" },
    { name: "Breakfast Wrap", description: "Scrambled eggs, bacon, cheese, tomato & chilli sauce in a flour tortilla", price: "R95" },
    { name: "Pancakes", description: "Fluffy stack of three with butter, maple syrup & seasonal berries", price: "R90" },
    { name: "Smoked Salmon Bagel", description: "Cream cheese, smoked salmon, capers, red onion & fresh dill", price: "R130" },
    { name: "Omelette", description: "Three-egg omelette with your choice of fillings — cheese, mushroom, ham or spinach", price: "R95" },
  ],
  Appetisers: [
    { name: "Bruschetta", description: "Toasted ciabatta with fresh tomato, basil, garlic & extra virgin olive oil", price: "R75" },
    { name: "Chicken Wings", description: "Crispy wings in your choice of sauce — BBQ, peri-peri or honey garlic", price: "R110", badge: "Popular" },
    { name: "Calamari", description: "Lightly battered calamari rings with tartare sauce & lemon", price: "R120" },
    { name: "Soup of the Day", description: "Ask your server for today's freshly made soup, served with crusty bread", price: "R75" },
    { name: "Garlic Bread", description: "Toasted ciabatta with herb butter & garlic — plain or with cheese", price: "R55" },
    { name: "Nachos", description: "Tortilla chips, melted cheese, jalapeños, salsa, sour cream & guacamole", price: "R115" },
    { name: "Spring Rolls", description: "Crispy vegetable spring rolls with sweet chilli dipping sauce", price: "R90", badge: "Veg" },
    { name: "Mushroom Arancini", description: "Crispy risotto balls stuffed with mushroom & mozzarella, with aioli", price: "R105" },
  ],
  Sandwiches: [
    { name: "Club Sandwich", description: "Triple-decker with chicken, bacon, lettuce, tomato, egg & mayo on toasted white", price: "R120", badge: "Popular" },
    { name: "Chicken Mayo Sandwich", description: "Tender chicken mayo with lettuce, tomato & cucumber on your choice of bread", price: "R95" },
    { name: "BLT", description: "Crispy bacon, fresh lettuce, tomato & mayo on toasted sourdough", price: "R90" },
    { name: "Grilled Cheese & Tomato", description: "Melted cheddar & mozzarella with sliced tomato on sourdough", price: "R80", badge: "Veg" },
    { name: "Steak Sandwich", description: "Grilled sirloin, caramelised onions, rocket, horseradish mayo on ciabatta", price: "R155" },
    { name: "Tuna Melt", description: "Tuna mayo, melted cheddar, tomato & red onion on toasted bread", price: "R100" },
    { name: "Veggie Sandwich", description: "Grilled vegetables, hummus, feta, rocket & sundried tomato on ciabatta", price: "R90", badge: "Veg" },
  ],
  Wraps: [
    { name: "Chicken Caesar Wrap", description: "Grilled chicken, cos lettuce, parmesan, croutons & Caesar dressing", price: "R110", badge: "Popular" },
    { name: "Beef & Cheese Wrap", description: "Seasoned beef strips, melted cheese, lettuce, tomato & chipotle mayo", price: "R125" },
    { name: "Falafel Wrap", description: "Crispy falafel, hummus, tabbouleh, cucumber & tzatziki", price: "R100", badge: "Veg" },
    { name: "Prawn Wrap", description: "Peri-peri prawns, avocado, lettuce, tomato & lemon aioli", price: "R140" },
    { name: "Breakfast Wrap", description: "Scrambled eggs, bacon, cheese, tomato & chilli sauce", price: "R95" },
    { name: "Pulled Chicken Wrap", description: "Slow-cooked pulled chicken, coleslaw, BBQ sauce & pickled jalapeños", price: "R115" },
  ],
  Pasta: [
    { name: "Spaghetti Bolognese", description: "Slow-cooked beef ragu with fresh tomato sauce, parmesan & basil", price: "R130", badge: "Classic" },
    { name: "Creamy Chicken Pasta", description: "Penne with grilled chicken, mushrooms, spinach & cream sauce", price: "R140", badge: "Popular" },
    { name: "Pasta Arrabbiata", description: "Penne in a spicy tomato sauce with garlic, chilli & fresh basil", price: "R110", badge: "Veg" },
    { name: "Carbonara", description: "Spaghetti with bacon, egg yolk, parmesan & cracked black pepper", price: "R135" },
    { name: "Prawn Linguine", description: "Linguine with garlic prawns, cherry tomatoes, white wine & chilli", price: "R165" },
    { name: "Pesto Pasta", description: "Fusilli with house-made basil pesto, pine nuts, parmesan & cherry tomatoes", price: "R115", badge: "Veg" },
    { name: "Lasagne", description: "Layers of beef ragu, béchamel & mozzarella, baked to golden perfection", price: "R145" },
  ],
  Pizza: [
    { name: "Margherita", description: "Classic tomato base, fresh mozzarella, basil & extra virgin olive oil", price: "R120", badge: "Veg" },
    { name: "BBQ Chicken", description: "BBQ base, grilled chicken, red onion, peppers & mozzarella", price: "R155", badge: "Popular" },
    { name: "Pepperoni", description: "Tomato base, generous pepperoni, mozzarella & fresh oregano", price: "R145" },
    { name: "Mushroom & Truffle", description: "Cream base, wild mushrooms, truffle oil, parmesan & rocket", price: "R160" },
    { name: "Meat Feast", description: "Tomato base, beef, chicken, bacon, pepperoni & mozzarella", price: "R175" },
    { name: "Prawn & Avocado", description: "Cream base, peri-peri prawns, avocado, red onion & mozzarella", price: "R180" },
    { name: "Veggie Delight", description: "Tomato base, roasted vegetables, feta, olives, basil & mozzarella", price: "R130", badge: "Veg" },
    { name: "Hawaiian", description: "Tomato base, ham, pineapple & mozzarella", price: "R135" },
  ],
  Grills: [
    { name: "Sirloin Steak (300g)", description: "Grilled to your liking with chips, side salad & sauce of your choice", price: "R235", badge: "Popular" },
    { name: "Rump Steak (300g)", description: "Grilled rump with chips, side salad & your choice of sauce", price: "R215" },
    { name: "Chicken Schnitzel", description: "Crumbed chicken breast with chips, side salad & lemon butter sauce", price: "R165" },
    { name: "Grilled Chicken Breast", description: "Herb-marinated chicken breast with seasonal vegetables & mash", price: "R155" },
    { name: "Peri-Peri Chicken Half", description: "Half chicken marinated in house peri-peri sauce with chips & salad", price: "R175" },
    { name: "Lamb Chops (3)", description: "Rosemary-marinated lamb chops with roasted vegetables & mint jelly", price: "R265" },
    { name: "Grilled Salmon", description: "Atlantic salmon fillet with lemon butter, asparagus & baby potatoes", price: "R225" },
    { name: "Mixed Grill Platter", description: "Sirloin, chicken, lamb chop, boerewors, chips & salad — for two", price: "R420", badge: "For 2" },
  ],
  Cakes: [
    { name: "Chocolate Fudge Cake", description: "Rich, dense chocolate cake with fudge icing & chocolate ganache", price: "R75", badge: "Popular" },
    { name: "Red Velvet Cake", description: "Classic red velvet with cream cheese frosting & red velvet crumbs", price: "R75" },
    { name: "Carrot Cake", description: "Moist spiced carrot cake with cream cheese frosting & walnut crumble", price: "R70" },
    { name: "Lemon Drizzle Cake", description: "Light sponge with lemon syrup, lemon curd & cream cheese icing", price: "R70" },
    { name: "Cheesecake (New York)", description: "Classic baked cheesecake on a biscuit base with berry compote", price: "R80" },
    { name: "Malva Pudding", description: "Traditional South African malva with warm custard or vanilla ice cream", price: "R75", badge: "SA Classic" },
    { name: "Chocolate Brownie", description: "Dense fudgy brownie with vanilla ice cream & chocolate sauce", price: "R65" },
    { name: "Scones (2)", description: "Freshly baked scones with clotted cream & strawberry jam", price: "R65" },
    { name: "Slice of the Day", description: "Ask your server for today's freshly baked slice", price: "R65" },
  ],
  Drinks: [
    { name: "Espresso", description: "Single or double shot of our signature house blend", price: "R30" },
    { name: "Americano", description: "Espresso with hot water — black or with milk", price: "R35" },
    { name: "Cappuccino", description: "Espresso with steamed milk foam — regular or large", price: "R40", badge: "Popular" },
    { name: "Flat White", description: "Double ristretto with silky micro-foam milk", price: "R42" },
    { name: "Latte", description: "Espresso with steamed milk — regular or large", price: "R42" },
    { name: "Mocha", description: "Espresso with chocolate sauce & steamed milk", price: "R48" },
    { name: "Chai Latte", description: "Spiced chai concentrate with steamed milk", price: "R48" },
    { name: "Hot Chocolate", description: "Rich Belgian chocolate with steamed milk & marshmallows", price: "R48" },
    { name: "Iced Coffee", description: "Cold brew over ice with milk & your choice of flavour", price: "R52" },
    { name: "Milkshake", description: "Thick shake in chocolate, vanilla, strawberry or caramel", price: "R75", badge: "Popular" },
    { name: "Fresh Juice", description: "Orange, apple, watermelon or seasonal blend", price: "R55" },
    { name: "Smoothie", description: "Blended fruit smoothie — ask for today's flavours", price: "R65" },
    { name: "Still / Sparkling Water", description: "500ml bottle", price: "R25" },
    { name: "Soft Drinks", description: "Coke, Sprite, Fanta, Appletiser — 330ml can", price: "R30" },
    { name: "Herbal Tea", description: "Selection of premium herbal teas", price: "R38" },
  ],
};
