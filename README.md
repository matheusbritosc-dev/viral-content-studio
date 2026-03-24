# 🎬 Viral Content Studio

> Plataforma de criação de conteúdo viral com IA para TikTok, Reels e Shorts

![React](https://img.shields.io/badge/React-18+-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5+-646CFF?logo=vite&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-AI-4285F4?logo=google&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

## 📋 Sobre

**Viral Content Studio** é uma plataforma SaaS que utiliza IA generativa (Google Gemini + Veo3) para criar vídeos virais de alta qualidade em segundos. Ideal para criadores de conteúdo, agências de marketing e social media managers.

### ✨ Features

- 🤖 **Geração com IA** — Crie vídeos a partir de prompts com Gemini AI
- 🎭 **Avatares Customizados** — Gerencie e use avatares personalizados
- 🎬 **Efeitos Cinematográficos** — Biblioteca de efeitos profissionais (color grading, transições dinâmicas)
- 👁️ **Preview em Tempo Real** — Visualize o resultado antes de exportar
- 📱 **Multi-Plataforma** — Exportação otimizada para TikTok, Reels e Shorts
- 🚀 **Prompt Enhancement** — IA que melhora automaticamente seus prompts

## 🏗️ Arquitetura

```
viral-content-studio/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── Header.jsx
    │   ├── Hero.jsx
    │   ├── ContentGenerator.jsx
    │   ├── AvatarManager.jsx
    │   ├── EffectsPanel.jsx
    │   ├── VideoPreview.jsx
    │   └── Footer.jsx
    └── services/
        ├── geminiService.js      # Integração Google Gemini
        ├── videoService.js       # Geração de vídeo
        └── avatarService.js      # Gerenciamento de avatares
```

## 🚀 Como Executar

```bash
# 1. Clone o repositório
git clone https://github.com/matheusbritosc-dev/viral-content-studio.git
cd viral-content-studio

# 2. Instale as dependências
npm install

# 3. Execute em modo desenvolvimento
npm run dev
```

## 🛠️ Tech Stack

- **Frontend:** React 18 + Vite
- **IA:** Google Gemini API
- **Vídeo:** Veo3 (Google AI)
- **Design:** CSS custom com glassmorphism e dark mode

## 📄 Licença

MIT License — Desenvolvido por **Matheus Brito**
