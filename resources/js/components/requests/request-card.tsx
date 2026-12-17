import { type ReactNode } from 'react';
import { type RequestItem } from '@/types/request';
import StatusBadge from './status-badge';
import './request-card.css';

export default function RequestCard({ item, actions }: { item: RequestItem; actions?: ReactNode }) {
  return (
    <article className="request-card">
      <img className="request-card__image" src={item.image} alt={item.title} />

      <div className="request-card__body">
        <div className="request-card__head">
          <h3 className="request-card__title">{item.title}</h3>
          <span className="request-card__date">{item.date}</span>
        </div>

        <p className="request-card__desc">{item.description}</p>

        <div className="request-card__tags">
          {item.tags.map((t) => <StatusBadge key={t.label} {...t} />)}
        </div>

        {actions && <div className="request-card__actions">{actions}</div>}
      </div>
    </article>
  );
}