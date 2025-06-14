
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar, User } from 'lucide-react';

const Blog = () => {
  const scrollToCalendly = () => {
    const element = document.querySelector('#calendly');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const blogPosts = [
    {
      title: "Complete Guide to Microsoft Power Platform Automation",
      excerpt: "Learn how to leverage Power Apps, Power Automate, and AI Builder to transform your business processes and increase efficiency.",
      date: "January 10, 2025",
      author: "Miguel Duque",
      slug: "power-platform-automation-guide",
      tags: ["Power Platform", "Automation", "AI Builder"]
    },
    {
      title: "Dynamics 365 Best Practices for Enterprise Implementation",
      excerpt: "Essential strategies for successful Dynamics 365 deployment, from planning to optimization, based on real-world experience.",
      date: "January 8, 2025",
      author: "Miguel Duque", 
      slug: "dynamics-365-best-practices",
      tags: ["Dynamics 365", "Enterprise", "Implementation"]
    },
    {
      title: "Microsoft Copilot Integration: Boosting Business Productivity",
      excerpt: "Discover how to integrate Microsoft Copilot across your organization to enhance productivity and streamline workflows.",
      date: "January 5, 2025",
      author: "Miguel Duque",
      slug: "microsoft-copilot-business-integration", 
      tags: ["Microsoft Copilot", "Productivity", "Integration"]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Microsoft Power Platform & AI Insights
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Expert insights, best practices, and real-world solutions for Microsoft Power Platform, 
              Dynamics 365, Copilot, and AI automation from certified consultant Miguel Duque.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {blogPosts.map((post, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {post.title}
                  </CardTitle>
                  <div className="flex items-center text-sm text-gray-500 space-x-4">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      {post.date}
                    </div>
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      {post.author}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-blue-50 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Need Microsoft Power Platform Expertise?
            </h3>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              Get personalized consulting for your Power Platform, Dynamics 365, or Copilot implementation. 
              Schedule a free consultation to discuss your automation needs.
            </p>
            <Button 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4"
              onClick={() => window.location.href = '/#calendly'}
            >
              Schedule Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Blog;
