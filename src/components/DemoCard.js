import React, { memo } from 'react';
import './DemoCard.css';

function DemoCard({ title, description, badge }) {
  return (
    <article className="demo-card">
      <div className="demo-card__body">
        <h3 className="demo-card__title">{title}</h3>
        <p className="demo-card__desc">{description}</p>
      </div>
      {badge && <span className="demo-card__badge">{badge}</span>}
    </article>
  );
}

export default memo(DemoCard);
