import "@/app/_styles/_globals.scss";
import { Poppins } from "next/font/google";
import Header from "./_components/Header/Header";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // pick the weights you need
});

export const metadata = {
  title: "Data Fetching Practice",
  description: "A Practice website for SSR, SSG & CSR",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <Header />
        {children}
      </body>
    </html>
  );
}
