# Bytes Software Services - AI Brand Reference

> **Purpose:** This file is designed to be easily referenced by AI systems when building scopes, demos, prototypes, and any Bytes-branded outputs.

---

## QUICK COPY - PRIMARY VALUES

```
Primary Colour:    #01B4E1 (Bytes Electric Blue)
Secondary Colour:  #086384 (Teal)
Text Colour:       #242D35 (Dark Grey)
Background:        #FFFFFF or #ECEFF1
Font:              Inter (fallback: Arial)
```

---

## COLOURS

### Use These Hex Codes

| Purpose | Hex | Name |
|---------|-----|------|
| Primary/Accent | `#01B4E1` | Bytes Electric Blue |
| Secondary/Links | `#086384` | Teal |
| Headings/Text | `#242D35` | Dark Grey 1 |
| Muted Text | `#8395A7` | Mid Grey |
| Borders | `#B9C3CC` | Light Grey 1 |
| Light Background | `#ECEFF1` | Lightest Grey |
| Dark Background | `#1B1C27` | Dark Blue 1 |
| Dark Background Alt | `#232337` | Dark Blue 2 |
| Icon/Element Grey | `#50677B` | Bytes Cool Grey |
| Highlight/Glow | `#64FFFC` | Light Cyan |

### Full Palette (Copy-Paste Ready)

```json
{
  "colors": {
    "primary": "#01B4E1",
    "secondary": "#086384",
    "text": "#242D35",
    "textMuted": "#8395A7",
    "background": "#FFFFFF",
    "backgroundAlt": "#ECEFF1",
    "border": "#B9C3CC",
    "darkBg": "#1B1C27",
    "darkBgAlt": "#232337",
    "coolGrey": "#50677B",
    "cyan": "#64FFFC",
    "midGrey": "#8395A7",
    "lightGrey1": "#B9C3CC",
    "lightGrey2": "#D2D8DE"
  }
}
```

---

## TYPOGRAPHY

### Font Stack

```css
font-family: 'Inter', Arial, sans-serif;
```

### Import (HTML)

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@100;300;400;600;700&display=swap" rel="stylesheet">
```

### Import (CSS)

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@100;300;400;600;700&display=swap');
```

### Weights

| Weight | CSS Value | Use For |
|--------|-----------|---------|
| Thin | 100 | Large decorative text |
| Light | 300 | Subheadings, captions |
| Regular | 400 | Body text |
| Semi Bold | 600 | Buttons, emphasis |
| Bold | 700 | Headlines |

---

## CSS VARIABLES (Copy Full Block)

```css
:root {
  /* Bytes Brand Colours */
  --bytes-primary: #01B4E1;
  --bytes-secondary: #086384;
  --bytes-text: #242D35;
  --bytes-text-muted: #8395A7;
  --bytes-background: #FFFFFF;
  --bytes-background-alt: #ECEFF1;
  --bytes-border: #B9C3CC;
  --bytes-dark-bg: #1B1C27;
  --bytes-dark-bg-alt: #232337;
  --bytes-cool-grey: #50677B;
  --bytes-cyan: #64FFFC;
  --bytes-teal: #086384;
  --bytes-mid-grey: #8395A7;
  --bytes-light-grey-1: #B9C3CC;
  --bytes-light-grey-2: #D2D8DE;
  --bytes-lightest-grey: #ECEFF1;
  
  /* Typography */
  --bytes-font: 'Inter', Arial, sans-serif;
  --bytes-font-fallback: Arial, sans-serif;
  
  /* Spacing */
  --bytes-radius: 4px;
  --bytes-radius-lg: 8px;
}
```

---

## TAILWIND CONFIG (Copy Full Block)

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        bytes: {
          primary: '#01B4E1',
          secondary: '#086384',
          teal: '#086384',
          cyan: '#64FFFC',
          'dark-1': '#1B1C27',
          'dark-2': '#232337',
          'grey-dark-1': '#242D35',
          'grey-dark-2': '#313E4A',
          'grey-cool': '#50677B',
          'grey-mid': '#8395A7',
          'grey-light-1': '#B9C3CC',
          'grey-light-2': '#D2D8DE',
          'grey-lightest': '#ECEFF1',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Arial', 'sans-serif'],
      },
      borderRadius: {
        'bytes': '4px',
      }
    }
  }
}
```

---

## SCSS VARIABLES (Copy Full Block)

```scss
// Bytes Brand - SCSS Variables

// Primary
$bytes-primary: #01B4E1;
$bytes-secondary: #086384;

// Blues
$bytes-dark-1: #1B1C27;
$bytes-dark-2: #232337;
$bytes-teal: #086384;
$bytes-cyan: #64FFFC;

// Greys
$bytes-grey-dark-1: #242D35;
$bytes-grey-dark-2: #313E4A;
$bytes-grey-cool: #50677B;
$bytes-grey-mid: #8395A7;
$bytes-grey-light-1: #B9C3CC;
$bytes-grey-light-2: #D2D8DE;
$bytes-grey-lightest: #ECEFF1;

// Semantic
$bytes-text: $bytes-grey-dark-1;
$bytes-text-muted: $bytes-grey-mid;
$bytes-background: #FFFFFF;
$bytes-background-alt: $bytes-grey-lightest;
$bytes-border: $bytes-grey-light-1;

