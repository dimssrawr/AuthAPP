// pages/_app.js
import { useEffect } from 'react';
import { initDatabase } from '../lib/initDB';

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    initDatabase();
  }, []);

  return <Component {...pageProps} />;
}

export default MyApp;