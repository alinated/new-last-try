const recipes = [
  {
    id: 1,
    name: 'Simple Tomato Pasta',
    cuisine: 'Italian',
    difficulty: 'easy',
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    rating: 4.8,
    reviews: 156,
    calories: 450,
    description: 'Classic Italian pasta with fresh tomato sauce and aromatic basil',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400',
    ingredients: [
      { name: 'pasta', amount: 400, unit: 'g' },
      { name: 'tomato', amount: 6, unit: 'pcs' },
      { name: 'garlic', amount: 3, unit: 'cloves' },
      { name: 'olive oil', amount: 3, unit: 'tbsp' },
      { name: 'basil', amount: 10, unit: 'leaves' },
      { name: 'salt', amount: 1, unit: 'tsp' },
      { name: 'black pepper', amount: 0.5, unit: 'tsp' }
    ],
    instructions: [
      'Boil water with salt in a large pot',
      'Add pasta and cook until al dente (8-10 minutes)',
      'Mince garlic and sauté in olive oil until golden',
      'Add fresh tomatoes and cook for 10 minutes',
      'Drain pasta and mix with tomato sauce',
      'Top with fresh basil and serve immediately'
    ],
    tips: [
      'Use San Marzano tomatoes for best flavor',
      'Reserve pasta water to adjust sauce consistency',
      'Add basil at the end to preserve its aroma'
    ],
    tags: ['vegetarian', 'quick', 'italian', 'comfort-food'],
    nutritionPerServing: { protein: 14, carbs: 72, fat: 8, fiber: 4 }
  },
  {
    id: 2,
    name: 'Vegetable Stir Fry',
    cuisine: 'Asian',
    difficulty: 'easy',
    prepTime: 15,
    cookTime: 10,
    servings: 4,
    rating: 4.6,
    reviews: 89,
    calories: 280,
    description: 'Quick and colorful Asian-style vegetable stir fry with soy sauce',
    image: 'https://images.unsplash.com/photo-1609867528936-811ea6226b7b?w=400',
    ingredients: [
      { name: 'broccoli', amount: 2, unit: 'cups' },
      { name: 'bell pepper', amount: 2, unit: 'pcs' },
      { name: 'carrot', amount: 2, unit: 'pcs' },
      { name: 'soy sauce', amount: 3, unit: 'tbsp' },
      { name: 'ginger', amount: 1, unit: 'tbsp' },
      { name: 'garlic', amount: 2, unit: 'cloves' },
      { name: 'sesame oil', amount: 2, unit: 'tbsp' }
    ],
    instructions: [
      'Heat sesame oil in a wok or large pan',
      'Add minced ginger and garlic, stir for 30 seconds',
      'Add harder vegetables (carrots, broccoli) first',
      'After 3 minutes, add bell peppers',
      'Pour soy sauce and mix well',
      'Cook until vegetables are tender-crisp (2-3 minutes)'
    ],
    tips: [
      'Cut vegetables evenly for uniform cooking',
      'Keep heat high for crispy vegetables',
      'Add cashews or peanuts for extra crunch'
    ],
    tags: ['vegetarian', 'healthy', 'asian', 'quick'],
    nutritionPerServing: { protein: 8, carbs: 28, fat: 12, fiber: 6 }
  },
  {
    id: 3,
    name: 'Spinach and Feta Stuffed Peppers',
    cuisine: 'Mediterranean',
    difficulty: 'medium',
    prepTime: 20,
    cookTime: 25,
    servings: 4,
    rating: 4.7,
    reviews: 112,
    calories: 320,
    description: 'Colorful bell peppers stuffed with spinach, feta, and rice',
    image: 'https://images.unsplash.com/photo-1584868549722-e937e80a13c3?w=400',
    ingredients: [
      { name: 'bell pepper', amount: 4, unit: 'pcs' },
      { name: 'spinach', amount: 300, unit: 'g' },
      { name: 'feta cheese', amount: 200, unit: 'g' },
      { name: 'rice', amount: 1, unit: 'cup' },
      { name: 'onion', amount: 1, unit: 'pcs' },
      { name: 'tomato sauce', amount: 1, unit: 'cup' },
      { name: 'olive oil', amount: 2, unit: 'tbsp' }
    ],
    instructions: [
      'Cook rice according to package instructions',
      'Sauté onion in olive oil until soft',
      'Add spinach and cook until wilted',
      'Mix cooked rice with spinach and crumbled feta',
      'Cut tops off peppers and remove seeds',
      'Stuff peppers with rice mixture',
      'Place in baking dish, cover with tomato sauce',
      'Bake at 180°C for 25 minutes'
    ],
    tips: [
      'Choose peppers of similar size for even cooking',
      'You can use any color peppers for variety',
      'Make ahead and refrigerate before baking'
    ],
    tags: ['vegetarian', 'baked', 'mediterranean', 'healthy'],
    nutritionPerServing: { protein: 12, carbs: 38, fat: 14, fiber: 5 }
  },
  {
    id: 4,
    name: 'Chana Masala',
    cuisine: 'Indian',
    difficulty: 'medium',
    prepTime: 10,
    cookTime: 30,
    servings: 4,
    rating: 4.9,
    reviews: 234,
    calories: 380,
    description: 'Spiced chickpea curry with tomatoes and aromatic spices',
    image: 'https://images.unsplash.com/photo-1585238341710-4acf5c6cfb51?w=400',
    ingredients: [
      { name: 'chickpeas', amount: 2, unit: 'cans' },
      { name: 'tomato', amount: 4, unit: 'pcs' },
      { name: 'onion', amount: 2, unit: 'pcs' },
      { name: 'ginger-garlic paste', amount: 2, unit: 'tbsp' },
      { name: 'cumin seeds', amount: 1, unit: 'tsp' },
      { name: 'turmeric', amount: 0.5, unit: 'tsp' },
      { name: 'chili powder', amount: 1, unit: 'tsp' },
      { name: 'garam masala', amount: 1, unit: 'tsp' },
      { name: 'oil', amount: 3, unit: 'tbsp' }
    ],
    instructions: [
      'Heat oil and add cumin seeds until they splutter',
      'Add chopped onions and cook until golden',
      'Add ginger-garlic paste and cook for 1 minute',
      'Add turmeric and chili powder, stir well',
      'Add chopped tomatoes and cook for 5 minutes',
      'Add drained chickpeas and mix',
      'Simmer for 15 minutes',
      'Sprinkle garam masala and serve hot'
    ],
    tips: [
      'Serve with rice or naan bread',
      'Add fresh coriander for garnish',
      'Can be made spicier by adding green chilis'
    ],
    tags: ['vegetarian', 'indian', 'curry', 'protein-rich'],
    nutritionPerServing: { protein: 15, carbs: 42, fat: 11, fiber: 10 }
  },
  {
    id: 5,
    name: 'Vegetable Fried Rice',
    cuisine: 'Asian',
    difficulty: 'easy',
    prepTime: 10,
    cookTime: 15,
    servings: 4,
    rating: 4.5,
    reviews: 167,
    calories: 350,
    description: 'Quick and tasty fried rice loaded with mixed vegetables',
    image: 'https://images.unsplash.com/photo-1609624882557-05b975b82c66?w=400',
    ingredients: [
      { name: 'cooked rice', amount: 3, unit: 'cups' },
      { name: 'peas', amount: 1, unit: 'cup' },
      { name: 'carrot', amount: 1, unit: 'pcs' },
      { name: 'corn', amount: 0.5, unit: 'cup' },
      { name: 'egg', amount: 2, unit: 'pcs' },
      { name: 'soy sauce', amount: 3, unit: 'tbsp' },
      { name: 'oil', amount: 2, unit: 'tbsp' },
      { name: 'green onion', amount: 2, unit: 'stalks' }
    ],
    instructions: [
      'Heat oil in a wok or large pan over high heat',
      'Scramble eggs and remove from pan',
      'Add diced carrots and corn, stir for 2 minutes',
      'Add peas and cook for 1 minute',
      'Add rice and break any clumps',
      'Pour soy sauce and mix well',
      'Add scrambled eggs back',
      'Garnish with chopped green onions'
    ],
    tips: [
      'Use day-old rice for best results',
      'Keep heat high for slightly crispy texture',
      'Add tofu or cashews for extra protein'
    ],
    tags: ['vegetarian', 'asian', 'quick', 'leftover-friendly'],
    nutritionPerServing: { protein: 10, carbs: 52, fat: 9, fiber: 4 }
  },
  {
    id: 6,
    name: 'Eggplant Parmesan',
    cuisine: 'Italian',
    difficulty: 'medium',
    prepTime: 30,
    cookTime: 30,
    servings: 4,
    rating: 4.7,
    reviews: 198,
    calories: 420,
    description: 'Crispy breaded eggplant layers with tomato sauce and mozzarella',
    image: 'https://images.unsplash.com/photo-1611003228941-98852ba62227?w=400',
    ingredients: [
      { name: 'eggplant', amount: 2, unit: 'pcs' },
      { name: 'tomato sauce', amount: 2, unit: 'cups' },
      { name: 'mozzarella cheese', amount: 250, unit: 'g' },
      { name: 'parmesan cheese', amount: 100, unit: 'g' },
      { name: 'breadcrumbs', amount: 1, unit: 'cup' },
      { name: 'egg', amount: 2, unit: 'pcs' },
      { name: 'flour', amount: 0.5, unit: 'cup' },
      { name: 'salt and pepper', amount: 1, unit: 'tsp' }
    ],
    instructions: [
      'Slice eggplant lengthwise into 1cm strips',
      'Salt generously and let sit for 30 minutes',
      'Pat dry with paper towels',
      'Set up breading station: flour, beaten egg, breadcrumbs',
      'Coat each slice in flour, then egg, then breadcrumbs',
      'Pan-fry until golden on both sides',
      'Layer in baking dish: sauce, eggplant, cheese, repeat',
      'Bake at 190°C for 30 minutes until golden'
    ],
    tips: [
      'Salting eggplant removes excess water and bitterness',
      'Can be made ahead and refrigerated before baking',
      'Serve with fresh basil on top'
    ],
    tags: ['vegetarian', 'italian', 'baked', 'comfort-food'],
    nutritionPerServing: { protein: 18, carbs: 32, fat: 16, fiber: 7 }
  },
  {
    id: 7,
    name: 'Vegetable Biryani',
    cuisine: 'Indian',
    difficulty: 'hard',
    prepTime: 30,
    cookTime: 45,
    servings: 6,
    rating: 4.8,
    reviews: 142,
    calories: 480,
    description: 'Fragrant rice dish layered with spiced vegetables and aromatics',
    image: 'https://images.unsplash.com/photo-1632675378155-f3a8de1c1ed6?w=400',
    ingredients: [
      { name: 'basmati rice', amount: 2, unit: 'cups' },
      { name: 'carrot', amount: 2, unit: 'pcs' },
      { name: 'potato', amount: 2, unit: 'pcs' },
      { name: 'peas', amount: 1, unit: 'cup' },
      { name: 'cauliflower', amount: 1, unit: 'cup' },
      { name: 'yogurt', amount: 1, unit: 'cup' },
      { name: 'ginger-garlic paste', amount: 2, unit: 'tbsp' },
      { name: 'garam masala', amount: 1, unit: 'tbsp' },
      { name: 'bay leaves', amount: 3, unit: 'pcs' },
      { name: 'ghee', amount: 4, unit: 'tbsp' }
    ],
    instructions: [
      'Soak rice for 30 minutes',
      'Boil rice until 70% cooked, drain',
      'Cube and fry vegetables until partially cooked',
      'Mix vegetables with yogurt and spices',
      'Heat ghee and layer: rice, spiced vegetables, rice',
      'Cover and cook on high heat for 2 minutes',
      'Reduce heat to low and cook for 45 minutes',
      'Let rest for 5 minutes before serving'
    ],
    tips: [
      'Use ghee for authentic flavor',
      'Do not open the biryani while cooking',
      'Layer vegetables for better flavor distribution'
    ],
    tags: ['vegetarian', 'indian', 'rice-dish', 'special-occasion'],
    nutritionPerServing: { protein: 12, carbs: 68, fat: 14, fiber: 6 }
  },
  {
    id: 8,
    name: 'Mushroom Risotto',
    cuisine: 'Italian',
    difficulty: 'medium',
    prepTime: 15,
    cookTime: 30,
    servings: 4,
    rating: 4.7,
    reviews: 121,
    calories: 420,
    description: 'Creamy Arborio rice with sautéed mushrooms and parmesan',
    image: 'https://images.unsplash.com/photo-1533253671325-33e2de5e1c39?w=400',
    ingredients: [
      { name: 'arborio rice', amount: 300, unit: 'g' },
      { name: 'mushrooms', amount: 400, unit: 'g' },
      { name: 'vegetable broth', amount: 1000, unit: 'ml' },
      { name: 'onion', amount: 1, unit: 'pcs' },
      { name: 'white wine', amount: 0.5, unit: 'cup' },
      { name: 'parmesan cheese', amount: 100, unit: 'g' },
      { name: 'butter', amount: 3, unit: 'tbsp' },
      { name: 'garlic', amount: 2, unit: 'cloves' }
    ],
    instructions: [
      'Heat vegetable broth and keep it simmering',
      'Sauté sliced mushrooms until golden, set aside',
      'In same pan, melt butter and sauté diced onion',
      'Add minced garlic and cook for 30 seconds',
      'Add rice and toast for 1 minute',
      'Deglaze with white wine',
      'Add warm broth one ladle at a time, stirring constantly',
      'When rice is al dente, add mushrooms, cheese, and butter',
      'Stir until creamy and serve immediately'
    ],
    tips: [
      'Never stop stirring the risotto',
      'Keep broth warm for better results',
      'Use fresh mushrooms for best flavor'
    ],
    tags: ['vegetarian', 'italian', 'creamy', 'elegant'],
    nutritionPerServing: { protein: 14, carbs: 56, fat: 16, fiber: 3 }
  },
  {
    id: 9,
    name: 'Thai Green Curry',
    cuisine: 'Asian',
    difficulty: 'medium',
    prepTime: 20,
    cookTime: 20,
    servings: 4,
    rating: 4.8,
    reviews: 189,
    calories: 380,
    description: 'Aromatic and spicy Thai curry with vegetables and coconut milk',
    image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e4e31?w=400',
    ingredients: [
      { name: 'green curry paste', amount: 3, unit: 'tbsp' },
      { name: 'coconut milk', amount: 400, unit: 'ml' },
      { name: 'zucchini', amount: 1, unit: 'pcs' },
      { name: 'bell pepper', amount: 1, unit: 'pcs' },
      { name: 'bamboo shoots', amount: 1, unit: 'can' },
      { name: 'green pea', amount: 0.5, unit: 'cup' },
      { name: 'basil', amount: 10, unit: 'leaves' },
      { name: 'lime', amount: 1, unit: 'pcs' },
      { name: 'fish sauce', amount: 1, unit: 'tbsp' }
    ],
    instructions: [
      'Heat a pan and add curry paste',
      'Cook for 2 minutes until fragrant',
      'Add coconut milk and bring to simmer',
      'Add all vegetables and cook for 10 minutes',
      'Season with fish sauce and lime juice',
      'Add fresh basil and stir gently',
      'Serve over jasmine rice'
    ],
    tips: [
      'Use full-fat coconut milk for creaminess',
      'Add vegetables in stages for better texture',
      'Add more curry paste for spicier curry'
    ],
    tags: ['vegetarian', 'thai', 'spicy', 'aromatic'],
    nutritionPerServing: { protein: 8, carbs: 24, fat: 20, fiber: 5 }
  },
  {
    id: 10,
    name: 'Black Bean Tacos',
    cuisine: 'Mexican',
    difficulty: 'easy',
    prepTime: 15,
    cookTime: 10,
    servings: 4,
    rating: 4.6,
    reviews: 156,
    calories: 320,
    description: 'Simple and delicious black bean tacos with fresh toppings',
    image: 'https://images.unsplash.com/photo-1569718212e3-3f0e28e9e22e?w=400',
    ingredients: [
      { name: 'black beans', amount: 2, unit: 'cans' },
      { name: 'tortillas', amount: 8, unit: 'pcs' },
      { name: 'onion', amount: 1, unit: 'pcs' },
      { name: 'garlic', amount: 2, unit: 'cloves' },
      { name: 'cumin', amount: 1, unit: 'tsp' },
      { name: 'cilantro', amount: 0.5, unit: 'cup' },
      { name: 'lime', amount: 2, unit: 'pcs' },
      { name: 'tomato', amount: 2, unit: 'pcs' },
      { name: 'cabbage', amount: 1, unit: 'cup' }
    ],
    instructions: [
      'Sauté diced onion and garlic',
      'Add drained black beans and cumin',
      'Mash some beans while cooking for chunky texture',
      'Cook for 5 minutes and season with lime and cilantro',
      'Warm tortillas in a dry pan',
      'Fill tortillas with beans and fresh toppings',
      'Serve with lime wedges'
    ],
    tips: [
      'Toast tortillas for better flavor and texture',
      'Use fresh cilantro and lime for brightness',
      'Add jalapeños for extra heat'
    ],
    tags: ['vegetarian', 'mexican', 'quick', 'budget-friendly'],
    nutritionPerServing: { protein: 11, carbs: 45, fat: 7, fiber: 9 }
  },
  {
    id: 11,
    name: 'Greek Salad',
    cuisine: 'Mediterranean',
    difficulty: 'easy',
    prepTime: 15,
    cookTime: 0,
    servings: 4,
    rating: 4.8,
    reviews: 145,
    calories: 320,
    description: 'Fresh and crisp salad with feta cheese, olives, and fresh vegetables',
    image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400',
    ingredients: [
      { name: 'cucumber', amount: 2, unit: 'pcs' },
      { name: 'tomato', amount: 4, unit: 'pcs' },
      { name: 'red onion', amount: 1, unit: 'pcs' },
      { name: 'feta cheese', amount: 200, unit: 'g' },
      { name: 'kalamata olives', amount: 0.5, unit: 'cup' },
      { name: 'olive oil', amount: 3, unit: 'tbsp' },
      { name: 'lemon', amount: 1, unit: 'pcs' },
      { name: 'dried oregano', amount: 1, unit: 'tsp' }
    ],
    instructions: [
      'Chop cucumber and tomatoes into chunks',
      'Slice red onion thinly',
      'Combine vegetables in a large bowl',
      'Add olives and crumbled feta cheese',
      'Whisk olive oil, lemon juice, and oregano',
      'Pour dressing over salad and toss gently',
      'Serve immediately'
    ],
    tips: [
      'Use block feta for better texture than pre-crumbled',
      'Let onions soak in water to reduce sharpness',
      'Add chickpeas for extra protein'
    ],
    tags: ['vegetarian', 'mediterranean', 'salad', 'no-cook'],
    nutritionPerServing: { protein: 9, carbs: 14, fat: 26, fiber: 4 }
  },
  {
    id: 12,
    name: 'Sweet Potato and Lentil Curry',
    cuisine: 'Indian',
    difficulty: 'medium',
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    rating: 4.7,
    reviews: 112,
    calories: 380,
    description: 'Hearty and warming curry rich in fiber and plant protein',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400',
    ingredients: [
      { name: 'sweet potato', amount: 2, unit: 'pcs' },
      { name: 'lentil', amount: 1, unit: 'cup' },
      { name: 'onion', amount: 1, unit: 'pcs' },
      { name: 'coconut milk', amount: 400, unit: 'ml' },
      { name: 'spinach', amount: 100, unit: 'g' },
      { name: 'curry powder', amount: 2, unit: 'tbsp' },
      { name: 'garlic', amount: 2, unit: 'cloves' },
      { name: 'ginger', amount: 1, unit: 'tbsp' }
    ],
    instructions: [
      'Cube sweet potatoes and chop onion',
      'Sauté onion, garlic, and ginger until fragrant',
      'Add curry powder and cook for 1 minute',
      'Add sweet potatoes and lentils',
      'Pour in coconut milk and simmer for 25 minutes',
      'Add spinach and cook until wilted',
      'Serve with rice or naan'
    ],
    tips: [
      'Red lentils work best as they break down to thicken',
      'Add a splash of lime juice at the end',
      'Freeze leftovers for quick meals'
    ],
    tags: ['vegetarian', 'vegan', 'curry', 'healthy'],
    nutritionPerServing: { protein: 14, carbs: 54, fat: 12, fiber: 14 }
  },
  {
    id: 13,
    name: 'Quinoa Veggie Bowl',
    cuisine: 'International',
    difficulty: 'easy',
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    rating: 4.6,
    reviews: 88,
    calories: 340,
    description: 'Nutrient-packed grain bowl with roasted vegetables',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
    ingredients: [
      { name: 'quinoa', amount: 1, unit: 'cup' },
      { name: 'broccoli', amount: 1, unit: 'head' },
      { name: 'bell pepper', amount: 1, unit: 'pcs' },
      { name: 'chickpea', amount: 1, unit: 'can' },
      { name: 'avocado', amount: 1, unit: 'pcs' },
      { name: 'olive oil', amount: 2, unit: 'tbsp' },
      { name: 'lemon', amount: 1, unit: 'pcs' }
    ],
    instructions: [
      'Cook quinoa according to package instructions',
      'Roast chopped broccoli and peppers at 200°C for 20 mins',
      'Drain and rinse chickpeas',
      'Slice avocado',
      'Assemble bowls with quinoa base',
      'Top with roasted veggies, chickpeas, and avocado',
      'Drizzle with olive oil and lemon juice'
    ],
    tips: [
      'Prep ingredients in advance for quick lunches',
      'Add tahini dressing for creaminess',
      'Swap quinoa for brown rice or couscous'
    ],
    tags: ['vegetarian', 'vegan', 'healthy', 'meal-prep'],
    nutritionPerServing: { protein: 12, carbs: 48, fat: 14, fiber: 10 }
  },
  {
    id: 14,
    name: 'Zucchini Noodles with Pesto',
    cuisine: 'Italian',
    difficulty: 'medium',
    prepTime: 20,
    cookTime: 5,
    servings: 4,
    rating: 4.5,
    reviews: 76,
    calories: 280,
    description: 'Light and fresh low-carb alternative to pasta',
    image: 'https://images.unsplash.com/photo-1555126634-323283e090fa?w=400',
    ingredients: [
      { name: 'zucchini', amount: 4, unit: 'pcs' },
      { name: 'basil', amount: 2, unit: 'cups' },
      { name: 'parmesan cheese', amount: 0.5, unit: 'cup' },
      { name: 'pine nuts', amount: 0.25, unit: 'cup' },
      { name: 'garlic', amount: 2, unit: 'cloves' },
      { name: 'olive oil', amount: 0.5, unit: 'cup' },
      { name: 'cherry tomato', amount: 1, unit: 'cup' }
    ],
    instructions: [
      'Spiralize zucchinis into noodles',
      'Blend basil, cheese, nuts, garlic, and oil for pesto',
      'Sauté zucchini noodles for 2-3 minutes',
      'Toss noodles with fresh pesto',
      'Top with halved cherry tomatoes',
      'Serve immediately'
    ],
    tips: [
      'Do not overcook noodles to keep them crunchy',
      'Salt zucchini and drain liquid before cooking',
      'Add grilled chicken for extra protein'
    ],
    tags: ['vegetarian', 'low-carb', 'keto', 'fresh'],
    nutritionPerServing: { protein: 8, carbs: 12, fat: 24, fiber: 4 }
  },
  {
    id: 15,
    name: 'Potato and Leek Soup',
    cuisine: 'French',
    difficulty: 'easy',
    prepTime: 15,
    cookTime: 35,
    servings: 4,
    rating: 4.7,
    reviews: 130,
    calories: 250,
    description: 'Classic creamy soup perfect for cold days',
    image: 'https://images.unsplash.com/photo-1547592166-23acbe32871ad2?w=400',
    ingredients: [
      { name: 'potato', amount: 4, unit: 'medium' },
      { name: 'leek', amount: 3, unit: 'pcs' },
      { name: 'onion', amount: 1, unit: 'pcs' },
      { name: 'butter', amount: 3, unit: 'tbsp' },
      { name: 'vegetable broth', amount: 1000, unit: 'ml' },
      { name: 'cream', amount: 0.5, unit: 'cup' },
      { name: 'chives', amount: 2, unit: 'tbsp' }
    ],
    instructions: [
      'Clean and slice leeks (white & light green parts)',
      'Cube potatoes and chop onion',
      'Melt butter and sauté leeks and onion',
      'Add potatoes and broth, simmer for 25 mins',
      'Blend soup until smooth',
      'Stir in cream and season',
      'Garnish with fresh chives'
    ],
    tips: [
      'Wash leeks thoroughly to remove dirt',
      'Use immersion blender for easier cleanup',
      'Can be served cold as Vichyssoise'
    ],
    tags: ['vegetarian', 'comfort-food', 'soup', 'french'],
    nutritionPerServing: { protein: 5, carbs: 32, fat: 12, fiber: 4 }
  }
];

module.exports = recipes;
