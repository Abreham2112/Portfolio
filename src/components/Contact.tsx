"use client";

import { useState } from "react";
import { Mail, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validate = () => {
    const tempErrors: Record<string, string> = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (!formData.subject.trim()) tempErrors.subject = "Subject is required";
    if (!formData.message.trim()) tempErrors.message = "Message is required";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden bg-zinc-50/50 dark:bg-zinc-950/20">
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">
            Get In Touch
          </h2>
          <div className="w-12 h-1.5 bg-indigo-600 dark:bg-indigo-400 mx-auto rounded-full" />
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Info Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-8 rounded-3xl border border-zinc-200/60 dark:border-zinc-800/40 bg-white dark:bg-zinc-900/30 glass glow-card">
              <h3 className="text-xl font-bold tracking-tight mb-6">Contact Info</h3>
              
              <div className="space-y-6">
                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-zinc-500 dark:text-zinc-400">Location</h4>
                    <p className="font-semibold text-zinc-800 dark:text-zinc-200 text-sm">Addis Ababa, Ethiopia</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-pink-50 dark:bg-pink-950/50 text-pink-600 dark:text-pink-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-zinc-500 dark:text-zinc-400">Email Address</h4>
                    <a href="mailto:abrehamshewaye@gmail.com" className="font-semibold text-zinc-850 dark:text-zinc-250 text-sm hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors">
                      abreham.dev@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div className="lg:col-span-8">
            <div className="p-8 md:p-10 rounded-3xl border border-zinc-200/60 dark:border-zinc-800/40 bg-white dark:bg-zinc-900/30 glass">
              
              <AnimatePresence mode="wait">
                {submitSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center py-12"
                  >
                    <CheckCircle className="w-16 h-16 text-emerald-500 mb-4 animate-bounce" />
                    <h3 className="text-2xl font-bold tracking-tight mb-2 text-zinc-950 dark:text-white">Message Sent!</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 max-w-sm">
                      Thank you for reaching out. I will review your message and get back to you shortly.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Name Input */}
                      <div className="space-y-2">
                        <label htmlFor="name" className="block text-xs font-extrabold uppercase tracking-wider text-zinc-550 dark:text-zinc-400">
                          Full Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={`w-full px-4 py-3.5 rounded-xl border ${
                            errors.name ? "border-rose-500" : "border-zinc-200 dark:border-zinc-800"
                          } bg-zinc-50/50 dark:bg-zinc-950/20 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 ${
                            errors.name ? "focus:ring-rose-500/20" : "focus:ring-indigo-500/20"
                          } transition-all`}
                          placeholder="Abreham Shewaye"
                        />
                        {errors.name && (
                          <span className="text-xs font-semibold text-rose-500 flex items-center gap-1.5 mt-1">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                          </span>
                        )}
                      </div>

                      {/* Email Input */}
                      <div className="space-y-2">
                        <label htmlFor="email" className="block text-xs font-extrabold uppercase tracking-wider text-zinc-550 dark:text-zinc-400">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={`w-full px-4 py-3.5 rounded-xl border ${
                            errors.email ? "border-rose-500" : "border-zinc-200 dark:border-zinc-800"
                          } bg-zinc-50/50 dark:bg-zinc-950/20 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 ${
                            errors.email ? "focus:ring-rose-500/20" : "focus:ring-indigo-500/20"
                          } transition-all`}
                          placeholder="your.email@example.com"
                        />
                        {errors.email && (
                          <span className="text-xs font-semibold text-rose-500 flex items-center gap-1.5 mt-1">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Subject Input */}
                    <div className="space-y-2">
                      <label htmlFor="subject" className="block text-xs font-extrabold uppercase tracking-wider text-zinc-550 dark:text-zinc-400">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className={`w-full px-4 py-3.5 rounded-xl border ${
                          errors.subject ? "border-rose-500" : "border-zinc-200 dark:border-zinc-800"
                        } bg-zinc-50/50 dark:bg-zinc-950/20 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 ${
                          errors.subject ? "focus:ring-rose-500/20" : "focus:ring-indigo-500/20"
                        } transition-all`}
                        placeholder="Project Collaboration Request"
                      />
                      {errors.subject && (
                        <span className="text-xs font-semibold text-rose-500 flex items-center gap-1.5 mt-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.subject}
                        </span>
                      )}
                    </div>

                    {/* Message Input */}
                    <div className="space-y-2">
                      <label htmlFor="message" className="block text-xs font-extrabold uppercase tracking-wider text-zinc-550 dark:text-zinc-400">
                        Message Description
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className={`w-full px-4 py-3.5 rounded-xl border ${
                          errors.message ? "border-rose-500" : "border-zinc-200 dark:border-zinc-800"
                        } bg-zinc-50/50 dark:bg-zinc-950/20 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 ${
                          errors.message ? "focus:ring-rose-500/20" : "focus:ring-indigo-500/20"
                        } transition-all resize-none`}
                        placeholder="Describe your project goals here..."
                      />
                      {errors.message && (
                        <span className="text-xs font-semibold text-rose-500 flex items-center gap-1.5 mt-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                        </span>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 bg-indigo-600 dark:bg-indigo-500 text-white dark:text-zinc-950 hover:bg-indigo-700 dark:hover:bg-indigo-400 disabled:bg-zinc-400 dark:disabled:bg-zinc-700 disabled:cursor-not-allowed font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-500/10 dark:shadow-indigo-400/5 transform hover:-translate-y-0.5"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4.5 h-4.5 border-2 border-white dark:border-zinc-950 border-t-transparent rounded-full animate-spin" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
