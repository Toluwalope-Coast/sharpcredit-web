import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import InternetCheck from "@/utils/internetCheck";
import { ThemeProvider } from "@/utils/theme-provider";
import "react-toastify/ReactToastify.min.css";
import { BottomNav } from "@/components/BottomNav";
import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Sharp Credit - Get a loan in 24 hours",
  description: "A loan lending website application",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={poppins.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Header /> {children}
          <Footer />
          <BottomNav />
          <InternetCheck />
        </ThemeProvider>
      </body>
    </html>
  );
}
