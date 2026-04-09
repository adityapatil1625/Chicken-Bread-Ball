import React, { useState } from 'react';

export default function FAQ() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const faqs = [
    {
      category: 'General',
      items: [
        {
          q: 'What exactly are Chicken Bread Balls?',
          a: 'Chicken Bread Balls are golden-fried bread shells filled with spiced, tender chicken cooked in aromatic masala. Each ball is crunch on the outside and juicy on the inside, perfect for campus snacking.',
        },
        {
          q: 'Are these vegetarian?',
          a: 'No, our signature product contains chicken. However, we are exploring paneer and vegetable variants. Check back soon!',
        },
        {
          q: 'Is the chicken fresh?',
          a: 'Yes! We use fresh chicken sourced daily and prepare everything to order. We do not use frozen or pre-cooked chicken.',
        },
        {
          q: 'How long have you been in business?',
          a: 'We started as a small campus snack venture and have grown to 4 outlets across campus. We focus on quality, freshness, and customer satisfaction.',
        },
      ],
    },
    {
      category: 'Orders & Delivery',
      items: [
        {
          q: 'How do I order?',
          a: 'You can order via WhatsApp, phone call, or visit any of our 4 outlets directly. Orders are prepared fresh on demand and typically ready in 5-10 minutes.',
        },
        {
          q: 'Do you deliver to rooms/hostels?',
          a: 'Currently, we are available at our fixed outlets. We handle orders for pickup. We are exploring delivery options for the future.',
        },
        {
          q: 'What is the minimum order?',
          a: 'No minimum order! Our Trial pack (4 pcs for ₹49) is perfect for individuals. Share pack (10 pcs for ₹99) is great for groups.',
        },
        {
          q: 'How long do orders take?',
          a: 'Our average preparation time is 5 minutes. During peak hours (12-2 PM, 6-8 PM), it might take 8-10 minutes.',
        },
        {
          q: 'Can I customize my order?',
          a: 'Absolutely! You can request extra spicy, light mayo, extra dips, or any other special preferences directly when ordering.',
        },
      ],
    },
    {
      category: 'Pricing & Payments',
      items: [
        {
          q: 'What are your prices?',
          a: 'Trial (4 pcs): ₹49 | Main (6 pcs): ₹69 | Share (10 pcs): ₹99. Prices are inclusive of all taxes.',
        },
        {
          q: 'What payment methods do you accept?',
          a: 'We accept cash and digital payments (UPI, cards). WhatsApp orders can be paid on pickup.',
        },
        {
          q: 'Do you offer discounts?',
          a: 'Yes! Join our Crunch Club loyalty program to earn points and unlock exclusive discounts, free items, and monthly offers.',
        },
        {
          q: 'Are there weekend specials?',
          a: 'Yes, we run special promotions during weekends and festival seasons. Follow our social media for latest offers!',
        },
      ],
    },
    {
      category: 'Nutrition & Allergies',
      items: [
        {
          q: 'Are these gluten-free?',
          a: 'No, our recipe uses refined wheat flour. They are NOT gluten-free. Check our allergen info for full details.',
        },
        {
          q: 'What about dairy?',
          a: 'Our bread shells and dips contain milk/dairy. Please see our nutrition section for complete allergen information.',
        },
        {
          q: 'Is this spicy?',
          a: 'Yes, our chicken filling is marinated in aromatic spices including chilies. If you prefer mild, let us know when ordering and we can adjust.',
        },
        {
          q: 'Do you cater to dietary restrictions?',
          a: 'We are currently working on vegan and low-spice alternatives. Contact us directly if you have specific dietary needs.',
        },
        {
          q: 'What about hygiene standards?',
          a: 'We follow strict FSSAI guidelines. All food is prepared in hygienic conditions with fresh ingredients daily.',
        },
      ],
    },
    {
      category: 'Loyalty Program',
      items: [
        {
          q: 'How do I join Crunch Club?',
          a: 'Joining is free! Simply provide your contact details at any outlet or through our app. Start earning points immediately.',
        },
        {
          q: 'Do my points expire?',
          a: 'In the Casual plan, points never expire. In paid plans, points are valid for 12 months from earning date.',
        },
        {
          q: 'Can I transfer points?',
          a: 'Points are personal and cannot be transferred between accounts, but they can be shared for group orders with consent.',
        },
        {
          q: 'What happens if I cancel my subscription?',
          a: 'Your earned points remain in your Casual account indefinitely. No penalties!',
        },
      ],
    },
    {
      category: 'Other',
      items: [
        {
          q: 'Can I franchise or open my own outlet?',
          a: 'We are exploring franchise opportunities. Reach out to us directly at the contact info in our footer!',
        },
        {
          q: 'Do you hire?',
          a: 'Yes! We are always looking for passionate team members. Send us your resume via WhatsApp.',
        },
        {
          q: 'How do I provide feedback?',
          a: 'We love feedback! Contact us via WhatsApp, email, or phone. All feedback helps us improve.',
        },
        {
          q: 'Are you on social media?',
          a: 'Yes! Follow us on Instagram @chickenbballs for updates, behind-the-scenes, and exclusive offers.',
        },
      ],
    },
  ];

  return (
    <section id="faq" className="section-spacing bg-dark-bg" style={{ paddingBottom: 0 }}>
      <div className="container-custom space-y-8">
        {/* Header */}
        <div className="section-header space-y-4">
          <h2 className="font-outfit font-bold text-3xl sm:text-4xl lg:text-5xl">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="section-subtitle text-gray-400 text-base sm:text-lg">
            Can't find the answer? Shoot us a message on WhatsApp!
          </p>
        </div>

        {/* FAQs by Category */}
        <div className="space-y-8">
          {faqs.map((category, catIdx) => (
            <div key={catIdx} className="space-y-4">
              {/* Category Title */}
              <h3 className="font-outfit font-bold text-xl text-orange-400 uppercase tracking-[0.1em]">
                {category.category}
              </h3>

              {/* FAQ Items */}
              <div className="space-y-2">
                {category.items.map((faq, idx) => {
                  const itemId = `${catIdx}-${idx}`;
                  const isExpanded = expandedIndex === itemId;

                  return (
                    <div
                      key={idx}
                      className="glass-dark border border-white/8 rounded-xl overflow-hidden hover:border-white/20 transition-smooth"
                    >
                      <button
                        onClick={() =>
                          setExpandedIndex(isExpanded ? null : itemId)
                        }
                        className="w-full p-4 sm:p-6 flex items-start justify-between gap-4 hover:bg-white/5 transition-smooth text-left"
                      >
                        {/* Question */}
                        <span className="font-semibold text-white text-sm sm:text-base">
                          {faq.q}
                        </span>

                        {/* Toggle Icon */}
                        <div
                          className={`flex-shrink-0 w-6 h-6 rounded-full bg-orange-500/20 border border-orange-500/40 flex items-center justify-center transition-transform ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        >
                          <svg
                            className="w-4 h-4 text-orange-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 14l-7 7m0 0l-7-7m7 7V3"
                            />
                          </svg>
                        </div>
                      </button>

                      {/* Answer */}
                      {isExpanded && (
                        <div className="px-4 sm:px-6 pb-4 sm:pb-6 border-t border-white/8">
                          <p className="text-gray-300 text-sm leading-relaxed">{faq.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="glass-dark p-6 rounded-2xl border border-orange-500/30 bg-gradient-to-r from-orange-500/5 to-red-500/5 space-y-4 text-center mb-0">
          <p className="text-gray-300">
            Still have questions?{' '}
            <span className="font-semibold text-white">Get instant answers</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-outfit font-semibold transition-smooth hover:shadow-[0_16px_40px_rgba(255,107,53,0.4)]">
              Message via WhatsApp
            </button>
            <button className="px-6 py-3 rounded-full border border-white/20 bg-white/5 text-white font-outfit font-semibold transition-smooth hover:bg-white/10">
              Call Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
