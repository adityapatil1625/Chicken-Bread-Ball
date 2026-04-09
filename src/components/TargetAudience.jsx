import React from 'react';
import crowdPhoto from '../../photos/Gemini_Generated_Image_8nufnb8nufnb8nuf.png';
import eveningPhoto from '../../photos/Gemini_Generated_Image_uubjkwuubjkwuubj.png';
import sharePhoto from '../../photos/Gemini_Generated_Image_925dyb925dyb925d.png';

export default function TargetAudience() {
  const testimonials = [
    {
      name: 'Raj Kumar',
      role: 'College Student',
      quote: 'Best snack between classes! Crispy on the outside, juicy inside. Chicken Bread Balls has become my go-to campus food.',
      rating: 5,
    },
    {
      name: 'Priya Singh',
      role: 'Evening Snacker',
      quote: 'The masala flavor is incredible. And the dips? Chef\'s kiss! I order this every other evening.',
      rating: 5,
    },
    {
      name: 'Arjun Patel',
      role: 'Food Enthusiast',
      quote: 'Fresh, hot, and affordable. Chicken Bread Balls delivers premium snacking experience at street food prices.',
      rating: 5,
    },
    {
      name: 'Sneha Desai',
      role: 'Hostel Resident',
      quote: 'Perfect for hostel midnight cravings! Your share pack feeds 4 of us easily. She\'s a lifesaver.',
      rating: 5,
    },
    {
      name: 'Vikram Shah',
      role: 'Campus Ambassador',
      quote: 'Started as a customer, now I recommend it to everyone. The consistency is unbeatable!',
      rating: 5,
    },
    {
      name: 'Ananya Gupta',
      role: 'First-Year Student',
      quote: 'My first week campus snack. Now it\'s a daily essential. Crunchy, tasty, and super affordable!',
      rating: 5,
    },
  ];

  const audienceItems = [
    {
      emoji: '🎓',
      title: 'College Crowd',
      description: 'Affordable, quick, and delicious. Perfect for study breaks and campus hangouts. ₹49 trial pack is perfect to start!',
      image: crowdPhoto,
    },
    {
      emoji: '🌙',
      title: 'Evening Snackers',
      description: 'After work, after college - whenever you need that perfect evening bite. Our main pack hits different at 6 PM.',
      image: eveningPhoto,
    },
    {
      emoji: '👯',
      title: 'Friend Groups',
      description: 'Share pack brings people together. Perfect for hostel hangouts, dorm parties, and group snacking sessions.',
      image: sharePhoto,
    },
  ];

  return (
    <section
      id="audience"
      className="section-spacing bg-gradient-to-b from-card-bg to-dark-bg"
      style={{ paddingBottom: 0 }}
    >
      <div className="container-custom space-y-8">
        {/* Target Audience */}
        <div>
          <div className="section-header space-y-4 mb-16">
            <h2 className="font-outfit font-bold text-3xl sm:text-4xl lg:text-5xl">
              Made for <span className="text-gradient">Campus Evenings</span>
            </h2>
            <p className="section-subtitle text-gray-400 text-base sm:text-lg">
              Crunchy and Tasty for the vibrant, hungry, fun-loving community that craves authentic flavors and good company.
            </p>
          </div>

          {/* Audience Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {audienceItems.map((item, idx) => (
              <div key={idx} className="glass-dark p-6 sm:p-8 rounded-xl space-y-4 card-hover overflow-hidden">
                <div className="h-32 rounded-lg overflow-hidden border border-white/10">
                  <img src={item.image} alt={item.title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                </div>
                <p className="text-4xl">{item.emoji}</p>
                <h3 className="font-outfit font-bold text-lg sm:text-xl">{item.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="font-outfit font-bold text-3xl sm:text-4xl">
              What People Say <span className="text-gradient">About Chicken Bread Balls</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="glass p-6 sm:p-8 rounded-xl space-y-4">
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-orange-500 text-lg">★</span>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-300 leading-relaxed italic text-sm sm:text-base">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center font-outfit font-bold text-sm">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-outfit font-semibold text-sm">{testimonial.name}</p>
                    <p className="text-gray-400 text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Join the Movement */}
        <div className="glass-dark p-6 sm:p-8 rounded-2xl text-center space-y-4 relative overflow-hidden">
          <img
            src={sharePhoto}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover opacity-15"
          />
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-transparent to-red-500/20 blur-3xl opacity-20" />

          <div className="relative z-10 space-y-4">
            <h2 className="font-outfit font-bold text-3xl sm:text-4xl">
              Join the <span className="text-gradient">Chicken Bread Balls Movement</span>
            </h2>
            <p className="text-gray-300 max-w-2xl mx-auto text-base sm:text-lg">
              Be part of the revolution in campus snacking. Fresh, flavorful, and incredibly affordable.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <a href="#order" className="inline-block px-8 py-3 rounded-full bg-gradient-to-r from-orange-500 to-red-500 font-outfit font-semibold transition-smooth hover:shadow-lg hover:shadow-orange-500/50 active:scale-95 text-center">
                Order Now
              </a>
              <a href="#locations" className="inline-block px-8 py-3 rounded-full glass transition-smooth hover:bg-white/20 text-center">
                Find Nearby
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
