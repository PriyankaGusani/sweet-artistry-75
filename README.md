# Sweet Artistry - Home Baker Website

A beautiful, modern, and responsive website for home bakers, featuring the #FF8BA7 color scheme and stunning animations.

## 🎨 Features

### Design & Aesthetics
- **Modern Color Scheme**: Primary color #FF8BA7 with complementary browns and creams
- **Responsive Design**: Mobile-first approach with beautiful layouts
- **Typography**: Elegant Playfair Display for headings, clean Poppins for body text
- **Smooth Animations**: CSS animations, hover effects, and scroll-triggered animations

### Functionality
- **WhatsApp Integration**: Floating WhatsApp button for instant customer contact
- **Gallery Filtering**: Interactive gallery with category filters
- **Contact Form**: Professional inquiry form with validation
- **Mobile Navigation**: Hamburger menu with smooth transitions
- **Scroll Animations**: Elements animate as they come into view

### Content Sections
- **Hero Section**: Eye-catching introduction with animated cake illustration
- **About Section**: Company story and key features
- **Services**: Home-made items, customization, corporate orders, Diwali specials
- **Gallery**: Showcase of baked goods with filtering
- **Testimonials**: Customer reviews and feedback
- **Contact**: Multiple contact methods and inquiry form

## 🚀 Getting Started

### Prerequisites
- A modern web browser
- Basic knowledge of HTML/CSS/JavaScript (for customization)
- SASS compiler (for SCSS processing)

### Installation

1. **Clone or Download** the project files
2. **Compile SCSS**: Convert `styles.scss` to `styles.css`
3. **Open** `index.html` in your web browser

### SCSS Compilation

#### Option 1: Using Node.js/SASS
```bash
# Install SASS globally
npm install -g sass

# Compile SCSS to CSS
sass styles.scss styles.css

# Watch for changes
sass --watch styles.scss styles.css
```

#### Option 2: Using VS Code Extension
- Install "Live Sass Compiler" extension
- Right-click on `styles.scss`
- Select "Compile Sass"

