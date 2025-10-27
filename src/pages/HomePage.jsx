import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Upload, Palette, Mail, Users, Search, Award, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';

const useScrollAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return [ref, isVisible];
};

const FeatureCard = ({ icon: Icon, title, description, delay = 0 }) => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`group relative bg-white rounded-xl border border-gray-200 p-8 hover:shadow-2xl hover:border-emerald-500 transition-all duration-500 overflow-hidden ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
      }`}
      style={{
        transitionDelay: `${delay}ms`,
        transform: isVisible ? 'translateY(0)' : 'translateY(48px)'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 to-teal-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <div className="absolute top-0 -left-4 w-24 h-24 bg-emerald-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 group-hover:animate-pulse" />
        <div className="absolute bottom-0 -right-4 w-24 h-24 bg-teal-400 rounded-full mix-blend-multiply filter blur-xl opacity-30 group-hover:animate-pulse delay-75" />
      </div>
      <div className="relative z-10">
        <div className="inline-flex items-center justify-center h-14 w-14 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white mb-5 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 shadow-lg group-hover:shadow-emerald-500/50">
          <Icon className="h-7 w-7" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors duration-300">
          {title}
        </h3>
        <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
          {description}
        </p>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-teal-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </div>
  );
};

const TemplateCard = ({ imgSrc, title = "Certificate Template", delay = 0 }) => {
  const [ref, isVisible] = useScrollAnimation();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      ref={ref}
      className={`group relative bg-white rounded-xl overflow-hidden border-2 border-gray-200 hover:border-emerald-500 transition-all duration-500 hover:shadow-2xl cursor-pointer ${
        isVisible
          ? 'opacity-100 scale-100'
          : 'opacity-0 scale-90'
      }`}
      style={{
        transitionDelay: `${delay}ms`
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center overflow-hidden relative">
        <img
          src={imgSrc}
          alt={title}
          className={`w-full h-full object-cover transition-all duration-700 ${
            isHovered ? 'scale-110 rotate-1' : 'scale-100 rotate-0'
          }`}
        />
      </div>
      <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 bg-black/40 ${
        isHovered ? 'opacity-100' : 'opacity-0'
      }`}>
        <span className={`bg-white text-emerald-600 px-6 py-2 rounded-full font-semibold shadow-lg transition-all duration-500 ${
          isHovered ? 'translate-y-0 scale-100' : 'translate-y-8 scale-90'
        }`}>
          Preview
        </span>
      </div>
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 transform scale-0 group-hover:scale-100 transition-transform duration-300">
        <Award className="h-5 w-5 text-emerald-600" />
      </div>
    </div>
  );
};

const StatCard = ({ number, label, delay = 0 }) => {
  const [ref, isVisible] = useScrollAnimation();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isVisible) {
      const target = parseInt(number.replace(/\D/g, ''));
      const duration = 2000;
      const steps = 60;
      const increment = target / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isVisible, number]);

  const displayNumber = number.includes('+')
    ? `${count.toLocaleString()}+`
    : number.includes('%')
    ? `${count}%`
    : count.toLocaleString();

  return (
    <div
      ref={ref}
      className={`text-center group transition-all duration-700 ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
      }`}
      style={{
        transitionDelay: `${delay}ms`
      }}
    >
      <div className="text-5xl font-bold text-white mb-2 group-hover:scale-110 transition-transform duration-300">
        {isVisible ? displayNumber : '0'}
      </div>
      <div className="text-emerald-100 text-lg font-medium">
        {label}
      </div>
    </div>
  );
};

const SectionHeader = ({ badge, title, description, delay = 0 }) => {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`text-center mb-16 transition-all duration-700 ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
      }`}
      style={{
        transitionDelay: `${delay}ms`
      }}
    >
      {badge && (
        <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full text-sm font-semibold mb-4">
          {badge}
        </div>
      )}
      <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
        {title}
      </h2>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">
        {description}
      </p>
    </div>
  );
};

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 opacity-70" />
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }} />
        </div>

        <div className="relative container mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:py-40">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-emerald-200 rounded-full px-5 py-2 mb-8 shadow-sm animate-fade-in-down">
              <Sparkles className="h-4 w-4 text-emerald-600" />
              <span className="text-sm font-semibold text-emerald-600">Trusted by 500+ Institutions</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-8 leading-tight animate-fade-in-up">
              Digital Certificates
              <span className="block mt-2 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Made Simple
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-12 leading-relaxed max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Create, manage, and verify professional certificates at scale.
              Streamline your credentialing process with our all-in-one platform.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <Link
                to="/register"
                className="group inline-flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-2xl hover:scale-105 hover:from-emerald-700 hover:to-teal-700 transition-all duration-300"
              >
                Get Started Free
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 bg-white text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg border-2 border-gray-300 hover:border-emerald-500 hover:text-emerald-600 hover:shadow-lg transition-all duration-300"
              >
                Sign In
              </Link>
            </div>

            <div className="mt-12 flex items-center justify-center gap-8 text-sm text-gray-500 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-emerald-600" />
                <span>No credit card required</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Templates Section */}
      <div className="container mx-auto max-w-7xl px-6 py-24 sm:py-32">
        <SectionHeader
          title="Professional Templates"
          description="Choose from beautifully designed templates or create your own custom designs."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <TemplateCard imgSrc="/images/template-modern.png" title="Modern" delay={0} />
          <TemplateCard imgSrc="/images/template-elegant.png" title="Elegant" delay={100} />
          <TemplateCard imgSrc="/images/template-formal.png" title="Formal" delay={200} />
          <TemplateCard imgSrc="/images/template-traditional.png" title="Traditional" delay={300} />
        </div>

        <div className="text-center">
          <Link to="/templates" className="inline-flex items-center gap-2 text-emerald-600 font-semibold hover:text-emerald-700 transition-colors group">
            View All Templates
            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-50 py-24 sm:py-32">
        <div className="container mx-auto max-w-7xl px-6">
          <SectionHeader
            badge="Features"
            title="Everything You Need"
            description="Powerful features designed to simplify certificate management"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={Upload}
              title="Bulk Generation"
              description="Upload CSV files and generate thousands of personalized certificates instantly with our background processing system."
              delay={0}
            />
            <FeatureCard
              icon={Palette}
              title="Custom Design"
              description="Upload your branded templates and dynamically place student information with precision positioning."
              delay={100}
            />
            <FeatureCard
              icon={Mail}
              title="Auto Email Delivery"
              description="Certificates are automatically sent to recipients with secure download links to their personal dashboard."
              delay={200}
            />
            <FeatureCard
              icon={Users}
              title="Role Management"
              description="Full administrative control with role-based permissions for admins, instructors, and students."
              delay={300}
            />
            <FeatureCard
              icon={Search}
              title="Easy Verification"
              description="Every certificate includes a unique verification ID for instant authenticity confirmation."
              delay={400}
            />
            <FeatureCard
              icon={Shield}
              title="Secure Dashboard"
              description="Students access their certificates through a secure, personalized dashboard with download capabilities."
              delay={500}
            />
          </div>
        </div>
      </div>

      {/* Stats & CTA Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-600" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEyYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMmMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20" />

        <div className="relative container mx-auto max-w-7xl px-6 py-24 sm:py-32">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
            <StatCard number="50000+" label="Certificates Issued" delay={0} />
            <StatCard number="99.9%" label="Uptime Guarantee" delay={200} />
            <StatCard number="500+" label="Happy Institutions" delay={400} />
          </div>

          <div className="text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-emerald-100 mb-10 max-w-2xl mx-auto">
              Join hundreds of institutions that trust our platform for their digital credentialing needs
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/register"
                className="group inline-flex items-center gap-2 bg-white text-emerald-600 px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                Start Free Trial
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <Link
                to="/demo"
                className="inline-flex items-center gap-2 bg-transparent text-white px-8 py-4 rounded-xl font-semibold text-lg border-2 border-white/30 hover:bg-white/10 hover:border-white hover:shadow-lg transition-all duration-300"
              >
                Schedule Demo
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;