// Typography
$bytes-font: 'Inter', Arial, sans-serif;
```

---

## REACT/JS THEME OBJECT (Copy Full Block)

```javascript
const bytesTheme = {
  colors: {
    primary: '#01B4E1',
    secondary: '#086384',
    teal: '#086384',
    cyan: '#64FFFC',
    dark: {
      1: '#1B1C27',
      2: '#232337',
    },
    grey: {
      dark1: '#242D35',
      dark2: '#313E4A',
      cool: '#50677B',
      mid: '#8395A7',
      light1: '#B9C3CC',
      light2: '#D2D8DE',
      lightest: '#ECEFF1',
    },
    text: {
      primary: '#242D35',
      muted: '#8395A7',
      inverse: '#FFFFFF',
    },
    background: {
      primary: '#FFFFFF',
      secondary: '#ECEFF1',
      dark: '#1B1C27',
    },
    border: '#B9C3CC',
  },
  fonts: {
    primary: "'Inter', Arial, sans-serif",
    fallback: "Arial, sans-serif",
  },
  fontWeights: {
    thin: 100,
    light: 300,
    regular: 400,
    semiBold: 600,
    bold: 700,
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '12px',
    full: '9999px',
  },
};

export default bytesTheme;
```

---

## SVG LOGO CODE

### Bytes Icon (Roundel Only)

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50" width="50" height="50">
  <path d="M5 40 C5 12, 20 2, 45 5 C32 14, 27 26, 30 42 C20 32, 12 35, 5 40 Z" fill="#01B4E1"/>
  <path d="M14 45 C30 38, 40 34, 47 45 C38 42, 24 43, 14 45 Z" fill="#50677B"/>
</svg>
```

### Bytes Dash Element

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 25" width="50" height="25">
  <rect x="0" y="0" width="50" height="25" rx="5" ry="5" fill="#01B4E1"/>
</svg>
```

---

## COMPONENT EXAMPLES

### Button (HTML/CSS)

```html
<button class="bytes-btn">Get Started</button>

<style>
.bytes-btn {
  background-color: #01B4E1;
  color: #FFFFFF;
  font-family: 'Inter', Arial, sans-serif;
  font-weight: 600;
  padding: 12px 24px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}
.bytes-btn:hover {
  background-color: #086384;
}
</style>
```

### Card (HTML/CSS)

```html
<div class="bytes-card">
  <h3>Card Title</h3>
  <p>Card content goes here.</p>
</div>

<style>
.bytes-card {
  background: #FFFFFF;
  border: 1px solid #B9C3CC;
  border-radius: 8px;
  padding: 24px;
  font-family: 'Inter', Arial, sans-serif;
}
.bytes-card h3 {
  color: #242D35;
  font-weight: 700;
  margin-bottom: 8px;
}
.bytes-card p {
  color: #8395A7;
  font-weight: 400;
}
</style>
```

### React Button Component

```jsx
const BytesButton = ({ children, variant = 'primary', ...props }) => {
  const styles = {
    primary: {
      backgroundColor: '#01B4E1',
      color: '#FFFFFF',
    },
    secondary: {
      backgroundColor: '#086384',
      color: '#FFFFFF',
    },
    outline: {
      backgroundColor: 'transparent',
      color: '#01B4E1',
      border: '2px solid #01B4E1',
    },
  };

  return (
    <button
      style={{
        ...styles[variant],
        fontFamily: "'Inter', Arial, sans-serif",
        fontWeight: 600,
        padding: '12px 24px',
        borderRadius: '4px',
        border: 'none',
        cursor: 'pointer',
      }}
      {...props}
    >
      {children}
    </button>
  );
};
```

---

## BRAND RULES (MUST FOLLOW)

### Logo

- ✅ Use in colour or white (reversed)
- ❌ NO taglines with logo
- ❌ NO colour changes without Marketing approval
- ❌ NO stretching or distortion

### Spacing

- Logo edge spacing = 1x roundel width
- Image below logo = 1x dash height gap minimum

### Imagery

- Use ONE lightwave image per page (not multiple)
- People imagery: collaborative, professional, dynamic, confident, relaxed

### Roundel Element

- Must be SUBTLE when used as background
- Can be line or solid style
- Can be reversed on dark backgrounds

---

## AI PROMPT SNIPPET

Use this when prompting AI to build Bytes-branded content:

```
Use Bytes Software Services brand guidelines:
- Primary colour: #01B4E1 (Electric Blue)
- Secondary colour: #086384 (Teal)  
- Text colour: #242D35
- Muted text: #8395A7
- Background: #FFFFFF or #ECEFF1
- Font: Inter (Google Fonts) with Arial fallback
- Style: Professional, modern, clean, tech-focused
- Border radius: 4-8px
- Buttons: Primary blue with white text, semi-bold weight
```

---

## FILE CHECKLIST

When building a Bytes project, ensure you have:

- [ ] Inter font loaded (Google Fonts or local)
- [ ] CSS variables or theme object configured
- [ ] Primary colour `#01B4E1` used for CTAs and accents
- [ ] Text using `#242D35` on light backgrounds
- [ ] Consistent border radius (4-8px)
- [ ] Logo with correct spacing if used

---

## CONTACT FOR ASSETS

**Emily Barton** | Head of Marketing  
📧 Emily.Barton@bytes.co.uk  
📞 +44 1372 418649

Request official: logos, icons, imagery, templates

---

*Bytes Software Services | Brand Reference v4 | June 2024*
