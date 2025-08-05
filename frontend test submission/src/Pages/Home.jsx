
import React, { useState } from 'react';
import UrlShortner from '../Components/UrlShortner';
import ShortUrl from '../Components/ShortUrl';
import { getLogs, logEvent } from '../Components/Logger';

const Home = () => {
  const [urls, setUrls] = useState([]);
  const [usedCodes, setUsedCodes] = useState([]);

  const addUrl = (urlObj) => {
    if (usedCodes.includes(urlObj.shortcode)) {
      alert("Shortcode already used!");
      return;
    }
    setUrls([...urls, urlObj]);
    setUsedCodes([...usedCodes, urlObj.shortcode]);
    logEvent(`URL shortened: ${urlObj.shortcode}`);
  };

  return (
    <div className="container">
      <h1>URL Shortener</h1>
      <UrlShortner addUrl={addUrl} usedCodes={usedCodes} />
      <ShortUrl urls={urls} />
      <h3>Logs</h3>
      <pre>{getLogs().join("\n")}</pre>
    </div>
  );
};

export default Home;
