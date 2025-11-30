# SecretSnip 🔒

A secure, ephemeral note-sharing application that allows you to send confidential messages that self-destruct after being viewed. Built with modern web technologies for maximum security and user experience.

## 📸 Screenshots

![Home Page](./screenshots/home.png)
![Create Note](./screenshots/create.png)
![View Note](./screenshots/view.png)

## ✨ Features

### Version 1.0

- **🔐 End-to-End Encryption**: Your data is encrypted in the browser before it ever reaches our servers
- **🔥 Burn on Read**: Set notes to self-destruct immediately after they are viewed once
- **⏰ Auto-Expiration**: Notes automatically expire after reaching their view limit
- **🎯 View Limits**: Configure how many times a note can be viewed
- **🚫 No Logs**: No history, no trace - complete anonymity
- **📱 Responsive Design**: Beautiful, modern UI that works on all devices
- **⚡ Fast & Lightweight**: Built with Vite for optimal performance

### Coming in Future Versions

- **📝 Rich Text Editor**: Format your notes with bold, italic, lists, and more
- **📎 File Attachments**: Share files securely with your notes
- **⏱️ Time-based Expiration**: Set expiration dates for notes
- **🔔 Email Notifications**: Get notified when your note is viewed
- **📊 View Analytics**: Track when and where your note was accessed

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.2.0
- **Language**: TypeScript
- **Build Tool**: Vite 7.2.4
- **Styling**: Tailwind CSS 4.1.17
- **State Management**: TanStack React Query 5.90.11
- **HTTP Client**: Axios 1.13.2
- **Routing**: React Router 7.9.6
- **Animations**: Framer Motion 12.23.24
- **Icons**: Lucide React 0.555.0
- **Notifications**: React Hot Toast 2.6.0

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- A backend API server (see API Configuration)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Unknownbosss/secretsnip.git
cd secretsnip
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Create a `.env` file in the root directory:

```env
VITE_BASE_URL=http://localhost:3000
```

Replace `http://localhost:3000` with your backend [API URL](https://github.com/Jacobjoelu/UnknownDM).

4. Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. Open your browser and navigate to `http://localhost:5173`

## 📁 Project Structure

```
secretsnip/
├── public/              # Static assets
├── src/
│   ├── api/            # API configuration (axios instance)
│   ├── components/     # Reusable React components
│   │   ├── BackgroundElements.tsx
│   │   ├── CreateNoteSection.tsx
│   │   ├── FeatureCard.tsx
│   │   ├── Footer.tsx
│   │   ├── LandingSection.tsx
│   │   ├── LinkModal.tsx
│   │   ├── Loading.tsx
│   │   ├── Navbar.tsx
│   │   └── NoteDisplaySection.tsx
│   ├── hooks/          # Custom React hooks
│   │   └── useNote.ts
│   ├── layout/         # Layout components
│   │   └── LayoutPage.tsx
│   ├── pages/          # Page components
│   │   ├── CreateNotePage.tsx
│   │   ├── ExpiredPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── NotFoundPage.tsx
│   │   └── ViewNotePage.tsx
│   ├── routes/         # Route configuration
│   │   └── AppRoutes.tsx
│   ├── services/       # API service layer
│   │   └── noteService.ts
│   ├── styles/         # Global styles
│   │   └── index.css
│   ├── types/          # TypeScript type definitions
│   │   └── types.ts
│   ├── App.tsx         # Main App component
│   └── main.tsx        # Application entry point
├── .env                # Environment variables (create this)
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🔌 API Configuration

The application expects a REST API with the following endpoints:

### Create Note

```
POST /api/create
Body: { content: string, maxVisits: number }
Response: { _id: string, link: string, ... }
```

### Get Note

```
GET /api/:id/
Response: { content: string, remainingVisits: number }
```

### Error Responses

- `404`: Note not found or expired (redirects to expired page)
- `500`: Server error
- Network errors are handled gracefully

## 🧪 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔒 Security Features

- **Client-side Encryption**: Data is encrypted before transmission
- **No Persistent Storage**: Notes are deleted after view limit is reached
- **HTTPS Recommended**: Use HTTPS in production for secure transmission
- **CORS Protection**: Configure CORS properly on your backend

## 📝 Usage

1. **Create a Note**:

   - Navigate to the home page
   - Click "Create a Secure Note"
   - Enter your message
   - Set the view limit
   - Click "Create Link"
   - Copy and share the generated link

2. **View a Note**:

   - Open the shared link
   - The note will be displayed
   - After viewing, the note is automatically destroyed

3. **Expired Notes**:
   - If a note has reached its view limit or expired, you'll be redirected to the expired page

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- UI components styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons provided by [Lucide](https://lucide.dev/)
- Animations powered by [Framer Motion](https://www.framer.com/motion/)

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

**Version 1.0** - Plain text notes with self-destruct functionality. Rich text editor coming soon!
