# 📚 teachMe - English Language Learning Platform

An AI-powered interactive English language learning platform designed
specifically for Arabic speakers. Learn English through conversations, listening
exercises, translations, and guided lessons with real-time AI assistance.

## 🌟 Features

### Core Learning Features

- **Multiple Exercise Types**:
  - 🎯 Question-based exercises
  - 🎧 Listening comprehension exercises
  - 💬 Interactive conversation exercises
  - 📖 Translation exercises
  - 📝 Lesson explanations

### AI-Powered Interactions

- **Intelligent Chat**: Real-time AI assistance using Google's Gemini 2.0-Flash
  model
- **Speech-to-Text**: Convert audio input to text for speaking practice
- **Text Completion**: AI-powered suggestions and completions
- **Chat Completions**: Contextual AI responses for learning support

### Learning Levels

Structured curriculum with multiple proficiency levels:

- **A1** - Beginner (Simple present, personal pronouns, basic greetings,
  numbers, common verbs, daily routine, family members, colors and shapes)
- **A2** - Elementary (Simple past, compound sentences, questions)
- **B1** - Intermediate (Present perfect, future tense, conditionals)
- **B2** - Upper Intermediate (Complex grammar structures)

### User Experience

- 🌗 **Dark/Light Theme Support**: Built-in theme toggle for comfortable
  learning
- 🌐 **Bilingual Interface**: Arabic and English support with RTL layout
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- 🎨 **Beautiful UI**: Modern, accessible interface using Radix UI components
- 📊 **Progress Tracking**: Track your learning progress with score updates

## 🛠️ Tech Stack

### Frontend

- **Framework**: [Next.js 16](https://nextjs.org/) - React-based fullstack
  framework
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Type-safe
  JavaScript
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) - Utility-first CSS
  framework
