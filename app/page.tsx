'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

// ============================================
// PAGE DE LANDING MINIMALISTE
// ============================================

export default function LandingPage() {
  const router = useRouter();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Check if already onboarded
    const profile = localStorage.getItem('aurea_user_profile');
    if (profile) {
      router.push('/home');
      return;
    }
    setIsLoaded(true);
  }, [router]);

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-[var(--aurea-cream)] flex items-center justify-center">
        <div className="w-8 h-8 border border-[var(--aurea-black)] rounded-full animate-pulse" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--aurea-cream)]">
      
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-8 py-20 relative">
        {/* Subtle decorative elements */}
        <div className="absolute top-20 left-10 text-3xl opacity-5">☉</div>
        <div className="absolute top-40 right-16 text-2xl opacity-5">☽</div>
        <div className="absolute bottom-32 left-20 text-xl opacity-5">♃</div>
        <div className="absolute bottom-20 right-10 text-2xl opacity-5">↑</div>
        
        {/* Logo */}
        <div className="mb-12">
          <h1 style={{ 
            fontFamily: 'var(--font-serif)', 
            fontSize: '3rem',
            fontWeight: 300,
            letterSpacing: '0.2em'
          }}>
            AUREA
          </h1>
        </div>
        
        {/* Tagline */}
        <p className="text-center text-[var(--aurea-gray)] mb-4 max-w-xs">
          Votre compagnon astrologique personnel
        </p>
        
        <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }} className="text-center mb-12 max-w-sm leading-relaxed">
          Découvrez vos transits, suivez les cycles lunaires, connectez-vous à votre thème natal.
        </p>
        
        {/* CTA */}
        <button
          onClick={() => router.push('/onboarding')}
          className="px-12 py-4 bg-[var(--aurea-black)] text-[var(--aurea-cream)] text-[11px] uppercase tracking-[0.15em]"
        >
          Commencer
        </button>
        
        {/* Trust badges */}
        <div className="flex items-center gap-6 mt-12 text-[10px] text-[var(--aurea-gray)] uppercase tracking-wider">
          <span>Gratuit</span>
          <span>·</span>
          <span>Données privées</span>
          <span>·</span>
          <span>2 minutes</span>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-8 border-t border-[var(--aurea-cream-dark)]">
        <div className="max-w-md mx-auto">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--aurea-gray)] text-center mb-12">
            Fonctionnalités
          </p>
          
          <div className="space-y-8">
            {[
              {
                icon: '◐',
                title: 'Thème natal complet',
                description: 'Vos 10 planètes, 12 maisons et aspects — le portrait astrologique complet.'
              },
              {
                icon: '◯',
                title: 'Transits personnalisés',
                description: 'Des insights quotidiens basés sur votre thème unique, pas des généralités.'
              },
              {
                icon: '☽',
                title: 'Cycles lunaires',
                description: 'Suivez les phases de la lune et leur influence sur votre vie.'
              },
              {
                icon: '◇',
                title: 'Journal cosmique',
                description: 'Notez votre humeur et découvrez vos patterns personnels.'
              }
            ].map((feature, i) => (
              <div key={i} className="flex gap-5">
                <span className="text-2xl opacity-30 w-8">{feature.icon}</span>
                <div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.1rem' }} className="mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[var(--aurea-gray)] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-8 bg-[var(--aurea-cream-dark)]">
        <div className="max-w-md mx-auto">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--aurea-gray)] text-center mb-12">
            Comment ça marche
          </p>
          
          <div className="space-y-6">
            {[
              { num: '01', text: 'Entrez vos données de naissance' },
              { num: '02', text: 'Découvrez votre thème natal' },
              { num: '03', text: 'Recevez des insights personnalisés' }
            ].map((step, i) => (
              <div key={i} className="flex items-center gap-5 py-4 border-b border-[var(--aurea-cream-darker)] last:border-0">
                <span className="text-[10px] tracking-wider text-[var(--aurea-gray)]">{step.num}</span>
                <span className="text-sm">{step.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-8 text-center">
        <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }} className="mb-8">
          Prêt à découvrir<br />votre carte du ciel ?
        </p>
        
        <button
          onClick={() => router.push('/onboarding')}
          className="px-12 py-4 bg-[var(--aurea-black)] text-[var(--aurea-cream)] text-[11px] uppercase tracking-[0.15em]"
        >
          Commencer gratuitement
        </button>
      </section>

      {/* Footer */}
      <footer className="py-8 px-8 border-t border-[var(--aurea-cream-dark)] text-center">
        <p className="text-[10px] text-[var(--aurea-gray)]">
          Aurea — Fait avec ✨ et les étoiles
        </p>
      </footer>
    </div>
  );
}
