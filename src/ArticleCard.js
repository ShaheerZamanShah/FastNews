import React from 'react';
import './ArticleCard.css';

function ArticleCard({ article, onFavorite, isFavorited }) {
  return (
    <div className="article-card">
      <div className="card-image">
        <img src={article.urlToImage || '/default-news.jpg'} alt={article.title} />
      </div>
      <div className="card-content">
        <h3>{article.title}</h3>
        <div className="card-description">{article.description}</div>
        <div className="card-actions">
          <a className="read-link" href={article.url} target="_blank" rel="noopener noreferrer">Read more</a>
          <button className={`favorite-icon${isFavorited ? ' favorited' : ''}`} onClick={() => onFavorite(article)}>
            &#9733;
          </button>
        </div>
      </div>
    </div>
  );
}

export default ArticleCard;
