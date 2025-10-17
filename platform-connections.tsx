"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  Instagram, 
  Youtube, 
  Twitter,
  Plus,
  Settings,
  CheckCircle,
  AlertCircle,
  ExternalLink,
  BarChart3,
  Users,
  TrendingUp
} from 'lucide-react';

export default function PlatformConnections() {
  const connectedPlatforms = [
    {
      name: "Instagram",
      icon: <Instagram className="w-6 h-6" />,
      connected: true,
      followers: "68.2K",
      posts: 247,
      engagement: "9.4%",
      color: "bg-gradient-to-r from-pink-500 to-orange-500",
      lastSync: "2 minutes ago"
    },
    {
      name: "YouTube",
      icon: <Youtube className="w-6 h-6" />,
      connected: true,
      followers: "42.1K",
      posts: 89,
      engagement: "12.1%",
      color: "bg-red-500",
      lastSync: "5 minutes ago"
    },
    {
      name: "Twitter",
      icon: <Twitter className="w-6 h-6" />,
      connected: false,
      followers: "0",
      posts: 0,
      engagement: "0%",
      color: "bg-blue-500",
      lastSync: "Never"
    }
  ];

  const availablePlatforms = [
    { name: "TikTok", icon: <BarChart3 className="w-6 h-6" />, color: "bg-purple-500", description: "Short-form video content" },
    { name: "LinkedIn", icon: <Users className="w-6 h-6" />, color: "bg-blue-600", description: "Professional networking" },
    { name: "Pinterest", icon: <TrendingUp className="w-6 h-6" />, color: "bg-red-600", description: "Visual discovery" },
    { name: "Snapchat", icon: <BarChart3 className="w-6 h-6" />, color: "bg-yellow-500", description: "Ephemeral content" }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Platform Connections</h1>
          <p className="text-slate-400 mt-1">Manage your social media accounts and sync your content across platforms.</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Connect Platform
        </Button>
      </div>

      {/* Connected Platforms */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-white">Connected Platforms</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {connectedPlatforms.map((platform, index) => (
            <Card key={index} className="bg-slate-800/50 border-slate-700 relative overflow-hidden">
              <div className={`absolute top-0 left-0 right-0 h-1 ${platform.color.replace('bg-gradient-to-r', 'bg-gradient-to-r')}`} />
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 ${platform.color} rounded-xl flex items-center justify-center text-white`}>
                      {platform.icon}
                    </div>
                    <div>
                      <CardTitle className="text-white">{platform.name}</CardTitle>
                      <div className="flex items-center space-x-2 mt-1">
                        {platform.connected ? (
                          <>
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-green-400 text-sm">Connected</span>
                          </>
                        ) : (
                          <>
                            <AlertCircle className="w-4 h-4 text-yellow-400" />
                            <span className="text-yellow-400 text-sm">Disconnected</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white">
                    <Settings className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {platform.connected ? (
                  <>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <div className="text-lg font-semibold text-white">{platform.followers}</div>
                        <div className="text-xs text-slate-400">Followers</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-white">{platform.posts}</div>
                        <div className="text-xs text-slate-400">Posts</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold text-white">{platform.engagement}</div>
                        <div className="text-xs text-slate-400">Engagement</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-slate-700">
                      <span className="text-slate-400 text-sm">Auto-sync</span>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400 text-sm">Last sync: {platform.lastSync}</span>
                      <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
                        <ExternalLink className="w-3 h-3 mr-1" />
                        View
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-slate-400 text-sm mb-4">Connect your {platform.name} account to start analyzing your content performance.</p>
                    <Button className={`${platform.color} text-white hover:opacity-90`}>
                      Connect {platform.name}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Available Platforms */}
      <div className="space-y-6">
        <h2 className="text-xl font-semibold text-white">Available Platforms</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {availablePlatforms.map((platform, index) => (
            <Card key={index} className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-colors cursor-pointer group">
              <CardContent className="p-6 text-center">
                <div className={`w-16 h-16 ${platform.color} rounded-xl flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  {platform.icon}
                </div>
                <h3 className="text-white font-semibold mb-2">{platform.name}</h3>
                <p className="text-slate-400 text-sm mb-4">{platform.description}</p>
                <Button size="sm" variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700 w-full">
                  <Plus className="w-3 h-3 mr-1" />
                  Connect
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Connection Benefits */}
      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <CardTitle className="text-white">Why Connect Your Platforms?</CardTitle>
          <CardDescription className="text-slate-400">
            Unlock powerful insights and automation features
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Unified Analytics",
                description: "View all your metrics in one dashboard with cross-platform insights",
                icon: <BarChart3 className="w-6 h-6" />
              },
              {
                title: "Smart Scheduling",
                description: "AI-powered optimal posting times for each platform automatically",
                icon: <TrendingUp className="w-6 h-6" />
              },
              {
                title: "Content Optimization",
                description: "Get personalized recommendations based on your audience behavior",
                icon: <Users className="w-6 h-6" />
              }
            ].map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white mx-auto mb-4">
                  {benefit.icon}
                </div>
                <h4 className="text-white font-semibold mb-2">{benefit.title}</h4>
                <p className="text-slate-400 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}