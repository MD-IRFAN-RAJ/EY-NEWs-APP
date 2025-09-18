import React from "react";
import "./NewsCard.css";

function NewsCard({ title, description, author, source, publishedAt, url, imgUrl }) {
  return (
    <div className="news-card">
      <div className="card-image-container">
        <img 
          className="card-image" 
          src={imgUrl} 
          alt={title}
          onError={(e) => {
            e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzEzODQzIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iI2UyZThmMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlIEF2YWlsYWJsZTwvdGV4dD48L3N2Zz4=';
          }}
        />
        <div className="card-source">{source}</div>
      </div>
      
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        
        <p className="card-description">
          {description?.substring(0, 120)}
          {description && description.length > 120 && '...'}
        </p>
        
        <div className="card-meta">
          <div className="card-author">
            <i className="fas fa-user"></i>
            <span>{author || 'Unknown Author'}</span>
          </div>
          
          <div className="card-date">
            <i className="fas fa-calendar-alt"></i>
            <span>{new Date(publishedAt).toLocaleDateString()}</span>
          </div>
        </div>
        
        <a 
          href={url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="card-link"
        >
          Read Full Article
          <i className="fas fa-arrow-right"></i>
        </a>
      </div>
    </div>
  );
}

export default NewsCard;