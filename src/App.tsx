import { useState, useEffect } from 'react';
import { Menu, X, Home, Briefcase, Mail, ChevronRight, Star, Phone, MapPin, Calendar, ArrowRight, Instagram, Facebook } from 'lucide-react';
import { supabase } from './lib/supabase';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  image_url: string;
  author: string;
  published_at: string;
  category: string;
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);

  useEffect(() => {
    fetchBlogPosts();
  }, []);

  const fetchBlogPosts = async () => {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('id, title, slug, excerpt, image_url, author, published_at, category')
      .eq('published', true)
      .order('published_at', { ascending: false })
      .limit(3);

    if (!error && data) {
      setBlogPosts(data);
    }
  };

  const services = [
    {
      title: 'Staging',
      description: 'Prepare your Birmingham-area home to hit the market with professional staging that maximizes appeal and helps properties sell faster and for top dollar.',
      icon: Briefcase,
    },
    {
      title: 'Interior Design',
      description: 'Elevate your living spaces and home offices with thoughtful design that maximizes functionality and brings peace to your home. More than just aesthetics, it\'s home therapy.',
      icon: Home,
    },
  ];


  const testimonials = [
    {
      name: 'Jennifer M.',
      role: 'Homeowner - Birmingham',
      content: 'Katie and Kelly transformed our living room into a space we actually want to spend time in. It\'s not just beautiful—it finally works for our family!',
      rating: 5,
    },
    {
      name: 'Robert S.',
      role: 'Real Estate Agent',
      content: 'I recommend Restyle Staging to all my clients. Their staging consistently helps homes sell faster and above asking. They truly understand the Birmingham market.',
      rating: 5,
    },
    {
      name: 'Amanda L.',
      role: 'Homeowner - Vestavia',
      content: 'Working with Katie and Kelly was like having friends help redesign my home. They listened, understood my needs, and created a space that brings me peace every day.',
      rating: 5,
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitting(true);

    try {
      const { error } = await supabase
        .from('contact_submissions')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            message: formData.message,
          },
        ]);

      if (error) {
        console.error('Error submitting form:', error);
        alert('There was an error sending your message. Please try again or email us directly.');
      } else {
        alert('Thank you for your message! We\'ll be in touch soon.');
        setFormData({ name: '', email: '', message: '' });
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error sending your message. Please try again or email us directly.');
    } finally {
      setFormSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-white/95 backdrop-blur-sm z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <a href="#home">
              <img
                src="/Screenshot_2026-03-20_at_9.54.22_PM.png"
                alt="Restyle Logo"
                className="h-14 w-14 cursor-pointer hover:opacity-80 transition-opacity"
              />
            </a>

            <div className="hidden md:flex space-x-12 lg:space-x-16">
              <a href="#services" className="text-stone-700 hover:text-[#2B1D4A] transition-colors text-sm tracking-wide">HOW WE SERVE</a>
              <a href="#blog" className="text-stone-700 hover:text-[#2B1D4A] transition-colors text-sm tracking-wide">REAL LIFE RESOURCES</a>
              <a href="#about" className="text-stone-700 hover:text-[#2B1D4A] transition-colors text-sm tracking-wide">ABOUT</a>
              <a href="#connect" className="text-stone-700 hover:text-[#2B1D4A] transition-colors text-sm tracking-wide">CONNECT ON SOCIAL</a>
              <a href="#contact" className="text-stone-700 hover:text-[#2B1D4A] transition-colors text-sm tracking-wide">CONTACT</a>
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-stone-800"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <a href="#services" className="block text-stone-700 hover:text-[#2B1D4A] text-sm tracking-wide" onClick={() => setMobileMenuOpen(false)}>HOW WE SERVE</a>
              <a href="#blog" className="block text-stone-700 hover:text-[#2B1D4A] text-sm tracking-wide" onClick={() => setMobileMenuOpen(false)}>REAL LIFE RESOURCES</a>
              <a href="#about" className="block text-stone-700 hover:text-[#2B1D4A] text-sm tracking-wide" onClick={() => setMobileMenuOpen(false)}>ABOUT</a>
              <a href="#connect" className="block text-stone-700 hover:text-[#2B1D4A] text-sm tracking-wide" onClick={() => setMobileMenuOpen(false)}>CONNECT ON SOCIAL</a>
              <a href="#contact" className="block text-stone-700 hover:text-[#2B1D4A] text-sm tracking-wide" onClick={() => setMobileMenuOpen(false)}>CONTACT</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="/hero-background.png"
            alt="Beautiful interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900/30 to-stone-900/20"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-light text-white mb-6 tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }}>
            Peace Begins at <span style={{ fontFamily: "'Allura', cursive", fontSize: '1.3em', fontWeight: 300 }}>Home</span>
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 font-light leading-relaxed" style={{ textShadow: '0 2px 8px rgba(0, 0, 0, 0.7), 0 0 30px rgba(0, 0, 0, 0.5)' }}>
            Whether you're preparing your Birmingham home to go to market or want to elevate the functionality of your space, our professional staging and interior design offerings are designed to serve you
          </p>
          <a
            href="#contact"
            className="inline-flex items-center bg-[#2B1D4A] text-white px-8 py-4 text-sm tracking-wider hover:bg-[#1F1533] transition-all duration-300 group shadow-lg hover:shadow-purple-900/50"
          >
            GET STARTED
            <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-stone-900 mb-4 tracking-wide">Our Services</h2>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Making exceptional home staging and interior design accessible for families and homes throughout Birmingham, Vestavia Hills, Mountain Brook, Homewood and surrounding areas
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-10 hover:shadow-lg transition-shadow duration-300 group border-t-4 border-transparent hover:border-[#2B1D4A]"
              >
                <div className="w-16 h-16 bg-[#2B1D4A]/10 flex items-center justify-center mb-6 group-hover:bg-[#2B1D4A] transition-colors duration-300">
                  <service.icon className="text-[#2B1D4A] group-hover:text-white transition-colors duration-300" size={32} />
                </div>
                <h3 className="text-2xl font-light text-stone-900 mb-4 tracking-wide">{service.title}</h3>
                <p className="text-stone-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Blog Section */}
      <section id="blog" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-stone-900 mb-4 tracking-wide">Latest Insights</h2>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Tips, trends, and inspiration for Birmingham homeowners
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white border border-stone-200 hover:shadow-lg transition-all duration-300 group overflow-hidden"
              >
                <div className="relative overflow-hidden aspect-[16/10]">
                  <img
                    src={post.image_url}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#2B1D4A] text-white px-3 py-1 text-xs tracking-wider">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center text-stone-500 text-sm mb-3">
                    <Calendar size={14} className="mr-2" />
                    <time>{new Date(post.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</time>
                    <span className="mx-2">•</span>
                    <span>{post.author}</span>
                  </div>
                  <h3 className="text-xl font-light text-stone-900 mb-3 tracking-wide group-hover:text-[#2B1D4A] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-stone-600 leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <button className="inline-flex items-center text-[#2B1D4A] text-sm tracking-wide hover:text-[#1F1533] transition-colors group/btn">
                    READ MORE
                    <ArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {blogPosts.length === 0 && (
            <div className="text-center text-stone-500 py-12">
              <p>No blog posts available at the moment. Check back soon!</p>
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-[#2B1D4A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6 tracking-wide">Meet Katie & Kelly</h2>
              <p className="text-white/80 text-lg leading-relaxed mb-6">
                Katie and Kelly's professional partnership is something that they truly see as their ministry in the world. Offering services with heart, compassion and experience that comes from years of deep, in-person customer service, they connect with each family, family member and story of the homes they are servicing.
              </p>
              <p className="text-white/80 text-lg leading-relaxed mb-6">
                They work together to elevate spaces within homes, whether that's preparing your property to hit the market with professional staging, or maximizing the functionality of the space you're living in currently.
              </p>
              <p className="text-white/80 text-lg leading-relaxed">
                They do more than interior design; they make these services accessible in a way that truly gives homeowners and occupants peace in their spaces. Proudly serving Birmingham, Vestavia Hills, Mountain Brook, Homewood, Hoover and surrounding communities for over 5 years.
              </p>
            </div>
            <div className="relative h-[500px]">
              <img
                src="https://images.pexels.com/photos/1743229/pexels-photo-1743229.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our work"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light text-stone-900 mb-4 tracking-wide">Client Testimonials</h2>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 shadow-sm hover:shadow-md transition-shadow border-l-4 border-[#2B1D4A]">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="text-[#2B1D4A] fill-[#2B1D4A]" size={18} />
                  ))}
                </div>
                <p className="text-stone-700 mb-6 leading-relaxed italic">"{testimonial.content}"</p>
                <div className="border-t border-stone-200 pt-4">
                  <p className="font-medium text-stone-900">{testimonial.name}</p>
                  <p className="text-stone-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section id="connect" className="py-24 bg-white border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-light text-stone-900 mb-4 tracking-wide">Connect With Us</h2>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Check out our social profiles for full home transformations and behind the scenes snippets!
            </p>
          </div>

          <div className="flex justify-center gap-8">
            <a
              href="https://instagram.com/restylestaging"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center"
            >
              <div className="w-20 h-20 bg-[#2B1D4A]/10 flex items-center justify-center mb-4 group-hover:bg-[#2B1D4A] transition-all duration-300 shadow-md hover:shadow-lg">
                <Instagram className="text-[#2B1D4A] group-hover:text-white transition-colors duration-300" size={32} />
              </div>
              <span className="text-stone-700 group-hover:text-[#2B1D4A] transition-colors text-sm tracking-wide font-medium">Instagram</span>
            </a>

            <a
              href="https://facebook.com/restylestaging"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center"
            >
              <div className="w-20 h-20 bg-[#2B1D4A]/10 flex items-center justify-center mb-4 group-hover:bg-[#2B1D4A] transition-all duration-300 shadow-md hover:shadow-lg">
                <Facebook className="text-[#2B1D4A] group-hover:text-white transition-colors duration-300" size={32} />
              </div>
              <span className="text-stone-700 group-hover:text-[#2B1D4A] transition-colors text-sm tracking-wide font-medium">Facebook</span>
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-light text-stone-900 mb-6 tracking-wide">Get In Touch</h2>
              <p className="text-stone-600 text-lg leading-relaxed mb-8">
                Ready to elevate your space? Whether you're preparing to sell your Birmingham-area home or looking to love your space even more, we're here to help. Reach out today for a consultation.
              </p>

              <div className="space-y-6">
                <div className="flex items-start">
                  <Phone className="text-[#2B1D4A] mt-1 mr-4" size={20} />
                  <div>
                    <p className="font-medium text-stone-900">Phone</p>
                    <p className="text-stone-600">(205) 937-7442</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="text-[#2B1D4A] mt-1 mr-4" size={20} />
                  <div>
                    <p className="font-medium text-stone-900">Email</p>
                    <p className="text-stone-600">katie@restylestaging.co</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="text-[#2B1D4A] mt-1 mr-4" size={20} />
                  <div>
                    <p className="font-medium text-stone-900">Service Area</p>
                    <p className="text-stone-600">Birmingham, Vestavia Hills, Mountain Brook,<br />Homewood, Hoover & Surrounding Areas</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-[#2B1D4A] focus:ring-2 focus:ring-[#2B1D4A]/20 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-[#2B1D4A] focus:ring-2 focus:ring-[#2B1D4A]/20 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 border border-stone-300 focus:outline-none focus:border-[#2B1D4A] focus:ring-2 focus:ring-[#2B1D4A]/20 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={formSubmitting}
                  className="w-full bg-[#2B1D4A] text-white px-8 py-4 text-sm tracking-wider hover:bg-[#1F1533] transition-colors duration-300 disabled:bg-[#2B1D4A]/40 disabled:cursor-not-allowed shadow-lg hover:shadow-[#2B1D4A]/50"
                >
                  {formSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2B1D4A] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <img
                src="/Screenshot_2026-03-20_at_9.54.22_PM.png"
                alt="Restyle Logo"
                className="h-12 w-12"
              />
              <div className="text-2xl font-light tracking-wider">RESTYLE</div>
            </div>
            <p className="text-white/60 text-sm mb-6">Staging & Home Therapy</p>
            <p className="text-white/50 text-sm">
              © {new Date().getFullYear()} Restyle Staging & Home Therapy, LLC. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
