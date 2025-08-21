import React, { useEffect, useState } from 'react';

function App() {
  const [articles, setArticles] = useState([]);
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem('favorites')) || []
  );

  useEffect(() => {
    fetch('http://localhost:5000/api/articles')
      .then(res => res.json())
      .then(data => setArticles(data));
  }, []);

  const addFavorite = article => {
    const updated = [...favorites, article];
    setFavorites(updated);
    localStorage.setItem('favorites', JSON.stringify(updated));
  };

  return (
    <div>
      <h1>Latest News</h1>
      <div>
        {articles.map(article => (
          <div key={article.url} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
            <h2>{article.title}</h2>
            <img src={article.urlToImage} alt="" style={{ width: '100px' }} />
            <p>{article.description}</p>
            <a href={article.url} target="_blank" rel="noopener noreferrer">Read more</a>
            <button onClick={() => addFavorite(article)}>Add to Favorites</button>
          </div>
        ))}
      </div>
      <h2>Favorites</h2>
      <div>
        {favorites.map(article => (
          <div key={article.url}>
            <h3>{article.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
