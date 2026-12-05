import Link from 'next/link';
export function Button({ href, children, solid = false }: { href: string; children: React.ReactNode; solid?: boolean }) {
  return <Link href={href} className={`btn${solid ? ' solid' : ''}`}>{children}</Link>;
}
