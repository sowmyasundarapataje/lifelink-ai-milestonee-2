import "./globals.css";
import { LifeLinkProvider } from "../context/LifeLinkContext";

export const metadata = {
  title: "LifeLink AI | Blood Donor Finder",
  description: "Find blood donors faster with intelligent donor matching."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <LifeLinkProvider>{children}</LifeLinkProvider>
      </body>
    </html>
  );
}