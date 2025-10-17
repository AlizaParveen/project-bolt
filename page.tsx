"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Calendar, 
  MessageSquare, 
  Instagram, 
  Youtube, 
  Twitter,
  Clock,
  Zap,
  Target,
  Star,
  ChevronRight,
  PlayCircle,
  CheckCircle,
  ArrowUp
} from 'lucide-react';
import Navigation from '@/components/navigation';
import Dashboard from '@/components/dashboard';
import PlatformConnections from '@/components/platform-connections';
import Chatbot from '@/components/chatbot';
import Analytics from '@/components/analytics';

export default function Home() {
  const [activeTab, setActiveTab] = useState('overview');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  if (activeTab !== 'overview') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="container mx-auto px-4 py-8">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'platforms' && <PlatformConnections />}
          {activeTab === 'analytics' && <Analytics />}
        </main>
        <Chatbot />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20" />
        <div className="container mx-auto px-4 py-24 relative">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="mb-6 bg-blue-500/10 text-blue-300 border-blue-500/20">
              <Star className="w-4 h-4 mr-2" />
              AI-Powered Content Optimization
            </Badge>
            <h1 className="text-6xl font-bold text-white mb-6 leading-tight">
              Master Your
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                {" "}Content Strategy
              </span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Unlock the power of social algorithms with AI-driven insights. Optimize posting times, 
              boost engagement, and grow your audience across all platforms.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 text-lg"
                onClick={() => setActiveTab('dashboard')}
              >
                Start Optimizing
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-slate-600 text-slate-300 hover:bg-slate-800 px-8 py-6 text-lg"
              >
                <PlayCircle className="mr-2 w-5 h-5" />
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Everything You Need to
              <span className="bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                {" "}Succeed
              </span>
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Our platform analyzes billions of data points to give you the competitive edge you need.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Clock className="w-8 h-8" />,
                title: "Optimal Timing",
                description: "AI-powered analysis finds the perfect times to post for maximum engagement",
                color: "blue"
              },
              {
                icon: <TrendingUp className="w-8 h-8" />,
                title: "Growth Analytics",
                description: "Track your progress with detailed insights and performance metrics",
                color: "green"
              },
              {
                icon: <Target className="w-8 h-8" />,
                title: "Content Optimization",
                description: "Get personalized recommendations to improve your content strategy",
                color: "purple"
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: "Audience Insights",
                description: "Understand your audience better with demographic and behavior analysis",
                color: "pink"
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Multi-Platform",
                description: "Connect Instagram, YouTube, TikTok, Twitter, and more in one dashboard",
                color: "yellow"
              },
              {
                icon: <MessageSquare className="w-8 h-8" />,
                title: "AI Assistant",
                description: "24/7 chatbot support to help you navigate and optimize your strategy",
                color: "indigo"
              }
            ].map((feature, index) => (
              <Card key={index} className="bg-slate-800/50 border-slate-700 hover:bg-slate-800/70 transition-all duration-300 group">
                <CardHeader>
                  <div className={`w-16 h-16 rounded-lg bg-gradient-to-r from-${feature.color}-500 to-${feature.color}-600 flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <CardTitle className="text-white text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-slate-400 text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="py-24 bg-slate-800/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Connect All Your
              <span className="bg-gradient-to-r from-pink-400 to-orange-400 bg-clip-text text-transparent">
                {" "}Favorite Platforms
              </span>
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Seamlessly integrate with the platforms where your audience lives and breathes.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { icon: <Instagram className="w-12 h-12" />, name: "Instagram", color: "from-pink-500 to-orange-500" },
              { icon: <Youtube className="w-12 h-12" />, name: "YouTube", color: "from-red-500 to-red-600" },
              { icon: <Twitter className="w-12 h-12" />, name: "Twitter", color: "from-sky-400 to-blue-500" },
              { icon: <BarChart3 className="w-12 h-12" />, name: "TikTok", color: "from-purple-500 to-pink-500" }
            ].map((platform, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="bg-slate-800/50 rounded-2xl p-8 text-center hover:bg-slate-800/70 transition-all duration-300 border border-slate-700 group-hover:border-slate-600">
                  <div className={`w-20 h-20 rounded-xl bg-gradient-to-r ${platform.color} flex items-center justify-center text-white mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    {platform.icon}
                  </div>
                  <h3 className="text-white font-semibold text-lg">{platform.name}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { number: "10M+", label: "Posts Analyzed", icon: <BarChart3 className="w-8 h-8" /> },
              { number: "50K+", label: "Active Creators", icon: <Users className="w-8 h-8" /> },
              { number: "85%", label: "Engagement Increase", icon: <ArrowUp className="w-8 h-8" /> }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700">
                  <div className="w-16 h-16 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white mx-auto mb-4">
                    {stat.icon}
                  </div>
                  <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-slate-400 text-lg">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10" />
        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Transform Your
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                {" "}Content Strategy?
              </span>
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Join thousands of creators who are already growing faster with CreatorFlow.
            </p>
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-12 py-6 text-lg"
              onClick={() => setActiveTab('dashboard')}
            >
              Get Started Free
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      <Chatbot />
    </div>
  );
}