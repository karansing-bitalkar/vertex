import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { ArrowRight, Target, Lightbulb, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <Layout>
      <div className="bg-gradient-to-br from-background via-background to-primary/5">
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 animate-slide-up">
              <h1 className="mb-6">About Vertex</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We're on a mission to empower businesses with innovative solutions and exceptional service
              </p>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 px-4 border-t border-border">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-slide-up">
                <h2 className="mb-6">Our Story</h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Founded in 2020, Vertex started with a simple vision: to make cutting-edge technology accessible to
                  businesses of all sizes. We believed that success shouldn't be limited to those with unlimited budgets.
                </p>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  What began as a small team of passionate developers has grown into a thriving company serving clients
                  across the globe. Today, we're proud to help thousands of businesses achieve their goals through our
                  innovative solutions and dedicated support.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Our journey has been marked by continuous growth, innovation, and an unwavering commitment to our
                  customers' success.
                </p>
              </div>
              <div className="relative h-96 rounded-xl overflow-hidden animate-slide-up" style={{ animationDelay: '100ms' }}>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl font-bold text-primary/20 mb-4">🚀</div>
                    <p className="text-muted-foreground">Building the future, together</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 px-4 border-t border-border bg-secondary/5">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 animate-slide-up">
              <h2 className="mb-4">Our Values</h2>
              <p className="text-lg text-muted-foreground">The principles that guide everything we do</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Target,
                  title: 'Mission-Driven',
                  description: 'We focus on delivering real results that matter to your business',
                },
                {
                  icon: Lightbulb,
                  title: 'Innovation',
                  description: 'Constantly pushing boundaries to find better solutions',
                },
                {
                  icon: Heart,
                  title: 'Customer First',
                  description: 'Your success is our success, and we mean it',
                },
              ].map((value, index) => (
                <div
                  key={index}
                  className="p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-200 animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <value.icon className="w-12 h-12 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 px-4 border-t border-border">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 animate-slide-up">
              <h2 className="mb-4">Our Leadership Team</h2>
              <p className="text-lg text-muted-foreground">Meet the visionaries behind Vertex</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: 'Alex Thompson', role: 'Founder & CEO', emoji: '👨‍💼' },
                { name: 'Jessica Lee', role: 'VP of Product', emoji: '👩‍💼' },
                { name: 'David Marcus', role: 'VP of Engineering', emoji: '👨‍💻' },
              ].map((member, index) => (
                <div
                  key={index}
                  className="p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-200 text-center animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="text-6xl mb-4">{member.emoji}</div>
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-muted-foreground">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 px-4 border-t border-border bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              {[
                { number: '10,000+', label: 'Happy Customers' },
                { number: '50+', label: 'Team Members' },
                { number: '15+', label: 'Countries' },
                { number: '4 Years', label: 'In Business' },
              ].map((stat, index) => (
                <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 border-t border-border">
          <div className="max-w-4xl mx-auto text-center animate-slide-up">
            <h2 className="mb-6">Join Our Community</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              Be part of something extraordinary. Let's grow together and achieve great things.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Get Started Today
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border-2 border-primary text-primary font-semibold hover:bg-primary/5 transition-all duration-200"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default About;
