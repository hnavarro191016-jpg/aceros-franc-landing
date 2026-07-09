import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: '--font-poppins',
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
});

export const metadata = {
  title: "Materiales y Aceros Franc - Venta y Distribución de Acero",
  description: "Empresa dedicada a la venta y distribución de materiales y acero para la industria, construcción y proyectos en general. Calidad, confianza y servicio.",
  keywords: "acero, materiales de construcción, Monterrey, vigas, tubería, PTR, perfiles estructurales, lámina galvanizada",
  openGraph: {
    title: 'Materiales y Aceros Franc',
    description: 'Calidad, confianza y servicio en un solo lugar. Venta y distribución de acero.',
    type: 'website',
    locale: 'es_MX',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/logo.pdf" type="application/pdf" />
      </head>
      <body className={`${poppins.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}
