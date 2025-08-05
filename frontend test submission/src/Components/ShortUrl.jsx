
import React from 'react';

const ShortUrlList = ({ urls }) => {
  return (
    <div className="url-list">
      <h2>Shortened URLs</h2>
      <ul>
        {urls.map((url, index) => (
          <li key={index}>
            <strong>{url.shortcode}</strong> → <a href={`/${url.shortcode}`}>{url.originalUrl}</a> (valid for {url.validity} min)
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ShortUrlList;
