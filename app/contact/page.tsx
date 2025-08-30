import React from "react"
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react"

const Contact = () => {
  return (
    <div className="min-h-screen py-8 bg-[#fffbf1] pb-18">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif font-bold text-4xl text-gray-900 mb-4">Contact Us</h1>
          <p className="font-inter text-lg text-gray-600 max-w-2xl mx-auto">
            We&apos;re here to help with any questions about our jewelry collection or services. 
            Get in touch with our expert team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="font-playfair font-semibold text-2xl text-gray-900 mb-6">Get in Touch</h2>

            <div className="space-y-6 mb-8">
              {/* Address */}
              <div className="rounded-lg  bg-[#fdf9f4] shadow-sm p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#e0b75a]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#e0b75a]" />
                  </div>
                  <div>
                    <h3 className="font-playfair font-semibold text-lg text-gray-900 mb-2">Visit Our Store</h3>
                    <p className="font-inter text-gray-600">
                    Arat kilo<br />
                      Addis Ababa, Ethiopia<br />
                    </p>
                  </div>
                </div>
              </div>

              {/* Phone */}
              <div className="rounded-lg  bg-[#fdf9f4] shadow-sm p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#e0b75a]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-[#e0b75a]" />
                  </div>
                  <div>
                    <h3 className="font-playfair font-semibold text-lg text-gray-900 mb-2">Call Us</h3>
                    <p className="font-inter text-gray-600">
                    (251)989 972 291<br />
                    
                    </p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="rounded-lg  bg-[#fdf9f4] shadow-sm p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#e0b75a]/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-[#e0b75a]" />
                  </div>
                  <div>
                    <h3 className="font-playfair font-semibold text-lg text-gray-900 mb-2">Email Us</h3>
                    <p className="font-inter text-gray-600">
                      hello@luminajewelry.com<br />
                      support@luminajewelry.com
                    </p>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="rounded-lg  bg-[#fdf9f4] shadow-sm p-6">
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
            <div className="rounded-lg  bg-[#fdf9f4] shadow-sm p-6">
              <div className="flex items-center space-x-3 mb-6">
                <MessageCircle className="w-6 h-6 text-[#e0b75a]" />
                <h2 className="font-playfair font-semibold text-2xl text-gray-900">
                  Send us a Message
                </h2>
              </div>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">First Name</label>
                    <input
                      id="firstName"
                      placeholder="John"
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#e0b75a] focus:ring focus:ring-[#e0b75a]/30 outline-none mt-1"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">Last Name</label>
                    <input
                      id="lastName"
                      placeholder="Doe"
                      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#e0b75a] focus:ring focus:ring-[#e0b75a]/30 outline-none mt-1"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#e0b75a] focus:ring focus:ring-[#e0b75a]/30 outline-none mt-1"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone (Optional)</label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#e0b75a] focus:ring focus:ring-[#e0b75a]/30 outline-none mt-1"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Subject</label>
                  <input
                    id="subject"
                    placeholder="How can we help you?"
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#e0b75a] focus:ring focus:ring-[#e0b75a]/30 outline-none mt-1"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell us more about your inquiry..."
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[#e0b75a] focus:ring focus:ring-[#e0b75a]/30 outline-none mt-1"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center px-4 py-2 rounded-md bg-[#e0b75a] text-white hover:bg-[#e0b75a] transition-colors font-medium"
                >
                  Send Message
                </button>
              </form>

              <p className="font-inter text-gray-500 text-sm text-center mt-4">
                We&apos;ll get back to you within 24 hours
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact