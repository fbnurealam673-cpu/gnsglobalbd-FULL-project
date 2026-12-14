'use client';
import Link from 'next/link';
// A button that opens the login/register popup (or goes to the dashboard if already logged in).
export default function AuthButton({ mode = 'register', loggedIn, className, children, onClick }) {
  if (loggedIn) return <Link href="/student/dashboard" className={className}>{children}</Link>;
  return <button type="button" className={className} onClick={() => { onClick?.(); window.dispatchEvent(new CustomEvent('open-auth', { detail: { mode } })); }}>{children}</button>;
}
