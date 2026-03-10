import { Roboto } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";

const roboto = Roboto({
  variable: "--font-roboto",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
});

export const metadata = {
  title: "Project Buddy — Build Together",
  description:
    "A social platform where students share project updates, find collaborators, and get AI-powered project assistance.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`dark ${roboto.variable}`}>
      <body className="antialiased">
        <Sidebar />
        <TopBar />
        <main className="main-content">{children}</main>
      </body>
    </html>
  );
}
