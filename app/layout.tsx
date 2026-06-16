import type { Metadata, Viewport } from "next";
import "./globals.css";
import { TodoProvider } from "../context/TodoContext";
import { Toaster } from "react-hot-toast";
import { Sidebar } from "../components/Sidebar";

export const metadata: Metadata = {
  title: "ProTasks",
  description: "A professional productivity ecosystem for elite task management",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "ProTasks",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" href="/icon.svg" />
      </head>
      <body className="bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 antialiased">
        <TodoProvider>
          <Toaster position="bottom-right" reverseOrder={false} />
          <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1 lg:ml-72 min-h-screen">
              <div className="max-w-6xl mx-auto p-6 lg:p-12 pt-20 lg:pt-12">
                {children}
              </div>
            </main>
          </div>
        </TodoProvider>
      </body>
    </html>
  );
}
