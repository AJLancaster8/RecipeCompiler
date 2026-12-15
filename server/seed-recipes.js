// Eight more example recipes, each with a public-domain / CC0 photo from
// server/seed-images (sources listed in server/seed-images/CREDITS.md).
// Added by `npm run seed-more` — see seedMore() in index.js.

const ing = (id, name, amount, unit) => ({ id, name, amount, unit });
const step = (id, text, description, timeValue, timeUnit, ingredientIds) => ({
  id, text, description, timeValue, timeUnit, ingredientIds,
});

module.exports = [
  {
    name: "Cheesy Skillet Pizza",
    image: "margherita-pizza.jpg",
    ingredients: [
      ing(1, "Pizza dough", 400, "g"),
      ing(2, "Tomato sauce", 120, "ml"),
      ing(3, "Mozzarella", 200, "g"),
      ing(4, "Red onion", 0.5, "whole"),
      ing(5, "Tomatoes", 1, "whole"),
      ing(6, "Olive oil", 1, "tbsp"),
    ],
    steps: [
      step(7, "Heat the oven", "Heat the oven to its highest setting with a skillet inside.", 15, "m", []),
      step(8, "Shape the dough", "Stretch the dough to fit the oiled skillet.", 5, "m", [1, 6]),
      step(9, "Top the pizza", "Spread the sauce, then add the mozzarella, onion and chopped tomato.", 5, "m", [2, 3, 4, 5]),
      step(10, "Bake", "Bake until the crust is golden and the cheese is bubbling.", 15, "m", []),
    ],
  },
  {
    name: "Beef Lasagna",
    image: "lasagna.jpg",
    ingredients: [
      ing(1, "Ground beef", 500, "g"),
      ing(2, "Lasagna sheets", 250, "g"),
      ing(3, "Tomato sauce", 600, "ml"),
      ing(4, "Onion", 1, "whole"),
      ing(5, "Garlic cloves", 2, "whole"),
      ing(6, "Mozzarella", 250, "g"),
      ing(7, "Milk", 500, "ml"),
      ing(8, "Flour", 40, "g"),
      ing(9, "Butter", 40, "g"),
    ],
    steps: [
      step(10, "Cook the beef", "Brown the beef with the chopped onion and garlic.", 10, "m", [1, 4, 5]),
      step(11, "Simmer the sauce", "Stir in the tomato sauce and simmer until thick.", 20, "m", [3]),
      step(12, "Make the white sauce", "Melt the butter, whisk in the flour, then the milk until smooth.", 10, "m", [7, 8, 9]),
      step(13, "Layer it up", "Layer the sauce, pasta sheets and white sauce, finishing with mozzarella.", 10, "m", [2, 6]),
      step(14, "Bake", "Bake until golden on top and bubbling at the edges.", 40, "m", []),
      step(15, "Rest", "Let the lasagna sit before cutting.", 10, "m", []),
    ],
  },
  {
    name: "Fresh Guacamole",
    image: "guacamole.jpg",
    ingredients: [
      ing(1, "Ripe avocados", 3, "whole"),
      ing(2, "Lime juice", 2, "tbsp"),
      ing(3, "Red onion", 0.25, "whole"),
      ing(4, "Tomato", 1, "whole"),
      ing(5, "Cilantro", 0.25, "cup"),
      ing(6, "Salt", 0.5, "tsp"),
    ],
    steps: [
      step(7, "Mash the avocado", "Scoop the avocados into a bowl and mash, leaving some chunks.", 3, "m", [1]),
      step(8, "Add the flavor", "Stir in the lime juice, diced onion, tomato and cilantro.", 3, "m", [2, 3, 4, 5]),
      step(9, "Season", "Add the salt, taste and adjust.", 1, "m", [6]),
    ],
  },
  {
    name: "Classic Caesar Salad",
    image: "caesar-salad.jpg",
    ingredients: [
      ing(1, "Romaine lettuce", 2, "whole"),
      ing(2, "Bread", 3, "whole"),
      ing(3, "Parmesan", 50, "g"),
      ing(4, "Mayonnaise", 3, "tbsp"),
      ing(5, "Lemon juice", 2, "tbsp"),
      ing(6, "Garlic cloves", 1, "whole"),
      ing(7, "Olive oil", 2, "tbsp"),
    ],
    steps: [
      step(8, "Make the croutons", "Cube the bread, toss with olive oil and toast until crisp.", 10, "m", [2, 7]),
      step(9, "Mix the dressing", "Whisk the mayonnaise, lemon juice, minced garlic and half the parmesan.", 5, "m", [3, 4, 5, 6]),
      step(10, "Toss and serve", "Toss the torn lettuce with the dressing, croutons and remaining parmesan.", 3, "m", [1, 3]),
    ],
  },
  {
    name: "Chocolate Chip Cookies",
    image: "chocolate-chip-cookies.jpg",
    ingredients: [
      ing(1, "Flour", 280, "g"),
      ing(2, "Butter", 170, "g"),
      ing(3, "Brown sugar", 150, "g"),
      ing(4, "Sugar", 100, "g"),
      ing(5, "Eggs", 2, "whole"),
      ing(6, "Chocolate chips", 250, "g"),
      ing(7, "Baking soda", 1, "tsp"),
      ing(8, "Salt", 1, "tsp"),
    ],
    steps: [
      step(9, "Cream the butter", "Beat the butter with both sugars until fluffy.", 4, "m", [2, 3, 4]),
      step(10, "Add the eggs", "Beat in the eggs one at a time.", 2, "m", [5]),
      step(11, "Fold in the dry ingredients", "Mix in the flour, baking soda and salt, then the chocolate chips.", 3, "m", [1, 6, 7, 8]),
      step(12, "Chill the dough", "Chill so the cookies keep their shape.", 30, "m", []),
      step(13, "Bake", "Bake spoonfuls of dough until the edges are golden.", 11, "m", []),
    ],
  },
  {
    name: "Pad Thai",
    image: "pad-thai.jpg",
    ingredients: [
      ing(1, "Rice noodles", 200, "g"),
      ing(2, "Shrimp", 200, "g"),
      ing(3, "Eggs", 2, "whole"),
      ing(4, "Bean sprouts", 1, "cup"),
      ing(5, "Peanuts", 3, "tbsp"),
      ing(6, "Fish sauce", 2, "tbsp"),
      ing(7, "Sugar", 1, "tbsp"),
      ing(8, "Lime juice", 2, "tbsp"),
    ],
    steps: [
      step(9, "Soak the noodles", "Soak the rice noodles in warm water until pliable.", 20, "m", [1]),
      step(10, "Mix the sauce", "Stir the fish sauce, sugar and lime juice together.", 2, "m", [6, 7, 8]),
      step(11, "Cook the shrimp", "Stir-fry the shrimp in a hot wok until pink.", 3, "m", [2]),
      step(12, "Scramble the eggs", "Push the shrimp aside and scramble the eggs.", 2, "m", [3]),
      step(13, "Toss everything", "Add the noodles, sauce and sprouts and toss; top with crushed peanuts.", 4, "m", [1, 4, 5]),
    ],
  },
  {
    name: "Hearty Beef Stew",
    image: "beef-stew.jpg",
    ingredients: [
      ing(1, "Stewing beef", 800, "g"),
      ing(2, "Carrots", 3, "whole"),
      ing(3, "Potatoes", 4, "whole"),
      ing(4, "Onion", 1, "whole"),
      ing(5, "Beef stock", 750, "ml"),
      ing(6, "Tomato paste", 2, "tbsp"),
      ing(7, "Olive oil", 2, "tbsp"),
    ],
    steps: [
      step(8, "Brown the beef", "Sear the beef in batches in the hot oil until browned.", 12, "m", [1, 7]),
      step(9, "Soften the onion", "Cook the chopped onion and tomato paste in the same pot.", 5, "m", [4, 6]),
      step(10, "Simmer", "Add the stock and beef, cover and simmer gently.", 90, "m", [1, 5]),
      step(11, "Add the vegetables", "Add the carrots and potatoes and cook until tender.", 30, "m", [2, 3]),
    ],
  },
  {
    name: "Moist Banana Bread",
    image: "banana-bread.jpg",
    ingredients: [
      ing(1, "Ripe bananas", 3, "whole"),
      ing(2, "Flour", 250, "g"),
      ing(3, "Sugar", 150, "g"),
      ing(4, "Butter", 80, "g"),
      ing(5, "Eggs", 2, "whole"),
      ing(6, "Baking soda", 1, "tsp"),
      ing(7, "Salt", 0.5, "tsp"),
    ],
    steps: [
      step(8, "Mash the bananas", "Mash the bananas in a large bowl, then stir in the melted butter.", 3, "m", [1, 4]),
      step(9, "Add sugar and eggs", "Mix in the sugar and the eggs.", 2, "m", [3, 5]),
      step(10, "Fold in the dry ingredients", "Fold in the flour, baking soda and salt until just combined.", 2, "m", [2, 6, 7]),
      step(11, "Bake", "Pour into a lined loaf tin and bake until a skewer comes out clean.", 55, "m", []),
      step(12, "Cool", "Cool in the tin briefly, then slice.", 15, "m", []),
    ],
  },
];
