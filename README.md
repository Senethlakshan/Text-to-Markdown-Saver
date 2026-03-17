# 📝 Text to Markdown Saver

**Simple Chrome Extension: Select text → Right-click → Download as .md file**

---

## ✅ v1.2 

The right-click context menu now works properly! 

---

## 🚀 Install

```
1. Open Chrome → chrome://extensions/
2. Enable "Developer mode" (toggle top-right)
3. Click "Load unpacked"
4. Select this folder: text-to-markdown-extension
5. Done! ✅
```

**Important:** After loading, **refresh any open pages** where you want to use it.

---

## 📖 How to Use

### Method 1: Right-Click (Super Fast!) ⚡
```
1. Select ANY text on webpage
2. Right-click
3. Choose "📝 Save as Markdown"
4. .md file downloads automatically!
```

### Method 2: Custom Title
```
1. Select text
2. Right-click
3. Choose "📝 Save as Markdown (custom title)"
4. Enter your filename
5. Downloads!
```

### Method 3: Manual Paste
```
1. Click extension icon in toolbar
2. Paste your text
3. Add title (optional)
4. Click "Save as Markdown"
```

---

## 🔧 What Was Fixed

| Issue | Solution |
|-------|----------|
| Right-click not working | Fixed: Uses `chrome.scripting.executeScript` to get selection |
| No notification | Added: Toast shows "✅ Saved as Markdown!" |
| Downloads permission | Added: Required for file downloads |

---

## 📄 Output Example

**Selected Text:**
```
Introduction to Machine Learning

Machine learning is a subset of artificial intelligence...

Key Points:
1. Supervised learning
2. Unsupervised learning
3. Reinforcement learning
```

**Downloaded .md File:**
```markdown
# Introduction to Machine Learning

> Saved: 2024-03-17 at 10:30 AM

---

## Introduction to Machine Learning

Machine learning is a subset of artificial intelligence...

## Key Points

- Supervised learning
- Unsupervised learning
- Reinforcement learning
```

---

## ✨ Features

- ✅ **One-Click Save** - Select → Right-click → Done!
- ✅ **Auto Formatting** - Lists, headings, paragraphs
- ✅ **Timestamp** - Date & time added automatically
- ✅ **Custom Title** - Choose your filename
- ✅ **Works on PDFs** - Select text in PDF viewers
- ✅ **Privacy** - 100% local, no data sent anywhere
- ✅ **Notification** - Toast confirms save

---

## 🎓 Perfect For

- Research papers
- Online documentation  
- PDF text extraction
- Note-taking
- Content collection
- Study materials

---

## 📁 Files

```
text-to-markdown-extension/
├── manifest.json      # Extension config (v1.2)
├── background.js      # Context menu + download (FIXED!)
├── popup.html         # Extension popup UI
├── popup.js           # Popup functionality
├── icons/             # App icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md          # This file
```

---

## ❓ Troubleshooting

### Right-click menu not showing?
1. Make sure extension is **enabled** in chrome://extensions/
2. **Refresh the page** you're on
3. Try selecting text again

### File not downloading?
1. Check Chrome's download settings
2. Look in your Downloads folder
3. Try the popup method instead

### Context menu still not working?
1. Remove the extension
2. Re-add it via "Load unpacked"
3. Restart Chrome

---

Made with ❤️ for researchers and note-takers

**Select → Right-click → Download! Done!** 🚀
