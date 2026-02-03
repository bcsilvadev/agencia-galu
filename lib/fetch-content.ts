
import { createClient } from '@/utils/supabase/server';

export async function getCarouselItems() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('carousel_items')
    .select('*')
    .order('display_order', { ascending: true });

  if (error) {
    console.error('Error fetching carousel items:', error);
    return [];
  }
  return data;
}

export async function getPartners() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('partners')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching partners:', error);
    return [];
  }
  return data;
}

export async function getPortfolioItems() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('portfolio_items')
    .select('*')
    .order('display_order', { ascending: true });

  if (error) {
    console.error('Error fetching portfolio items:', error);
    return [];
  }
  return data;
}

export async function getMissionStats() {
  const supabase = await createClient();
  
  // Fetch counts in parallel
  const [partners, portfolio] = await Promise.all([
    supabase.from('partners').select('*', { count: 'exact', head: true }),
    supabase.from('portfolio_items').select('*', { count: 'exact', head: true })
  ]);

  return {
    partnersCount: partners.count || 0,
    projectsCount: portfolio.count || 0
  };
}

export async function getSiteSettings() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('site_settings')
    .select('*');

  if (error) {
    console.error('Error fetching site settings:', error);
    return {};
  }

  // Convert array to object for easier access
  const settings: Record<string, string> = {};
  data.forEach((item: any) => {
    settings[item.key] = item.value;
  });

  return settings;
}
