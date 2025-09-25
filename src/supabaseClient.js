// src/SupabaseClient.js
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://iahhnvoshjiiwtmpshoj.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlhaGhudm9zaGppaXd0bXBzaG9qIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg3MjAyNTgsImV4cCI6MjA3NDI5NjI1OH0.bQzL-tg_rwKWMxmW0pI-WDYGKbkt0MWGyKXBezseVUA';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);