- **UI Components**: [Radix UI](https://www.radix-ui.com/) - Unstyled,
  accessible component primitives
- **State Management**: React Context API
- **Form Handling**: [React Hook Form](https://react-hook-form.com/) with Zod
  validation
- **Markdown**: [React Markdown](https://github.com/remarkjs/react-markdown)
- **Charts**: [Recharts](https://recharts.org/) - React charting library

### AI & APIs

- **AI SDK**: [Vercel AI SDK](https://sdk.vercel.ai/) - Unified interface for AI
  models
- **AI Model**:
  [Google Generative AI (Gemini 2.0-Flash)](https://ai.google.dev/)

### Developer Tools

- **Analytics**: Vercel Analytics
- **Task Running**: pnpm (fast, disk space efficient package manager)

### UI Libraries

- Sonner - Toast notifications
- Lucide React - Icon library
- Embla Carousel - Carousel component
- React Resizable Panels - Resizable layouts
- Vaul - Interactive components
- Date-fns - Date utilities
- Input OTP - One-time password input

## 📁 Project Structure

```
teachMe/
├── app/                          # Next.js app directory
│   ├── api/                      # API routes
│   │   ├── chat/                 # AI chat endpoint
│   │   ├── create-chat-completion/  # Chat completion API
│   │   ├── create-text-completion/  # Text completion API
│   │   └── speech-to-text/       # Audio transcription endpoint
│   ├── [exercise]/[lesson]/      # Dynamic exercise/lesson pages
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout wrapper
│   └── page.tsx                  # Home page
│
├── components/                   # Reusable React components
│   ├── exercises/                # Exercise-specific components
│   │   ├── conversation-exercise.tsx    # Interactive conversations
│   │   ├── guide-page.tsx               # Learning guide
│   │   ├── lesson-explanation.tsx       # Lesson content
│   │   ├── listening-exercise.tsx       # Audio exercises
│   │   ├── questions-exercise.tsx       # Quiz exercises
│   │   └── translation-exercise.tsx     # Translation tasks
│   ├── ui/                       # Radix UI-based components
│   ├── ask-me.tsx                # AI chat assistant interface
│   ├── header.tsx                # Top navigation header
│   ├── sidebar.tsx               # Navigation sidebar
│   ├── theme-provider.tsx        # Dark/light theme setup
│   └── theme-toggle.tsx          # Theme toggle button
│
├── contexts/                     # React Context providers
│   └── level-context.tsx         # Learning level state management
│
├── controller/                   # Data fetching logic
│   └── dataFetch.ts              # API call utilities
│
├── hooks/                        # Custom React hooks
│   ├── use-mobile.ts             # Mobile viewport detection
│   └── use-toast.ts              # Toast notification hook
│
├── lib/                          # Utility functions
│   └── utils.ts                  # Helper utilities
│
├── public/                       # Static assets
│   └── [assets]
│
├── styles/                       # Global styles
│   └── globals.css               # CSS variables and base styles
│
├── .env.example                  # Environment variables template
├── .env.local                    # Local environment variables (not tracked)
├── components.json               # Shadcn/ui configuration
├── next.config.mjs               # Next.js configuration
├── package.json                  # npm dependencies and scripts
├── postcss.config.mjs            # PostCSS configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── tsconfig.json                 # TypeScript configuration
└── README.md                     # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm/yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Abdulelah-Abacar/teachMe.git
   cd teachMe
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Then edit `.env.local` and add your Google Generative AI API key:

   ```env
   GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
   ```

   [Get your API key from Google AI Studio](https://aistudio.google.com/app/apikey)

4. **Run the development server**

   ```bash
   pnpm dev
   # or
   npm run dev
   ```

5. **Open your browser** Navigate to
   [http://localhost:3000](http://localhost:3000) to see the application

## 📖 Usage

### Learning Path

1. **Select a Level**: Choose your proficiency level (A1, A2, B1, B2)
2. **Choose an Exercise**: Pick from available lesson topics
3. **Complete Exercises**: Work through conversation, listening, translation,
   and question exercises
4. **Get AI Assistance**: Use the "Ask Me" feature for help and explanations
5. **Track Progress**: Monitor your learning progress with score tracking

### Key Features Usage

**Using the AI Chat Assistant**

- Click the "Ask Me" button in the bottom right
- Ask questions about grammar, vocabulary, or translations
- Get instant AI-powered responses

**Speech to Text**

- Use the microphone feature in conversation exercises
- Speak naturally and let AI transcribe your speech
- Improve pronunciation through interactive feedback

**Theme Toggle**

- Switch between light and dark themes using the theme toggle button
- Your preference is saved across sessions

## 🔌 API Routes

### Chat Endpoint

- **POST** `/api/chat`
- Send a message to get an AI response
- Request body: `{ message: string }`

### Text Completion

- **POST** `/api/create-text-completion`
- Get AI-powered text suggestions

### Chat Completion

- **POST** `/api/create-chat-completion`
- Conversation-based AI responses

### Speech to Text

- **POST** `/api/speech-to-text`
- Upload audio file for transcription
- Content-Type: `multipart/form-data`

## 🎨 Customization

### Theme Customization

Edit `tailwind.config.ts` to customize colors and design tokens.

### Adding New Lessons

1. Update the `levelLectures` object in `[exercise]/[lesson]/page.tsx`
2. Create corresponding exercise components
3. Add lesson content to the exercises

### Modifying UI Components

All UI components are located in `components/ui/` and are based on Radix UI
primitives.

## 📦 Available Scripts

```bash
# Development
pnpm dev          # Start development server with hot reload

# Production
pnpm build        # Build for production
pnpm start        # Start production server

# Code Quality
pnpm lint         # Run ESLint on the codebase
```

## 🔐 Environment Variables

```env
# Google Generative AI API Key (required)
GOOGLE_GENERATIVE_AI_API_KEY=your_api_key_here
```

## 🌍 Internationalization

The application supports:

- **Arabic (ar)** - Primary language with RTL layout
- **English (en)** - Secondary language with LTR layout

Language detection and switching can be configured in the layout and components.

## 🎯 Best Practices

1. **API Key Security**: Never commit `.env.local` to version control. Use
   `.env.example` as a template.
2. **Performance**: The app uses Next.js Server Components for optimized
   performance.
3. **Accessibility**: All components follow WCAG guidelines via Radix UI.
4. **Type Safety**: Full TypeScript coverage ensures reliability.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
3. Push to the branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## 📄 License

This project is private and proprietary.

## 🆘 Support & Troubleshooting

### Common Issues

**API Key Not Working**

- Verify the API key is valid and active in Google AI Studio
- Check that the API key has the correct permissions
- Ensure `.env.local` is properly configured

**Port Already in Use**

```bash
# Run on a different port
pnpm dev -- -p 3001
```

**Dependency Issues**

```bash
# Clear pnpm cache and reinstall
pnpm install --force
```

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

Follow the prompts and set your environment variables in the Vercel dashboard.

### Deploy to Other Platforms

This Next.js app can be deployed to any Node.js hosting platform:

- Netlify
- AWS Amplify
- DigitalOcean
- Railway
- Render

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Radix UI Documentation](https://www.radix-ui.com/docs/primitives/overview/introduction)
- [Google Generative AI API](https://ai.google.dev/)
- [Vercel AI SDK](https://sdk.vercel.ai/)

## 📊 Project Stats

- **Framework**: Next.js 16 with React 19
- **Language**: TypeScript
- **UI Components**: 30+ Radix UI-based components
- **API Integration**: Google Generative AI (Gemini 2.0-Flash)
- **Styling**: Tailwind CSS 4 with RTL support
- **Package Manager**: pnpm
- **Lines of Code**: Optimized for performance and maintainability

---

**Happy Learning! 🎓**

Made with ❤️ for Arabic speakers learning English.
