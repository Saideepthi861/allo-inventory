import "./globals.css";
import Sidebar from "@/components/Sidebar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-black text-white">

        <div className="flex">

          <Sidebar />

          <main className="flex-1">
            {children}
          </main>

        </div>

      </body>
    </html>
  );
}