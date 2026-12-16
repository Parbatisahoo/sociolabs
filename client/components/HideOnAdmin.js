'use client';
import { usePathname } from 'next/navigation';

// Shows its content on every page except /admin
export default function HideOnAdmin({ children }) {
  const pathname = usePathname();
  return pathname?.startsWith('/admin') ? null : children;
}