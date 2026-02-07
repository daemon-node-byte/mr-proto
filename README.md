# 🔮 Tarot Tool

An interactive tarot card reading platform featuring immersive 3D card animations, multiple spread layouts, a personal reading journal, and a custom spread creator.

![Next.js](https://img.shields.io/badge/Next.js-16.x-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.x-blue?style=flat-square&logo=react)
![Three.js](https://img.shields.io/badge/Three.js-0.182-black?style=flat-square&logo=three.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.x-38B2AC?style=flat-square&logo=tailwind-css)

## ✨ Features

### 🎴 Interactive Card Readings
- **3D Mode**: Immersive experience with animated cards rendered in Three.js, dynamic camera movement that follows flying cards, and realistic card physics
- **2D Mode**: Lightweight alternative with smooth CSS animations for better performance on lower-end devices
- **Multiple Shuffle Animations**: Choose from Riffle, Swirl, or Fan shuffle styles
- **Reversed Cards**: Optional setting to include reversed card meanings in readings

### 📐 Spread Layouts
Pre-built spreads included:
- **Single Card** - Daily guidance or quick answers
- **Three Card Spread** - Past, Present, Future
- **Mind, Body, Spirit** - Holistic self-exploration
- **Horseshoe Spread** - 7-card deep insight reading
- **Celtic Cross** - Classic 10-card comprehensive reading

### 📔 Journal & History
- Automatic saving of all completed readings
- Add personal notes and reflections to readings
- Browse and review past readings
- Delete readings you no longer need

### 🎨 Custom Spread Creator
- Design your own spread layouts
- Position cards with visual editor
- Add custom position names and descriptions
- Save and reuse custom spreads

### ⚙️ Customization
- Toggle between 3D and 2D rendering modes
- Select preferred shuffle animation style
- Enable/disable reversed cards
- All settings persist in local storage

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| [Next.js](https://nextjs.org/) | 16.x | App Router, React framework |
| [React](https://react.dev/) | 19.x | UI library |
| [TypeScript](https://www.typescriptlang.org/) | 5.x | Type safety |
| [Three.js](https://threejs.org/) | 0.182.x | 3D rendering |
| [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber) | 9.x | React renderer for Three.js |
| [@react-three/drei](https://github.com/pmndrs/drei) | 10.x | Three.js helpers |
| [@react-spring/three](https://www.react-spring.dev/) | 10.x | Physics-based animations |
| [Zustand](https://zustand-demo.pmnd.rs/) | 5.x | State management with persistence |
| [Tailwind CSS](https://tailwindcss.com/) | 4.x | Styling |
| [Lucide React](https://lucide.dev/) | - | Icons |

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/daemon-node-byte/mr-proto.git
   cd mr-proto
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Add tarot card images**
   
   Place your card images in `public/assets/images/tarot-deck/` with the following naming convention:
   ```
   card_back.webp           # Card back design
   major0.webp - major21.webp   # Major Arcana (0=Fool, 21=World)
   cups1.webp - cups14.webp     # Cups suit (Ace through King)
   wands1.webp - wands14.webp   # Wands suit
   swords1.webp - swords14.webp # Swords suit
   pentacles1.webp - pentacles14.webp  # Pentacles suit
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
tarot-tool/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with Navbar
│   ├── page.tsx           # Home page
│   ├── reading/           # Main reading flow
│   ├── journal/           # Reading history
│   ├── spreads/           # Spread creator/viewer
│   └── settings/          # User preferences
│
├── components/
│   ├── 2d/                # 2D rendering components
│   │   ├── TarotCard2D.tsx    # Card with CSS animations
│   │   ├── Reading2D.tsx      # 2D spread layout
│   │   └── CardDetailModal.tsx # Card info popup
│   ├── 3d/                # Three.js components
│   │   ├── TarotCard3D.tsx    # 3D card with textures
│   │   ├── TarotScene.tsx     # Canvas, lighting, camera
│   │   └── ShuffleAnimations.tsx
│   ├── reading/           # Reading flow UI
│   │   ├── SpreadSelector.tsx
│   │   ├── QuestionPhase.tsx
│   │   └── ReadingComplete.tsx
│   └── ui/                # Shared UI components
│       └── Navbar.tsx
│
├── lib/
│   ├── data/
│   │   ├── deck.ts        # Full 78-card tarot deck
│   │   └── spreads.ts     # Default spread definitions
│   ├── storage/
│   │   └── storageService.ts  # LocalStorage abstraction
│   ├── store/
│   │   └── tarotStore.ts  # Zustand store
│   └── utils/
│       └── cardUtils.ts   # Positioning utilities
│
├── types/
│   └── index.ts           # TypeScript interfaces
│
└── public/
    └── assets/images/tarot-deck/  # Card images
```

## 🎯 Usage

### Performing a Reading

1. **Select a Spread** - Choose from available spreads based on your question
2. **Set Your Intention** - Optionally enter a question or focus
3. **Shuffle** - Watch the mystical shuffle animation
4. **Draw Cards** - Click the deck to draw cards one by one
5. **Review** - Click on any card to see detailed meanings
6. **Save** - Add notes and save your reading to the journal

### Viewing Past Readings

Navigate to the **Journal** page to browse all your saved readings. Click any reading to view the full spread, cards drawn, and your notes.

### Creating Custom Spreads

1. Go to the **Spreads** page
2. Click "Create New Spread"
3. Add positions and arrange them visually
4. Name each position and add descriptions
5. Save your custom spread

## 🔮 Future Plans

### Near-term Roadmap

- [ ] **AI-Powered Interpretations** - Integration with AI to provide personalized reading interpretations based on card combinations and user questions
- [ ] **Card Detail Modal for 3D Mode** - Bring the 2D card detail popup to the 3D reading experience
- [ ] **Spread Position Descriptions** - Show position meanings in the reading view
- [ ] **Reading Export** - Export readings as images or PDF
- [ ] **Keyboard Navigation** - Full keyboard support for accessibility

### Medium-term Goals

- [ ] **User Accounts** - Authentication system for cloud-synced readings
- [ ] **Multi-device Sync** - Access your readings from any device
- [ ] **Daily Card Widget** - Quick daily draw from the home page
- [ ] **Reading Sharing** - Share readings via link or social media
- [ ] **Themes** - Multiple visual themes (dark, light, mystical variants)
- [ ] **Sound Effects** - Optional audio feedback for shuffling and card draws

### Long-term Vision

- [ ] **Mobile App** - React Native version for iOS and Android
- [ ] **Multiple Deck Styles** - Support for different tarot deck artwork
- [ ] **Tarot Learning Mode** - Educational content about card meanings
- [ ] **Reading Analytics** - Track patterns in your readings over time
- [ ] **Community Features** - Share custom spreads with other users
- [ ] **Astrology Integration** - Incorporate birth chart data into readings

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style and patterns
- Use TypeScript for all new code
- Add proper types for all functions and components
- Use `'use client'` directive for components using React hooks
- Dynamically import 3D components with `{ ssr: false }` to avoid SSR issues
- Test on both 2D and 3D modes when making changes to reading flow

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Tarot card interpretations inspired by traditional Rider-Waite-Smith meanings
- 3D rendering powered by the amazing [Pmndrs](https://github.com/pmndrs) ecosystem
- Icons by [Lucide](https://lucide.dev/)

---

<p align="center">
  Made with 🔮 and ☕
</p>
