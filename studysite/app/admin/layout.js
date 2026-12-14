import './admin.css';
export const metadata = { title: 'Admin', robots: { index: false, follow: false } };
export default function AdminLayout({ children }) {
  return (<div className="wp"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" />{children}</div>);
}
