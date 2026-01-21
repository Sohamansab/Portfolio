# Full Stack Developer Portfolio

A modern, professional portfolio website showcasing full stack development skills including Laravel, CodeIgniter, Shopify, and modern web technologies.

## 🚀 Features

- **Responsive Design** - Works perfectly on all devices (mobile, tablet, desktop)
- **Modern UI/UX** - Clean and professional design with smooth animations
- **Bootstrap 5** - Built with the latest Bootstrap framework
- **jQuery Integration** - Enhanced interactivity and functionality
- **AOS Animations** - Beautiful scroll animations
- **Skills Showcase** - Visual representation of technical skills with progress bars
- **Project Portfolio** - Showcase your best work with project cards
- **Timeline Experience** - Professional work experience timeline
- **Contact Form** - Functional contact form with validation
- **Smooth Scrolling** - Seamless navigation between sections
- **Social Media Links** - Connect with visitors on various platforms

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- Bootstrap 5.3.2
- JavaScript (ES6+)
- jQuery 3.7.1

### Libraries & Frameworks
- Font Awesome 6.5.1 (Icons)
- AOS (Animate On Scroll)
- Google Fonts (Poppins)

### Backend Skills Highlighted
- Laravel
- CodeIgniter
- PHP
- MySQL/SQL
- Shopify

### Tools
- Visual Studio Code
- Git/GitHub

## 📁 Project Structure

```
Portfolio/
│
├── css/
│   └── style.css          # Custom styles
│
├── js/
│   └── script.js          # Custom JavaScript & jQuery
│
├── images/
│   ├── profile.jpg        # Your profile photo
│   ├── project1.jpg       # Project screenshots
│   ├── project2.jpg
│   ├── project3.jpg
│   ├── project4.jpg
│   ├── project5.jpg
│   ├── project6.jpg
│   └── placeholder.txt    # Image requirements
│
├── index.html             # Main HTML file
└── README.md             # This file
```

## 🎨 Customization Guide

### 1. Personal Information
Edit `index.html` and update:
- Your name
- Email address
- Location
- Phone number
- Social media links (GitHub, LinkedIn, Twitter, etc.)

### 2. Profile Photo
- Add your professional photo as `images/profile.jpg`
- Recommended size: 500x500px
- Format: JPG or PNG

### 3. Projects
Update the project cards in the Projects section:
- Add project screenshots to the `images/` folder
- Update project titles, descriptions, and technologies
- Add live demo and GitHub repository links

### 4. Skills
Modify skill levels in the Skills section:
- Update progress percentages in the `data-progress` attribute
- Add or remove skills as needed
- Adjust skill categories (Backend, Frontend, Tools)

### 5. Work Experience
Edit the Experience section timeline:
- Update job titles, companies, and dates
- Modify responsibilities and achievements
- Add or remove timeline items

### 6. Color Scheme
Customize colors in `css/style.css`:
```css
:root {
    --primary-color: #6366f1;    /* Main brand color */
    --secondary-color: #8b5cf6;  /* Secondary color */
    --dark-color: #1e293b;       /* Dark text/backgrounds */
}
```

### 7. Contact Form
To make the contact form functional:
1. Create a backend endpoint (PHP, Laravel, etc.)
2. Update the AJAX call in `js/script.js`
3. Replace the simulated submission with actual API call

Example PHP backend:
```php
// contact.php
<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = $_POST['name'];
    $email = $_POST['email'];
    $subject = $_POST['subject'];
    $message = $_POST['message'];
    
    // Send email or save to database
    // Return JSON response
}
?>
```

## 🚀 Getting Started

### Local Development

1. **Clone or download** this repository
2. **Add your images** to the `images/` folder
3. **Customize** the content in `index.html`
4. **Open** `index.html` in your browser

### Using WAMP Server

Since you're using WAMP:
1. Place the portfolio folder in `c:\wamp64\www\Portfolio`
2. Start WAMP server
3. Access via: `http://localhost/Portfolio/`

### Deployment Options

#### GitHub Pages (Free)
1. Create a GitHub repository
2. Push your code
3. Enable GitHub Pages in repository settings
4. Your site will be live at `https://yourusername.github.io/repository-name/`

#### Netlify (Free)
1. Sign up at [Netlify](https://www.netlify.com/)
2. Drag and drop your portfolio folder
3. Get instant deployment with custom domain support

#### Traditional Hosting
1. Upload files via FTP to your hosting provider
2. Ensure all file paths are correct
3. Test all functionality

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)

## ✨ Features to Add (Optional Enhancements)

- [ ] Dark mode toggle
- [ ] Blog section
- [ ] Testimonials slider
- [ ] Certificate/Awards section
- [ ] Download CV functionality
- [ ] Multi-language support
- [ ] Loading preloader
- [ ] Particle.js background effect
- [ ] Live chat integration
- [ ] Google Analytics integration

## 📝 SEO Optimization

The portfolio includes:
- Semantic HTML5 markup
- Meta descriptions
- Optimized images (add alt tags)
- Fast loading times
- Mobile-responsive design

To improve SEO further:
1. Add more meta tags (Open Graph, Twitter Cards)
2. Create a sitemap.xml
3. Add robots.txt
4. Optimize image sizes
5. Add schema markup

## 🤝 Contributing

Feel free to fork this project and customize it for your own use!

## 📄 License

This project is open source and available for personal and commercial use.

## 📧 Contact

If you have any questions or suggestions, feel free to reach out!

---

**Built with ❤️ using HTML, CSS, Bootstrap, JavaScript & jQuery**

### Quick Tips:
- Keep your portfolio updated with latest projects
- Use high-quality images and screenshots
- Write clear, concise project descriptions
- Highlight your best work
- Keep the design clean and professional
- Test on multiple devices and browsers
- Update your skills as you learn new technologies

Good luck with your portfolio! 🚀

