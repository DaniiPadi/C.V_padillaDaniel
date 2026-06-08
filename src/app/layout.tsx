import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Edisson Daniel Padilla Avila | Atención al Cliente • Ventas • TICs",
  description:
    "Hoja de vida digital de Edisson Daniel Padilla Avila. Especialista en atención al cliente, ventas, gestión de inventarios y logística, con formación técnica en desarrollo de software.",
  keywords: [
    "Edisson Daniel Padilla Avila",
    "Daniel Padilla Avila",
    "Atencion al Cliente Cuenca",
    "Ventas Cuenca",
    "Inventarios Logistica Cuenca",
    "Desarrollo de Software Cuenca",
    "CV Digital Daniel Padilla"
  ],
  authors: [{ name: "Edisson Daniel Padilla Avila" }],
  openGraph: {
    title: "Edisson Daniel Padilla Avila | Resumen Profesional",
    description:
      "Portafolio profesional y hoja de vida. Experiencia en ventas, logística y atención al cliente combinada con habilidades informáticas.",
    type: "website",
    locale: "es_EC",
    siteName: "Edisson Daniel Padilla Avila Portfolio"
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#030303" }
  ],
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
      style={{ colorScheme: "dark" }}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = localStorage.getItem('theme') || 'dark';
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                    document.documentElement.style.colorScheme = 'dark';
                  } else {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.style.colorScheme = 'light';
                  }
                } catch (e) {}
              })()
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans selection:bg-blue-500/30 dark:selection:bg-indigo-500/30">
        {children}
      </body>
    </html>
  );
}
