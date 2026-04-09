import React from 'react';

export default function Locations() {
  const locations = [
    {
      name: 'Main Campus Outlet',
      address: 'Gate No. 1, Central Canteen, Engineering Block',
      hours: '11:00 AM - 11:00 PM',
      phone: '+91 98765 43210',
      speciality: 'Peak crowd 12-2 PM & 6-8 PM',
      available: true,
    },
    {
      name: 'Hostel Zone',
      address: 'Outside North Hostel, Dining Area',
      hours: '4:00 PM - 11:30 PM',
      phone: '+91 98765 43211',
      speciality: 'Popular evening orders',
      available: true,
    },
    {
      name: 'Library Corner',
      address: 'Near Library Entrance, Main Grounds',
      hours: '10:00 AM - 10:00 PM',
      phone: '+91 98765 43212',
      speciality: 'Study break favorite',
      available: true,
    },
    {
      name: 'Sports Complex',
      address: 'Food Court, Near Gym & Courts',
      hours: '12:00 PM - 10:00 PM',
      phone: '+91 98765 43213',
      speciality: 'Post-game orders',
      available: true,
    },
  ];

  return (
    <section id="locations" className="section-spacing bg-dark-bg">
      <div className="container-custom space-y-8 sm:space-y-12">
        {/* Section Header */}
        <div className="section-header space-y-4">
          <h2 className="font-outfit font-bold text-3xl sm:text-4xl lg:text-5xl">
            Find Us <span className="text-gradient">Near Campus</span>
          </h2>
          <p className="section-subtitle text-gray-400 text-base sm:text-lg">
            Multiple outlets across campus. Always hot, always fresh, always crunchy.
          </p>
        </div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {locations.map((location, idx) => (
            <div
              key={idx}
              className="group card-hover glass-dark p-5 sm:p-8 rounded-2xl space-y-4 relative overflow-hidden border border-white/8 hover:border-white/20"
            >
              {/* Status Badge */}
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-outfit font-semibold uppercase tracking-[0.1em] text-green-400">
                  Open Now
                </span>
              </div>

              {/* Content */}
              <div className="space-y-3">
                <h3 className="font-outfit font-bold text-xl sm:text-2xl text-white">
                  {location.name}
                </h3>
                <p className="text-gray-300 text-sm">{location.address}</p>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y border-white/8">
                <div>
                  <p className="text-xs uppercase tracking-[0.1em] text-gray-400">Hours</p>
                  <p className="text-sm font-semibold text-white mt-1">{location.hours}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.1em] text-gray-400">Phone</p>
                  <p className="text-sm font-semibold text-white mt-1">{location.phone}</p>
                </div>
              </div>

              {/* Speciality */}
              <p className="text-xs text-amber-200 font-inter italic">
                💡 {location.speciality}
              </p>

              {/* CTA */}
              <button className="w-full mt-2 px-4 py-2.5 rounded-full bg-orange-500/20 border border-orange-500/40 text-orange-200 font-outfit font-semibold text-sm transition-smooth hover:bg-orange-500/30 hover:border-orange-500">
                Get Directions
              </button>
            </div>
          ))}
        </div>

        {/* Quick Info Banner */}
        <div className="glass-dark p-5 sm:p-8 rounded-2xl border border-white/8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-center">
            <div className="space-y-2">
              <p className="text-3xl">4</p>
              <p className="text-gray-400 text-sm">Campus Outlets</p>
            </div>
            <div className="space-y-2 sm:border-l sm:border-r border-white/8">
              <p className="text-3xl">Fresh Daily</p>
              <p className="text-gray-400 text-sm">Made to Order</p>
            </div>
            <div className="space-y-2">
              <p className="text-3xl">10-12</p>
              <p className="text-gray-400 text-sm">Hours Available</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
