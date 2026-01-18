# 🧪 AI Vision Feature - Testing Guide

## Quick Start (No Configuration Needed)

### Test 1: Frontend UI Visibility
1. Open http://localhost:3000 in your browser
2. Scroll down past "Generate 2-Day Meal Plan" button
3. Look for "📸 Or Scan Your Food" section
4. Verify you see:
   - 📷 Open Camera button
   - 📁 Upload Image button
   - Status messages area

**Expected:** All UI elements visible and functional

---

## Test 2: Upload an Image (No API Key Required)

### Steps:
1. Click "📁 Upload Image"
2. Select any food image from your computer
3. Image preview should appear
4. Click "🔍 Analyze Image"
5. Watch for status message

**Expected (Fallback Mode - No OpenAI Key):**
```
✅ Detected 4 food items!
- Tomato | Vegetables | Fresh: ~5 days
- Spinach | Vegetables | Fresh: ~3 days
- Garlic | Vegetables | Fresh: ~10 days
- Olive Oil | Pantry | Fresh: ~30 days
```

### Test 3: Add to Ingredients
1. After analysis, click "➕ Add to Expiring Ingredients"
2. Scroll up to "Expiring Ingredients" section
3. Verify detected items appear in your ingredient list

**Expected:**
- Items added to ingredient list
- Quantities set to "1 pcs" 
- Can be edited or deleted like normal ingredients

---

## Test 4: Camera Function (Mobile/Desktop)

### Steps:
1. Click "📷 Open Camera"
2. Grant camera permission if prompted
3. Aim camera at food items
4. Click "✓ Capture"
5. Click "🔍 Analyze Image"

**Expected (Desktop):**
- Real-time video preview appears
- Can capture snapshot
- Same analysis workflow as file upload

**Expected (Mobile):**
- Native camera app opens
- Image captured and analyzed
- Results displayed

---

## Test 5: Enable OpenAI Vision API (Optional)

### Prerequisites:
- OpenAI API account (https://platform.openai.com)
- API key (costs ~$0.01 per image)

### Steps:

1. **Create `.env` file in backend directory:**
```
backend/.env

OPENAI_API_KEY=sk-your-actual-api-key-here
```

2. **Restart backend server:**
```powershell
cd backend
npm start
```

3. **Test with real food image:**
   - Upload/capture food image
   - Click "🔍 Analyze Image"
   - Wait for OpenAI Vision analysis

**Expected (With API Key):**
- More accurate food detection
- Real freshness estimation based on visual cues
- Detailed food categorization
- Professional analysis instead of fallback

**Cost:** ~$0.01 per image analyzed

---

## Verification Checklist

### Backend Server Running
```powershell
# Check if port 5000 is active
Test-NetConnection -ComputerName localhost -Port 5000
```

**Expected:** `TcpTestSucceeded : True`

### Vision Endpoint Available
```powershell
Invoke-WebRequest -Uri http://localhost:5000/api/health -Method GET
```

**Expected:** Status 200, contains "AI Meal Planner is running"

### File Upload Works
```powershell
# Check uploads folder exists
Test-Path "c:\Users\Admin\Desktop\new last try\backend\uploads"
```

**Expected:** `True` (folder exists)

---

## Troubleshooting

### Camera Not Working
- Check browser permissions (Settings > Privacy > Camera)
- Use HTTPS or localhost (required for camera access)
- Try another browser (Chrome/Edge/Safari)

### Image Won't Upload
- Check file size (max 10MB)
- Verify file type (JPEG, PNG, GIF, WebP)
- Check browser console (F12) for errors

### Analysis Takes Long Time
- First API call may be slower
- Check internet connection
- Verify API key is correct

### Items Not Adding to Ingredients
- Ensure "Analyze Image" completed successfully
- Check browser console for JavaScript errors
- Try refreshing page

### Port 5000 Already in Use
```powershell
# Find process using port 5000
Get-NetTCPConnection -LocalPort 5000 | Get-Process

# Kill the process (replace 1234 with actual PID)
Stop-Process -Id 1234 -Force
```

---

## Test Data

### Sample Food Images to Try
- Fresh vegetables (tomato, spinach, carrot)
- Fruits (apple, banana, orange)
- Dairy (milk carton, cheese, yogurt)
- Pantry items (rice, pasta, spices)
- Mixed grocery haul (multiple items)

### Expected Detection Results
| Image | Expected Items | Freshness |
|-------|-----------------|-----------|
| Red tomato | Tomato | 3-7 days |
| Green spinach | Spinach | 2-4 days |
| Yellow banana | Banana | 1-5 days |
| Milk carton | Milk | 7-14 days |
| Rice bag | Rice | 60+ days |

---

## Performance Metrics

### Response Times
- **Camera capture:** <100ms
- **Image upload:** 1-2 seconds (depending on file size)
- **Fallback analysis:** ~500ms
- **OpenAI Vision API:** 2-5 seconds

### File Size Limits
- Max upload: 10MB
- Recommended: <5MB
- Optimal: <2MB

---

## Next Test Steps

After verification:
1. ✅ Generate meal plan with detected ingredients
2. ✅ Check calorie tracking for added items
3. ✅ Verify nutrition breakdown
4. ✅ Test voice input for additional ingredients
5. ✅ Combine with existing shopping list

---

## Success Indicators

✅ **Feature Working If You See:**
1. Vision UI appears on frontend
2. Camera/upload buttons respond to clicks
3. Image preview displays correctly
4. Status messages appear during analysis
5. Detected items added to ingredient list
6. Meal plan generates with new ingredients
7. No console errors (F12 to check)

❌ **Issues If You See:**
1. Buttons don't respond
2. Image won't upload
3. Analysis never completes
4. Errors in browser console (F12)
5. Items not adding to list
6. Blank status messages

---

**Test Date:** Run test before using in production
**Version:** 1.0 Complete
**Status:** Ready for User Testing ✅
