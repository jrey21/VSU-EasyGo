import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://tsqcekhacmsoueolzkax.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRzcWNla2hhY21zb3Vlb2x6a2F4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgyMTYzMzUsImV4cCI6MjA3Mzc5MjMzNX0.BwZIEJXZxv2PMq-bQrl3IICLmEi0CJB1mSOKlMSwW40';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);