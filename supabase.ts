import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      connected_platforms: {
        Row: {
          id: string;
          user_id: string;
          platform_name: string;
          platform_user_id: string;
          access_token: string;
          refresh_token: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          platform_name: string;
          platform_user_id: string;
          access_token: string;
          refresh_token?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          platform_name?: string;
          platform_user_id?: string;
          access_token?: string;
          refresh_token?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      analytics_data: {
        Row: {
          id: string;
          user_id: string;
          platform_name: string;
          metric_type: string;
          metric_value: number;
          date: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          platform_name: string;
          metric_type: string;
          metric_value: number;
          date: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          platform_name?: string;
          metric_type?: string;
          metric_value?: number;
          date?: string;
          created_at?: string;
        };
      };
      posts: {
        Row: {
          id: string;
          user_id: string;
          platform_name: string;
          post_id: string;
          content: string;
          post_type: string;
          likes: number;
          comments: number;
          shares: number;
          reach: number;
          impressions: number;
          engagement_rate: number;
          posted_at: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          platform_name: string;
          post_id: string;
          content: string;
          post_type: string;
          likes?: number;
          comments?: number;
          shares?: number;
          reach?: number;
          impressions?: number;
          engagement_rate?: number;
          posted_at: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          platform_name?: string;
          post_id?: string;
          content?: string;
          post_type?: string;
          likes?: number;
          comments?: number;
          shares?: number;
          reach?: number;
          impressions?: number;
          engagement_rate?: number;
          posted_at?: string;
          created_at?: string;
        };
      };
    };
  };
};