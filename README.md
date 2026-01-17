# 📄 Contract Management Platform

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-15.0-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-cyan)

A modern, responsive, and robust **Contract Management Dashboard** built with Next.js 15, TypeScript, and Tailwind CSS. This application allows users to draft, manage, and track the lifecycle of contracts with a strict state machine and comprehensive audit logging.

## ✨ Features

- **📋 Dynamic Blueprint System**: Create customizable contract templates with various field types (text, number, date, checkbox, signature).
- **🔄 Strict Contract Lifecycle**: 
  - Enforced state transitions: `CREATED` → `APPROVED` → `SENT` → `SIGNED` → `LOCKED`.
  - Preventing invalid actions (e.g., editing a locked contract).
  - **Revoke** capability at any stage before signing.
- **📊 Interactive Timeline**: Visual progress tracker for contract status, fully responsive for mobile and desktop.
- **🛡️ Audit Logging**: Detailed history of all activities, status changes, and field updates for compliance and tracking.
- **📱 Responsive Design**: Mobile-first UI components that adapt seamlessly to any screen size.
- **🎨 Modern UI/UX**: Built with a clean, professional aesthetic using Tailwind CSS and Lucide icons.
- **🔒 Security & Safety**: Confirmation prompts for destructive actions (deletions, revocations).

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: React Context API + LocalStorage Persistence
- **Notifications**: [Sonner](https://sonner.emilkowal.ski/)
- **Date Handling**: [date-fns](https://date-fns.org/)
- **Testing**: Jest & React Testing Library

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/contract-management-platform.git
   cd contract-management-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

## 📂 Project Structure

```bash
src/
├── app/                  # Next.js App Router pages
│   ├── blueprints/       # Blueprint management routes
│   ├── contracts/        # Contract management routes
│   └── page.tsx          # Dashboard (Home)
├── components/           # Reusable UI components
│   ├── contract/         # Feature-specific components (Timeline, Actions, Audit)
│   └── ui/               # Generic UI elements (Button, Card, Badge)
├── context/              # Global State (StoreContext)
├── lib/                  # Utilities and TypeScript interfaces
└── styles/               # Global styles
```

## 🧪 Running Tests

Run the test suite to ensure everything is working correctly:

```bash
npm run test
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Made with ❤️ by [Your Name]
