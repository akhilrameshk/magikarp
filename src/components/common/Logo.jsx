'use client';
import Image from 'next/image';
import Link from 'next/link';

export default function Logo({ height = 44, withText = true, href = '/' }) {
  const src = withText ? '/logo.png' : '/logo-mark.png';
  const ratio = withText ? 1553 / 1024 : 994 / 1024;
  return (
    <Link href={href} aria-label="Magikarp - Home" style={{ display: 'inline-flex', lineHeight: 0 }}>
      <Image src={src} alt="Magikarp logo" width={Math.round(height * ratio)} height={height} priority />
    </Link>
  );
}
