import React, { useState, useEffect } from 'react';
import '../Styles/UrlShortner.css';

const UrlShortner = ({ addUrl, usedCodes }) => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [shortcode, setShortcode] = useState('');
  const [validity, setValidity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = shortcode || generateShortcode();
    const validFor = parseInt(validity) || 30;
    const urlObj = { originalUrl, shortcode: code, validity: validFor };

    localStorage.setItem('urls', JSON.stringify([...(JSON.parse(localStorage.getItem('urls')) || []), urlObj]));
    addUrl(urlObj);
    setOriginalUrl('');
    setShortcode('');
    setValidity('');
  };

  const generateShortcode = () => {
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  return (
    <form onSubmit={handleSubmit} className='urlForm'>
      <input type="url" required placeholder="Enter original URL" value={originalUrl} onChange={e => setOriginalUrl(e.target.value)} />
      <input type="text" placeholder="Custom shortcode (optional)" value={shortcode} onChange={e => setShortcode(e.target.value)} />
      <input type="number" placeholder="Validity in minutes (optional)" value={validity} onChange={e => setValidity(e.target.value)} />
      <button type="submit">Shorten</button>
    </form>
  );
};

export default UrlShortner;
