const recipes = require('./recipeDatabase');

class MealPlannerAI {
  constructor() {
    this.recipes = recipes;
  }

  /**
   * Normalize ingredient names for comparison
   */
  normalizeIngredient(ingredient) {
    return ingredient
      .toLowerCase()
      .trim()
      .replace(/\s+/g, ' ')
      .replace(/s$/, ''); // Remove plural 's'
  }

  /**
   * Calculate how well a recipe matches available ingredients
   * @param {Array} recipe - Recipe object with ingredients
   * @param {Array} priorityIngredients - User's expiring items
   * @param {Array} pantryStock - User's available pantry items
   * @returns {Object} Scoring breakdown
   */
  scoreRecipe(recipe, priorityIngredients, pantryStock) {
    let score = 0;
    const scoreBreakdown = {
      expiringUsed: 0,
      expiringWeight: 0,
      pantryUtilization: 0,
      missingIngredients: 0,
      preparationEase: 0,
      totalScore: 0
    };

    // Normalize all input ingredients
    const normalizedPriority = priorityIngredients.map(i => 
      typeof i === 'string' ? this.normalizeIngredient(i) : this.normalizeIngredient(i.name)
    );
    const normalizedPantry = pantryStock.map(i => 
      typeof i === 'string' ? this.normalizeIngredient(i) : this.normalizeIngredient(i.name)
    );

    let priorityItemsUsed = 0;
    let pantryItemsUsed = 0;
    let missingCount = 0;

    // Analyze each recipe ingredient
    recipe.ingredients.forEach(recipeIngredient => {
      const normalizedRecipeItem = this.normalizeIngredient(recipeIngredient.name);
      
      // Check if this is an expiring ingredient (HIGHEST PRIORITY)
      const isPriority = normalizedPriority.some(priority => 
        normalizedRecipeItem.includes(priority) || priority.includes(normalizedRecipeItem)
      );
      
      if (isPriority) {
        priorityItemsUsed++;
        scoreBreakdown.expiringUsed++;
        scoreBreakdown.expiringWeight += 50; // Heavy weight for expiring items
        score += 50;
      } 
      // Check if it's in pantry stock
      else if (normalizedPantry.some(pantry => 
        normalizedRecipeItem.includes(pantry) || pantry.includes(normalizedRecipeItem)
      )) {
        pantryItemsUsed++;
        scoreBreakdown.pantryUtilization += 20;
        score += 20;
      } 
      // If missing
      else {
        missingCount++;
        scoreBreakdown.missingIngredients++;
        score -= 10; // Penalty for missing ingredients
      }
    });

    // Bonus for easy preparation (reduces user friction)
    if (recipe.difficulty === 'easy') {
      scoreBreakdown.preparationEase = 15;
      score += 15;
    }

    // Penalty for too many missing items (less practical)
    if (missingCount > 2) {
      score -= (missingCount - 2) * 8;
    }

    scoreBreakdown.totalScore = Math.max(0, score);
    scoreBreakdown.priorityItemsUsed = priorityItemsUsed;
    scoreBreakdown.missingCount = missingCount;

    return scoreBreakdown;
  }

  /**
   * Generate optimal meal plan for 2 days
   * @param {Array} priorityIngredients - Expiring items
   * @param {Array} pantryStock - Available pantry items
   * @returns {Array} Top 4 meals (2 per day) ranked by waste optimization
   */
  generateMealPlan(priorityIngredients, pantryStock) {
    // Score all recipes
    const scoredRecipes = this.recipes.map(recipe => ({
      ...recipe,
      score: this.scoreRecipe(recipe, priorityIngredients, pantryStock)
    }));

    // Sort by total score (highest first)
    const rankedRecipes = scoredRecipes.sort((a, b) => 
      b.score.totalScore - a.score.totalScore
    );

    // Select top 4 recipes for 2-day meal plan
    const selectedMeals = rankedRecipes.slice(0, 4);

    // Calculate shopping list
    const shoppingList = this.calculateShoppingList(
      selectedMeals,
      priorityIngredients,
      pantryStock
    );

    return {
      dayOneMeal: {
        breakfast: selectedMeals[0],
        dinner: selectedMeals[1]
      },
      dayTwoMeal: {
        breakfast: selectedMeals[2],
        dinner: selectedMeals[3]
      },
      totalExpiringSaved: this.calculateTotalExpiringSaved(selectedMeals, priorityIngredients),
      shoppingList: shoppingList,
      summary: {
        mealCount: 4,
        totalExpiringItemsUsed: this.countTotalExpiring(selectedMeals, priorityIngredients),
        missingItemsTotal: this.countTotalMissing(selectedMeals, pantryStock, priorityIngredients),
        wasteReductionScore: this.calculateWasteReductionScore(selectedMeals)
      }
    };
  }

