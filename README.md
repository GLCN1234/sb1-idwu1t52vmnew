# VMS - Virtual Market Space

A TikTok-style social marketplace mobile app built with React Native (Expo) and TypeScript.

## Features

- 📱 Clean vertical feed with social posts
- 🛍️ Product marketplace integration
- 💬 In-app messaging system
- 🔍 Search and discovery
- 👤 User profiles and following
- 🎨 Beautiful Black & White theme with Light/Dark mode
- 📊 Admin dashboard for moderation

## Demo Accounts

- **Amina Pepper Seller** - `amina@demo.com` (Seller)
- **Ibrahim Shoemaker** - `ibrahim@demo.com` (Seller)  
- **Grace Fashion** - `grace@demo.com` (Seller)
- **Sarah Customer** - `customer1@demo.com` (Customer)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open the app:
   - Press `w` to open in web browser
   - Use Expo Go app to scan QR code for mobile
   - Press `i` for iOS simulator
   - Press `a` for Android emulator

## Deployment

### Netlify (Web Version)

The app is configured for Netlify deployment:

1. Build the web version:
   ```bash
   npm run build
   ```

2. Deploy to Netlify:
   - Connect your repository to Netlify
   - Set build command: `npm run build`
   - Set publish directory: `dist`
   - Deploy!

### Mobile Deployment

For mobile app deployment:

1. **iOS**: Use EAS Build or Xcode
2. **Android**: Use EAS Build or Android Studio

## Project Structure

```
├── app/                    # App screens and navigation
│   ├── (tabs)/            # Tab navigation screens
│   ├── auth.tsx           # Authentication screen
│   └── _layout.tsx        # Root layout
├── components/            # Reusable components
├── contexts/              # React contexts (Auth, Theme)
├── lib/                   # Utilities and API
├── types/                 # TypeScript type definitions
└── assets/               # Images and static assets
```

## Tech Stack

- **Framework**: React Native (Expo)
- **Language**: TypeScript
- **Navigation**: Expo Router
- **Styling**: StyleSheet with custom theme system
- **Animations**: React Native Reanimated
- **Icons**: Lucide React Native
- **State Management**: React Context
- **Backend**: Demo data (ready for Supabase integration)

## Demo Data

The app uses comprehensive demo data including:
- 5 demo users (sellers and customers)
- 4 sample videos with thumbnails
- 4 products across different categories
- Sample conversations and notifications

## Future Integrations

The app is architected to easily integrate with:
- **Video**: Cloudinary/Mux for video processing
- **Payments**: Paystack (Nigeria) + Stripe (International)
- **Push Notifications**: OneSignal/FCM
- **Backend**: Supabase for real-time data
- **Analytics**: Segment for event tracking

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.