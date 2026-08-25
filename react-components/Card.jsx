function Card({ title, description, badge, image, children, onClick }) {
  return (
    <div className={`react-card ${onClick ? 'clickable' : ''}`} onClick={onClick}>
      {badge && <span className="card-badge">{badge}</span>}
      {image && <img src={image} alt={title} className="card-img" />}
      <div className="card-body">
        {title && <h3 className="card-title">{title}</h3>}
        {description && <p className="card-desc">{description}</p>}
        {children}
      </div>
    </div>
  );
}
