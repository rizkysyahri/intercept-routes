# 📄 PDF Modal Magic - Next.js Intercept Routes Demo

A beautiful demonstration of **Next.js 13.5.4 Intercept Routes** with modal overlays for displaying PDF documents. This project showcases the power of the App Router's parallel routes and intercepting routes features.

## ✨ Features

- 🚀 **Intercept Routes**: Seamless navigation without page refreshes
- 📱 **Responsive Design**: Full screen on mobile, elegant modal on desktop  
- ⚡ **Performance**: Built with Next.js 13.5.4 App Router
- 🎨 **Beautiful UI**: Styled with Tailwind CSS
- ♿ **Accessibility**: Keyboard navigation and proper ARIA labels
- 🔧 **Clean Code**: Reusable and maintainable components

## 🛠️ Technical Implementation

The magic happens through Next.js 13.5.4's **Intercept Routes** feature:

- `@modal/(.)pdf/page.js` - The intercept route that renders the modal
- `pdf/page.js` - The actual page that loads when accessed directly
- `page.js` - The home page with the link to trigger the modal

## 🚀 Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

4. Click the "Open PDF in Modal" button to see the intercept route in action!

## 📁 Project Structure

```
src/app/
├── @modal/
│   ├── (.)pdf/
│   │   └── page.js          # Intercept route for modal
│   └── default.js           # Default modal slot
├── pdf/
│   └── page.js              # Regular PDF page
├── layout.js                # Root layout with modal slot
└── page.js                  # Home page with PDF link

public/
└── sample.pdf               # Sample PDF document (HTML)
```

## 🎯 How It Works

1. When you click the PDF link on the home page, Next.js intercepts the navigation to `/pdf`
2. Instead of navigating away, it renders the modal overlay using the `@modal/(.)pdf` route
3. The URL changes to `/pdf` but you stay on the same page
4. The modal displays the PDF content with a beautiful, responsive design
5. Click outside the modal or press ESC to close it and return to the home page

## 🎨 Styling

This project uses **Tailwind CSS** for styling with:
- Responsive design patterns
- Dark mode support
- Smooth animations and transitions
- Modern gradient backgrounds
- Clean typography

## 💡 Key Learnings

- **Intercept Routes**: Use `(.)` syntax to intercept same-level routes
- **Parallel Routes**: Use `@modal` to create parallel route slots
- **Modal UX**: Proper keyboard navigation and backdrop click handling
- **Responsive Design**: Mobile-first approach with desktop enhancements

## 🤝 Contributing

Feel free to submit issues and enhancement requests! This is a demo project, but improvements are always welcome.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Made with ❤️ and a lot of coffee ☕

*Don't break the PDF, it's fragile! 😅*