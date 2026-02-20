#!/bin/bash

# Setup Sample Project for Screenshot Automation
# Creates a demo Next.js project with sample files for consistent screenshots

set -e

# ============================================================================
# CONFIGURATION
# ============================================================================

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
SAMPLE_PROJECT_DIR="$PROJECT_DIR/.screenshot-demo-project"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

log_info() { echo -e "${BLUE}[INFO]${NC} $1"; }
log_success() { echo -e "${GREEN}[SUCCESS]${NC} $1"; }
log_warning() { echo -e "${YELLOW}[WARNING]${NC} $1"; }
log_error() { echo -e "${RED}[ERROR]${NC} $1"; }

# ============================================================================
# MAIN SETUP
# ============================================================================

main() {
    echo ""
    echo "╔══════════════════════════════════════════════════════════════╗"
    echo "║       Sample Project Setup for Screenshots                   ║"
    echo "╚══════════════════════════════════════════════════════════════╝"
    echo ""
    
    # Check if project already exists
    if [ -d "$SAMPLE_PROJECT_DIR" ]; then
        log_warning "Sample project already exists at: $SAMPLE_PROJECT_DIR"
        read -p "Do you want to recreate it? (y/N) " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Yy]$ ]]; then
            log_info "Keeping existing project"
            exit 0
        fi
        log_info "Removing existing project..."
        rm -rf "$SAMPLE_PROJECT_DIR"
    fi
    
    # Create project directory
    log_info "Creating sample project directory..."
    mkdir -p "$SAMPLE_PROJECT_DIR"
    cd "$SAMPLE_PROJECT_DIR"
    
    # Initialize package.json
    log_info "Creating package.json..."
    cat > package.json << 'EOF'
{
  "name": "my-first-app",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "14.2.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "framer-motion": "^11.0.0",
    "lucide-react": "^0.300.0"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "typescript": "^5",
    "tailwindcss": "^3.4.0",
    "postcss": "^8",
    "autoprefixer": "^10"
  }
}
EOF
    
    # Create app directory structure
    log_info "Creating app directory structure..."
    mkdir -p app
    mkdir -p components/ui
    mkdir -p components/layout
    mkdir -p lib
    mkdir -p public
    
    # Create app/layout.tsx
    log_info "Creating layout.tsx..."
    cat > app/layout.tsx << 'EOF'
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "My First App",
  description: "Built with Cursor and Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
EOF
    
    # Create app/page.tsx
    log_info "Creating page.tsx..."
    cat > app/page.tsx << 'EOF'
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function Home() {
  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to My First App
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          This is a prototype built with Cursor and Next.js.
        </p>
        
        <div className="flex gap-4 mb-8">
          <Button>Get Started</Button>
          <Button variant="outline">Learn More</Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card 
            title="Fast Development"
            description="Build prototypes quickly with AI assistance"
          />
          <Card 
            title="Modern Stack"
            description="React, Next.js, and Tailwind CSS"
          />
        </div>
      </div>
    </main>
  );
}
EOF
    
    # Create app/globals.css
    log_info "Creating globals.css..."
    cat > app/globals.css << 'EOF'
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --foreground: #171717;
  --background: #ffffff;
}

body {
  color: var(--foreground);
  background: var(--background);
}
EOF
    
    # Create components/ui/Button.tsx
    log_info "Creating Button component..."
    cat > components/ui/Button.tsx << 'EOF'
interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "outline";
  onClick?: () => void;
}

export function Button({ 
  children, 
  variant = "primary", 
  onClick 
}: ButtonProps) {
  const baseStyles = "px-6 py-3 rounded-lg font-medium transition-colors";
  
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    outline: "border-2 border-gray-300 text-gray-700 hover:border-gray-400",
  };
  
  return (
    <button 
      className={`${baseStyles} ${variants[variant]}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
EOF
    
    # Create components/ui/Card.tsx
    log_info "Creating Card component..."
    cat > components/ui/Card.tsx << 'EOF'
interface CardProps {
  title: string;
  description: string;
  image?: string;
}

export function Card({ title, description, image }: CardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      {image && (
        <img 
          src={image} 
          alt={title}
          className="w-full h-40 object-cover rounded-lg mb-4"
        />
      )}
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        {title}
      </h3>
      <p className="text-gray-600">
        {description}
      </p>
    </div>
  );
}
EOF
    
    # Create components/layout/Header.tsx
    log_info "Creating Header component..."
    cat > components/layout/Header.tsx << 'EOF'
import Link from "next/link";

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-gray-900">
          My App
        </Link>
        <div className="flex gap-6">
          <Link href="/" className="text-gray-600 hover:text-gray-900">
            Home
          </Link>
          <Link href="/about" className="text-gray-600 hover:text-gray-900">
            About
          </Link>
          <Link href="/contact" className="text-gray-600 hover:text-gray-900">
            Contact
          </Link>
        </div>
      </nav>
    </header>
  );
}
EOF
    
    # Create lib/utils.ts
    log_info "Creating utils.ts..."
    cat > lib/utils.ts << 'EOF'
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}
EOF
    
    # Create tailwind.config.ts
    log_info "Creating tailwind.config.ts..."
    cat > tailwind.config.ts << 'EOF'
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
    },
  },
  plugins: [],
};

export default config;
EOF
    
    # Create postcss.config.js
    log_info "Creating postcss.config.js..."
    cat > postcss.config.js << 'EOF'
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
EOF
    
    # Create tsconfig.json
    log_info "Creating tsconfig.json..."
    cat > tsconfig.json << 'EOF'
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
EOF
    
    # Create next.config.js
    log_info "Creating next.config.js..."
    cat > next.config.js << 'EOF'
/** @type {import('next').NextConfig} */
const nextConfig = {};

module.exports = nextConfig;
EOF
    
    # Create .gitignore
    log_info "Creating .gitignore..."
    cat > .gitignore << 'EOF'
# Dependencies
node_modules
.pnp
.pnp.js

# Build
.next
out
build

# Misc
.DS_Store
*.pem

# Debug
npm-debug.log*

# Local env files
.env*.local

# TypeScript
*.tsbuildinfo
next-env.d.ts
EOF
    
    # Initialize git repo
    log_info "Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit: My first Next.js app"
    
    # Summary
    echo ""
    log_success "Sample project created successfully!"
    echo ""
    log_info "Project location: $SAMPLE_PROJECT_DIR"
    log_info ""
    log_info "Project structure:"
    echo "  my-first-app/"
    echo "  ├── app/"
    echo "  │   ├── layout.tsx"
    echo "  │   ├── page.tsx"
    echo "  │   └── globals.css"
    echo "  ├── components/"
    echo "  │   ├── ui/"
    echo "  │   │   ├── Button.tsx"
    echo "  │   │   └── Card.tsx"
    echo "  │   └── layout/"
    echo "  │       └── Header.tsx"
    echo "  ├── lib/"
    echo "  │   └── utils.ts"
    echo "  ├── package.json"
    echo "  ├── tailwind.config.ts"
    echo "  └── tsconfig.json"
    echo ""
    log_info "To use this project for screenshots:"
    log_info "  1. Run: ./scripts/capture-screenshots.sh"
    log_info "  2. The script will automatically open this project in Cursor"
    echo ""
}

main "$@"
