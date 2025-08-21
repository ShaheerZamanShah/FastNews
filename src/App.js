
import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [articles, setArticles] = useState([]);
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem('favorites')) || []
  );
  const [visibleCount, setVisibleCount] = useState(6);
  const [tab, setTab] = useState('news');

  useEffect(() => {
    fetch('http://localhost:5000/api/articles')
      .then(res => res.json())
      .then(data => setArticles(data));
  }, []);

  const addFavorite = article => {
    if (!favorites.some(fav => fav.url === article.url)) {
      const updated = [...favorites, article];
      setFavorites(updated);
      localStorage.setItem('favorites', JSON.stringify(updated));
    }
  };

  const removeFavorite = url => {
    const updated = favorites.filter(fav => fav.url !== url);
    setFavorites(updated);
    localStorage.setItem('favorites', JSON.stringify(updated));
  };

  const handleSeeMore = () => {
    setVisibleCount(prev => prev + 6);
  };

  const featured = articles[0];

  return (
    <div className="app-container">
      <header className="site-header">
        <div className="header-content">
          <div className="site-title">News Portal</div>
          <nav className="main-nav">
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">World</a></li>
              <li><a href="#">Tech</a></li>
              <li><a href="#">Business</a></li>
            </ul>
          </nav>
          <button className="subscribe-btn">Subscribe</button>
        </div>
      </header>

      <main className="main-content">
        {featured && (
          <section className="featured-article">
            <div className="featured-image">
              <img src={featured.urlToImage} alt={featured.title} />
            </div>
            <div className="featured-content">
              <span className="category-tag">Featured</span>
              <h2>{featured.title}</h2>
              <div className="featured-description">{featured.description}</div>
              <div className="article-meta">
                <span>{featured.author}</span>
                <span>{new Date(featured.publishedAt).toLocaleDateString()}</span>
              </div>
              <div className="article-actions">
                <a className="read-btn" href={featured.url} target="_blank" rel="noopener noreferrer">Read Full Article</a>
                <button className={`favorite-btn${favorites.some(fav => fav.url === featured.url) ? ' favorited' : ''}`} onClick={() => addFavorite(featured)}>
                  {favorites.some(fav => fav.url === featured.url) ? 'Favorited' : 'Add to Favorites'}
                </button>
              </div>
            </div>
          </section>
        )}

        <div className="content-tabs">
          <button className={`tab-button${tab === 'news' ? ' active' : ''}`} onClick={() => setTab('news')}>Latest News</button>
          <button className={`tab-button${tab === 'favorites' ? ' active' : ''}`} onClick={() => setTab('favorites')}>Favorites</button>
        </div>

        {tab === 'news' && (
          <section>
            <h2 className="section-title">Top Headlines</h2>
            <div className="news-grid">
              {articles.slice(1, visibleCount).map(article => (
                <div key={article.url || article._id} className="news-card">
                  <div className="card-image">
                    <img src={article.urlToImage} alt={article.title} />
                  </div>
                  <div className="card-content">
                    <h3>{article.title}</h3>
                    <div className="card-description">{article.description}</div>
                    <div className="card-actions">
                      <a className="read-link" href={article.url} target="_blank" rel="noopener noreferrer">Read more</a>
                      <button className={`favorite-icon${favorites.some(fav => fav.url === article.url) ? ' favorited' : ''}`} onClick={() => addFavorite(article)}>
                        &#9733;
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {visibleCount < articles.length && (
              <div className="see-more-container">
                <button className="see-more-btn" onClick={handleSeeMore}>See More</button>
              </div>
            )}
          </section>
        )}

        {tab === 'favorites' && (
          <section className="favorites-section">
            <h2 className="section-title">Your Favorites</h2>
            {favorites.length === 0 ? (
              <div className="empty-state">No favorite articles yet.</div>
            ) : (
              <div className="favorites-grid">
                {favorites.map(article => (
                  <div key={article.url || article._id} className="favorite-card">
                    <div className="favorite-content">
                      <h3>{article.title}</h3>
                      <div>{article.author}</div>
                      <div>{new Date(article.publishedAt).toLocaleDateString()}</div>
                      <a className="read-link" href={article.url} target="_blank" rel="noopener noreferrer">Read more</a>
                      <button className="favorite-btn" onClick={() => removeFavorite(article.url)}>Remove</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </main>

      <footer className="site-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>About</h3>
            <p>Stay updated with the latest news from around the world. Powered by NewsAPI.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">World</a></li>
              <li><a href="#">Tech</a></li>
              <li><a href="#">Business</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Subscribe</h4>
            <form className="subscribe-form" onSubmit={e => e.preventDefault()}>
              <input type="email" placeholder="Your email" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="footer-bottom">&copy; {new Date().getFullYear()} News Portal. All rights reserved.</div>
      </footer>
    </div>
  );
}

export default App;
