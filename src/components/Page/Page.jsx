import { NavLink } from 'react-router';
import { IconBrandGithub, IconWorldPin } from '@tabler/icons-react';
import './Page.scss';

export default function Page ({ children }) {
  return (
    <div className="page">
      <aside className="sidebar">
        <h2 className="m-0">
          <IconWorldPin size={32} />
          City Explorer
        </h2>
        <a
          href="https://github.com/danieldrave/react-countries-app"
          target="_blank"
        >
          <IconBrandGithub />
          <span>View on GitHub</span>
        </a>
      </aside>
      <main className="content">
        {children}
      </main>
    </div>
  )
}