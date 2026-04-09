import React from 'react';

export default function Loyalty() {
  const plans = [
    {
      name: 'Casual',
      price: 'Free',
      description: 'Get points on every order',
      points: '1 point',
      perks: [
        '1 point per ₹10 spent',
        'Points never expire',
        'Birthday bonus (50 points)',
        'Access to app',
      ],
      popular: false,
    },
    {
      name: 'Campus Pass',
      price: '₹199/month',
      description: 'Best for regular orders',
      points: '1.5 points',
      perks: [
        '1.5 points per ₹10 spent',
        'Free upgrade on 5th order',
        'Early access to new items',
        'Birthday bonus (100 points)',
        '10% birthday month discount',
      ],
      popular: true,
    },
    {
      name: 'VIP Crunch',
      price: '₹499/month',
      description: 'Premium experience',
      points: '2 points',
      perks: [
        '2 points per ₹10 spent',
        'Free size upgrade always',
        'Priority queue at outlets',
        'Birthday bonus (150 points)',
        '15% discount entire month',
        'Free dips & extras',
      ],
      popular: false,
    },
  ];

  const rewards = [
    { points: 50, reward: 'Free Trial Pack (4 pcs)' },
    { points: 100, reward: '₹100 Discount Voucher' },
    { points: 150, reward: 'Free Main Pack + Dips' },
    { points: 250, reward: '₹250 Discount Voucher' },
    { points: 300, reward: 'Free Share Pack for 3 Friends' },
    { points: 500, reward: '₹500 Discount Voucher' },
  ];

  return (
    <section id="loyalty" className="section-spacing bg-gradient-to-b from-card-bg to-dark-bg">
      <div className="container-custom space-y-12">
        {/* Header */}
        <div className="section-header space-y-4">
          <h2 className="font-outfit font-bold text-3xl sm:text-4xl lg:text-5xl">
            Join the <span className="text-gradient">Crunch Club</span>
          </h2>
          <p className="section-subtitle text-gray-400 text-base sm:text-lg">
            Earn points on every order and get exclusive rewards & discounts.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`relative rounded-2xl p-6 sm:p-8 space-y-6 transition-smooth ${
                plan.popular
                  ? 'glass-dark border border-orange-500/50 ring-2 ring-orange-500/30 scale-105'
                  : 'glass-dark border border-white/8 hover:border-white/20'
              }`}
            >
              {/* Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="px-4 py-1 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-xs font-outfit font-bold uppercase tracking-[0.1em]">
                    ⭐ Most Popular
                  </div>
                </div>
              )}

              {/* Header */}
              <div className="space-y-2">
                <h3 className="font-outfit font-bold text-2xl">{plan.name}</h3>
                <div className="space-y-1">
                  <p className="text-3xl font-outfit font-bold text-transparent bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text">
                    {plan.price}
                  </p>
                  <p className="text-sm text-gray-400">{plan.description}</p>
                </div>
              </div>

              {/* Points Badge */}
              <div className="p-3 rounded-lg bg-orange-500/10 border border-orange-500/20">
                <p className="text-xs uppercase tracking-[0.1em] text-orange-300">Earn per ₹10</p>
                <p className="text-xl font-outfit font-bold text-orange-300 mt-1">{plan.points}</p>
              </div>

              {/* Perks */}
              <div className="space-y-2">
                {plan.perks.map((perk, pidx) => (
                  <div key={pidx} className="flex items-center gap-3 text-sm">
                    <span className="text-green-400">✓</span>
                    <span className="text-gray-300">{perk}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <button
                className={`w-full py-3 rounded-full font-outfit font-semibold transition-smooth ${
                  plan.popular
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-[0_16px_40px_rgba(255,107,53,0.4)]'
                    : 'border border-white/20 bg-white/5 text-white hover:bg-white/10'
                }`}
              >
                {plan.price === 'Free' ? 'Join Casually' : 'Subscribe Now'}
              </button>
            </div>
          ))}
        </div>

        {/* Rewards Grid */}
        <div className="space-y-6">
          <div className="section-header space-y-2">
            <h3 className="font-outfit font-bold text-2xl sm:text-3xl">Redeem Your Points</h3>
            <p className="text-gray-400 text-sm">Every 50 points = A reward</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {rewards.map((reward, idx) => (
              <div
                key={idx}
                className="glass-dark p-5 rounded-xl border border-white/8 hover:border-orange-500/30 hover:bg-orange-500/5 transition-smooth space-y-3 group"
              >
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-outfit font-bold text-orange-400">
                    {reward.points}
                  </div>
                  <div className="text-2xl">🎁</div>
                </div>
                <p className="font-semibold text-white group-hover:text-orange-300 transition-colors">
                  {reward.reward}
                </p>
                <button className="w-full mt-2 text-xs py-2 rounded-lg border border-orange-500/40 bg-orange-500/10 text-orange-300 hover:bg-orange-500/20 transition-smooth font-semibold">
                  Unlock at {reward.points}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="glass-dark p-8 rounded-2xl border border-white/8 space-y-6">
          <h3 className="font-outfit font-bold text-2xl">How Points Work</h3>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
            {[
              { step: 1, title: 'Order', desc: 'Place an order at any outlet' },
              { step: 2, title: 'Earn', desc: 'Get points based on amount spent' },
              { step: 3, title: 'Collect', desc: 'Accumulate points in your account' },
              { step: 4, title: 'Redeem', desc: 'Claim rewards & discounts' },
            ].map((item, idx) => (
              <div key={idx} className="text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center mx-auto">
                  <span className="font-outfit font-bold text-white text-lg">{item.step}</span>
                </div>
                <p className="font-outfit font-bold text-white">{item.title}</p>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
