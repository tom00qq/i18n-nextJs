import "@/styles/globals.css";
import { appWithTranslation } from "next-i18next";

const App = function ({ Component, pageProps }) {
  return <Component {...pageProps} />;
};

export default appWithTranslation(App);
