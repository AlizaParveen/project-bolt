"use client";

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';

export interface AnalyticsData {
  id: string;
  platform_name: string;
  metric_type: string;
  metric_value: number;
  date: string;
}

export interface PostData {
  id: string;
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
}

export function useAnalytics() {
  const { user } = useAuth();
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData[]>([]);
  const [postsData, setPostsData] = useState<PostData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchAnalyticsData();
      fetchPostsData();
      
      // Set up real-time subscriptions
      const analyticsSubscription = supabase
        .channel('analytics_changes')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'analytics_data',
            filter: `user_id=eq.${user.id}`,
          },
          () => {
            fetchAnalyticsData();
          }
        )
        .subscribe();

      const postsSubscription = supabase
        .channel('posts_changes')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'posts',
            filter: `user_id=eq.${user.id}`,
          },
          () => {
            fetchPostsData();
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(analyticsSubscription);
        supabase.removeChannel(postsSubscription);
      };
    }
  }, [user]);

  const fetchAnalyticsData = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('analytics_data')
        .select('*')
        .eq('user_id', user.id)
        .order('date', { ascending: false });

      if (error) throw error;
      setAnalyticsData(data || []);
    } catch (error) {
      console.error('Error fetching analytics data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPostsData = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('user_id', user.id)
        .order('posted_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      setPostsData(data || []);
    } catch (error) {
      console.error('Error fetching posts data:', error);
    }
  };

  const addAnalyticsData = async (data: Omit<AnalyticsData, 'id'>) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('analytics_data')
        .insert([{ ...data, user_id: user.id }]);

      if (error) throw error;
    } catch (error) {
      console.error('Error adding analytics data:', error);
    }
  };

  const addPostData = async (data: Omit<PostData, 'id'>) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('posts')
        .insert([{ ...data, user_id: user.id }]);

      if (error) throw error;
    } catch (error) {
      console.error('Error adding post data:', error);
    }
  };

  // Generate sample data for demo purposes
  const generateSampleData = async () => {
    if (!user) return;

    const platforms = ['Instagram', 'YouTube', 'Twitter', 'TikTok'];
    const metricTypes = ['followers', 'engagement_rate', 'reach', 'impressions'];
    
    // Generate analytics data for the last 30 days
    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      for (const platform of platforms) {
        for (const metricType of metricTypes) {
          let value = 0;
          switch (metricType) {
            case 'followers':
              value = Math.floor(Math.random() * 10000) + 50000;
              break;
            case 'engagement_rate':
              value = Math.random() * 15 + 2;
              break;
            case 'reach':
              value = Math.floor(Math.random() * 50000) + 10000;
              break;
            case 'impressions':
              value = Math.floor(Math.random() * 100000) + 20000;
              break;
          }
          
          await addAnalyticsData({
            platform_name: platform,
            metric_type: metricType,
            metric_value: value,
            date: date.toISOString().split('T')[0],
          });
        }
      }
    }

    // Generate sample posts
    const postTypes = ['image', 'video', 'carousel', 'story', 'reel'];
    const sampleContent = [
      'Amazing sunset today! 🌅',
      'Behind the scenes of my latest project',
      'Tips for better content creation',
      'Throwback to this incredible moment',
      'New video is live! Check it out',
    ];

    for (let i = 0; i < 20; i++) {
      const platform = platforms[Math.floor(Math.random() * platforms.length)];
      const postType = postTypes[Math.floor(Math.random() * postTypes.length)];
      const content = sampleContent[Math.floor(Math.random() * sampleContent.length)];
      
      const date = new Date();
      date.setDate(date.getDate() - Math.floor(Math.random() * 30));
      
      const likes = Math.floor(Math.random() * 5000) + 100;
      const comments = Math.floor(Math.random() * 500) + 10;
      const shares = Math.floor(Math.random() * 200) + 5;
      const reach = Math.floor(Math.random() * 50000) + 5000;
      const impressions = reach + Math.floor(Math.random() * 20000);
      const engagement_rate = ((likes + comments + shares) / reach) * 100;

      await addPostData({
        platform_name: platform,
        post_id: `post_${i}_${Date.now()}`,
        content,
        post_type: postType,
        likes,
        comments,
        shares,
        reach,
        impressions,
        engagement_rate,
        posted_at: date.toISOString(),
      });
    }
  };

  return {
    analyticsData,
    postsData,
    loading,
    addAnalyticsData,
    addPostData,
    generateSampleData,
    refetch: () => {
      fetchAnalyticsData();
      fetchPostsData();
    },
  };
}