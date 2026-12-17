import { Bell, Search, Settings } from 'lucide-react';
import './topbar.css';

export default function Topbar() {
  return (
    <header className="topbar">
      <button className="topbar__btn topbar__btn--alert"><Bell size={25} /></button>
      <button className="topbar__btn topbar__btn--primary"><Settings size={25} /></button>
      <div className="topbar__search">
        <Search className="topbar__search-icon" size={16} />
        <input className="topbar__input" placeholder="جستجو در درخواست‌ها..." />
      </div>

    </header>
  );
}