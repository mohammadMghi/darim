import { Link, usePage } from '@inertiajs/react';
import { proNav, reqNav } from '@/config/navigation';
import './sidebar.css';

type SidebarProps = {
  is_requster?: boolean;
};

type SharedProps = {
  auth: {
    user: {
      name: string;
      avatar?: string;
    } | null;
  };
};

export default function Sidebar({
  is_requster = false,
}: SidebarProps) {
  const { props, url } = usePage<SharedProps>();
  const user = props.auth?.user;

  const navigation = is_requster ? reqNav : proNav;

  return (
    <aside className="sidebar">
      <div className="sidebar__user">
        <img
          className="sidebar__avatar"
          src={user?.avatar ?? '/images/avatar.png'}
          alt=""
        />
        <span className="sidebar__name">
          {user?.name ?? 'مهمان'}
        </span>
      </div>

      <nav className="sidebar__nav">
        {navigation.map(({ title, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={`sidebar__link ${
              url.startsWith(href) ? 'is-active' : ''
            }`}
          >
            <Icon size={20} />
            {title}
          </Link>
        ))}
      </nav>
    </aside>
  );
}