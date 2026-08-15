import "./globals.css";

export const metadata = {
  title: "Nevo — Social Intelligence Platform",
  description: "Nevo understands you, thinks with you, and gets things done across the services and people you rely on.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
