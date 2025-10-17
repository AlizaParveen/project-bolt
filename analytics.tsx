"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Heart,
  MessageSquare,
  Share,
  Eye,
  Calendar,
  Download,
  Filter,
  ArrowUp,
  ArrowDown,
  Clock,
  Target
} from 'lucide-react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar
} from 'recharts';

export default function Analytics() {
  const performanceData = [
    { metric: "Reach", value: "124.5K", change: "+15.3%", trend: "up" },
    { metric: "Impressions", value: "456.2K", change: "+8.7%", trend: "up" },
    { metric: "Engagement", value: "42.1K", change: "-2.1%", trend: "down" },
    { metric: "Profile Visits", value: "8.9K", change: "+23.5%", trend: "up" }
  ];

  // Chart data
  const engagementTrendData = [
    { date: 'Jan 1', engagement: 4.2, reach: 12000, impressions: 18000 },
    { date: 'Jan 8', engagement: 5.1, reach: 15000, impressions: 22000 },
    { date: 'Jan 15', engagement: 4.8, reach: 14500, impressions: 21000 },
    { date: 'Jan 22', engagement: 6.2, reach: 18000, impressions: 28000 },
    { date: 'Jan 29', engagement: 7.1, reach: 21000, impressions: 32000 },
    { date: 'Feb 5', engagement: 6.8, reach: 19500, impressions: 30000 },
    { date: 'Feb 12', engagement: 8.3, reach: 24000, impressions: 38000 },
    { date: 'Feb 19', engagement: 9.1, reach: 26500, impressions: 42000 },
    { date: 'Feb 26', engagement: 8.7, reach: 25000, impressions: 40000 },
    { date: 'Mar 5', engagement: 10.2, reach: 30000, impressions: 48000 }
  ];

  const platformData = [
    { platform: 'Instagram', engagement: 92, followers: 68200, color: '#E1306C' },
    { platform: 'YouTube', engagement: 78, followers: 42100, color: '#FF0000' },
    { platform: 'Twitter', engagement: 45, followers: 14200, color: '#1DA1F2' },
    { platform: 'TikTok', engagement: 65, followers: 28500, color: '#000000' }
  ];

  const contentTypeData = [
    { type: 'Videos', engagement: 12.8, posts: 45, color: '#8B5CF6' },
    { type: 'Images', engagement: 8.4, posts: 89, color: '#3B82F6' },
    { type: 'Carousels', engagement: 10.2, posts: 34, color: '#10B981' },
    { type: 'Stories', engagement: 6.7, posts: 156, color: '#F59E0B' },
    { type: 'Reels', engagement: 15.3, posts: 28, color: '#EF4444' }
  ];

  const hourlyEngagementData = [
    { hour: '6AM', engagement: 2.1 },
    { hour: '9AM', engagement: 4.5 },
    { hour: '12PM', engagement: 7.8 },
    { hour: '3PM', engagement: 9.2 },
    { hour: '6PM', engagement: 8.7 },
    { hour: '9PM', engagement: 6.3 },
    { hour: '12AM', engagement: 3.1 }
  ];

  const followerGrowthData = [
    { month: 'Sep', followers: 45000 },
    { month: 'Oct', followers: 52000 },
    { month: 'Nov', followers: 61000 },
    { month: 'Dec', followers: 68000 },
    { month: 'Jan', followers: 78000 },
    { month: 'Feb', followers: 89000 },
    { month: 'Mar', followers: 102000 }
  ];

  const topPosts = [
    {
      title: "5 Tips for Better Social Media Engagement",
      platform: "Instagram",
      engagement: "9.2%",
      reach: "45.2K",
      likes: "4.1K",
      comments: "234",
      shares: "89"
    },
    {
      title: "Behind the Scenes: Content Creation Process",
      platform: "YouTube",
      engagement: "12.8%",
      reach: "28.7K",
      likes: "3.7K",
      comments: "156",
      shares: "67"
    },
    {
      title: "Quick Photography Tips for Beginners",
      platform: "Instagram",
      engagement: "7.4%",
      reach: "38.1K",
      likes: "2.8K",
      comments: "178",
      shares: "45"
    }
  ];

  const audienceInsights = [
    { age: "18-24", percentage: 35, color: "#3B82F6" },
    { age: "25-34", percentage: 45, color: "#8B5CF6" },
    { age: "35-44", percentage: 15, color: "#10B981" },
    { age: "45+", percentage: 5, color: "#F59E0B" }
  ];

  const timeAnalysis = [
    { day: "Monday", bestTime: "2:00 PM", engagement: "High" },
    { day: "Tuesday", bestTime: "11:00 AM", engagement: "Medium" },
    { day: "Wednesday", bestTime: "3:00 PM", engagement: "High" },
    { day: "Thursday", bestTime: "1:00 PM", engagement: "Peak" },
    { day: "Friday", bestTime: "5:00 PM", engagement: "High" },
    { day: "Saturday", bestTime: "10:00 AM", engagement: "Medium" },
    { day: "Sunday", bestTime: "7:00 PM", engagement: "High" }
  ];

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

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Analytics</h1>
          <p className="text-slate-400 mt-1">Deep insights into your content performance and audience behavior.</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-800">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceData.map((data, index) => (
          <Card key={index} className="bg-slate-800/50 border-slate-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">{data.metric}</p>
                  <p className="text-2xl font-bold text-white">{data.value}</p>
                </div>
                <div className={`flex items-center ${data.trend === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                  {data.trend === 'up' ? (
                    <ArrowUp className="w-4 h-4 mr-1" />
                  ) : (
                    <ArrowDown className="w-4 h-4 mr-1" />
                  )}
                  <span className="text-sm font-medium">{data.change}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-slate-800 border-slate-700">
          <TabsTrigger value="overview" className="data-[state=active]:bg-slate-700">Overview</TabsTrigger>
          <TabsTrigger value="content" className="data-[state=active]:bg-slate-700">Content</TabsTrigger>
          <TabsTrigger value="audience" className="data-[state=active]:bg-slate-700">Audience</TabsTrigger>
          <TabsTrigger value="timing" className="data-[state=active]:bg-slate-700">Timing</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Engagement Trends Chart */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Engagement Trends
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Your engagement rate over the last 30 days
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={engagementTrendData}>
                      <defs>
                        <linearGradient id="engagementGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="date" stroke="#9CA3AF" />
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

            {/* Platform Performance Chart */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Platform Performance
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Engagement by platform this month
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={platformData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="platform" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="engagement" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Follower Growth Chart */}
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Follower Growth
              </CardTitle>
              <CardDescription className="text-slate-400">
                Your audience growth over the last 6 months
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={followerGrowthData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip content={<CustomTooltip />} />
                    <Line 
                      type="monotone" 
                      dataKey="followers" 
                      stroke="#10B981" 
                      strokeWidth={3}
                      dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="content" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Content Type Performance */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Target className="w-5 h-5 mr-2" />
                  Content Type Performance
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Engagement rates by content type
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={contentTypeData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ type, engagement }) => `${type}: ${engagement}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="engagement"
                      >
                        {contentTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Hourly Engagement */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  Hourly Engagement
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Best times to post throughout the day
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={hourlyEngagementData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="hour" stroke="#9CA3AF" />
                      <YAxis stroke="#9CA3AF" />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="engagement" fill="#F59E0B" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Top Performing Content */}
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Target className="w-5 h-5 mr-2" />
                Top Performing Content
              </CardTitle>
              <CardDescription className="text-slate-400">
                Your best posts from the last 30 days
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topPosts.map((post, index) => (
                  <div key={index} className="p-4 bg-slate-900/50 rounded-lg border border-slate-700">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="text-white font-medium mb-1">{post.title}</h4>
                        <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                          {post.platform}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <div className="text-green-400 font-semibold">{post.engagement}</div>
                        <div className="text-slate-400 text-sm">engagement</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 text-center">
                      <div>
                        <div className="text-white font-medium">{post.reach}</div>
                        <div className="text-slate-400 text-xs">Reach</div>
                      </div>
                      <div>
                        <div className="text-white font-medium">{post.likes}</div>
                        <div className="text-slate-400 text-xs">Likes</div>
                      </div>
                      <div>
                        <div className="text-white font-medium">{post.comments}</div>
                        <div className="text-slate-400 text-xs">Comments</div>
                      </div>
                      <div>
                        <div className="text-white font-medium">{post.shares}</div>
                        <div className="text-slate-400 text-xs">Shares</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audience" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Audience Demographics */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  Audience Demographics
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Age distribution of your followers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="90%" data={audienceInsights}>
                      <RadialBar
                        minAngle={15}
                        label={{ position: 'insideStart', fill: '#fff' }}
                        background
                        clockWise
                        dataKey="percentage"
                      />
                      <Tooltip content={<CustomTooltip />} />
                    </RadialBarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Growth Metrics */}
            <Card className="bg-slate-800/50 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Growth Metrics
                </CardTitle>
                <CardDescription className="text-slate-400">
                  Your audience growth this month
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white mb-2">+2,847</div>
                  <div className="text-slate-400">New followers this month</div>
                  <div className="flex items-center justify-center mt-2 text-green-400">
                    <ArrowUp className="w-4 h-4 mr-1" />
                    <span className="text-sm">18.3% increase</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700">
                  <div className="text-center">
                    <div className="text-xl font-semibold text-white">4.2%</div>
                    <div className="text-slate-400 text-sm">Unfollowed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-semibold text-white">8.7%</div>
                    <div className="text-slate-400 text-sm">Growth Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="timing" className="space-y-6">
          <Card className="bg-slate-800/50 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                Optimal Posting Schedule
              </CardTitle>
              <CardDescription className="text-slate-400">
                Best times to post based on your audience activity
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {timeAnalysis.map((time, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 text-white font-medium">{time.day}</div>
                      <div className="text-slate-400">{time.bestTime}</div>
                    </div>
                    <Badge 
                      className={
                        time.engagement === 'Peak' 
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : time.engagement === 'High'
                          ? 'bg-green-500/10 text-green-400 border-green-500/20'
                          : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                      }
                    >
                      {time.engagement}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}