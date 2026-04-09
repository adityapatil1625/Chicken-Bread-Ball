import React, { useState } from 'react';

export default function Nutrition() {
  const [selectedSize, setSelectedSize] = useState('main');

  const nutritionData = {
    trial: {
      name: 'Trial (4 pcs)',
      servings: 1,
      calories: 240,
      protein: '8g',
      carbs: '22g',
      fat: '12g',
      fiber: '1g',
      sodium: '380mg',
    },
    main: {
      name: 'Main (6 pcs)',
      servings: 1.5,
      calories: 360,
      protein: '12g',
      carbs: '33g',
      fat: '18g',
      fiber: '1.5g',
      sodium: '570mg',
    },
    share: {
      name: 'Share (10 pcs)',
      servings: 2.5,
      calories: 600,
      protein: '20g',
      carbs: '55g',
      fat: '30g',
      fiber: '2.5g',
      sodium: '950mg',
    },
  };

  const allergens = [
    { name: 'Wheat', present: true },
    { name: 'Egg', present: false },
    { name: 'Milk', present: true },
    { name: 'Soy', present: false },
    { name: 'Nuts', present: false },
    { name: 'Sesame', present: false },
    { name: 'Mustard', present: false },
    { name: 'Celery', present: false },
  ];

  const ingredients = [
    'Refined Wheat Flour',
    'Chicken (Fresh)',
    'Aromatic Spices (Cumin, Coriander, Turmeric)',
    'Onion & Garlic',
    'Ginger-Garlic Paste',
    'Green Chili',
    'Coriander Leaves',
    'Vegetable Oil',
    'Salt to taste',
  ];

  const current = nutritionData[selectedSize];

  return (
    <section id="nutrition" className="section-spacing bg-dark-bg">
      <div className="container-custom space-y-12">
        {/* Header */}
        <div className="section-header space-y-4">
          <h2 className="font-outfit font-bold text-3xl sm:text-4xl lg:text-5xl">
            Nutrition & <span className="text-gradient">Ingredients</span>
          </h2>
          <p className="section-subtitle text-gray-400 text-base sm:text-lg">
            Fresh, natural ingredients. No artificial preservatives or colors.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Size Selector & Allergens */}
          <div className="space-y-8">
            {/* Size Selection */}
            <div className="glass-dark p-6 rounded-2xl border border-white/8 space-y-4">
              <h3 className="font-outfit font-bold text-lg">Select Size</h3>
              <div className="space-y-2">
                {Object.entries(nutritionData).map(([key, value]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedSize(key)}
                    className={`w-full p-3 rounded-lg text-left transition-smooth ${
                      selectedSize === key
                        ? 'bg-orange-500/20 border border-orange-500 text-white'
                        : 'bg-white/5 border border-white/10 text-gray-300 hover:border-white/20'
                    }`}
                  >
                    <p className="font-semibold text-sm">{value.name}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Allergens */}
            <div className="glass-dark p-6 rounded-2xl border border-white/8 space-y-4">
              <h3 className="font-outfit font-bold text-lg">Allergen Info</h3>
              <div className="space-y-2">
                {allergens.map((allergen, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">{allergen.name}</span>
                    <span className={allergen.present ? 'text-red-400 font-semibold' : 'text-green-400 font-semibold'}>
                      {allergen.present ? '⚠️ Present' : '✓ Free'}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 border-t border-white/10 pt-4 mt-4">
                ⓘ Prepared in facility with wheat and dairy. May contain traces.
              </p>
            </div>
          </div>

          {/* Middle - Nutrition Facts */}
          <div className="glass-dark p-6 sm:p-8 rounded-2xl border border-white/8 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.1em] text-gray-400">Nutrition Facts</p>
              <p className="text-2xl font-outfit font-bold text-white mt-2">{current.name}</p>
            </div>

            {/* Serving Size */}
            <div className="pb-4 border-b border-white/8">
              <p className="text-sm text-gray-300">
                <span className="text-gray-400">Serving Size:</span> {current.servings} servings
              </p>
            </div>

            {/* Calories */}
            <div className="text-center py-6 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-xl border border-orange-500/20">
              <p className="text-xs uppercase tracking-[0.1em] text-gray-400">Per Serving</p>
              <p className="text-5xl font-outfit font-bold text-transparent bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text mt-2">
                {Math.round(current.calories / current.servings)}
              </p>
              <p className="text-sm text-gray-300 mt-1">Calories</p>
            </div>

            {/* Macros */}
            <div className="space-y-3">
              <div className="flex justify-between items-center pb-2 border-b border-white/8">
                <span className="text-gray-400 text-sm">Protein</span>
                <span className="text-white font-semibold">{current.protein}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-white/8">
                <span className="text-gray-400 text-sm">Carbohydrates</span>
                <span className="text-white font-semibold">{current.carbs}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-white/8">
                <span className="text-gray-400 text-sm">Fat</span>
                <span className="text-white font-semibold">{current.fat}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-white/8">
                <span className="text-gray-400 text-sm">Dietary Fiber</span>
                <span className="text-white font-semibold">{current.fiber}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Sodium</span>
                <span className="text-white font-semibold">{current.sodium}</span>
              </div>
            </div>
          </div>

          {/* Right - Ingredients */}
          <div className="glass-dark p-6 rounded-2xl border border-white/8 space-y-6">
            <div>
              <h3 className="font-outfit font-bold text-lg">Ingredients</h3>
              <p className="text-xs text-gray-400 mt-1">100% natural, no additives</p>
            </div>

            <div className="space-y-3 max-h-[400px] overflow-y-auto">
              {ingredients.map((ingredient, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/8">
                  <span className="text-amber-200 font-bold text-lg">•</span>
                  <span className="text-gray-300 text-sm">{ingredient}</span>
                </div>
              ))}
            </div>

            {/* Cert Badge */}
            <div className="p-4 rounded-lg bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20">
              <p className="text-sm font-semibold text-green-300">✓ Fresh & Hygienic</p>
              <p className="text-xs text-green-300/70 mt-1">FSSAI Certified • No preservatives</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
