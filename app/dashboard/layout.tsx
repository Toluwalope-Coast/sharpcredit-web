import { Karla } from "next/font/google";
import { Metadata } from "next";
import { ThemeProvider } from "@/utils/theme-provider";
import { SideBar } from "./components/sidebar";
import Header from "./components/header";
import PageWrapper from "./components/pagewrapper";
import { BottomNav } from "@/components/BottomNav";

const karla = Karla({
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-karla",
});

export const metadata: Metadata = {
  title: "Dashboard | Sharpcredit Limited",
  description: "Loan Dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={karla.className + " h-screen overflow-hidden"}>
        <ThemeProvider
          themes={["dark", "custom", "light"]}
          attribute="class"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex h-full pb-20 md:pb-0">
            <SideBar />
            <div className="flex flex-col h-full w-full">
              <Header />
              <PageWrapper>{children}</PageWrapper>
              <BottomNav />
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
