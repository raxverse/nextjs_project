import Navbar from "@/components/Navbar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <Header />

        <main style={{ padding: 20 }}>
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}