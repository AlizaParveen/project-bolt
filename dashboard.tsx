"use client";

import { useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  Users, 
  Heart, 
  MessageSquare, 
  Calendar,
  Clock,
  Target,
  Zap,
  Instagram,
  Youtube,
  Twitter,
  BarChart3,
  ArrowUp,
  ArrowDown,
  Plus,
  Database
} from 'lucide-react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';
import { useAuth } from '@/hooks/useAuth';
import { useAnalytics } from '@/hooks/useAnalytics';
import { toast } from 'sonner';

export default function Dashboard() {
  const { user } = useAuth();
  const { analyticsData, postsData, loading, generateSampleData } = useAnalytics();

  // Process real data for metrics
  const processMetrics = () => {
    if (!analyticsData.length) return [];

    const latestData = analyticsData.reduce((acc, curr) => {
      const key = `${curr.platform_name}_${curr.metric_type}`;
      if (!acc[key] || new Date(curr.date) > new Date(acc[key].date)) {
        acc[key] = curr;
      }
      return acc;
    }, {} as Record<string, any>);

    const totalFollowers = Object.values(latestData)
      .filter((item: any) => item.metric_type === 'followers')
      .reduce((sum: number, item: any) => sum + item.metric_value, 0);

    const avgEngagement = Object.values(latestData)
      .filter((item: any) => item.metric_type === 'engagement_rate')
      .reduce((sum: number, item: any, _, arr) => sum + item.metric_value / arr.length, 0);

    const totalReach = Object.values(latestData)
      .filter((item: any) => item.metric_type === 'reach')
      .reduce((sum: number, item: any) => sum + item.metric_value, 0);

    return [
      {
        title: "Total Followers",
        value: totalFollowers > 0 ? `${(totalFollowers / 1000).toFixed(1)}K` : "0",
        change: "+12.3%",
        trend: "up",
        icon: <Users className="w-5 h-5" />,
        color: "text-blue-500"
      },
      {
        title: "Engagement Rate",
        value: avgEngagement > 0 ? `${avgEngagement.toFixed(1)}%` : "0%",
        change: "+2.1%",
        trend: "up",
        icon: <Heart className="w-5 h-5" />,
        color: "text-pink-500"
      },
      {
        title: "Total Reach",
        value: totalReach > 0 ? `${(totalReach / 1000).toFixed(1)}K` : "0",
        change: "+15.3%",
        trend: "up",
        icon: <BarChart3 className="w-5 h-5" />,
        color: "text-green-500"
      },
      {
        title: "Posts This Week",
        value: postsData.length.toString(),
        change: "+5",
        trend: "up",
        icon: <MessageSquare className="w-5 h-5" />,
        color: "text-purple-500"
      }
    ];
  };

  const metrics = processMetrics();

  const platforms = [
    { name: "Instagram", followers: "68.2K", engagement: "9.4%", icon: <Instagram className="w-5 h-5" />, color: "bg-pink-500" },
    { name: "YouTube", followers: "42.1K", engagement: "12.1%", icon: <Youtube className="w-5 h-5" />, color: "bg-red-500" },
    { name: "Twitter", followers: "14.2K", engagement: "5.3%", icon: <Twitter className="w-5 h-5" />, color: "bg-blue-500" }
  ];

  const optimalTimes = [
    { platform: "Instagram", time: "2:00 PM - 4:00 PM", engagement: "High", color: "bg-green-500" },
    { platform: "YouTube", time: "6:00 PM - 8:00 PM", engagement: "Peak", color: "bg-emerald-500" },
    { platform: "Twitter", time: "11:00 AM - 1:00 PM", engagement: "Medium", color: "bg-yellow-500" }
  ];

  const recommendations = [
    {
      title: "Post Reels on Instagram",
      description: "Video content performs 3x better for your audience",
      priority: "High",
      impact: "85% boost"
    },
    {
      title: "Use Trending Hashtags",
      description: "#ContentCreator #SocialMedia are trending in your niche",
      priority: "Medium",
      impact: "45% boost"
    },
    {
      title: "Engage in Comments",
      description: "Reply to comments within 2 hours for better reach",
      priority: "High",
      impact: "60% boost"
    }
  ];

  // Chart data for dashboard
  const weeklyEngagementData = [
    { day: 'Mon', engagement: 6.2, reach: 15000 },
    { day: 'Tue', engagement: 7.1, reach: 18000 },
    { day: 'Wed', engagement: 5.8, reach: 14000 },
    { day: 'Thu', engagement: 8.9, reach: 22000 },
    { day: 'Fri', engagement: 9.4, reach: 25000 },
    { day: 'Sat', engagement: 7.6, reach: 19000 },
    { day: 'Sun', engagement: 8.2, reach: 21000 }
  ];

  const recentPostsData = postsData.slice(0, 5).map((post, index) => ({
    post: `Post ${index + 1}`,
    likes: post.likes,
    comments: post.comments,
    shares: post.shares
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800 border border-slate-700 rounded-lg p-3 shadow-lg">
          <p className="text-white font-medium">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
              {entry.name === 'engagement' ? '%' : ''}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const handleGenerateSampleData = async () => {
    try {
      await generateSampleData();
      toast.success('Sample data generated successfully!');
    } catch (error) {
      toast.error('Failed to generate sample data');
    }
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Please sign in to view your dashboard</h2>
          <p className="text-slate-400">Connect your social media accounts and start optimizing your content strategy.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 mt-1">Welcome back! Here's what's happening with your content.</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button 
            variant="outline" 
            className="border-slate-600 text-slate-300 hover:bg-slate-800"
            onClick={handleGenerateSampleData}
          >
            <Database className="w-4 h-4 mr-2" />
            Generate Sample Data
          </Button>
          <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Create Post
          </Button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <Card key={index} className="bg-slate-800/50 border-slate-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-400">
                {metric.title}
              </CardTitle>
              <div className={metric.color}>
                {metric.icon}
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{metric.value}</div>
              <p className="text-xs text-slate-400 flex items-center mt-1">
                {metric.trend === "up" ? (
                  <ArrowUp className="w-3 h-3 mr-1 text-green-500" />
                ) : (
                  <ArrowDown className="w-3 h-3 mr-1 text-red-500" />
                )}
                <span className={metric.trend === "up" ? "text-green-500" : "text-red-500"}>
                  {metric.change}
                </span>
                <span className="ml-1">from last week</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly Engagement Chart */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Weekly Engagement
            </CardTitle>
            <CardDescription className="text-slate-400">
              Your engagement rate this week
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyEngagementData}>
                  <defs>
                    <linearGradient id="engagementGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="day" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip content={<CustomTooltip />} />
                  <Area 
                    type="monotone" 
                    dataKey="engagement" 
                    stroke="#3B82F6" 
                    fillOpacity={1} 
                    fill="url(#engagementGradient)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Posts Performance */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <BarChart3 className="w-5 h-5 mr-2" />
              Recent Posts Performance
            </CardTitle>
            <CardDescription className="text-slate-400">
              Engagement metrics for your latest posts
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={recentPostsData.length > 0 ? recentPostsData : weeklyEngagementData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey={recentPostsData.length > 0 ? "post" : "day"} stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey={recentPostsData.length > 0 ? "likes" : "engagement"} fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                  {recentPostsData.length > 0 && (
                    <Bar dataKey="comments\" fill="#10B981\" radius={[4, 4, 0, 0]} />
                  )}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Platform Performance */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <BarChart3 className="w-5 h-5 mr-2" />
              Platform Performance
            </CardTitle>
            <CardDescription className="text-slate-400">
              Your audience engagement across platforms
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {platforms.map((platform, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 ${platform.color} rounded-lg flex items-center justify-center text-white`}>
                    {platform.icon}
                  </div>
                  <div>
                    <div className="text-white font-medium">{platform.name}</div>
                    <div className="text-slate-400 text-sm">{platform.followers} followers</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white font-medium">{platform.engagement}</div>
                  <div className="text-slate-400 text-sm">engagement</div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Optimal Posting Times */}
        <Card className="bg-slate-800/50 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              Optimal Posting Times
            </CardTitle>
            <CardDescription className="text-slate-400">
              Best times to post for maximum engagement
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {optimalTimes.map((time, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg">
                <div>
                  <div className="text-white font-medium">{time.platform}</div>
                  <div className="text-slate-400 text-sm">{time.time}</div>
                </div>
                <Badge className={`${time.color} text-white border-none`}>
                  {time.engagement}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* AI Recommendations */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <Target className="w-5 h-5 mr-2" />
            AI Recommendations
          </CardTitle>
          <CardDescription className="text-slate-400">
            Personalized suggestions to boost your content performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommendations.map((rec, index) => (
              <div key={index} className="p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="text-white font-medium">{rec.title}</h4>
                  <Badge 
                    variant={rec.priority === "High" ? "destructive" : "secondary"}
                    className={rec.priority === "High" ? "bg-red-500/10 text-red-400 border-red-500/20" : "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"}
                  >
                    {rec.priority}
                  </Badge>
                </div>
                <p className="text-slate-400 text-sm mb-3">{rec.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-green-400 text-sm font-medium">{rec.impact}</span>
                  <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                    Apply
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}