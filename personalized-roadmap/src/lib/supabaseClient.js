import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://qkwmtelupvjslroqunnz.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFrd210ZWx1cHZqc2xyb3F1bm56Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE1MDQ3NDIsImV4cCI6MjA4NzA4MDc0Mn0.DR-JSnEE561iGm_E9mXtgWOsD6Wvc0LEAIR-XyqSFNM'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
