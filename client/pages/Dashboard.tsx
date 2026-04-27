import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { Layout } from '@/components/Layout';
import { BarChart3, Users, TrendingUp, Activity, ArrowUpRight } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    { icon: Users, label: 'Active Users', value: '2,543', change: '+12% from last month' },
    { icon: TrendingUp, label: 'Revenue', value: '$24,891', change: '+8% from last month' },
    { icon: Activity, label: 'Projects', value: '12', change: '3 new this month' },
    { icon: BarChart3, label: 'Performance', value: '98.5%', change: 'Uptime' },
  ];

  const recentActivities = [
    { id: 'activity-1', title: 'Project "Website Redesign" completed', time: '2 hours ago' },
    { id: 'activity-2', title: 'New team member added', time: '5 hours ago' },
    { id: 'activity-3', title: 'Monthly report generated', time: '1 day ago' },
    { id: 'activity-4', title: 'Security audit passed', time: '2 days ago' },
  ];

  return (
    <Layout>
      <div className="min-h-[calc(100vh-64px)] bg-gradient-to-br from-background via-background to-primary/5">
        <div className="max-w-7xl mx-auto px-4 py-12">
          {/* Header */}
          <div className="mb-12 animate-slide-up">
            <h1 className="mb-2">Welcome back, {user?.name}! 👋</h1>
            <p className="text-muted-foreground">Here's what's happening with your account today.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-200 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <stat.icon className="w-8 h-8 text-primary" />
                  <div className="flex items-center gap-1 text-xs font-medium text-primary">
                    <ArrowUpRight className="w-3 h-3" />
                    {stat.change}
                  </div>
                </div>
                <h3 className="text-sm text-muted-foreground mb-1">{stat.label}</h3>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chart Area */}
            <div className="lg:col-span-2 animate-slide-up" style={{ animationDelay: '400ms' }}>
              <div className="p-6 rounded-xl bg-card border border-border">
                <h2 className="text-lg font-bold mb-6">Performance Overview</h2>
                <div className="h-64 rounded-lg bg-secondary/10 flex items-center justify-center border border-border">
                  <div className="text-center text-muted-foreground">
                    <BarChart3 className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p className="text-sm">Chart placeholder - Analytics data</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Recent Activity */}
              <div
                className="p-6 rounded-xl bg-card border border-border animate-slide-up"
                style={{ animationDelay: '300ms' }}
              >
                <h2 className="text-lg font-bold mb-4">Recent Activity</h2>
                <ul className="space-y-4">
                  {recentActivities.map((activity) => (
                    <li key={activity.id} className="pb-4 border-b border-border last:border-0">
                      <p className="text-sm font-medium mb-1">{activity.title}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Stats */}
              <div
                className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 animate-slide-up"
                style={{ animationDelay: '500ms' }}
              >
                <h2 className="text-lg font-bold mb-4">Quick Stats</h2>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Disk Usage</p>
                    <div className="w-full bg-border rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">65 GB of 100 GB</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">API Calls</p>
                    <div className="w-full bg-border rounded-full h-2">
                      <div className="bg-accent h-2 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">450K of 1M</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Section */}
          <div className="mt-12 p-8 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 animate-slide-up">
            <h2 className="text-2xl font-bold mb-2">Upgrade Your Plan</h2>
            <p className="text-muted-foreground mb-6">
              You're currently on the Starter plan. Upgrade to Professional for unlimited projects and priority support.
            </p>
            <button className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-200">
              View Upgrade Options
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
