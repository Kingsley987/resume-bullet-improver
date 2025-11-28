# Resume Bullet Point Improver

An AI-powered web application that helps users enhance their resume bullet points with better grammar, clarity, impact, and professionalism.

## Features

- ✨ AI-powered bullet point improvement using Google Gemini
- 🎯 Optional job role targeting for role-specific optimization
- ⚡ Real-time processing with 10-second timeout
- 📋 One-click copy to clipboard
- 🔄 Multiple submissions without page reload
- 📱 Fully responsive design (mobile, tablet, desktop)
- ♿ Accessible with ARIA labels and keyboard navigation
- 🔒 Privacy-focused (no data persistence)
- 🚀 Free and instant access (no login required)

## Setup

### Prerequisites

- Node.js (v16 or higher)
- Google Gemini API key (free!)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   PORT=3000
   ```
   
   Get your free API key from: https://makersuite.google.com/app/apikey

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:3000`

## Usage

1. Enter your resume bullet point in the text area (max 500 characters)
2. Optionally select a target job role from the dropdown
3. Click "Improve Bullet Point" or press Ctrl/Cmd+Enter
4. Review the improved version
5. Click "Copy to Clipboard" to copy the result
6. Enter another bullet point to continue

## Testing

Run the test suite:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## Security Features

- Content Security Policy headers
- XSS protection
- Clickjacking prevention
- Input sanitization
- Rate limiting (10 requests per minute per IP)
- HTTPS enforcement in production
- No persistent data storage

## Accessibility

- ARIA labels on all interactive elements
- Keyboard navigation support
- Screen reader announcements
- Focus indicators
- WCAG AA compliant color contrast

## Technology Stack

**Frontend:**
- HTML5, CSS3, Vanilla JavaScript
- Responsive design with CSS Grid/Flexbox

**Backend:**
- Node.js with Express.js
- Google Gemini API integration
- Rate limiting and validation middleware

**Testing:**
- Vitest for unit tests
- Fast-check for property-based tests

## License

MIT
