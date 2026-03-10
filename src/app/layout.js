import { Roboto } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
});

export const metadata = {
  title: "Project Buddy — Build Together",
  description:
    "A social platform where students share project updates, find collaborators, and get AI-powered project assistance.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${roboto.variable} antialiased`}>
        <Sidebar />
        <TopBar />
        <main className="main-content">{children}</main>
      </body>
    </html>
  );
}
