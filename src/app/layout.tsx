import "../app/globals.css";
import { cookies } from "next/headers";
import { getUserFromToken } from "@/lib/auth";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Chatbot",
  description: "A chatbot app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = cookies();
  const token = cookieStore.get("token")?.value;
  const user = getUserFromToken(token);
  const isLoggedIn = !!user;

  return (
    <html lang="en">
      <body className="bg-[hsl(240,3%,6%)]">
        <Navbar isLoggedIn={isLoggedIn} />
        {children}
      </body>
    </html>
  );
}
