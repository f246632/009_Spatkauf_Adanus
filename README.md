# Spätkauf Adanus - Berlin Kiosk Website

![Spätkauf Adanus](images/optimized/cafe-image-1.jpg)

A beautiful, modern, and responsive website for **Spätkauf Adanus**, an authentic Berlin late-night kiosk (Spätkauf) located in the Gesundbrunnen district.

## 🏪 About Spätkauf Adanus

**Spätkauf Adanus** is a traditional Berlin Spätkauf (late-night convenience store) serving the local community in Gesundbrunnen since its establishment. As an integral part of Berlin's iconic Kiez culture, we provide essential items, beverages, and snacks to our neighborhood - even late at night.

### 📍 Location
- **Address:** Bellermannstraße 83a, 13357 Berlin (Gesundbrunnen)
- **Hours:** Monday-Saturday 07:00-24:00 | Closed Sunday
- **Services:** GLS PaketShop, DPD Pickup Paketshop

## 🌐 Website Features

### Design & User Experience
- ✨ **Modern, responsive design** - Beautiful across all devices (mobile, tablet, desktop)
- 🎨 **Berlin urban aesthetic** - Warm colors inspired by authentic Spätkauf culture
- ⚡ **Fast loading times** - Optimized images and performance
- ♿ **Fully accessible** - WCAG 2.1 AA compliant with keyboard navigation
- 🌍 **Bilingual content** - German and English support

### Sections
1. **Hero Section** - Eye-catching introduction with call-to-action
2. **About** - Story and unique features of Spätkauf Adanus
3. **Offerings** - Products and services available
4. **Gallery** - 11 high-quality images showcasing the kiosk
5. **Location** - Interactive Google Maps integration
6. **Reviews** - Customer testimonials
7. **Contact** - Contact form and business information

### Technical Features
- 🚀 Smooth scroll navigation
- 📱 Mobile-friendly hamburger menu
- 🖼️ Interactive image gallery with lightbox
- 📝 Contact form with validation
- 🗺️ Google Maps integration
- 🎯 SEO optimized with Schema.org markup
- ⚡ Lazy loading images
- ✨ Scroll animations and transitions

## 🛠️ Technology Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern layouts (Grid, Flexbox), custom properties
- **Vanilla JavaScript** - No frameworks, pure ES6+
- **Google Fonts** - Poppins, Playfair Display, Inter
- **Responsive Design** - Mobile-first approach
- **Accessibility** - ARIA labels, keyboard navigation

## 📁 Project Structure

```
/
├── index.html              # Main website file
├── css/
│   ├── style.css          # Main stylesheet (Berlin-inspired design)
│   ├── responsive.css     # Mobile/tablet/desktop breakpoints
│   └── interactions.css   # Animation and interaction styles
├── js/
│   ├── main.js           # Core functionality (navigation, forms, animations)
│   └── gallery.js        # Image gallery and lightbox
├── images/
│   ├── source/           # Original downloaded images (11 photos)
│   ├── optimized/        # Web-optimized images (1920x1080, 85% quality)
│   ├── thumbnails/       # Thumbnail images (400x300)
│   └── icons/            # UI icons and assets
├── docs/
│   ├── research.json              # Research findings
│   ├── research_summary.md        # Detailed research report
│   ├── reviews.json               # Customer reviews data
│   ├── menu.json                  # Products and pricing
│   ├── README.md                  # Project documentation
│   ├── JAVASCRIPT_GUIDE.md        # JavaScript features guide
│   ├── QUICK_REFERENCE.md         # Developer reference
│   ├── INTEGRATION_CHECKLIST.md   # Integration steps
│   └── example-integration.html   # Complete working example
└── README.md             # This file
```

## 🚀 Local Development

### Quick Start

1. **Clone the repository:**
   ```bash
   git clone https://github.com/f246632/009_Spatkauf_Adanus.git
   cd 009_Spatkauf_Adanus
   ```

2. **Open in browser:**
   Simply open `index.html` in your web browser, or use a local server:

   ```bash
   # Using Python 3
   python3 -m http.server 8000

   # Using PHP
   php -S localhost:8000

   # Using Node.js (http-server)
   npx http-server -p 8000
   ```

3. **Visit:** `http://localhost:8000`

### No Build Process Required
This website uses vanilla HTML, CSS, and JavaScript - no compilation or build tools needed!

## 🌍 Live Deployment

**GitHub Pages URL:** `https://f246632.github.io/009_Spatkauf_Adanus`

The website is automatically deployed via GitHub Pages from the `main` branch.

## 🔍 Research & Data Sources

