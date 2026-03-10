//  Layout principal (enveloppe toutes les pages)
import Navigation from "./components/Navigation/Navigation";
import Footer from "./components/Footer/Footer";

// Modifions le layout pour notre portfolio 


import "./globals.css"

// c'est ici que vous définissez le titre et la description de votre site (important pour le SEO !)
export const metadata = {
  title: " Portfolio de [Mouhaamdoul Amine BA]",
  description: "Développeur web passionné par React et Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body >
        {/* {children} c'est ici que vos pages (comme page.js) seront injectées */}
        <main>  {children}</main>
      </body>
    </html>
  );
}
