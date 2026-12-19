import { MotionConfig } from "framer-motion";
import { Sora } from "next/font/google";
import Head from "next/head";

import "../styles/globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function MyApp({ Component, pageProps }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className={`${sora.variable} font-sora min-h-screen blueprint-grid text-slate-100`}>
        <Head>
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="theme-color" content="#0B1120" />
          <meta name="author" content="Atul Kshirsagar" />
          <meta
            name="keywords"
            content="Atul Kshirsagar, Civil Engineering, Construction Management, Infrastructure Development, AutoCAD, Sustainable Concrete, MIT-ADT University, Pune"
          />
        </Head>
        <Component {...pageProps} />
      </div>
    </MotionConfig>
  );
}
