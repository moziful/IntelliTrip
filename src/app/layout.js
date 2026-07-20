import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Layout/Footer";
import AIChatWidget from "@/components/ui/AIChatWidget";
import { ThemeProvider } from "@/context/ThemeContext";
import { AuthProvider } from "@/context/AuthContext";
import PageTransitionLayout from "@/components/Layout/PageTransitionLayout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "IntelliTrip - Plan Smarter. Travel Better.",
  description: "AI-powered travel planning platform where users can explore travel destinations, create personalized trips, and chat with an AI travel assistant.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col transition-colors duration-150">
        <ThemeProvider>
          <AuthProvider>
            <Navbar />
            <main className="flex-1 flex flex-col">
              <PageTransitionLayout>{children}</PageTransitionLayout>
            </main>
            <Footer />
            <AIChatWidget />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
