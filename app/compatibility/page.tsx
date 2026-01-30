'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

// ============================================
// PAGE COMPATIBILITÉ - Redirige vers Synastrie
// ============================================

export default function CompatibilityPage() {
  const router = useRouter();
  
  useEffect(() => {
    // Rediriger vers la page synastrie
    router.replace('/synastry');
  }, [router]);

  return (
    <div className="min-h-screen bg-[var(--aurea-cream)] flex items-center justify-center">
      <p className="text-sm text-[var(--aurea-gray)]">Redirection...</p>
    </div>
  );
}
