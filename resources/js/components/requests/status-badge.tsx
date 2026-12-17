import { type Tone } from '@/types/request';
import './status-badge.css';

export default function StatusBadge({ label, tone = 'neutral' }: { label: string; tone?: Tone }) {
  return <span className={`badge badge--${tone}`}>{label}</span>;
}