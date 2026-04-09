import React, { useState } from 'react';

export default function OrderCTA() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: 'Main Campus Outlet',
    quantity: 'main',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleWhatsAppOrder = () => {
    const message = `Hi! I'd like to order Chicken Bread Balls:\n- Name: ${formData.name}\n- Phone: ${formData.phone}\n- Location: ${formData.location}\n- Quantity: ${formData.quantity}\n${formData.message ? `- Note: ${formData.message}` : ''}`;
    const encodedMessage = encodeURIComponent(message);
    window.open(
      `https://wa.me/919876543210?text=${encodedMessage}`,
      '_blank'
    );
  };

  const sizes = {
    trial: { name: 'Trial (4 pcs)', price: '₹49' },
    main: { name: 'Main (6 pcs)', price: '₹69' },
    share: { name: 'Share (10 pcs)', price: '₹99' },
  };

  return (
    <section id="order" className="section-spacing bg-gradient-to-b from-card-bg via-dark-bg to-dark-bg">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8">
            <div className="section-header space-y-4">
              <h2 className="font-outfit font-bold text-3xl sm:text-4xl lg:text-5xl">
                Place Your <span className="text-gradient">Order Now</span>
              </h2>
              <p className="section-subtitle text-gray-400 text-base sm:text-lg">
                Quick, easy, and ready in minutes. Order now via WhatsApp or fill the form below.
              </p>
            </div>

            {/* Quick Order Buttons */}
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.1em] text-gray-400">Quick Size Selection</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {Object.entries(sizes).map(([key, size]) => (
                  <button
                    key={key}
                    onClick={() => setFormData({ ...formData, quantity: key })}
                    className={`p-3 rounded-lg transition-smooth ${
                      formData.quantity === key
                        ? 'bg-orange-500/30 border border-orange-500 text-white'
                        : 'bg-white/5 border border-white/10 text-gray-300 hover:border-white/20'
                    }`}
                  >
                    <p className="font-outfit font-bold text-sm">{size.name}</p>
                    <p className="text-xs text-gray-400">{size.price}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-dark p-4 rounded-xl border border-white/8">
                <p className="text-xs uppercase tracking-[0.1em] text-gray-400">Order Placed</p>
                <p className="text-2xl font-outfit font-bold text-white mt-2">50+</p>
                <p className="text-xs text-gray-400 mt-1">Today</p>
              </div>
              <div className="glass-dark p-4 rounded-xl border border-white/8">
                <p className="text-xs uppercase tracking-[0.1em] text-gray-400">Avg Time</p>
                <p className="text-2xl font-outfit font-bold text-white mt-2">5 min</p>
                <p className="text-xs text-gray-400 mt-1">Ready</p>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="glass-dark p-5 sm:p-8 rounded-2xl border border-white/8 space-y-5 sm:space-y-6">
            <h3 className="font-outfit font-bold text-2xl">Order Details</h3>

            {/* Form Fields */}
              <div className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-xs uppercase tracking-[0.1em] text-gray-400 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50 transition-smooth"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs uppercase tracking-[0.1em] text-gray-400 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50 transition-smooth"
                />
              </div>

              {/* Location */}
              <div>
                <label className="block text-xs uppercase tracking-[0.1em] text-gray-400 mb-2">
                  Preferred Location
                </label>
                <select
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-orange-500/50 transition-smooth"
                >
                  <option value="Main Campus Outlet" className="bg-gray-900">Main Campus Outlet</option>
                  <option value="Hostel Zone" className="bg-gray-900">Hostel Zone</option>
                  <option value="Library Corner" className="bg-gray-900">Library Corner</option>
                  <option value="Sports Complex" className="bg-gray-900">Sports Complex</option>
                </select>
              </div>

              {/* Special Request */}
              <div>
                <label className="block text-xs uppercase tracking-[0.1em] text-gray-400 mb-2">
                  Special Requests (Optional)
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Extra spicy? Light mayo? Let us know..."
                  rows="3"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500/50 transition-smooth resize-none"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4">
              <button
                onClick={handleWhatsAppOrder}
                className="w-full px-6 py-3 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-outfit font-semibold transition-smooth hover:shadow-[0_16px_40px_rgba(255,107,53,0.4)] active:scale-95"
              >
                Order via WhatsApp 💬
              </button>
              <button className="w-full px-6 py-3 rounded-full border border-white/20 bg-white/5 text-white font-outfit font-semibold transition-smooth hover:bg-white/10">
                Call to Order ☎️
              </button>
            </div>

            {/* Info Text */}
            <p className="text-xs text-gray-400 text-center">
              ✓ Quick response • ✓ Fresh made • ✓ Hot delivered
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
