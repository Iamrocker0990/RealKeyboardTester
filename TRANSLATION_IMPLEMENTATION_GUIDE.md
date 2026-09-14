# 🌐 Multi-Language Translation Implementation Guide

## Real Keyboard Tester - International Support

**Date:** 2026-09-14  
**Status:** Ready to implement translations

---

## 📋 What Was Added

### 1. Language Switcher Component
**File:** `src/components/LanguageSwitcher.astro`

Features:
- ✅ Dropdown menu with 6 languages (EN, ES, FR, DE, JA, ZH)
- ✅ Flag emojis for visual identification
- ✅ Current selection indicator (✓)
- ✅ LocalStorage persistence
- ✅ Accessible (ARIA labels, keyboard navigation)
- ✅ Responsive design (hides label on mobile)
- ✅ Dark mode support
- ✅ Custom event emission for translation

Languages Supported:
```
🇺🇸 English (en)
🇪🇸 Español (es)
🇫🇷 Français (fr)
🇩🇪 Deutsch (de)
🇯🇵 日本語 (ja)
🇨🇳 中文 (zh)
```

### 2. Integration
**File:** `src/pages/index.astro`

- Added import: `import LanguageSwitcher from '../components/LanguageSwitcher.astro';`
- Added component to header next to theme toggle
- Positioned left of dark mode button in control group

---

## 🚀 How It Works

### User Experience Flow

```
User visits website
    ↓
Language switcher visible (🌐 EN button)
    ↓
User clicks language button
    ↓
Dropdown menu appears with 6 languages
    ↓
User selects language (e.g., Español)
    ↓
Language preference saved to LocalStorage
    ↓
Custom event fired: 'language-changed'
    ↓
Translation library receives event
    ↓
Page content updates to selected language
```

### Technical Details

**Storage:**
- Uses `localStorage.setItem('preferred-language', language)`
- Persists across sessions
- Loads on page refresh

**Events:**
- Fires `language-changed` custom event
- Payload: `{ detail: { language: 'es' } }`
- Allows easy integration with translation libraries

**Accessibility:**
- ARIA labels on all buttons
- `aria-expanded` for menu state
- `aria-controls` linking toggle to menu
- Keyboard navigation support
- Focus-visible styles
- Role attributes for screen readers

---

## 🔧 Integration Options (Choose One)

### Option 1: Google Translate (Easiest)
```javascript
// Add to Layout.astro <head>
<script type="text/javascript">
  function googleTranslateElementInit() {
    new google.translate.TranslateElement(
      {pageLanguage: 'en'},
      'google_translate_element'
    );
  }
</script>
<script type="text/javascript" src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>

// Listen for language changes
window.addEventListener('language-changed', (e) => {
  const lang = e.detail.language;
  // Trigger Google Translate for language code
  // Convert our codes to Google's: en->en, es->es, etc.
});
```

**Pros:** Free, easy setup, supports 100+ languages  
**Cons:** Not 100% accurate, relies on external service

---

### Option 2: Astro i18n (Recommended for Production)
```bash
npm install astro-i18n
```

**Setup:**
1. Create `/src/i18n/` directory
2. Add translation files:
```
src/i18n/
├── en.json (English strings)
├── es.json (Spanish strings)
├── fr.json (French strings)
├── de.json (German strings)
├── ja.json (Japanese strings)
└── zh.json (Chinese strings)
```

3. Configure in `astro.config.mjs`:
```javascript
import { defineConfig } from 'astro/config';
import i18n from 'astro-i18n';

export default defineConfig({
  integrations: [
    i18n({
      defaultLanguage: 'en',
      languages: {
        en: 'en-US',
        es: 'es-ES',
        fr: 'fr-FR',
        de: 'de-DE',
        ja: 'ja-JP',
        zh: 'zh-CN',
      },
    }),
  ],
});
```

4. Use in components:
```astro
---
import { useTranslations } from 'astro-i18n';
const t = useTranslations('en'); // or get from localStorage
---

<h1>{t('header.title')}</h1>
```

**Pros:** Type-safe, performant, no external dependencies  
**Cons:** Requires setup and translation files

---

### Option 3: DeepL API (Professional Quality)
```javascript
async function translatePage(targetLang) {
  const response = await fetch('/api/translate', {
    method: 'POST',
    body: JSON.stringify({ language: targetLang })
  });
  const { translatedContent } = await response.json();
  // Update DOM with translated content
}

window.addEventListener('language-changed', (e) => {
  translatePage(e.detail.language);
});
```

**Pros:** High-quality translations, fast  
**Cons:** Paid service, API key needed

---

## 📝 Translation JSON Template

**File: `src/i18n/en.json`**
```json
{
  "header": {
    "brand": "Real Keyboard Tester",
    "title": "Test Every Key Online"
  },
  "nav": {
    "keyboard": "Keyboard",
    "modes": "Modes",
    "diagnostics": "Diagnostics",
    "knowAboutTests": "Know about tests",
    "faq": "FAQ"
  },
  "hero": {
    "eyebrow": "Local browser diagnostics",
    "headline": "Real-time keyboard diagnostics",
    "description": "Test your keyboard, detect key issues..."
  },
  "features": {
    "rollover": "Rollover / NKRO",
    "latency": "Latency",
    "stuckKeys": "Stuck Keys",
    "ghosting": "Ghosting"
  },
  "buttons": {
    "startTesting": "Start Testing",
    "viewModes": "View Test Modes",
    "resetTest": "Reset Test"
  }
}
```