#### Option 3: Online Compiler
- Use online SASS compilers like [SassMeister](https://www.sassmeister.com/)
- Copy SCSS code and download compiled CSS

## 🛠️ Customization

### Colors
The main color scheme is defined in SCSS variables:
```scss
$primary-color: #FF8BA7;    // Main pink color
$secondary-color: #8B5A8B;  // Purple accent
$accent-color: #FFD700;     // Gold accent
$text-dark: #2C1810;        // Dark brown text
$bg-light: #FFF8F0;         // Light cream background
```

### Content Updates
- **Business Information**: Update contact details, phone numbers, and addresses
- **WhatsApp Link**: Replace `1234567890` with your actual WhatsApp number
- **Images**: Replace placeholder images with your actual baked goods photos
- **Services**: Modify service descriptions and features
- **Testimonials**: Add real customer reviews

### Logo & Branding
- Replace "Sweet Artistry" with your business name
- Update the color scheme to match your brand
- Add your business logo

## 📱 Responsive Design

The website is fully responsive and includes:
- **Mobile Navigation**: Hamburger menu for small screens
- **Flexible Grids**: Services and gallery adapt to screen size
- **Touch Support**: Swipe gestures for mobile gallery navigation
- **Optimized Images**: Responsive images that scale properly

## 🎭 Animations

### CSS Animations
- **Floating Elements**: Cake layers, cookies, and cupcakes
- **Hover Effects**: Cards lift and scale on hover
- **Scroll Animations**: Elements fade in as they come into view
- **Particle Effects**: Floating particles in hero section

### JavaScript Enhancements
- **Typing Effect**: Hero title types out character by character
- **Smooth Scrolling**: Anchor links scroll smoothly to sections
- **Gallery Filtering**: Dynamic content filtering
- **Form Validation**: Real-time form feedback

## 🔧 Technical Details

### File Structure
```
sweet-artistry/
├── index.html          # Main HTML file
├── styles.scss         # SCSS source file
├── styles.css          # Compiled CSS (after SCSS compilation)
├── script.js           # JavaScript functionality
└── README.md           # This file
```

### Browser Support
- **Modern Browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Mobile Browsers**: iOS Safari, Chrome Mobile, Samsung Internet
- **Fallbacks**: Graceful degradation for older browsers

### Performance Features
- **Optimized Animations**: 60fps animations with throttling
- **Lazy Loading**: Images load as they come into view
- **Smooth Scrolling**: Hardware-accelerated scrolling
- **Touch Optimization**: Mobile-friendly interactions

## 📞 Contact Integration

### WhatsApp Setup
1. Update the WhatsApp number in `index.html`:
   ```html
   <a href="https://wa.me/YOUR_NUMBER" target="_blank">
   ```
2. Replace `YOUR_NUMBER` with your actual WhatsApp number (with country code)

### Contact Form
The contact form includes:
- Name, email, phone fields
- Service selection dropdown
- Message textarea
- Form validation and submission handling

**Note**: The form currently shows a success message. To make it functional:
1. Add backend processing
2. Integrate with email services
3. Connect to CRM systems

## 🎨 Gallery Management

### Adding New Images
1. Add new gallery items to the HTML:
   ```html
   <div class="gallery-item" data-category="cakes">
       <div class="gallery-image">
           <img src="path/to/your/image.jpg" alt="Description">
           <div class="gallery-overlay">
               <h4>Title</h4>
               <p>Description</p>
           </div>
       </div>
   </div>
   ```

2. Update the `data-category` attribute to match existing categories or add new ones

### Categories
- `cakes` - Wedding cakes, birthday cakes
- `cupcakes` - Custom cupcakes, themed cupcakes
- `cookies` - Artisan cookies, decorated cookies
- `diwali` - Festival special items

## 🚀 Deployment

### Local Development
- Use a local server (VS Code Live Server, Python SimpleHTTPServer, etc.)
- Ensure SCSS is compiled to CSS before testing

### Web Hosting
1. Upload all files to your web hosting provider
2. Ensure `styles.css` is compiled from `styles.scss`
3. Update contact information and WhatsApp links
4. Test all functionality on live site

### CDN Integration
The website uses CDN links for:
- Google Fonts (Playfair Display, Poppins)
- Font Awesome icons
- Consider hosting these locally for production

## 🔒 Security Considerations

- **Form Validation**: Client-side validation is implemented
- **XSS Prevention**: Input sanitization recommended for production
- **HTTPS**: Use HTTPS in production for secure data transmission
- **Content Security Policy**: Consider implementing CSP headers

## 📈 SEO Optimization

### Meta Tags
- Update title, description, and keywords
- Add Open Graph tags for social media sharing
- Implement structured data for local business

### Performance
- Optimize images for web
- Minify CSS and JavaScript for production
- Enable browser caching
- Use a CDN for static assets

## 🤝 Contributing

Feel free to customize and improve this website:
1. Fork the project
2. Make your changes
3. Test thoroughly
4. Share improvements

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

For questions or issues:
1. Check the documentation above
2. Review browser console for errors
3. Ensure all files are properly linked
4. Verify SCSS compilation

## 🎉 Features in Action

### Interactive Elements
- **Hover Effects**: Service cards lift and show top border
- **Gallery Filtering**: Click category buttons to filter items
- **Smooth Scrolling**: Navigation links scroll smoothly to sections
- **Mobile Menu**: Responsive hamburger navigation
- **Form Validation**: Real-time feedback on form submission

### Visual Enhancements
- **Floating Animations**: Cake layers and decorative elements
- **Particle Effects**: Subtle floating particles in hero section
- **Scroll Animations**: Elements animate as they enter viewport
- **Color Transitions**: Smooth color changes on interactions

---

**Built with ❤️ for home bakers everywhere**

*Customize this website to showcase your unique baking talents and connect with customers!*
