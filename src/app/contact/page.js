"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  LuMail, LuPhone, LuMapPin, LuSend, LuClock,
  LuSparkles, LuCheckCircle2
} from "react-icons/lu";
import ConfirmModal from "@/components/ui/ConfirmModal";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState({ open: false, title: "", message: "", variant: "info" });

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message cannot be empty";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    // Simulate submission to API
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Success modal
      setModal({
        open: true,
        title: "Message Sent!",
        message: `Thank you ${formData.name}. We have received your query regarding "${formData.subject}" and will respond shortly.`,
        variant: "info"
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  return (
    <div className="flex-1 w-full bg-slate-50/50 dark:bg-transparent py-12 px-6">
      <ConfirmModal
        isOpen={modal.open}
        onClose={() => setModal({ ...modal, open: false })}
        title={modal.title}
        message={modal.message}
        variant={modal.variant}
        showConfirm={false}
        cancelText="Ok"
      />

      <div className="max-w-5xl mx-auto flex flex-col gap-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/60 dark:bg-violet-900/40 text-violet-750 dark:text-violet-300 text-[10px] font-black uppercase tracking-wider mb-4 border border-violet-250/20">
            <LuSparkles className="h-3 w-3 text-violet-600 dark:text-violet-400" />
            Get In Touch
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-violet-955 dark:text-white tracking-tight">
            We'd Love to Hear From You
          </h1>
          <p className="text-xs font-semibold text-violet-800/60 dark:text-violet-300/50 mt-2 leading-relaxed">
            Have questions about planning your next itinerary? Or need support with booking? Drop us a line and our experts will help you out.
          </p>
        </div>

        {/* Content Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-12 gap-8 items-stretch"
        >
          {/* Contact Details Card */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-5 flex flex-col gap-6"
          >
            {/* Info Cards */}
            <div className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-3xl p-6 shadow-sm flex-1 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-6">
                <div>
                  <h3 className="text-sm font-black text-violet-950 dark:text-white uppercase tracking-wider mb-1">Contact Directory</h3>
                  <p className="text-[11px] text-violet-850/60 dark:text-violet-300/40 font-semibold">Reach out through any of our channels below.</p>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex items-start gap-4">
                    <div className="h-9 w-9 rounded-lg bg-violet-50 dark:bg-violet-900/20 border border-violet-100 dark:border-violet-900/20 flex items-center justify-center text-violet-650 shrink-0">
                      <LuMail className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-violet-900 dark:text-violet-200">Email Support</h4>
                      <p className="text-xs font-semibold text-violet-800/60 dark:text-violet-300/50 mt-0.5">support@intellitrip.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-9 w-9 rounded-lg bg-violet-50 dark:bg-violet-900/20 border border-violet-100 dark:border-violet-900/20 flex items-center justify-center text-violet-650 shrink-0">
                      <LuPhone className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-violet-900 dark:text-violet-200">Hotline</h4>
                      <p className="text-xs font-semibold text-violet-800/60 dark:text-violet-300/50 mt-0.5">+1 (555) 000000000</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-9 w-9 rounded-lg bg-violet-50 dark:bg-violet-900/20 border border-violet-100 dark:border-violet-900/20 flex items-center justify-center text-violet-650 shrink-0">
                      <LuMapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-violet-900 dark:text-violet-200">Headquarters</h4>
                      <p className="text-xs font-semibold text-violet-800/60 dark:text-violet-300/50 mt-0.5">100 Travel Tech Way, Suite 400<br />San Francisco, CA 94107</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-9 w-9 rounded-lg bg-violet-50 dark:bg-violet-900/20 border border-violet-100 dark:border-violet-900/20 flex items-center justify-center text-violet-650 shrink-0">
                      <LuClock className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-violet-900 dark:text-violet-200">Business Hours</h4>
                      <p className="text-xs font-semibold text-violet-800/60 dark:text-violet-300/50 mt-0.5">Mon - Fri: 9:00 AM - 6:00 PM EST</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Styled Mockup Map */}
              <div className="relative h-28 rounded-2xl overflow-hidden border border-violet-100 dark:border-violet-900/30 bg-violet-50/50 dark:bg-violet-955/10 flex items-center justify-center p-4">
                <div className="text-center z-10 flex flex-col items-center gap-1.5">
                  <LuMapPin className="h-5 w-5 text-violet-600 dark:text-violet-400 animate-bounce" />
                  <span className="text-[10px] font-black uppercase text-violet-950 dark:text-white tracking-wider">Interactive Map View</span>
                  <span className="text-[9px] font-bold text-violet-600/60 dark:text-violet-400/50">San Francisco, California</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Card */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white dark:bg-[#110326]/40 border border-violet-100 dark:border-violet-900/30 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col gap-4 h-full"
            >
              <div>
                <h3 className="text-sm font-black text-violet-955 dark:text-white uppercase tracking-wider mb-1">Send a Message</h3>
                <p className="text-[11px] text-violet-850/60 dark:text-violet-300/40 font-semibold">We generally reply within 24 business hours.</p>
              </div>

              {/* Grid Fields */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-violet-750 dark:text-violet-300 tracking-wider">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. John Doe"
                    className="px-3.5 py-2.5 rounded-xl border border-violet-100 dark:border-violet-900/45 bg-slate-50/20 dark:bg-[#110326]/30 text-xs font-semibold focus:outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400 transition-all dark:text-white"
                  />
                  {errors.name && <span className="text-[9px] font-extrabold text-rose-500">{errors.name}</span>}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-violet-750 dark:text-violet-300 tracking-wider">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. john@example.com"
                    className="px-3.5 py-2.5 rounded-xl border border-violet-100 dark:border-violet-900/45 bg-slate-50/20 dark:bg-[#110326]/30 text-xs font-semibold focus:outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400 transition-all dark:text-white"
                  />
                  {errors.email && <span className="text-[9px] font-extrabold text-rose-500">{errors.email}</span>}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold uppercase text-violet-750 dark:text-violet-300 tracking-wider">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="e.g. Partnership Opportunity"
                  className="px-3.5 py-2.5 rounded-xl border border-violet-100 dark:border-violet-900/45 bg-slate-50/20 dark:bg-[#110326]/30 text-xs font-semibold focus:outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400 transition-all dark:text-white"
                />
                {errors.subject && <span className="text-[9px] font-extrabold text-rose-500">{errors.subject}</span>}
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold uppercase text-violet-750 dark:text-violet-300 tracking-wider">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Write your message details..."
                  className="px-3.5 py-2.5 rounded-xl border border-violet-100 dark:border-violet-900/45 bg-slate-50/20 dark:bg-[#110326]/30 text-xs font-semibold focus:outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400 transition-all resize-none dark:text-white"
                />
                {errors.message && <span className="text-[9px] font-extrabold text-rose-500">{errors.message}</span>}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-black shadow-lg shadow-violet-500/10 flex items-center justify-center gap-1.5 cursor-pointer transition-colors disabled:opacity-50"
              >
                {loading ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message <LuSend className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
