'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { useRouter } from 'next/navigation';
import { STUDIO_LOGIN_PATH } from '@/lib/admin/paths';

const REQUIRED_CLICKS = 5;
const RESET_MS = 1500;

type Props = {
  className?: string;
  ariaLabel?: string;
  children: React.ReactNode;
};


export function SecretLogoLink({ className, ariaLabel, children }: Props) {
  const clicks = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    clicks.current += 1;
    if (timer.current) clearTimeout(timer.current);

    if (clicks.current >= REQUIRED_CLICKS) {
      event.preventDefault();
      clicks.current = 0;
      router.push(STUDIO_LOGIN_PATH);
      return;
    }

    timer.current = setTimeout(() => {
      clicks.current = 0;
    }, RESET_MS);
  };

  return (
    <Link href="/" className={className} aria-label={ariaLabel} onClick={handleClick}>
      {children}
    </Link>
  );
}
