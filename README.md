# 📝 Auto Form Filler

A cross-browser extension that automatically detects and fills form fields with realistic dummy data. Perfect for testing web forms during development.

## ✨ Features

- **Auto-detection** - Intelligently identifies form fields by name, ID, placeholder, label, and type
- **Smart dummy data** - Generates realistic data for 25+ field types
- **Cross-browser** - Works on Chrome, Firefox, Edge, Brave, and other Chromium browsers
- **Framework compatible** - Triggers proper events for React, Vue, Angular, etc.
- **Privacy focused** - All data generated locally, no external requests

## 🎯 Supported Field Types

| Category | Fields |
|----------|--------|
| **Personal** | First name, Last name, Full name, Age |
| **Contact** | Email, Phone, Mobile |
| **Address** | Street, City, State, ZIP, Country |
| **Account** | Username, Password |
| **Dates** | Birth date, Birth year/month/day |
| **Company** | Company name, Job title |
| **Financial** | Credit card, CVV, Expiry |
| **Other** | Website, SSN, Comments/Messages |

## 📦 Installation

### Chrome / Edge / Brave (Manifest V3)

1. Rename `manifest_v3.json` to `manifest.json` (replacing the existing one)
2. Open your browser and go to:
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
   - Brave: `brave://extensions/`
3. Enable **Developer mode** (toggle in top right)
4. Click **Load unpacked**
5. Select the `form-filler-extension` folder

### Firefox (Manifest V2)

1. Keep the default `manifest.json` (already V2 compatible)
2. Open Firefox and go to `about:debugging#/runtime/this-firefox`
3. Click **Load Temporary Add-on**
4. Select the `manifest.json` file from the extension folder

> Note: For permanent Firefox installation, you'll need to sign the extension through [Firefox Add-ons](https://addons.mozilla.org/developers/)

## 🚀 Usage

1. Navigate to any webpage with a form
2. Click the extension icon in your toolbar
3. Click **"Fill All Forms"**
4. Watch the magic happen! ✨

### Console Usage (Advanced)

You can also fill forms directly from the browser console:

```javascript
// Fill all forms on the page
window.autoFormFiller.fill()

// Access the dummy data generator
window.autoFormFiller.DummyData.email()    // Random email
window.autoFormFiller.DummyData.fullName() // Random full name
window.autoFormFiller.DummyData.phone()    // Random phone
```

## 📁 Project Structure

```
form-filler-extension/
├── manifest.json      # Extension manifest (V2 - Firefox compatible)
├── manifest_v3.json   # Chrome/Edge manifest (V3)
├── content.js         # Core field detection & filling logic
├── popup.html         # Extension popup UI
├── popup.js           # Popup interaction logic
├── styles.css         # Popup styling
├── icons/
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── README.md
```

## 🔧 Customization

### Adding Custom Field Patterns

Edit `content.js` and add patterns to the `fieldPatterns` object:

```javascript
myCustomField: {
  patterns: ['my.?field', 'custom.?input'],
  generator: () => 'My custom value'
}
```

### Modifying Dummy Data

The `DummyData` object in `content.js` contains all data generators. You can:
- Add new names to `firstNames` / `lastNames` arrays
- Create new generator functions
- Modify existing data patterns

## ⚠️ Limitations

- Cannot fill forms on browser internal pages (chrome://, edge://, about:)
- File upload fields are skipped
- CAPTCHA fields cannot be filled
- Some heavily obfuscated forms may not be detected

## 🤝 Contributing

Feel free to:
- Add support for more field types
- Improve field detection patterns
- Add localized data (other countries/languages)
- Report bugs and suggest features

## 📄 License

MIT License - feel free to use, modify, and distribute.

---

Made with ❤️ for developers who are tired of typing "test@test.com" over and over again.
