# Topic Quest AI - AI-Powered Topic Discovery Platform

A modern, responsive web application for discovering trending topics using artificial intelligence. Built with HTML, CSS, JavaScript, Bootstrap, and Vue.js.

## 🌟 Features

### Core Functionality
- **AI-Powered Topic Discovery**: Search and discover trending topics across various categories
- **Smart Filtering**: Filter topics by category and time range
- **Interactive Search Interface**: Real-time search with auto-complete functionality
- **Topic Analytics**: View trending scores, view counts, and engagement metrics
- **Content Generation**: Generate content ideas based on discovered topics
- **Responsive Design**: Fully responsive design that works on mobile, tablet, and desktop

### User Interface
- **Modern Design**: Clean, modern UI with gradient backgrounds and glass morphism effects
- **Smooth Animations**: CSS animations and transitions for enhanced user experience
- **Interactive Elements**: Hover effects, loading states, and micro-interactions
- **Modal Dialogs**: Detailed topic information in modal windows
- **Alert System**: Toast notifications for user feedback

### Technical Features
- **Vue.js Integration**: Reactive data binding and component-based architecture
- **Bootstrap 5**: Responsive grid system and UI components
- **Font Awesome Icons**: Beautiful iconography throughout the interface
- **Performance Optimized**: Lazy loading, debounced search, and efficient rendering
- **Accessibility**: Keyboard navigation and screen reader support

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required (all libraries loaded via CDN)

### Installation
1. Clone or download the project files
2. Open `index.html` in your web browser
3. Start exploring trending topics!

### File Structure
```
topic-quest-ai/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and animations
├── script.js           # Vue.js application and functionality
└── README.md           # Project documentation
```

## 🎯 Usage

### Basic Navigation
- **Home**: Landing page with hero section and call-to-action
- **Features**: Overview of platform capabilities
- **Quest Interface**: Main topic discovery tool
- **About**: Information about the platform
- **Contact**: Contact information and social links

### Topic Discovery
1. Click "Start Quest" to access the topic discovery interface
2. Enter keywords or topics in the search field
3. Use filters to narrow down results by category and time range
4. Click on any topic card to view detailed information
5. Generate content ideas or export results

### Keyboard Shortcuts
- `Ctrl/Cmd + K`: Focus search input
- `Enter`: Execute search
- `Escape`: Close modal dialogs

## 🎨 Design System

### Color Palette
- **Primary**: `#6366f1` (Indigo)
- **Secondary**: `#8b5cf6` (Purple)
- **Accent**: `#06b6d4` (Cyan)
- **Success**: `#10b981` (Emerald)
- **Warning**: `#f59e0b` (Amber)
- **Danger**: `#ef4444` (Red)

### Typography
- **Font Family**: Inter, system fonts
- **Headings**: Bold weights with gradient text effects
- **Body Text**: Regular weight with optimal line height

### Components
- **Cards**: Rounded corners with subtle shadows
- **Buttons**: Gradient backgrounds with hover effects
- **Forms**: Clean inputs with focus states
- **Modals**: Glass morphism effect with backdrop blur

## 🔧 Customization

### Adding New Topics
Edit the `sampleTopics` array in `script.js`:

```javascript
{
    title: "Your Topic Title",
    description: "Topic description...",
    category: "Technology",
    trendingScore: 85,
    views: 100000,
    timeAgo: "1 hour ago",
    relatedTopics: ["Related", "Topics"],
    contentIdeas: ["Content idea 1", "Content idea 2"]
}
```

### Modifying Colors
Update CSS custom properties in `styles.css`:

```css
:root {
    --primary-color: #your-color;
    --secondary-color: #your-color;
    /* ... other colors */
}
```

### Adding Categories
Update the category options in the HTML and add corresponding colors in the JavaScript:

```javascript
getCategoryColor(category) {
    const colors = {
        'Your Category': 'bg-your-color',
        // ... existing categories
    };
    return colors[category] || 'bg-secondary';
}
```

## 📱 Responsive Design

The application is fully responsive and optimized for:

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

### Mobile Optimizations
- Stacked navigation menu
- Full-width buttons
- Optimized touch targets
- Simplified animations

## 🚀 Performance Features

- **Lazy Loading**: Images and content load as needed
- **Debounced Search**: Prevents excessive API calls
- **Efficient Rendering**: Vue.js virtual DOM optimization
- **Minimal Dependencies**: Only essential libraries loaded
- **Optimized Assets**: Compressed CSS and minified JavaScript

## 🔒 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Bootstrap**: For the responsive framework
- **Vue.js**: For the reactive JavaScript framework
- **Font Awesome**: For the beautiful icons
- **Inter Font**: For the modern typography

## 📞 Support

For support or questions:
- Email: hello@topicquest.ai
- Phone: +1 (555) 123-4567
- Location: San Francisco, CA

---

**Built with ❤️ for the AI community**
