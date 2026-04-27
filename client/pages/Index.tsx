import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import {
  ArrowRight,
  Check,
  Star,
  Users,
  Award,
  Zap,
  Shield,
  Headphones,
  TrendingUp,
  Mail,
  Send,
} from 'lucide-react';

const Index: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <Layout>
      <div className="bg-gradient-to-br from-background via-background to-primary/5">
        {/* Hero Section */}
        <section className="relative min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-20 overflow-hidden">
          {/* Background Decoration */}
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl opacity-50" />
            <div className="absolute bottom-20 left-20 w-72 h-72 bg-accent/10 rounded-full blur-3xl opacity-50" />
          </div>

          <div className="max-w-6xl mx-auto w-full">
            <div className="text-center animate-slide-up">
              {/* Badge */}
              <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">Welcome to the Future</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                Build Your{' '}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Perfect Solution
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                Experience the power of modern technology combined with exceptional design. We deliver
                solutions that transform your business and drive real results.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border-2 border-primary text-primary font-semibold hover:bg-primary/5 transition-all duration-200"
                >
                  Learn More
                </Link>
              </div>

              {/* Trust Indicator */}
              <div className="mt-12 pt-12 border-t border-border">
                <p className="text-sm text-muted-foreground mb-4">Trusted by innovative companies</p>
                <div className="flex justify-center gap-8 flex-wrap">
                  {['Company A', 'Company B', 'Company C', 'Company D'].map((company) => (
                    <div key={company} className="text-sm font-semibold text-muted-foreground">
                      {company}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Indicators Section */}
        <section className="py-16 px-4 border-t border-border">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { icon: Users, label: '10,000+', description: 'Active Users' },
                { icon: Award, label: '50+', description: 'Awards Won' },
                { icon: TrendingUp, label: '300%', description: 'Growth Rate' },
                { icon: Star, label: '4.9/5', description: 'Customer Rating' },
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-200 text-center animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <item.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h3 className="text-2xl font-bold mb-1">{item.label}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Overview Section */}
        <section className="py-20 px-4 border-t border-border">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 animate-slide-up">
              <h2 className="mb-4">Our Services</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Comprehensive solutions designed to meet all your business needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Zap,
                  title: 'Lightning Fast',
                  description: 'Optimized for speed and performance across all devices',
                },
                {
                  icon: Shield,
                  title: 'Secure & Reliable',
                  description: 'Enterprise-grade security with 99.9% uptime guarantee',
                },
                {
                  icon: Headphones,
                  title: '24/7 Support',
                  description: 'Dedicated support team ready to help you anytime',
                },
              ].map((service, index) => (
                <div
                  key={index}
                  className="p-8 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-200 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <service.icon className="w-10 h-10 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <Link to="/services" className="text-primary font-semibold hover:underline flex items-center gap-1">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-20 px-4 border-t border-border bg-secondary/5">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-slide-up">
                <h2 className="mb-6">Why Choose Vertex?</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  We're not just another service provider. We're your partner in success, committed to delivering
                  excellence at every step.
                </p>

                <ul className="space-y-4">
                  {[
                    'Industry-leading expertise and experience',
                    'Custom solutions tailored to your needs',
                    'Transparent pricing with no hidden fees',
                    'Proven track record of success',
                    'Cutting-edge technology and innovation',
                    'Dedicated account management',
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/about"
                  className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-200"
                >
                  Learn About Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="animate-slide-up" style={{ animationDelay: '100ms' }}>
                <div className="relative h-96 rounded-xl overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl font-bold text-primary/20 mb-4">📊</div>
                      <p className="text-muted-foreground">Your success is our mission</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Section */}
        <section className="py-20 px-4 border-t border-border">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 animate-slide-up">
              <h2 className="mb-4">Featured Highlights</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Discover what makes us stand out from the competition
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: 'Premium Features',
                  description: 'Access to all advanced features and tools',
                  emoji: '⭐',
                },
                {
                  title: 'Free Trial',
                  description: 'Start for free with full access for 30 days',
                  emoji: '🎁',
                },
                {
                  title: 'Easy Integration',
                  description: 'Seamlessly integrate with your existing tools',
                  emoji: '🔗',
                },
                {
                  title: 'Analytics Dashboard',
                  description: 'Real-time insights and comprehensive reporting',
                  emoji: '📈',
                },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="p-8 rounded-xl bg-gradient-to-br from-card to-card/50 border border-border hover:border-primary/50 transition-all duration-200 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-4xl mb-4">{feature.emoji}</div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 px-4 border-t border-border bg-secondary/5">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 animate-slide-up">
              <h2 className="mb-4">What Our Customers Say</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Join thousands of satisfied customers who have transformed their business
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: 'Sarah Johnson',
                  role: 'CEO, Tech Innovations',
                  comment: 'Vertex transformed the way we operate. The results have been phenomenal.',
                  rating: 5,
                },
                {
                  name: 'Michael Chen',
                  role: 'Founder, Digital Solutions',
                  comment: 'Best decision we made this year. Highly recommended for any growing business.',
                  rating: 5,
                },
                {
                  name: 'Emily Rodriguez',
                  role: 'Director, Creative Agency',
                  comment: 'Exceptional service, outstanding results. They truly care about success.',
                  rating: 5,
                },
              ].map((testimonial, index) => (
                <div
                  key={index}
                  className="p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-200 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4">"{testimonial.comment}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-20 px-4 border-t border-border">
          <div className="max-w-2xl mx-auto text-center">
            <div className="animate-slide-up">
              <h2 className="mb-4">Stay Updated</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Subscribe to our newsletter for the latest updates, tips, and exclusive offers
              </p>

              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-12 pr-4 py-3 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-200 flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  Subscribe
                  <Send className="w-4 h-4" />
                </button>
              </form>

              {isSubscribed && (
                <div className="mt-4 p-4 bg-primary/10 border border-primary/30 rounded-lg text-primary animate-slide-down">
                  ✓ Thanks for subscribing! Check your email for confirmation.
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 border-t border-border bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="max-w-4xl mx-auto text-center animate-slide-up">
            <h2 className="mb-6">Ready to Get Started?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Join thousands of satisfied customers and transform your business today
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Create Your Account
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border-2 border-primary text-primary font-semibold hover:bg-primary/5 transition-all duration-200"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Index;
