import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { ArrowRight, Zap, Shield, Headphones, Code, Database, Lock } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: Code,
      title: 'Custom Development',
      description: 'Tailored solutions built specifically for your business needs and requirements',
      features: ['Scalable architecture', 'Modern tech stack', 'Clean code practices'],
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Lightning-fast solutions optimized for speed and efficiency',
      features: ['Load time reduction', 'Performance monitoring', 'Continuous optimization'],
    },
    {
      icon: Database,
      title: 'Data Management',
      description: 'Robust data solutions with advanced analytics and insights',
      features: ['Data integration', 'Real-time analytics', 'Secure storage'],
    },
    {
      icon: Shield,
      title: 'Security Solutions',
      description: 'Enterprise-grade security to protect your business and data',
      features: ['Advanced encryption', 'Compliance management', 'Threat detection'],
    },
    {
      icon: Lock,
      title: 'Cloud Infrastructure',
      description: 'Scalable cloud solutions for your growing business',
      features: ['Auto-scaling', 'High availability', 'Disaster recovery'],
    },
    {
      icon: Headphones,
      title: 'Support & Maintenance',
      description: '24/7 dedicated support and ongoing maintenance services',
      features: ['Priority support', 'Regular updates', 'Proactive monitoring'],
    },
  ];

  return (
    <Layout>
      <div className="bg-gradient-to-br from-background via-background to-primary/5">
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 animate-slide-up">
              <h1 className="mb-6">Our Services</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive solutions designed to meet every aspect of your business needs
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 px-4 border-t border-border">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="p-8 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-200 animate-slide-up flex flex-col"
                  style={{ animationDelay: `${(index % 3) * 100}ms` }}
                >
                  <service.icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-6 flex-1">{service.description}</p>

                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    className="text-primary font-semibold hover:underline flex items-center gap-1 mt-auto"
                  >
                    Learn more <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 px-4 border-t border-border bg-secondary/5">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 animate-slide-up">
              <h2 className="mb-4">Our Process</h2>
              <p className="text-lg text-muted-foreground">
                We follow a proven methodology to ensure project success
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: '01', title: 'Discovery', description: 'Understanding your needs and goals' },
                { step: '02', title: 'Planning', description: 'Creating a comprehensive strategy' },
                { step: '03', title: 'Execution', description: 'Building your solution' },
                { step: '04', title: 'Support', description: 'Ongoing maintenance and support' },
              ].map((item, index) => (
                <div
                  key={index}
                  className="relative p-8 rounded-xl bg-card border border-border animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-3xl font-bold text-primary/20 mb-4">{item.step}</div>
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>

                  {index < 3 && (
                    <div className="hidden md:block absolute -right-4 top-1/2 transform -translate-y-1/2 w-8 h-8 rounded-full border-4 border-border bg-background flex items-center justify-center text-primary font-bold">
                      →
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Preview */}
        <section className="py-20 px-4 border-t border-border">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 animate-slide-up">
              <h2 className="mb-4">Pricing Plans</h2>
              <p className="text-lg text-muted-foreground">
                Flexible pricing options to fit your budget and needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: 'Starter',
                  price: '$29',
                  features: ['Up to 3 projects', 'Basic support', 'Essential features'],
                },
                {
                  name: 'Professional',
                  price: '$99',
                  features: ['Unlimited projects', 'Priority support', 'Advanced features'],
                  highlighted: true,
                },
                {
                  name: 'Enterprise',
                  price: 'Custom',
                  features: ['Custom solutions', '24/7 dedicated support', 'Full integration'],
                },
              ].map((plan, index) => (
                <div
                  key={index}
                  className={`p-8 rounded-xl border transition-all duration-200 animate-slide-up ${
                    plan.highlighted
                      ? 'bg-gradient-to-br from-primary/10 to-accent/10 border-primary/50 md:scale-105 md:shadow-2xl'
                      : 'bg-card border-border'
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    {plan.price !== 'Custom' && <span className="text-muted-foreground">/mo</span>}
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/register"
                    className={`block text-center py-3 rounded-lg font-semibold transition-all duration-200 ${
                      plan.highlighted
                        ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                        : 'border border-primary text-primary hover:bg-primary/5'
                    }`}
                  >
                    Get Started
                  </Link>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
              >
                View all pricing details <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 border-t border-border bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="max-w-4xl mx-auto text-center animate-slide-up">
            <h2 className="mb-6">Ready to Get Started?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Let's discuss which services are right for your business
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Contact Us
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border-2 border-primary text-primary font-semibold hover:bg-primary/5 transition-all duration-200"
              >
                Start Free Trial
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Services;
