import React, { useState } from 'react';
import { Layout } from '@/components/Layout';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <Layout>
      <div className="bg-gradient-to-br from-background via-background to-primary/5">
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 animate-slide-up">
              <h1 className="mb-6">Get In Touch</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-12 px-4 border-t border-border">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {[
                {
                  icon: Mail,
                  title: 'Email',
                  content: 'hello@vertex.com',
                  subtext: 'Response time: 24 hours',
                },
                {
                  icon: Phone,
                  title: 'Phone',
                  content: '+1 (234) 567-890',
                  subtext: 'Mon-Fri, 9am-6pm EST',
                },
                {
                  icon: MapPin,
                  title: 'Office',
                  content: '123 Business St',
                  subtext: 'San Francisco, CA 94105',
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-8 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-200 text-center animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <item.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                  <p className="font-semibold mb-1">{item.content}</p>
                  <p className="text-sm text-muted-foreground">{item.subtext}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-20 px-4 border-t border-border bg-secondary/5">
          <div className="max-w-2xl mx-auto">
            <div className="animate-slide-up">
              <h2 className="text-2xl font-bold mb-2 text-center">Send us a Message</h2>
              <p className="text-center text-muted-foreground mb-8">
                Fill out the form below and we'll get back to you shortly.
              </p>

              {isSubmitted && (
                <div className="mb-6 p-4 bg-primary/10 border border-primary/30 rounded-lg flex items-center gap-3 animate-slide-down">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <p className="text-sm text-primary">
                    Thank you for your message! We'll be in touch soon.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200"
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="support">Technical Support</option>
                    <option value="sales">Sales</option>
                    <option value="partnership">Partnership</option>
                    <option value="feedback">Feedback</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us how we can help..."
                    rows={6}
                    className="w-full px-4 py-3 border border-input rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 resize-none"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  Send Message
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 px-4 border-t border-border">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-12 text-center">Common Questions</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  q: 'What is your response time?',
                  a: 'We typically respond to inquiries within 24 hours during business days.',
                },
                {
                  q: 'Do you offer phone support?',
                  a: 'Yes, phone support is available for Professional and Enterprise customers.',
                },
                {
                  q: 'How can I report a bug?',
                  a: 'Email us at support@vertex.com with details and screenshots if possible.',
                },
                {
                  q: 'Can I schedule a demo?',
                  a: 'Absolutely! Fill out the contact form and mention you\'d like to schedule a demo.',
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="p-6 rounded-xl bg-card border border-border animate-slide-up"
                  style={{ animationDelay: `${(index % 2) * 100}ms` }}
                >
                  <h3 className="font-bold mb-2">{item.q}</h3>
                  <p className="text-muted-foreground text-sm">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Contact;
