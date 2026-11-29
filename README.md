# 🏰 KnowledgeVerse — Marketing & APK Distribution Website

Official marketing and Android APK distribution website for **KnowledgeVerse**, an AI-powered gamified education RPG built with Flutter, Flame Engine, Google Gemini AI, and ElevenLabs Audio.

---

## 🌟 Features & Highlights

- **Neo-Brutalist Pixel-RPG Aesthetic**: High-contrast dark mode, chunky borders (`border-3`/`border-4`), zero-blur hard offset shadows, retro game badges, and tactile active button interactions.
- **Interactive Realm Explorer**: Explore 7 floating subject islands (Computer Science, Mathematics, Physics, Chemistry, Biology, History, PvP Arena).
- **Interactive AI Simulator**: Experience how Google Gemini 3.5 Flash and ElevenLabs voice narration create 1-minute conceptual explanations and adaptive quizzes.
- **Real Game Artwork Gallery**: Filterable screenshot gallery with high-res Lightbox zoom modal.
- **Dynamic APK Distribution**: Configurable through `NEXT_PUBLIC_APK_DOWNLOAD_URL` with an automatic `"APK DOWNLOAD COMING SOON"` notification state.
- **Fully Responsive**: Custom layouts optimized for desktop, tablet, and mobile with zero horizontal overflow.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) 15+ (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) v4
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: `Press Start 2P`, `Plus Jakarta Sans`, `Space Grotesk` (via `next/font/google`)

---

## ⚙️ Environment Variables

Create a `.env.local` file in the root of the `website` directory based on `.env.example`:

```bash
cp .env.example .env.local
```

| Variable | Description | Default / Fallback |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_APK_DOWNLOAD_URL` | Direct link to Android APK download (e.g. GitHub Releases, S3) | If empty, displays `"APK DOWNLOAD COMING SOON"` |
| `NEXT_PUBLIC_GITHUB_URL` | Link to KnowledgeVerse GitHub repository | `https://github.com/Subhojit534/knowledgeVerse` |
| `NEXT_PUBLIC_DISCORD_URL` | Link to Discord community guild | `https://discord.gg/knowledgeverse` |
| `NEXT_PUBLIC_DEMO_VIDEO_URL` | Optional game trailer / demo video URL | `""` |

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### 3. Run Linter

```bash
npm run lint
```

### 4. Build for Production

```bash
npm run build
```

### 5. Start Production Server

```bash
npm run start
```

---

## ☁️ Deploying to Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

### Option 1: Vercel CLI

```bash
# Install Vercel CLI globally if not already installed
npm i -g vercel

# Deploy from the website directory
vercel
```

### Option 2: Git Integration via Vercel Dashboard

1. Import the Git repository into Vercel.
2. In the **Root Directory** setting, set the directory to `website`.
3. Configure the environment variable:
   - `NEXT_PUBLIC_APK_DOWNLOAD_URL`: URL to your released APK file.
4. Click **Deploy**.

---

## 📄 License

This website is open-source under the [MIT License](LICENSE).
