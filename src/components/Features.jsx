import React from 'react';
import crunchPhoto from '../../photos/Gemini_Generated_Image_634utx634utx634u.png';
import fillingPhoto from '../../photos/Gemini_Generated_Image_8nufnb8nufnb8nuf.png';
import dipsPhoto from '../../photos/Gemini_Generated_Image_925dyb925dyb925d.png';

export default function Features() {
  const features = [
    {
      title: 'The Crunch',
      description: 'Golden, crispy bread shell fried to perfection. Each bite delivers that satisfying crunch that makes our Chicken Bread Balls irresistible.',
      icon: '🥖',
      color: 'from-orange-500 to-orange-500',
      image: crunchPhoto,
    },
    {
      title: 'The Filling',
      description: 'Tender, spicy shredded chicken marinated in aromatic masala spices. Hot, juicy, and bursting with flavors.',
      icon: '🌶️',
      color: 'from-red-500 to-red-500',
      image: fillingPhoto,
    },
    {
      title: 'The Dips',
      description: 'Creamy garlic mayo and refreshing mint chutney. The perfect complement to your chicken bread balls experience.',
      icon: '🥄',
      color: 'from-green-500 to-emerald-500',
      image: dipsPhoto,
    },
  ];

  return (
    <section id="features" className="section-spacing bg-gradient-to-b from-dark-bg via-card-bg to-dark-bg">
      <div className="container-custom">
        {/* Section Title */}
        <div className="section-header space-y-4 mb-16">
          <h2 className="font-outfit font-bold text-3xl sm:text-4xl lg:text-5xl">
            The Signature <span className="text-gradient">Layers</span>
          </h2>
          <p className="section-subtitle text-gray-400 text-base sm:text-lg">
            Crunchy and Tasty in every bite.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="group card-hover glass-dark p-6 sm:p-8 rounded-2xl space-y-4 relative overflow-hidden"
            >
              {/* Background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-smooth rounded-2xl`} />

              {/* Content */}
              <div className="relative z-10 space-y-4">
                <div className="h-40 rounded-xl overflow-hidden border border-white/10">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Icon */}
                <div className="text-5xl sm:text-6xl">{feature.icon}</div>

                {/* Title */}
                <h3 className="font-outfit font-bold text-xl sm:text-2xl">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                  {feature.description}
                </p>

                {/* Accent line */}
                <div className={`w-12 h-1 rounded-full bg-gradient-to-r ${feature.color}`} />
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Us */}
        <div className="mt-20 glass p-8 sm:p-12 rounded-2xl space-y-6">
          <h3 className="font-outfit font-bold text-2xl sm:text-3xl">
            Why Choose <span className="text-gradient">Chicken Bread Balls?</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { num: '100%', label: 'Freshly Fried' },
              { num: '5min', label: 'Ready Time' },
              { num: '₹49', label: 'Trial Price' },
              { num: '24/7', label: 'Campus Delivery' },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl sm:text-4xl font-outfit font-bold text-orange-500 mb-2">
                  {item.num}
                </div>
                <p className="text-gray-300 text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
