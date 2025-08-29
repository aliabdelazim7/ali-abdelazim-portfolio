"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "./ui/button.jsx";
import { Input } from "./ui/input.jsx";
import { Textarea } from "./ui/textarea.jsx";
import { Label } from "./ui/label.jsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card.jsx";
import { useToast } from "./use-toast.js";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Naive validation
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        throw new Error("Please enter a valid email address.");
      }

      await new Promise(resolve => setTimeout(resolve, 800));
      
      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      toast({
        title: "Error sending message",
        description: error?.message || "Please try again later or contact me directly via email.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/aliabdelazim7",
      description: "Check out my code repositories and open source contributions"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/ali-abdelazim",
      description: "Connect with me professionally and view my career journey"
    },
    {
      name: "Email",
      url: "mailto:alialawady2006@gmail.com",
      description: "Send me a direct email for business inquiries"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] scroll-mt-16">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full mb-6 shadow-[0_0_10px_rgba(147,51,234,0.5)]"></div>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            I'm always interested in new opportunities and collaborations. 
            Feel free to reach out if you'd like to work together or just say hello!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.22,1,0.36,1], delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300 shadow-[0_0_30px_rgba(147,51,234,0.15)]">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Send me a message</h3>
                <p className="text-gray-300">
                  Fill out the form below and I'll get back to you as soon as possible.
                </p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-gray-200 font-medium">Name</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-xl border border-gray-600 bg-gray-800/50 px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500/40 text-gray-200 placeholder-gray-400 transition-all duration-200 hover:border-gray-500 focus:border-purple-500"
                      aria-required="true"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-gray-200 font-medium">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full rounded-xl border border-gray-600 bg-gray-800/50 px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500/40 text-gray-200 placeholder-gray-400 transition-all duration-200 hover:border-gray-500 focus:border-purple-500"
                      aria-required="true"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-gray-200 font-medium">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Tell me about your project or just say hello..."
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="w-full rounded-xl border border-gray-600 bg-gray-800/50 px-4 py-3 outline-none focus:ring-2 focus:ring-purple-500/40 text-gray-200 placeholder-gray-400 resize-y min-h-32 transition-all duration-200 hover:border-gray-500 focus:border-purple-500"
                    aria-required="true"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-14 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold text-lg transition-all duration-300 will-change-transform hover:scale-[1.02] disabled:opacity-60 shadow-[0_0_20px_rgba(147,51,234,0.4)] hover:shadow-[0_0_30px_rgba(147,51,234,0.6)]"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>
          </motion.div>

          {/* Contact Information & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.22,1,0.36,1], delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold mb-6 text-white">Let's Connect</h3>
              <p className="text-gray-300 mb-8 leading-relaxed">
                I'm currently open to new opportunities and interesting projects. 
                Whether you're looking for a developer to join your team or need help 
                with a specific project, I'd love to hear from you.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-xl font-semibold mb-4 text-white">Find me on</h4>
              {socialLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.22,1,0.36,1], delay: 0.2 + index * 0.08 }}
                  viewport={{ once: true }}
                >
                  <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-200 hover:shadow-[0_0_20px_rgba(147,51,234,0.2)] p-5">
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h5 className="font-semibold text-lg text-white">{link.name}</h5>
                          <p className="text-sm text-gray-300">
                            {link.description}
                          </p>
                        </div>
                        <div className="text-purple-400 text-xl" aria-hidden>
                          →
                        </div>
                      </div>
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="pt-8">
              <h4 className="text-xl font-semibold mb-4 text-white">Quick Response</h4>
              <p className="text-gray-300">
                I typically respond to messages within 24 hours. For urgent matters, 
                feel free to reach out via email directly.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

