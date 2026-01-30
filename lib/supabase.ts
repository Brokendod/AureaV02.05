import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Types
export interface User {
  id: string;
  email: string;
  created_at: string;
  is_premium: boolean;
  premium_until: string | null;
  streak_count: number;
  streak_last: string | null;
}

export interface BirthData {
  id: string;
  user_id: string;
  birth_date: string;
  birth_time: string;
  birth_place: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export interface NatalChart {
  id: string;
  user_id: string;
  sun_sign: string;
  sun_degree: number;
  moon_sign: string;
  moon_degree: number;
  rising_sign: string;
  rising_degree: number;
  planets: Record<string, any>;
  houses: Record<string, any>;
  aspects: Record<string, any>[];
}

export interface JournalEntry {
  id: string;
  user_id: string;
  entry_date: string;
  mood: number;
  note: string | null;
  tags: string[];
  transits: Record<string, any>;
  created_at: string;
}

// Auth helpers
export async function signInWithEmail(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
}

export async function signUpWithEmail(email: string, password: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });
  return { data, error };
}

export async function signInWithGoogle() {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/home`,
    },
  });
  return { data, error };
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  return { error };
}

export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

// User profile helpers
export async function getUserProfile(userId: string): Promise<User | null> {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();
  
  if (error) return null;
  return data;
}

export async function updateStreak(userId: string, count: number) {
  const { error } = await supabase
    .from('users')
    .update({ 
      streak_count: count, 
      streak_last: new Date().toISOString().split('T')[0] 
    })
    .eq('id', userId);
  
  return { error };
}

// Birth data helpers
export async function saveBirthData(data: Omit<BirthData, 'id'>) {
  const { data: result, error } = await supabase
    .from('birth_data')
    .upsert(data, { onConflict: 'user_id' })
    .select()
    .single();
  
  return { data: result, error };
}

export async function getBirthData(userId: string): Promise<BirthData | null> {
  const { data, error } = await supabase
    .from('birth_data')
    .select('*')
    .eq('user_id', userId)
    .single();
  
  if (error) return null;
  return data;
}

// Natal chart helpers
export async function saveNatalChart(chart: Omit<NatalChart, 'id'>) {
  const { data, error } = await supabase
    .from('natal_charts')
    .upsert(chart, { onConflict: 'user_id' })
    .select()
    .single();
  
  return { data, error };
}

export async function getNatalChart(userId: string): Promise<NatalChart | null> {
  const { data, error } = await supabase
    .from('natal_charts')
    .select('*')
    .eq('user_id', userId)
    .single();
  
  if (error) return null;
  return data;
}

// Journal helpers
export async function saveJournalEntry(entry: Omit<JournalEntry, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('journal_entries')
    .insert(entry)
    .select()
    .single();
  
  return { data, error };
}

export async function getJournalEntries(userId: string, limit = 30) {
  const { data, error } = await supabase
    .from('journal_entries')
    .select('*')
    .eq('user_id', userId)
    .order('entry_date', { ascending: false })
    .limit(limit);
  
  return { data, error };
}

export async function getTodayEntry(userId: string): Promise<JournalEntry | null> {
  const today = new Date().toISOString().split('T')[0];
  const { data, error } = await supabase
    .from('journal_entries')
    .select('*')
    .eq('user_id', userId)
    .eq('entry_date', today)
    .single();
  
  if (error) return null;
  return data;
}