  /**
   * Calculate minimal shopping list (only essential missing items)
   */
  calculateShoppingList(meals, priorityIngredients, pantryStock) {
    const allNeededIngredients = new Set();
    const shoppingNeeded = new Set();

    const normalizedPriority = priorityIngredients.map(i => 
      typeof i === 'string' ? this.normalizeIngredient(i) : this.normalizeIngredient(i.name)
    );
    const normalizedPantry = pantryStock.map(i => 
      typeof i === 'string' ? this.normalizeIngredient(i) : this.normalizeIngredient(i.name)
    );

    // Collect all ingredients needed
    meals.forEach(meal => {
      meal.ingredients.forEach(ingredient => {
        allNeededIngredients.add(this.normalizeIngredient(ingredient.name));
      });
    });

    // Filter to only missing items
    allNeededIngredients.forEach(ingredient => {
      const isPriority = normalizedPriority.some(p => 
        ingredient.includes(p) || p.includes(ingredient)
      );
      const isInPantry = normalizedPantry.some(p => 
        ingredient.includes(p) || p.includes(ingredient)
      );

      if (!isPriority && !isInPantry) {
        shoppingNeeded.add(ingredient);
      }
    });

    return Array.from(shoppingNeeded).map(item => ({
      name: item,
      priority: 'normal'
    }));
  }

  /**
   * Calculate total expiring ingredients saved
   */
  calculateTotalExpiringSaved(meals, priorityIngredients) {
    const saved = new Set();
    const normalizedPriority = priorityIngredients.map(i => 
      typeof i === 'string' ? this.normalizeIngredient(i) : this.normalizeIngredient(i.name)
    );

    meals.forEach(meal => {
      meal.ingredients.forEach(ingredient => {
        const normalized = this.normalizeIngredient(ingredient.name);
        const isPriority = normalizedPriority.some(p => 
          normalized.includes(p) || p.includes(normalized)
        );
        if (isPriority) {
          saved.add(normalized);
        }
      });
    });

    return Array.from(saved);
  }

  /**
   * Count total expiring items used across all meals
   */
  countTotalExpiring(meals, priorityIngredients) {
    let count = 0;
    const normalizedPriority = priorityIngredients.map(i => 
      typeof i === 'string' ? this.normalizeIngredient(i) : this.normalizeIngredient(i.name)
    );

    meals.forEach(meal => {
      meal.ingredients.forEach(ingredient => {
        const normalized = this.normalizeIngredient(ingredient.name);
        const isPriority = normalizedPriority.some(p => 
          normalized.includes(p) || p.includes(normalized)
        );
        if (isPriority) count++;
      });
    });

    return count;
  }

  /**
   * Count total missing items across all meals
   */
  countTotalMissing(meals, pantryStock, priorityIngredients) {
    let count = 0;
    const normalizedPriority = priorityIngredients.map(i => 
      typeof i === 'string' ? this.normalizeIngredient(i) : this.normalizeIngredient(i.name)
    );
    const normalizedPantry = pantryStock.map(i => 
      typeof i === 'string' ? this.normalizeIngredient(i) : this.normalizeIngredient(i.name)
    );

    meals.forEach(meal => {
      meal.ingredients.forEach(ingredient => {
        const normalized = this.normalizeIngredient(ingredient.name);
        const isPriority = normalizedPriority.some(p => 
          normalized.includes(p) || p.includes(normalized)
        );
        const isInPantry = normalizedPantry.some(p => 
          normalized.includes(p) || p.includes(normalized)
        );
        if (!isPriority && !isInPantry) count++;
      });
    });

    return count;
  }

  /**
   * Calculate waste reduction efficiency score (0-100)
   */
  calculateWasteReductionScore(meals) {
    let totalExpiringUsed = 0;
    
    meals.forEach(meal => {
      totalExpiringUsed += meal.score.expiringUsed;
    });

    // Score based on expiring items used (max 4 meals × max expiring per meal)
    return Math.min(100, (totalExpiringUsed / 4) * 25);
  }
}

module.exports = MealPlannerAI;
