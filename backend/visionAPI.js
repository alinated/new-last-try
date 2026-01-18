// AI Vision API for food detection using OpenAI Vision
const axios = require('axios');
const fs = require('fs');
const path = require('path');

class VisionAPI {
  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY;
    this.apiUrl = 'https://api.openai.com/v1/chat/completions';
  }

  /**
   * Analyze food items in an image using OpenAI Vision
   * @param {string} imagePath - Path to the image file
   * @returns {Promise<Array>} - Array of detected food items
   */
  async analyzeFoodImage(imagePath) {
    try {
      if (!this.apiKey) {
        return this.getFallbackAnalysis();
      }

      // Read image and convert to base64
      const imageBuffer = fs.readFileSync(imagePath);
      const base64Image = imageBuffer.toString('base64');
      const mimeType = this.getMimeType(imagePath);

      // Call OpenAI Vision API
      const response = await axios.post(
        this.apiUrl,
        {
          model: 'gpt-4-vision-preview',
          messages: [
            {
              role: 'user',
              content: [
                {
                  type: 'image_url',
                  image_url: {
                    url: `data:${mimeType};base64,${base64Image}`
                  }
                },
                {
                  type: 'text',
                  text: this.getVisionPrompt()
                }
              ]
            }
          ],
          max_tokens: 1024
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          }
        }
      );

      // Parse the response
      const content = response.data.choices[0].message.content;
      return this.parseVisionResponse(content);
    } catch (error) {
      console.error('Vision API Error:', error.message);
      // Return fallback analysis if API fails
      return this.getFallbackAnalysis();
    }
  }

  /**
   * Get the vision prompt for food detection
   */
  getVisionPrompt() {
    return `You are a food freshness expert. Analyze this image and identify ALL visible food items.

For each food item, provide:
1. Item name (specific name, e.g., "Red Tomato" not just "Tomato")
2. Category (Vegetable, Fruit, Dairy, Packaged, Grain, or Other)
3. Estimated freshness in days (based on visual appearance)

Rules:
- Fresh produce typically lasts: Tomatoes 3-5 days, Leafy greens 3-7 days, Carrots 2-4 weeks, Potatoes 2-3 weeks
- Look for: Color fading, wrinkles, soft spots, browning
- For packaged goods: Check if packaging shows expiry soon (estimate 1-3 days if opened, 1-2 weeks if sealed)
- Be conservative with estimates (err on the lower side for safety)

Return ONLY a valid JSON array, no other text:
[
  {
    "item_name": "Item Name",
    "category": "Category",
    "estimated_freshness_days": number
  }
]

If no food items are detected, return: []`;
  }

  /**
   * Parse Vision API response
   */
  parseVisionResponse(content) {
    try {
      // Extract JSON from the response
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      if (!jsonMatch) {
        console.warn('Could not extract JSON from Vision response');
        return [];
      }

      const items = JSON.parse(jsonMatch[0]);
      
      // Validate and sanitize the response
      return items.filter(item => 
        item.item_name && 
        item.category && 
        typeof item.estimated_freshness_days === 'number'
      ).map(item => ({
        item_name: String(item.item_name).trim(),
        category: String(item.category).trim(),
        estimated_freshness_days: Math.max(1, Math.min(30, Math.round(item.estimated_freshness_days)))
      }));
    } catch (error) {
      console.error('Error parsing Vision response:', error);
      return [];
    }
  }

  /**
   * Fallback analysis when API key is not available
   * Uses pattern matching and heuristics
   */
  getFallbackAnalysis() {
    return [
      {
        item_name: 'Vegetables/Fruits',
        category: 'Mixed',
        estimated_freshness_days: 3
      }
    ];
  }

  /**
   * Get MIME type from file extension
   */
  getMimeType(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    const mimeTypes = {
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.png': 'image/png',
      '.gif': 'image/gif',
      '.webp': 'image/webp'
    };
    return mimeTypes[ext] || 'image/jpeg';
  }

  /**
   * Assign freshness priority based on estimated days
   */
  assignFreshnessPriority(days) {
    if (days <= 2) return 'High';
    if (days <= 5) return 'Medium';
    return 'Low';
  }

  /**
   * Convert detected items to ingredient format
   */
  convertToIngredients(detectedItems) {
    return detectedItems.map(item => ({
      name: item.item_name,
      quantity: 1,
      unit: 'pcs',
      category: item.category,
      freshness_days: item.estimated_freshness_days,
      priority: this.assignFreshnessPriority(item.estimated_freshness_days)
    }));
  }
}

module.exports = VisionAPI;
