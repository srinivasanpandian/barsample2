# Bar Website - React Components

A modern, responsive bar website built with React.js featuring a luxurious header and hero carousel section.

## Features

- **Responsive Header**: Fixed navigation with dropdown indicators and mobile menu
- **Hero Carousel**: Full-screen image carousel with navigation controls
- **Modern Design**: Elegant styling with gold accents and smooth animations
- **Mobile-First**: Fully responsive design for all device sizes
- **Accessibility**: Proper focus states and keyboard navigation

## Components

### Header Component (`src/components/Header.js`)
- Fixed position navigation bar
- Logo display
- Navigation menu with dropdown arrows
- Book button with hover effects
- Mobile-responsive hamburger menu
- Smooth transitions and animations

### Hero Component (`src/components/Hero.js`)
- Full-screen image carousel
- Automatic slide transitions (5-second intervals)
- Manual navigation with arrow buttons
- Slide indicators for direct navigation
- Responsive text and button sizing
- Overlay effects for better text readability

## Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser

## Dependencies

- **React**: 18.x
- **styled-components**: For component styling
- **react-slick**: For carousel functionality (optional, can be replaced with custom implementation)
- **slick-carousel**: CSS for react-slick

## Customization

### Adding Your Logo
Replace the text "HOTEL BEL-AIR" in the Header component with your logo image:

```jsx
const Logo = styled.img`
  height: 40px;
  cursor: pointer;
`;

// In the component:
<Logo src="/path/to/your/logo.png" alt="Your Bar Name" />
```

### Adding Hero Images
Update the `slides` array in the Hero component with your own images:

```jsx
const slides = [
  {
    title: "Your Title",
    subtitle: "Your subtitle text",
    image: "/path/to/your/image1.jpg"
  },
  // Add more slides...
];
```

### Styling Customization
The color scheme uses:
- Primary gold: `#d4af37`
- Dark backgrounds: `rgba(0, 0, 0, 0.8)`
- White text: `#fff`

You can customize these colors in the styled-components definitions.

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Feel free to submit issues and enhancement requests!
