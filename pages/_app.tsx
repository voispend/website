import type { AppProps } from "next/app";
// was "../../styles/global.css"
import "../styles/globals.css";

import Header from "./_header";
import Footer from "./_footer";

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Header />
      <Component {...pageProps} />
      <Footer />
    </>
  );
}
