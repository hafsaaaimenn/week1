import React from 'react';

/**
 * Reusable Card Component
 * @param {string} title - Card title
 * @param {string} subtitle - Optional card subtitle/badge
 * @param {string} description - Main card body content text
 * @param {string} category - Category tag
 * @param {React.ReactNode} children - Optional custom actions or elements inside the card
 */
export function Card({ title, subtitle, description, category, children }) {
  return (
    <div className="react-card">
      <div className="card-header">
        {category && <span className="card-category-badge">{category}</span>}
        {subtitle && <span className="card-subtitle">{subtitle}</span>}
      </div>

      <h3 className="card-title">{title}</h3>
      {description && <p className="card-description">{description}</p>}

      {children && <div className="card-body-extra">{children}</div>}
    </div>
  );
}

export default Card;
