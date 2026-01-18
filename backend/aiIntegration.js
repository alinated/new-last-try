/**
 * AI Integration Module
 * Handles AI-powered insights for meal recommendations
 */

require('dotenv').config();

class AIIntegration {
  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY;
    this.model = process.env.AI_MODEL || 'gpt-3.5-turbo';
    this.provider = process.env.AI_PROVIDER || 'openai'; // openai, claude, or local
    
    // Initialize OpenAI if available
    if (this.apiKey && this.provider === 'openai') {
      const { OpenAI } = require('openai');
      this.client = new OpenAI({ apiKey: this.apiKey });
    }
  }

  /**
   * Generate AI insights for a meal recommendation
   */
  async generateMealInsight(mealName, ingredients, expiringItems, pantryItems) {
    try {
      if (!this.apiKey) {
        return this.getDefaultInsight(mealName, ingredients, expiringItems);
      }

      const prompt = `
You are a food waste reduction expert. Explain in one compelling sentence why "${mealName}" with ingredients [${ingredients.join(', ')}] is an excellent choice to minimize food waste, especially considering these expiring items: [${expiringItems.join(', ')}]. Be specific and helpful.
      `.trim();

      if (this.provider === 'openai') {
        return await this.callOpenAI(prompt);
      } else if (this.provider === 'claude') {
        return await this.callClaude(prompt);
      }
    } catch (error) {
      console.error('AI Insight Error:', error.message);
      return this.getDefaultInsight(mealName, ingredients, expiringItems);
    }
  }

  /**
   * Generate shopping list recommendations with AI
   */
  async generateShoppingAdvice(shoppingList, budget = null) {
    try {
      if (!this.apiKey) {
        return 'Complete your shopping list with focus on seasonal produce for best value.';
      }

      const budgetText = budget ? ` Keep the total budget under $${budget}.` : '';
      const prompt = `
You are a smart shopping assistant. Provide one concise tip for buying these items efficiently: [${shoppingList.map(item => item.name).join(', ')}].${budgetText} Focus on minimizing waste and cost.
      `.trim();

      if (this.provider === 'openai') {
        return await this.callOpenAI(prompt);
      } else if (this.provider === 'claude') {
        return await this.callClaude(prompt);
      }
    } catch (error) {
      console.error('Shopping Advice Error:', error.message);
      return 'Focus on buying fresh produce that pairs well with your meals.';
    }
  }

  /**
   * Generate nutritional analysis
   */
  async analyzeNutrition(mealName, ingredients) {
    try {
      if (!this.apiKey) {
        return {
          summary: 'Balanced meal with vegetables and protein',
          highlights: ['Good nutritional value', 'Rich in vitamins']
        };
      }

      const prompt = `
Analyze the nutritional value of "${mealName}" made with [${ingredients.join(', ')}]. Provide: 
1. One-line summary
2. Key nutritional highlights (2-3 points)
Return as JSON: { summary: "...", highlights: [...] }
      `.trim();

      const response = await this.callOpenAI(prompt);
      
      try {
        return JSON.parse(response);
      } catch {
        return {
          summary: response,
          highlights: ['Vegetable-based', 'Protein-rich']
        };
      }
    } catch (error) {
      console.error('Nutrition Analysis Error:', error.message);
      return { summary: 'Nutritious meal option', highlights: [] };
    }
  }

  /**
   * Suggest dietary alternatives
   */
  async suggestDietaryAlternatives(mealName, dietaryRestrictions) {
    try {
      if (!this.apiKey) {
        return `${mealName} can be adapted for ${dietaryRestrictions} diets.`;
      }

      const prompt = `
Suggest how to modify "${mealName}" to be suitable for ${dietaryRestrictions}. Keep it brief (1-2 sentences) and practical.
      `.trim();

      if (this.provider === 'openai') {
        return await this.callOpenAI(prompt);
      }
    } catch (error) {
      console.error('Dietary Alternative Error:', error.message);
      return `This meal can be adjusted for ${dietaryRestrictions} preferences.`;
    }
  }

  /**
   * Call OpenAI API
   */
  async callOpenAI(prompt) {
    if (!this.client) {
      throw new Error('OpenAI client not initialized');
    }

    const message = await this.client.messages.create({
      model: this.model,
      max_tokens: 150,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    });

    return message.content[0].text.trim();
  }

  /**
   * Call Claude API (placeholder for future integration)
   */
  async callClaude(prompt) {
    // Implementation for Claude would go here
    return this.getDefaultInsight('meal', [], []);
  }

  /**
   * Get fallback insights when AI is unavailable
   */
  getDefaultInsight(mealName, ingredients, expiringItems) {
    const insights = {
      'Pasta Primavera': 'Perfect for fresh vegetables before they spoil - the simple olive oil base highlights seasonal produce.',
      'Vegetable Curry': 'High-nutrient dish that uses multiple vegetables efficiently, perfect for batch cooking.',
      'Tomato Basil Soup': 'Ideal for ripe tomatoes - transforms abundance into comfort food.',
      'Chickpea Salad': 'Protein-rich and flexible - works with whatever fresh produce needs using first.',
      'Stir-fry': 'Quick cooking preserves nutrients and works with any vegetables on hand.',
      'Shakshuka': 'Economical breakfast that transforms simple ingredients beautifully.',
      'Vegetable Risotto': 'Creamy comfort that uses pantry staples with fresh vegetables.',
      'Black Bean Tacos': 'Budget-friendly with flexible ingredients based on what you have.',
      'Mushroom Risotto': 'Umami-rich and works with fresh or pantry items.',
      'Fried Rice': 'Perfect leftover transformation - highly customizable with available ingredients.'
    };

    const expiringText = expiringItems.length > 0 
      ? ` Uses your ${expiringItems.slice(0, 2).join(' and ')}.`
      : '';

    return insights[mealName] || `Smart choice for your available ingredients.${expiringText}`;
  }
}

module.exports = AIIntegration;