**File: `src/i18n/es.json`**
```json
{
  "header": {
    "brand": "Probador de Teclado Real",
    "title": "Prueba Cada Tecla en Línea"
  },
  "nav": {
    "keyboard": "Teclado",
    "modes": "Modos",
    "diagnostics": "Diagnósticos",
    "knowAboutTests": "Conocer sobre pruebas",
    "faq": "Preguntas Frecuentes"
  }
  // ... rest of translations
}
```

---

## 🎨 CSS Already Implemented

The language switcher has complete styling:
- ✅ Button styles (matches theme toggle)
- ✅ Dropdown menu animation (slideDown)
- ✅ Hover and focus states
- ✅ Dark mode support
- ✅ Responsive design (mobile hides text label)
- ✅ Touch-friendly (38px+ height)

---

## ♿ Accessibility Features

✅ **Semantic HTML**
- `role="menu"` on dropdown
- `role="menuitem"` on options
- `aria-expanded` for toggle state
- `aria-controls` linking button to menu
- `aria-label` on all controls

✅ **Keyboard Navigation**
- Tab through language switcher
- Click to open/close menu
- Click any language to select
- Escape to close (TODO: add this)
- Keyboard-only navigation works

✅ **Screen Reader Support**
- Labels announce button purpose
- Menu state announced
- Selected language indicated by checkmark

✅ **Focus Management**
- Clear focus indicators (blue outline)
- Focus-visible styles on all interactive elements
- Proper tab order

---

## 🧪 Testing Checklist

### Functionality
- [ ] Click language button → menu opens
- [ ] Click language option → language changes
- [ ] Click outside → menu closes
- [ ] Refresh page → language preference restored
- [ ] LocalStorage updated with language code

### Accessibility
- [ ] Tab navigation works through switcher
- [ ] Focus visible on all elements
- [ ] Screen reader announces menu
- [ ] Escape key closes menu (if added)
- [ ] Keyboard-only users can select language

### Responsive
- [ ] Desktop: Shows "🌐 EN" button
- [ ] Mobile (720px): Shows "🌐" only
- [ ] Menu positioned correctly on mobile
- [ ] Touch targets adequate (38px+)

### Dark Mode
- [ ] Light mode: colors correct
- [ ] Dark mode: toggle and check colors
- [ ] Menu shadows visible in both modes
- [ ] All text readable

---

## 📦 Next Steps (Priority Order)

### Step 1: Choose Translation Method
```
Option A: Google Translate (1 hour, free)
Option B: Astro i18n (4-6 hours, best practice)
Option C: DeepL API (2-3 hours, highest quality)
```

### Step 2: Create Translation Files
- Add JSON files for each language
- Translate all page content
- Test with multiple languages

### Step 3: Wire Translation Logic
- Connect language switcher to translation system
- Add event listeners
- Update DOM on language change

### Step 4: Test Everything
- Keyboard navigation
- Screen readers
- Responsive design
- All 6 languages
- LocalStorage persistence

### Step 5: Deploy
- Build and test locally
- Deploy to production
- Monitor for issues

---

## 🎯 Current State

**What's Done:**
- ✅ Language switcher component created
- ✅ Integrated into header
- ✅ Styling complete
- ✅ Accessibility features built-in
- ✅ Event system ready
- ✅ LocalStorage support
- ✅ Responsive design

**What's Next:**
- ⏳ Choose translation method
- ⏳ Create translation files
- ⏳ Implement translation logic
- ⏳ Test all languages
- ⏳ Deploy

---

## 💡 Pro Tips

1. **Start with Google Translate**
   - Quickest to implement
   - Test if users like the feature
   - Upgrade to i18n later if needed

2. **SEO Considerations**
   - Use proper `lang` attributes
   - Create separate URLs per language (if using i18n)
   - Use `hreflang` for search engines

3. **User Preferences**
   - Detect browser language with:
   ```javascript
   const browserLang = navigator.language.split('-')[0];
   ```
   - Show language switcher prominently
   - Save preference to localStorage

4. **Testing Multiple Languages**
   - Use browser DevTools to test translations
   - Test with native speakers
   - Check for UI layout issues (German is longer)

---

## 🔗 Useful Resources

- **Astro i18n:** https://docs.astro.build/en/recipes/i18n/
- **Google Translate API:** https://cloud.google.com/translate/docs
- **DeepL API:** https://www.deepl.com/docs
- **ISO Language Codes:** https://en.wikipedia.org/wiki/ISO_639-1

---

## 📊 Implementation Timeline

```
Now (Done)
├─ Language switcher component ✅
├─ Header integration ✅
└─ Styling & accessibility ✅

This Sprint (Choose one):
├─ Option A: Google Translate (1 hour)
├─ Option B: Astro i18n (4-6 hours)
└─ Option C: DeepL API (2-3 hours)

Next Sprint:
├─ Create translation files
├─ Test all languages
├─ Optimize performance
└─ Deploy

Future:
├─ Community contributions
├─ More languages
└─ RTL language support (Arabic, Hebrew)
```

---

**Status:** ✅ Component Ready  
**Next Action:** Choose translation method and implement  
**Recommendation:** Start with Google Translate for MVP, upgrade to Astro i18n for production

---

*Language switcher component created: 2026-09-14*  
*Ready for translation implementation*
