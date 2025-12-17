import React, { useState } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, CheckCircle, Loader2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Use FormData for robust submission
    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("message", formData.message);
    data.append("_subject", `Portfolio Contact from ${formData.name}`);
    data.append("_template", "table"); // Makes the email look nicer
    data.append("_captcha", "false");  // Helps avoid captcha blocks

    try {
      const response = await fetch("https://formsubmit.co/ajax/durksie1@gmail.com", {
        method: "POST",
        body: data,
        headers: { 
            'Accept': 'application/json'
            // FormData automatically sets the Content-Type boundary
        }
      });

      const result = await response.json();

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        // Reset success message after 5 seconds
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        console.error("Submission failed:", result);
        alert("Something went wrong. Please try again or email me directly.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("There was an error sending your message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 md:mb-16 reveal">
          <h2 className="text-3xl font-bold text-slate-900">Get In Touch</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-slate-600">
            Available for Java Development roles and AI/ML opportunities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          <div className="bg-slate-50 p-6 sm:p-8 rounded-2xl reveal delay-100 h-fit">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="p-3 bg-white text-secondary rounded-lg shadow-sm border border-slate-100">
                  <Mail size={20} />
                </div>
                <div className="ml-4 flex-1">
                  <p className="text-sm text-slate-500 font-medium">Email</p>
                  <a href="mailto:durksie1@gmail.com" className="text-base sm:text-lg font-medium text-slate-900 hover:text-secondary break-all">
                    durksie1@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="p-3 bg-white text-secondary rounded-lg shadow-sm border border-slate-100">
                  <Phone size={20} />
                </div>
                <div className="ml-4 flex-1">
                  <p className="text-sm text-slate-500 font-medium">Phone</p>
                  <a href="tel:0699318193" className="text-base sm:text-lg font-medium text-slate-900 hover:text-secondary block">
                    069 931 8193
                  </a>
                  <a href="tel:0785873297" className="text-base sm:text-lg font-medium text-slate-900 hover:text-secondary block">
                    078 587 3297
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="p-3 bg-white text-secondary rounded-lg shadow-sm border border-slate-100">
                  <MapPin size={20} />
                </div>
                <div className="ml-4 flex-1">
                  <p className="text-sm text-slate-500 font-medium">Location</p>
                  <p className="text-base sm:text-lg font-medium text-slate-900">
                    Tembisa, Gauteng
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-200">
              <h4 className="text-sm font-semibold text-slate-500 mb-4 uppercase tracking-wider">Connect with me</h4>
              <div className="flex gap-4">
                <a href="https://www.linkedin.com/in/durksie-ntlemo-29782426b/" target="_blank" rel="noreferrer" className="p-3 bg-[#0077b5] text-white rounded-lg hover:opacity-90 transition-opacity hover:scale-105">
                  <Linkedin size={24} />
                </a>
                <a href="https://github.com/durksie" target="_blank" rel="noreferrer" className="p-3 bg-[#333] text-white rounded-lg hover:opacity-90 transition-opacity hover:scale-105">
                  <Github size={24} />
                </a>
              </div>
            </div>
          </div>

          <form className="space-y-6 reveal delay-200" onSubmit={handleSubmit}>
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center p-8 bg-green-50 rounded-2xl border border-green-100 text-center animate-fade-in-up">
                <CheckCircle size={64} className="text-green-500 mb-4" />
                <h3 className="text-2xl font-bold text-green-800 mb-2">Message Sent!</h3>
                <p className="text-green-700">
                  Thank you for reaching out. I'll get back to you as soon as possible.
                </p>
                <button 
                  type="button" 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors font-medium"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-600 bg-slate-800 text-white placeholder-slate-400 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all" 
                    placeholder="Your Name" 
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-600 bg-slate-800 text-white placeholder-slate-400 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all" 
                    placeholder="john@example.com" 
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                  <textarea 
                    id="message"
                    name="message"
                    rows={4} 
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-slate-600 bg-slate-800 text-white placeholder-slate-400 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all resize-none" 
                    placeholder="How can we work together?"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-secondary text-white font-bold py-4 rounded-lg hover:bg-blue-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
                <p className="text-xs text-center text-slate-500 mt-2">
                  Secured by FormSubmit
                </p>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;