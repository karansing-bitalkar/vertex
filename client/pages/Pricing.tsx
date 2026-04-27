import React from 'react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { Check, X, ArrowRight } from 'lucide-react';

const Pricing: React.FC = () => {
  const plans = [
    {
      name: 'Starter',
      price: '$29',
      description: 'Perfect for getting started',
      features: [
        { name: 'Up to 3 projects', included: true },
        { name: 'Basic analytics', included: true },
        { name: 'Email support', included: true },
        { name: 'Community access', included: true },
        { name: 'Advanced features', included: false },
        { name: 'Priority support', included: false },
        { name: 'Custom integrations', included: false },
        { name: 'Dedicated account manager', included: false },
      ],
    },
    {
      name: 'Professional',
      price: '$99',
      description: 'Best for growing businesses',
      features: [
        { name: 'Unlimited projects', included: true },
        { name: 'Advanced analytics', included: true },
        { name: 'Priority email support', included: true },
        { name: 'Community access', included: true },
        { name: 'Advanced features', included: true },
        { name: 'Priority support', included: true },
        { name: 'Custom integrations', included: false },
        { name: 'Dedicated account manager', included: false },
      ],
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large organizations',
      features: [
        { name: 'Unlimited everything', included: true },
        { name: 'Real-time analytics', included: true },
        { name: '24/7 phone support', included: true },
        { name: 'Dedicated community', included: true },
        { name: 'Advanced features', included: true },
        { name: 'Priority support', included: true },
        { name: 'Custom integrations', included: true },
        { name: 'Dedicated account manager', included: true },
      ],
    },
  ];

  return (
    <Layout>
      <div className="bg-gradient-to-br from-background via-background to-primary/5">
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 animate-slide-up">
              <h1 className="mb-6">Simple, Transparent Pricing</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Choose the perfect plan for your business. No hidden fees, cancel anytime.
              </p>
            </div>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-20 px-4 border-t border-border">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {plans.map((plan, index) => (
                <div
                  key={index}
                  className={`rounded-2xl border transition-all duration-200 animate-slide-up flex flex-col ${
                    plan.highlighted
                      ? 'bg-gradient-to-br from-primary/10 to-accent/10 border-primary/50 md:scale-105 md:shadow-2xl relative'
                      : 'bg-card border-border hover:border-primary/50'
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {plan.highlighted && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full whitespace-nowrap">
                      MOST POPULAR
                    </div>
                  )}

                  <div className="p-8 border-b border-border">
                    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                    <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>

                    <div className="mb-6">
                      <span className="text-5xl font-bold">{plan.price}</span>
                      {plan.price !== 'Custom' && <span className="text-muted-foreground">/month</span>}
                    </div>

                    <Link
                      to="/register"
                      className={`block text-center py-3 rounded-lg font-semibold transition-all duration-200 ${
                        plan.highlighted
                          ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                          : 'border border-primary text-primary hover:bg-primary/5'
                      }`}
                    >
                      {plan.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
                    </Link>
                  </div>

                  <div className="p-8 flex-1">
                    <p className="font-semibold text-sm mb-6">Includes:</p>
                    <ul className="space-y-4">
                      {plan.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-center gap-3">
                          {feature.included ? (
                            <Check className="w-5 h-5 text-primary flex-shrink-0" />
                          ) : (
                            <X className="w-5 h-5 text-muted-foreground flex-shrink-0 opacity-30" />
                          )}
                          <span className={feature.included ? '' : 'text-muted-foreground opacity-50'}>
                            {feature.name}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 px-4 border-t border-border bg-secondary/5">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16 animate-slide-up">
              <h2 className="mb-4">Frequently Asked Questions</h2>
              <p className="text-lg text-muted-foreground">
                Have questions about our pricing? We've got answers.
              </p>
            </div>

            <div className="space-y-6">
              {[
                {
                  q: 'Can I change my plan later?',
                  a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect on your next billing cycle.',
                },
                {
                  q: 'Is there a free trial?',
                  a: 'Absolutely! We offer a 14-day free trial with full access to all features. No credit card required.',
                },
                {
                  q: 'Do you offer annual billing discounts?',
                  a: 'Yes! Save 20% when you switch to annual billing on any plan.',
                },
                {
                  q: 'What payment methods do you accept?',
                  a: 'We accept all major credit cards, PayPal, and bank transfers for Enterprise customers.',
                },
                {
                  q: 'Is there a contract?',
                  a: 'No contracts required. Cancel anytime with just a few clicks. No hidden fees or penalties.',
                },
                {
                  q: 'Do you offer custom plans?',
                  a: 'Yes! For large enterprises, we offer fully customized plans. Contact our sales team to discuss.',
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-200 animate-slide-up"
                  style={{ animationDelay: `${(index % 3) * 100}ms` }}
                >
                  <h3 className="font-bold mb-2 flex items-center gap-2">
                    <span className="text-primary">Q:</span> {item.q}
                  </h3>
                  <p className="text-muted-foreground ml-6">
                    <span className="text-primary mr-2">A:</span>
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-20 px-4 border-t border-border">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 animate-slide-up">
              <h2 className="mb-4">Detailed Comparison</h2>
              <p className="text-lg text-muted-foreground">
                See exactly what you get with each plan
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full">
                <thead>
                  <tr className="bg-secondary/10 border-b border-border">
                    <th className="px-6 py-4 text-left font-bold">Feature</th>
                    <th className="px-6 py-4 text-center font-bold">Starter</th>
                    <th className="px-6 py-4 text-center font-bold">Professional</th>
                    <th className="px-6 py-4 text-center font-bold">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {[
                    { feature: 'Projects', starter: '3', pro: 'Unlimited', enterprise: 'Unlimited' },
                    { feature: 'Users', starter: '1', pro: 'Unlimited', enterprise: 'Unlimited' },
                    { feature: 'Storage', starter: '10 GB', pro: '100 GB', enterprise: 'Unlimited' },
                    { feature: 'API Calls/month', starter: '10K', pro: '1M', enterprise: 'Unlimited' },
                    { feature: 'Support', starter: 'Email', pro: 'Priority', enterprise: '24/7 Phone' },
                    { feature: 'SLA', starter: 'None', pro: '99.5%', enterprise: '99.99%' },
                    { feature: 'Custom Domain', starter: '-', pro: '✓', enterprise: '✓' },
                    { feature: 'White-label', starter: '-', pro: '-', enterprise: '✓' },
                  ].map((row) => (
                    <tr key={row.feature} className="hover:bg-secondary/5 transition-colors">
                      <td className="px-6 py-4 font-medium">{row.feature}</td>
                      <td className="px-6 py-4 text-center text-muted-foreground">{row.starter}</td>
                      <td className="px-6 py-4 text-center text-muted-foreground">{row.pro}</td>
                      <td className="px-6 py-4 text-center text-muted-foreground">{row.enterprise}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 border-t border-border bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="max-w-4xl mx-auto text-center animate-slide-up">
            <h2 className="mb-6">Start Your Free Trial Today</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              No credit card required. Get full access to all features for 14 days.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Start Free Trial
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border-2 border-primary text-primary font-semibold hover:bg-primary/5 transition-all duration-200"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Pricing;
