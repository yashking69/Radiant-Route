# Radiant Route - AI-Powered Skincare Guidance

## Project Overview

Radiant Route is an AI-powered skincare guidance platform that helps users discover their perfect skincare routine through personalized recommendations. The platform features a skin quiz, face scanner, AI chatbot, and step-by-step application guides.

## Features

- **AI-Powered Skin Quiz**: Answer questions about your skin to receive personalized recommendations
- **Face Scanner**: Upload or take a photo to analyze your skin condition
- **AI Chatbot**: Get instant answers to your skincare questions
- **Personalized Recommendations**: Receive tailored product suggestions based on your skin profile
- **Step-by-Step Application Guides**: Learn how to apply products correctly
- **Subscription Plans**: Basic (free) and Premium (₹129/month) options

## Project Structure

```
Radiant Route/
├── index.html          # Main landing page
├── css/
│   └── styles.css      # Main stylesheet
├── js/
│   └── main.js         # JavaScript functionality
├── images/             # SVG and image assets
│   ├── hero-image.svg
│   ├── user1.svg
│   ├── user2.svg
│   └── user3.svg
└── assets/            # Additional assets (fonts, icons, etc.)
```

## Getting Started

1. Clone the repository
2. Open `index.html` in your web browser or run a local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

## Deployment

This project is configured for deployment on Vercel. To deploy:

1. Install Vercel CLI: `npm i -g vercel`
2. Login to Vercel: `vercel login`
3. Deploy: `vercel`

Alternatively, you can connect your GitHub repository to Vercel for automatic deployments.

## Subscription Plans

### Basic Plan (Free)
- Basic Skin Quiz
- Limited Product Recommendations
- Basic Skincare Routine

### Premium Plan (₹129/month)
- Advanced Skin Quiz
- Unlimited Product Recommendations
- Personalized Skincare Routine
- Face Scanner with Detailed Analysis
- Unlimited AI Chatbot Access

## Future Enhancements

- User authentication and profile management
- Integration with e-commerce platforms for direct product purchases
- Mobile app development
- Advanced AI algorithms for more accurate skin analysis
- Community features for sharing skincare journeys

## Technologies Used

- HTML5
- CSS3
- JavaScript
- SVG for illustrations
- Font Awesome for icons