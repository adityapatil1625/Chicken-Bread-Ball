import React, { useState } from 'react';
import menuPhoto from '../../photos/Gemini_Generated_Image_634utx634utx634u.png';

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState('chicken');
  const [selectedSize, setSelectedSize] = useState('main');

  const categories = [
    { id: 'chicken', name: 'Classic Chicken', emoji: '🍗' },
    { id: 'paneer', name: 'Paneer Tikka', emoji: '🫓' },
    { id: 'spicy', name: 'Extra Spicy', emoji: '🌶️' },
    { id: 'combo', name: 'Combo Deals', emoji: '🎁' },
  ];

  const products = {
    chicken: {
      name: 'Classic Chicken Masala',
      description: 'Our signature product. Tender chicken with aromatic masala spices.',
      sizes: {
        trial: {
          name: 'Trial',
          pieces: 4,
          price: '₹49',
          description: 'Perfect for tasting',
          popular: false,
        },
        main: {
          name: 'Main',
          pieces: 6,
          price: '₹69',
          description: 'Most popular choice',
          popular: true,
        },
        share: {
          name: 'Share',
          pieces: 10,
          price: '₹99',
          description: 'For the gang',
          popular: false,
        },
      },
    },
    paneer: {
      name: 'Paneer Tikka Balls',
      description: 'Soft paneer chunks with tandoori spices. Perfect for vegetarians!',
      sizes: {
        trial: {
          name: 'Trial',
          pieces: 4,
          price: '₹55',
          description: 'Perfect for tasting',
          popular: false,
        },
        main: {
          name: 'Main',
          pieces: 6,
          price: '₹75',
          description: 'Most popular choice',
          popular: true,
        },
        share: {
          name: 'Share',
          pieces: 10,
          price: '₹109',
          description: 'For the gang',
          popular: false,
        },
      },
    },
    spicy: {
      name: 'Fire Breather Special',
      description: 'Extra spicy chicken + ghost pepper mayo. For the brave!',
      sizes: {
        trial: {
          name: 'Trial',
          pieces: 4,
          price: '₹59',
          description: 'Warning: Extra hot!',
          popular: false,
        },
        main: {
          name: 'Main',
          pieces: 6,
          price: '₹79',
          description: 'Heat level: 🌶️🌶️🌶️',
          popular: true,
        },
        share: {
          name: 'Share',
          pieces: 10,
          price: '₹119',
          description: 'Extreme heat edition',
          popular: false,
        },
      },
    },
    combo: {
      name: 'Mixed Combo Packs',
      description: 'Mix and match your favorite flavors in one pack.',
      sizes: {
        duet: {
          name: 'Duet',
          pieces: '3 Chicken + 3 Paneer',
          price: '₹129',
          description: 'Best of both worlds',
          popular: false,
        },
        trio: {
          name: 'Trio',
          pieces: '3 Chicken + 2 Paneer + 2 Spicy',
          price: '₹169',
          description: 'Perfect party pack',
          popular: true,
        },
        ultimate: {
          name: 'Ultimate',
          pieces: 'All varieties',
          price: '₹219',
          description: 'Try every flavor!',
          popular: false,
        },
      },
    },
  };

  const sizes = products[selectedCategory].sizes;

  return (
    <section id="menu" className="section-spacing bg-dark-bg">
      <div className="container-custom">
        {/* Section Title */}
        <div className="section-header space-y-4 mb-16">
          <h2 className="font-outfit font-bold text-3xl sm:text-4xl lg:text-5xl">
            Our <span className="text-gradient">Menu</span>
          </h2>
          <p className="section-subtitle text-gray-400 text-base sm:text-lg">
            Choose from our signature and specialty flavors. Crunchy and Tasty in every bite!
          </p>
        </div>

        {/* Category Tabs */}
        <div className="mb-12 flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setSelectedSize(Object.keys(products[cat.id].sizes)[1]); // Reset to main/default
              }}
              className={`px-5 py-2.5 rounded-full font-outfit font-semibold text-sm transition-smooth ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
                  : 'border border-white/20 bg-white/5 text-gray-300 hover:border-white/40'
              }`}
            >
              {cat.emoji} {cat.name}
            </button>
          ))}
        </div>

        {/* Product Title */}
        <div className="mb-12">
          <h3 className="font-outfit font-bold text-2xl sm:text-3xl mb-2">
            {products[selectedCategory].name}
          </h3>
          <p className="text-gray-400">{products[selectedCategory].description}</p>
        </div>

        {/* Menu Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {Object.entries(sizes).map(([key, size]) => (
            <div
              key={key}
              onClick={() => setSelectedSize(key)}
              className={`card-hover group rounded-2xl p-8 sm:p-10 cursor-pointer transition-smooth relative overflow-hidden ${
                selectedSize === key
                  ? 'glass-dark scale-105 ring-2 ring-orange-500'
                  : 'glass-dark hover:ring-1 hover:ring-orange-500/50'
              }`}
            >
              {/* Popular Badge */}
              {size.popular && (
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-xs font-outfit font-bold">
                  ⭐ Most Popular
                </div>
              )}

              {/* Content */}
              <div className="space-y-6">
                <div className="h-36 rounded-xl overflow-hidden border border-white/10">
                  <img
                    src={menuPhoto}
                    alt="Chicken Bread Balls"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Pieces */}
                <div className="space-y-2">
                  <p className="text-gray-400 text-sm font-inter">Golden bread balls</p>
                  <p className="text-5xl sm:text-6xl font-outfit font-bold text-transparent bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text">
                    {size.pieces}
                  </p>
                  <p className="text-gray-400 text-xs">pieces</p>
                </div>

                {/* Description */}
                <p className="text-gray-300 text-sm">{size.description}</p>

                {/* Includes */}
                <div className="space-y-2 border-y border-white/10 py-4">
                  <p className="text-xs text-gray-400 uppercase tracking-wide font-inter font-semibold">Includes:</p>
                  <ul className="space-y-1">
                    <li className="text-sm flex items-center gap-2">
                      <span className="text-orange-500">✓</span> Garlic Mayo
                    </li>
                    <li className="text-sm flex items-center gap-2">
                      <span className="text-orange-500">✓</span> Mint Chutney
                    </li>
                  </ul>
                </div>

                {/* Price */}
                <div className="space-y-3">
                  <p className="text-3xl sm:text-4xl font-outfit font-bold text-orange-500">
                    {size.price}
                  </p>
                  <button
                    className={`w-full py-3 rounded-lg font-outfit font-semibold transition-smooth ${
                      selectedSize === key
                        ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-lg hover:shadow-orange-500/50'
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    {selectedSize === key ? 'Order Now' : 'Select'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* How to Order */}
        <div className="glass p-8 sm:p-12 rounded-2xl space-y-8">
          <h3 className="font-outfit font-bold text-2xl sm:text-3xl">
            How to Order <span className="text-gradient">Chicken Bread Balls</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                step: '1',
                title: 'Find Us',
                description: 'Locate our stall on campus or nearby locations',
              },
              {
                step: '2',
                title: 'Order',
                description: 'Choose your favorite size and dip combination',
              },
              {
                step: '3',
                title: 'Enjoy',
                description: 'Get it fresh in minutes, piping hot and crispy',
              },
            ].map((item, idx) => (
              <div key={idx} className="space-y-3 text-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center mx-auto">
                  <span className="font-outfit font-bold text-lg">{item.step}</span>
                </div>
                <h4 className="font-outfit font-semibold text-lg">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
