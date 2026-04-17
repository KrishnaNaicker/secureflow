import "./globals.css";

export const metadata = {
  title: "SecureFlow: HTTP vs HTTPS Attack Demo",
  description: "Interactive visual demo showing how HTTP can be tampered with and how HTTPS prevents it."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
