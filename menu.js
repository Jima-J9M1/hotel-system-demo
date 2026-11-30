/* Goma menu, shared by the guest website (/goma/) and the staff demo (/demo/).
   Edit names, prices and photos here once and both pages update.
   All prices are placeholders (Br 1,000) until Goma confirms the real ones. */
(function () {
  const U = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w || 900}&q=72`;
  const P = 1000;
  // [id, category, name, description, unsplash photo id, photographer, badges]
  const rows = [
    ['classic', 'Burgers', 'Classic beef burger', 'Grilled beef patty, lettuce, tomato and onion in a toasted bun.', '1561758033-d89a9ad46330', 'Jonathan Borba', ['fav']],
    ['cheese', 'Burgers', 'Cheeseburger', 'Beef patty with melted cheese, pickles and our house sauce.', '1610970878459-a0e464d7592b', 'Giorgi Iremadze', []],
    ['goma', 'Burgers', 'Goma burger', 'Our big one: beef, cheese, lettuce, tomato and grilled onion.', '1568901346375-23c9450c58cd', 'amirali mirhashemian', ['fav']],
    ['chburger', 'Burgers', 'Crispy chicken burger', 'Fried chicken fillet with coleslaw, served with fries.', '1760533536289-9e4106eaf62e', 'Tomi Saputra', []],
    ['meal', 'Burgers', 'Burger meal', 'Any burger with a full portion of fries on the side.', '1551782450-a2132b4ba21d', 'sk', []],
    ['marg', 'Pizza', 'Margherita', 'Tomato sauce, mozzarella and fresh herbs.', '1593504049359-74330189a345', 'Pablo Pacheco', ['veg']],
    ['pepp', 'Pizza', 'Pepperoni', 'Tomato sauce, mozzarella and spicy pepperoni.', '1534308983496-4fabb1a015ee', 'Alan Hardman', ['fav']],
    ['special', 'Pizza', 'Goma special', 'Sausage, mushrooms, olives and peppers on a cheesy base.', '1604382354936-07c5d9983bd3', 'Shourav Sheikh', []],
    ['vpizza', 'Pizza', 'Vegetable pizza', 'Green peppers, onion, tomato and mozzarella.', '1625401514458-6c8a5e7d55da', 'Pranjall Kumar', ['veg']],
    ['lasagna', 'Pasta and lasagna', 'Beef lasagna', 'Layers of pasta, beef ragù and béchamel, baked until golden.', '1709429790175-b02bb1b19207', 'Emanuel Ekström', ['fav']],
    ['clasagna', 'Pasta and lasagna', 'Cheese lasagna', 'Extra cheese, baked in its own dish and served bubbling.', '1767065584295-e5879ad624c2', 'Diego Arenas de Rodrigo', ['veg']],
    ['bolo', 'Pasta and lasagna', 'Spaghetti bolognese', 'Spaghetti in a slow tomato and beef sauce.', '1761545832779-bc0b4290fc5e', 'Zayed Ahmed Zadu', []],
    ['vpasta', 'Pasta and lasagna', 'Vegetable pasta', 'Spaghetti with broccoli, tomato and garlic.', '1657807058952-4fc53587819b', 'Alazar Kassahun', ['veg']],
    ['gchicken', 'Grill and more', 'Grilled chicken', 'Half chicken grilled with spices, with vegetables and flatbread.', '1777891258069-454e66f8bedc', 'Husien Bisky', []],
    ['fish', 'Grill and more', 'Fish and chips', 'Crispy fried fish fillets with fries and a dip.', '1697748836791-9ddf7e616ece', 'Winston Tjia', []],
    ['wrap', 'Grill and more', 'Chicken wrap', 'Grilled chicken, lettuce and sauce rolled in warm flatbread.', '1778168199427-4e839943d20f', 'Yosia Cahyana', []],
    ['club', 'Grill and more', 'Club sandwich', 'Chicken, egg, tomato and lettuce in toasted layers, with fries.', '1676300184084-de35d56a9a70', 'Orkun Orcan', []],
    ['wings', 'Grill and more', 'Chicken wings', 'Fried wings with barbecue sauce.', '1766589221606-08bc21fa1acd', 'Diego Arenas de Rodrigo', []],
    ['salad', 'Grill and more', 'Caesar salad', 'Lettuce, grilled chicken, croutons and creamy dressing.', '1782839577893-da9383e55c96', 'R. G', []],
    ['fries', 'Grill and more', 'French fries', 'Crispy fries, salted and served hot.', '1630384060421-cb20d0e0649d', 'Mitchell Luo', ['veg']],
    ['cake', 'Desserts', 'Chocolate cake', 'A rich slice with cream.', '1768260732302-12822bd6427b', 'Hybrid Storytellers', ['veg']],
    ['icecream', 'Desserts', 'Ice cream', 'Two scoops of vanilla with sprinkles.', '1560008581-09826d1de69e', 'Sheri Silver', ['veg']],
    ['juice', 'Drinks', 'Fresh orange juice', 'Squeezed to order.', '1600271886742-f049cd451bba', 'Abhishek Hajare', ['veg']],
    ['avo', 'Drinks', 'Avocado juice', 'Thick and fresh, with a little lime.', '1693042442021-41423615ce89', 'Dixit Dhinakaran', ['veg']],
    ['mac', 'Drinks', 'Macchiato', 'Espresso and steamed milk in a glass.', '1563090308-5a7889e40542', 'Kenny Kennethh', []],
    ['tea', 'Drinks', 'Tea', 'Black tea, plain or with spices.', '1703112544229-7f148a98c595', 'A Studios', ['veg']],
    ['soda', 'Drinks', 'Soft drink', 'Cold bottle, ask for today’s flavours.', '1517959105821-eaf2591984ca', 'Blake Wisz', ['veg']],
    ['water', 'Drinks', 'Water', 'Still or sparkling, cold.', '1549746423-e5fe9cafded8', 'Dmitry Dreyer', ['veg']]
  ];
  window.GOMA_MENU = rows.map(([id, c, n, d, ph, by, b]) => ({ id, c, n, d, p: P, img: U(ph), by, b }));
  window.GOMA_U = U;
})();
