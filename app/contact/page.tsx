"use client";
import React, { useState, FormEvent } from "react";
import { 
  Mail, Phone, MapPin, Clock, MessageCircle, HelpCircle, 
  ChevronDown, ChevronUp
} from "lucide-react";
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .send(
        "service_tzfsnr8",
        "template_7r49xgp",
        formData,
        "MJOuau_5PQ_1O8L-R"
      )
      .then(() => {
        setStatus("success");
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      })
      .catch(() => setStatus("error"));
  };

  const faqItems = [
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy for all unworn items with original packaging and receipt. Custom pieces are final sale unless defective."
    },
    {
      question: "How do I care for my jewelry?",
      answer: "We recommend storing jewelry in a dry place, avoiding contact with chemicals, and cleaning with a soft cloth. Specific care instructions vary by material and are included with your purchase."
    },
    {
      question: "Do you offer custom design services?",
      answer: "Yes, we specialize in custom jewelry design. Please contact us to schedule a consultation with our design team to discuss your vision."
    },
    {
      question: "Do your products come with a warranty?",
      answer: "Yes, all jewelry pieces come with a 1-year warranty covering manufacturing defects. This does not include normal wear and tear or accidental damage."
    },
    {
      question: "Do you offer repairs and maintenance?",
      answer: "Yes, we provide repair services for jewelry purchased from us. We also offer maintenance services like resizing, stone tightening, and polishing for a small fee."
    }
  ];

  return (
    <div className="min-h-screen py-8 bg-[#fffbf1] pb-18">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif font-bold text-4xl text-gray-900 mb-4">Contact Us</h1>
          <p className="font-inter text-lg text-gray-600 max-w-2xl mx-auto">
            We&#39;re here to help with any questions about our jewelry collection or services. 
            Get in touch with our expert team.
          </p>
        </div>

        {/* Contact Information and Form Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Information */}
          <div>
            <h2 className="font-playfair font-semibold text-2xl text-gray-900 mb-6">Get in Touch</h2>
            <div className="space-y-6 mb-8">
              <div className="rounded-lg bg-[#fdf9f4] shadow-sm p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#e0b75a]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#e0b75a]" />
                  </div>
                  <div>
                    <h3 className="font-playfair font-semibold text-lg text-gray-900 mb-2">Visit Our Store</h3>
                    <p className="font-inter text-gray-600">Yaounde, Cameroon</p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-[#fdf9f4] shadow-sm p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#e0b75a]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-[#e0b75a]" />
                  </div>
                  <div>
                    <h3 className="font-playfair font-semibold text-lg text-gray-900 mb-2">Call Us</h3>
                    <p className="font-inter text-gray-600">+237679184456</p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-[#fdf9f4] shadow-sm p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#e0b75a]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-[#e0b75a]" />
                  </div>
                  <div>
                    <h3 className="font-playfair font-semibold text-lg text-gray-900 mb-2">Email Us</h3>
                    <p className="font-inter text-gray-600">wamomackbright7@gmail.com</p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-[#fdf9f4] shadow-sm p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#e0b75a]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-[#e0b75a]" />
                  </div>
                  <div>
                    <h3 className="font-playfair font-semibold text-lg text-gray-900 mb-2">Store Hours</h3>
                    <div className="font-inter text-gray-600 space-y-1">
                      <p>Monday - Friday: 10:00 AM - 7:00 PM</p>
                      <p>Saturday: 10:00 AM - 6:00 PM</p>
                      <p>Sunday: 12:00 PM - 5:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="rounded-lg bg-[#fdf9f4] shadow-sm p-6">
              <div className="flex items-center space-x-3 mb-6">
                <MessageCircle className="w-6 h-6 text-[#e0b75a]" />
                <h2 className="font-playfair font-semibold text-2xl text-gray-900">
                  Send us a Message
                </h2>
              </div>

              <form className="space-y-6" onSubmit={handleFormSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">First Name</label>
                    <input
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      placeholder="John"
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#e0b75a] focus:ring focus:ring-[#e0b75a]/30 outline-none mt-1"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">Last Name</label>
                    <input
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      placeholder="Doe"
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#e0b75a] focus:ring focus:ring-[#e0b75a]/30 outline-none mt-1"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#e0b75a] focus:ring focus:ring-[#e0b75a]/30 outline-none mt-1"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone (Optional)</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(555) 123-4567"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#e0b75a] focus:ring focus:ring-[#e0b75a]/30 outline-none mt-1"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="How can we help you?"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#e0b75a] focus:ring focus:ring-[#e0b75a]/30 outline-none mt-1"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us more about your inquiry..."
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#e0b75a] focus:ring focus:ring-[#e0b75a]/30 outline-none mt-1"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center px-4 py-2 rounded-md bg-[#e0b75a] text-white hover:bg-[#d4ab4e] transition-colors font-medium"
                >
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>

                {status === "success" && <p className="text-green-500 mt-2 text-center">Message sent successfully!</p>}
                {status === "error" && <p className="text-red-500 mt-2 text-center">Failed to send message. Try again.</p>}
              </form>

              <p className="font-inter text-gray-500 text-sm text-center mt-4">
                We&#39;ll get back to you within 24 hours
              </p>
            </div>
          </div>
        </div>

        {/* Customer Support Section */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#e0b75a]/10 rounded-full mb-4">
              <HelpCircle className="w-8 h-8 text-[#e0b75a]" />
            </div>
            <h2 className="font-playfair font-semibold text-3xl text-gray-900 mb-4">Customer Support</h2>
            <p className="font-inter text-gray-600 max-w-3xl mx-auto">
              Our dedicated customer service team is available to assist you with orders, product information, 
              returns, and any other inquiries you may have.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-[#fdf9f4] rounded-lg shadow-sm p-6 text-center">
              <div className="w-12 h-12 bg-[#e0b75a]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-6 h-6 text-[#e0b75a]" />
              </div>
              <h3 className="font-playfair font-semibold text-xl text-gray-900 mb-2">Response Time</h3>
              <p className="font-inter text-gray-600">
                We typically respond to inquiries within 2 business hours during our operating hours.
              </p>
            </div>

            <div className="bg-[#fdf9f4] rounded-lg shadow-sm p-6 text-center">
              <div className="w-12 h-12 bg-[#e0b75a]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-[#e0b75a]" />
              </div>
              <h3 className="font-playfair font-semibold text-xl text-gray-900 mb-2">Phone Support</h3>
              <p className="font-inter text-gray-600">
                Call us directly during business hours for immediate assistance with your inquiries.
              </p>
              <a 
                href="tel:+237679184456"
                className="mt-4 inline-block px-4 py-2 bg-[#e0b75a] text-white rounded-md hover:bg-[#d4ab4e] transition-colors"
              >
                Call Now
              </a>
            </div>

            <div className="bg-[#fdf9f4] rounded-lg shadow-sm p-6 text-center">
              <div className="w-12 h-12 bg-[#e0b75a]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-[#e0b75a]" />
              </div>
              <h3 id="faq-section" className="font-playfair font-semibold text-xl text-gray-900 mb-2">Email Support</h3>
              <p className="font-inter text-gray-600">
                Send us an email anytime and we&#39;ll respond as quickly as possible during business hours.
              </p>
              <a 
                href="mailto:wamomackbright7@gmail.com"
                className="mt-4 inline-block px-4 py-2 text-[#e0b75a] border border-[#e0b75a] rounded-md hover:bg-[#e0b75a] hover:text-white transition-colors"
              >
                Email Us
              </a>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="bg-[#fdf9f4] rounded-lg shadow-sm p-8">
            <h2 className="font-serif font-semibold text-2xl text-gray-900 mb-6 text-center">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqItems.map((item, index) => (
                <div key={index} className="border-b border-gray-200 pb-4">
                  <button
                    className="flex justify-between items-center w-full text-left font-playfair font-semibold text-lg text-gray-900 py-2"
                    onClick={() => toggleFaq(index)}
                  >
                    {item.question}
                    {openFaq === index ? (
                      <ChevronUp className="w-5 h-5 text-[#e0b75a]" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#e0b75a]" />
                    )}
                  </button>
                  {openFaq === index && (
                    <div className="mt-2 font-inter text-gray-600">
                      {item.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
