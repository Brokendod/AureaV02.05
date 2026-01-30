'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getUserProfile, UserProfile } from '@/lib/user-profile';
import { getDayForecast, getMonthForecasts, DayForecast, LifeArea } from '@/lib/favorable-days';
import { SIGN_DESCRIPTIONS, ZODIAC_SYMBOLS, Planet, ZodiacSign } from '@/lib/astro';

// ============================================
// COMPOSANTS
// ============================================

function BottomNav({ active }: { active: string }) {
  const items = [
    { id: 'home', label: 'Accueil', icon: '◯', href: '/home' },
    { id: 'chart', label: 'Thème', icon: '◐', href: '/chart' },
    { id: 'calendar', label: 'Calendrier', icon: '▦', href: '/calendar' },
    { id: 'synastry', label: 'Synastrie', icon: '♡', href: '/synastry' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-[88px] bg-[var(--aurea-cream)] border-t border-[var(--aurea-cream-dark)] flex justify-around items-start pt-4 z-50">
      {items.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          className={`flex flex-col items-center gap-1.5 ${
            active === item.id ? 'opacity-100' : 'opacity-35'
          } transition-opacity`}
        >
          <span className="text-xl h-6 flex items-center">{item.icon}</span>
          <span className="text-[9px] uppercase tracking-wide">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}

function CalendarGrid({ 
  forecasts, 
  selectedDate, 
  onSelectDate,
  currentMonth,
  currentYear
}: { 
  forecasts: DayForecast[];
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  currentMonth: number;
  currentYear: number;
}) {
  const dayNames = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  const today = new Date();
  
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
  
  let startDay = firstDayOfMonth.getDay() - 1;
  if (startDay < 0) startDay = 6;
  
  const daysInMonth = lastDayOfMonth.getDate();
  const totalCells = Math.ceil((startDay + daysInMonth) / 7) * 7;
  
  const getIndicatorClass = (level: string) => {
    switch (level) {
      case 'excellent': return 'bg-[var(--aurea-sage)]';
      case 'good': return 'bg-[#7D9B6A]';
      case 'challenging': return 'bg-[#D4A043]';
      case 'difficult': return 'bg-[var(--aurea-terracotta)]';
      default: return '';
    }
  };

  const cells = [];
  for (let i = 0; i < totalCells; i++) {
    const dayNumber = i - startDay + 1;
    const isCurrentMonth = dayNumber > 0 && dayNumber <= daysInMonth;
    const date = new Date(currentYear, currentMonth, dayNumber);
    const forecast = forecasts.find(f => f.date.getDate() === dayNumber);
    
    const isToday = isCurrentMonth && 
      date.getDate() === today.getDate() && 
      date.getMonth() === today.getMonth() && 
      date.getFullYear() === today.getFullYear();
    
    const isSelected = isCurrentMonth &&
      date.getDate() === selectedDate.getDate() && 
      date.getMonth() === selectedDate.getMonth() && 
      date.getFullYear() === selectedDate.getFullYear();

    cells.push(
      <div
        key={i}
        onClick={() => isCurrentMonth && onSelectDate(date)}
        className={`aspect-square flex flex-col items-center justify-center text-sm relative cursor-pointer transition-colors
          ${!isCurrentMonth ? 'opacity-25' : ''}
          ${isSelected ? 'bg-[var(--aurea-black)] text-[var(--aurea-cream)]' : ''}
          ${!isSelected && isCurrentMonth ? 'hover:bg-[var(--aurea-cream-dark)]' : ''}
        `}
      >
        {forecast && forecast.overall.level !== 'neutral' && !isSelected && (
          <div className={`absolute top-1 w-1.5 h-1.5 rounded-full ${getIndicatorClass(forecast.overall.level)}`} />
        )}
        <span className={isToday && !isSelected ? 'font-medium' : ''}>
          {isCurrentMonth ? dayNumber : ''}
        </span>
        {isToday && !isSelected && (
          <div className="absolute bottom-1 w-1 h-1 rounded-full bg-[var(--aurea-terracotta)]" />
        )}
      </div>
    );
  }

  return (
    <div className="px-6">
      <div className="grid grid-cols-7 gap-0.5">
        {dayNames.map((day, i) => (
          <div key={i} className="text-center text-[10px] text-[var(--aurea-gray)] py-3">
            {day}
          </div>
        ))}
        {cells}
      </div>
    </div>
  );
}

function Legend() {
  const items = [
    { label: 'Favorable', color: 'bg-[var(--aurea-sage)]' },
    { label: 'Délicat', color: 'bg-[var(--aurea-terracotta)]' }
  ];

  return (
    <div className="flex justify-center gap-8 py-4 text-[11px] text-[var(--aurea-gray)]">
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-2">
          <div className={`w-1.5 h-1.5 rounded-full ${item.color}`} />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}

function DayDetail({ forecast, date }: { forecast: DayForecast | null; date: Date }) {
  if (!forecast) return null;

  const dayNames = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
  
  const areaNames: Record<LifeArea, string> = {
    love: 'Amour',
    career: 'Carrière',
    finance: 'Finances',
    health: 'Santé',
    creativity: 'Créativité',
    travel: 'Voyages',
    communication: 'Communication',
    spirituality: 'Spiritualité'
  };

  const getScoreDisplay = (score: number) => {
    const dots = Math.round(score / 20);
    return '●'.repeat(dots) + '○'.repeat(5 - dots);
  };

  const topAreas = Object.entries(forecast.areas)
    .sort((a, b) => b[1].score - a[1].score)
    .slice(0, 4);

  return (
    <div className="mx-6 mt-6 p-5 bg-[var(--aurea-cream-dark)]">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-1">
            {date.toDateString() === new Date().toDateString() ? 'Aujourd\'hui' : dayNames[date.getDay()]}
          </p>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem' }}>
            {date.getDate()} {['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'][date.getMonth()]}
          </p>
        </div>
        <span style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem' }}>
          {forecast.overall.score}
        </span>
      </div>
      
      <p style={{ fontFamily: 'var(--font-serif)', fontSize: '0.95rem', lineHeight: 1.6 }} className="mb-4">
        {forecast.overall.advice}
      </p>

      <div className="pt-4 border-t border-[var(--aurea-cream-darker)]">
        <p className="text-[10px] uppercase tracking-widest text-[var(--aurea-gray)] mb-3">
          Domaines favorables
        </p>
        {topAreas.map(([area, rating]) => (
          <div key={area} className="flex justify-between items-center py-2">
            <span className="text-sm">{areaNames[area as LifeArea]}</span>
            <span className="text-xs text-[var(--aurea-sage)]">{getScoreDisplay(rating.score)}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-[var(--aurea-cream-darker)] flex items-center gap-3">
        <span className="text-lg">{ZODIAC_SYMBOLS[forecast.moonSign]}</span>
        <div>
          <p className="text-sm">Lune en {SIGN_DESCRIPTIONS[forecast.moonSign].nameFr}</p>
          <p className="text-xs text-[var(--aurea-gray)]">{forecast.moonPhase}</p>
        </div>
      </div>
    </div>
  );
}

// ============================================
// PAGE PRINCIPALE
// ============================================

export default function CalendarPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    const userProfile = getUserProfile();
    
    if (!userProfile) {
      router.push('/onboarding');
      return;
    }
    
    setProfile(userProfile);
    setIsLoading(false);
  }, [router]);

  const forecasts = useMemo(() => {
    if (!profile) return [];
    
    const natalChart: Record<Planet, ZodiacSign> = {
      Sun: profile.natalChart.sun.sign,
      Moon: profile.natalChart.moon.sign,
      Mercury: profile.natalChart.planets.Mercury.sign,
      Venus: profile.natalChart.planets.Venus.sign,
      Mars: profile.natalChart.planets.Mars.sign,
      Jupiter: profile.natalChart.planets.Jupiter.sign,
      Saturn: profile.natalChart.planets.Saturn.sign,
      Uranus: profile.natalChart.planets.Uranus.sign,
      Neptune: profile.natalChart.planets.Neptune.sign,
      Pluto: profile.natalChart.planets.Pluto.sign
    };
    
    return getMonthForecasts(currentYear, currentMonth, natalChart);
  }, [profile, currentMonth, currentYear]);

  const selectedForecast = useMemo(() => {
    return forecasts.find(f => 
      f.date.getDate() === selectedDate.getDate() &&
      f.date.getMonth() === selectedDate.getMonth() &&
      f.date.getFullYear() === selectedDate.getFullYear()
    ) || null;
  }, [forecasts, selectedDate]);

  const navigateMonth = (direction: number) => {
    let newMonth = currentMonth + direction;
    let newYear = currentYear;
    
    if (newMonth > 11) {
      newMonth = 0;
      newYear++;
    } else if (newMonth < 0) {
      newMonth = 11;
      newYear--;
    }
    
    setCurrentMonth(newMonth);
    setCurrentYear(newYear);
  };

  const monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];

  if (isLoading || !profile) {
    return (
      <div className="min-h-screen bg-[var(--aurea-cream)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border border-[var(--aurea-black)] rounded-full mx-auto mb-4 animate-pulse" />
          <p className="text-sm text-[var(--aurea-gray)]">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[var(--aurea-cream)] pb-28">
      <header className="pt-16 px-8 pb-6 flex justify-between items-center">
        <button 
          onClick={() => navigateMonth(-1)}
          className="text-xl opacity-50 hover:opacity-100 transition-opacity p-2"
        >
          ←
        </button>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', fontWeight: 400 }}>
          {monthNames[currentMonth]} {currentYear}
        </h1>
        <button 
          onClick={() => navigateMonth(1)}
          className="text-xl opacity-50 hover:opacity-100 transition-opacity p-2"
        >
          →
        </button>
      </header>

      <CalendarGrid 
        forecasts={forecasts}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        currentMonth={currentMonth}
        currentYear={currentYear}
      />

      <Legend />

      <DayDetail forecast={selectedForecast} date={selectedDate} />

      <BottomNav active="calendar" />
    </main>
  );
}