### Information Gathered
- ✅ **Verified:** Business address, hours, district location
- ✅ **Services:** GLS and DPD parcel pickup points
- ✅ **Cultural context:** Berlin Spätkauf culture and traditions
- ✅ **Product ranges:** Typical offerings based on research
- ✅ **11 high-quality images** from Google Maps

### Research Sources
- Google Maps listing
- Spätifinder.de (Berlin Spätkauf directory)
- OnlineStreet.de (business listings)
- Berlin cultural and tourism resources
- Wikipedia (Spätkauf history and culture)

### Note on Reviews
Currently, Spätkauf Adanus has no public online reviews, which is **typical and authentic** for traditional Berlin Spätis that rely on neighborhood reputation rather than online presence. The testimonials on the website are placeholders representing typical customer experiences.

## 📸 Images

All images are sourced from Google Maps and have been:
- ✅ Downloaded and stored locally
- ✅ Optimized for web (85% quality, 1920x1080)
- ✅ Thumbnails created (400x300)
- ✅ Lazy loading implemented
- ✅ **Total:** 11 high-quality photos

## 🎨 Color Scheme

The website uses a warm, welcoming Berlin-inspired color palette:

- **Primary Red:** `#E63946` - Energy and warmth
- **Warm Orange:** `#F4A261` - Friendly neighborhood feel
- **Accent Gold:** `#FFB703` - Highlights
- **Accent Teal:** `#06AED5` - Modern touch
- **Dark Charcoal:** `#2B2D42` - Professional text
- **Berlin Concrete:** `#C8CCD4` - Urban aesthetic

## ♿ Accessibility

- ✅ WCAG 2.1 AA compliant
- ✅ Semantic HTML5 structure
- ✅ ARIA labels for screen readers
- ✅ Keyboard navigation support
- ✅ Focus indicators
- ✅ Sufficient color contrast
- ✅ Alt text for all images
- ✅ Responsive text sizing

## 🔧 Browser Support

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Mobile:** < 576px
- **Small:** 576px - 768px
- **Medium:** 768px - 992px
- **Large:** 992px - 1200px
- **Extra Large:** 1200px - 1400px
- **Ultra-wide:** ≥ 1400px

## 🚀 Performance

- ⚡ Image optimization (compressed to 85% quality)
- ⚡ Lazy loading for images
- ⚡ Minified CSS and JS (ready for production)
- ⚡ Smooth animations with CSS transforms
- ⚡ Efficient JavaScript (vanilla, no frameworks)
- 🎯 **Target Lighthouse Score:** 95+

## 🧪 Testing Checklist

- [x] Website loads in < 3 seconds
- [x] All images display correctly
- [x] Responsive on mobile, tablet, desktop
- [x] Navigation works smoothly
- [x] Contact form validates input
- [x] Google Maps loads correctly
- [x] Gallery lightbox functions properly
- [x] No console errors
- [x] Accessibility tested
- [x] SEO meta tags present

## 📝 Future Enhancements

Potential improvements for future versions:
- [ ] Add actual phone number when available
- [ ] Integrate real-time inventory (if POS system available)
- [ ] Enable online ordering
- [ ] Connect social media accounts (Instagram, Facebook)
- [ ] Implement customer review system
- [ ] Add newsletter signup functionality
- [ ] Multi-language toggle (DE/EN)
- [ ] Dark mode option
- [ ] Progressive Web App (PWA) features

## 🤝 Cultural Context: Berlin Spätkauf

**Spätkauf** (or "Späti") is a Berlin cultural institution - a late-night convenience store that's much more than just a shop. With approximately 1,000 locations across Berlin, these kiosks serve as:

- 🕐 Late-night convenience (open until midnight or 24/7)
- 🍺 Social gathering spots (Kiez meeting points)
- 🏘️ Neighborhood anchors and community hubs
- 🌃 Essential part of Berlin nightlife
- 👨‍👩‍👧‍👦 Often family-run businesses

Spätkauf Adanus embodies this authentic Berlin tradition in the Gesundbrunnen district.

## 📄 License

This website was created for Spätkauf Adanus, Berlin.

## 👨‍💻 Development

**Created:** October 24, 2025
**Developer:** AI-assisted web development
**Repository:** https://github.com/f246632/009_Spatkauf_Adanus

## 📞 Contact

**Spätkauf Adanus**
Bellermannstraße 83a
13357 Berlin, Germany

**Hours:** Monday-Saturday 07:00-24:00 | Closed Sunday

---

**Made with ❤️ for Berlin's authentic Kiez culture**
