import Link from 'next/link';
export default function NotFound() {
  return (
    <div style={{ minHeight: '70vh', display: 'grid', placeItems: 'center', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <div><h1>Page not found</h1><p><Link href="/">Back to home</Link></p></div>
    </div>
  );
}
