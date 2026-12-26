import "@fontsource/exo-2/400.css";
import "@fontsource/exo-2/500.css";
import "@fontsource/exo-2/600.css";
import "@fontsource/exo-2/700.css";
import "./globals.css";

export const metadata = {
  title: "FitBegin | Unleash Your Potential",
  description: "Explore training, nutrition, classes and premium facilities at FitBegin fitness club."
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
