import React, { useState } from 'react';
import { Property } from '../types';
import { SlidersHorizontal, Map, Grid, Star, Heart, Compass, Eye, ShieldCheck, MapPin, CheckCircle, Info, Landmark, HelpCircle } from 'lucide-react';

interface PropertySectionProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  initialFilters?: {
    location: string;
    propertyType: string;
    budget: number;
    genderPreference: string;
  };
}

export default function PropertySection({
  properties,
  onSelectProperty,
  savedIds,
  onToggleSave,
  initialFilters
}: PropertySectionProps) {
  const [searchQuery, setSearchQuery] = useState(initialFilters?.location || '');
  const [selectedType, setSelectedType] = useState(initialFilters?.propertyType || 'All');
  const [maxPrice, setMaxPrice] = useState(initialFilters?.budget || 4000);
  const [genderFilter, setGenderFilter] = useState(initialFilters?.genderPreference || 'All');
  const [selectedAmenity, setSelectedAmenity] = useState('All');
  const [sortBy, setSortBy] = useState('rating');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [selectedMapProperty, setSelectedMapProperty] = useState<Property | null>(properties[0] || null);

  // All unique amenities compiled dynamically
  const allAmenities = ['All', 'High Speed WiFi', '24/7 Security', 'Biometric Access', 'Gym', 'Infinity Pool', 'Meal Plans', 'Air Conditioning'];

  // Apply filters
  const filteredProperties = properties.filter((item) => {
    const matchesSearch = searchQuery
      ? item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.city.toLowerCase().includes(searchQuery.toLowerCase())
      : true;

    const matchesType = selectedType !== 'All' ? item.type === selectedType : true;
    const matchesPrice = item.price <= maxPrice;
    
    const matchesGender = genderFilter !== 'All' 
      ? item.genderPreference === genderFilter || item.genderPreference === 'None'
      : true;

    const matchesAmenity = selectedAmenity !== 'All' 
      ? item.amenities.includes(selectedAmenity) 
      : true;

    return matchesSearch && matchesType && matchesPrice && matchesGender && matchesAmenity;
  });

  // Sort properties
  const sortedProperties = [...filteredProperties].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return b.rating - a.rating; // Default Sort: Top Rated
  });

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8" id="properties-catalog-container">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-6 mb-8">
        <div>
          <h2 className="font-sans text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Explore Verified Stays
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Browse from {sortedProperties.length} hand-picked luxury suites, student hubs, and shared PG apartments.
          </p>
        </div>

        {/* View Mode & Sorting Control Hub */}
        <div className="flex items-center space-x-3 self-start md:self-auto">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 bg-white cursor-pointer focus:outline-none"
          >
            <option value="rating">Sort by: Top Rated ★</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>

          <div className="flex rounded-lg border border-slate-200 p-1 bg-slate-50/50">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-white shadow text-blue-600' : 'text-slate-500'}`}
              title="Grid View"
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => {
                setViewMode('map');
                if (sortedProperties.length > 0) {
                  setSelectedMapProperty(sortedProperties[0]);
                }
              }}
              className={`p-1.5 rounded-md transition-colors ${viewMode === 'map' ? 'bg-white shadow text-blue-600' : 'text-slate-500'}`}
              title="Split Map View"
            >
              <Map className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Advanced Filters Panel */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8 bg-slate-50/80 p-5 rounded-2xl border border-slate-100" id="property-filters-panel">
        
        {/* Filter 1: Quick Search */}
        <div>
          <label className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase mb-1.5">Destination City</label>
          <input
            type="text"
            placeholder="Search city/area..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-xs rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700 placeholder-slate-400 focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Filter 2: Type */}
        <div>
          <label className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase mb-1.5">Stay Type</label>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full text-xs rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700 focus:border-blue-500 focus:outline-none cursor-pointer"
          >
            <option value="All">All Types</option>
            <option value="Apartment">Apartments</option>
            <option value="PG">PG Rooms</option>
            <option value="Hostel">Hostels</option>
            <option value="Villa">Villas</option>
          </select>
        </div>

        {/* Filter 3: Budget Range Slider */}
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">Max Rent</label>
            <span className="text-xs font-mono font-bold text-blue-600">${maxPrice}/mo</span>
          </div>
          <input
            type="range"
            min="200"
            max="4000"
            step="100"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>

        {/* Filter 4: Gender Target */}
        <div>
          <label className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase mb-1.5">Gender Specifics</label>
          <div className="flex space-x-1.5">
            {['All', 'Male', 'Female', 'Unisex'].map((g) => (
              <button
                key={g}
                onClick={() => setGenderFilter(g)}
                className={`flex-1 text-[11px] font-semibold py-1.5 rounded-lg border transition-all ${
                  genderFilter === g
                    ? 'border-blue-600 bg-blue-50/50 text-blue-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Filter 5: Key Amenities */}
        <div>
          <label className="block text-[10px] font-bold tracking-wider text-slate-500 uppercase mb-1.5">Primary Amenity</label>
          <select
            value={selectedAmenity}
            onChange={(e) => setSelectedAmenity(e.target.value)}
            className="w-full text-xs rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700 focus:border-blue-500 focus:outline-none cursor-pointer"
          >
            {allAmenities.map((am) => (
              <option key={am} value={am}>{am}</option>
            ))}
          </select>
        </div>

      </div>

      {sortedProperties.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-100">
          <Compass className="h-10 w-10 text-slate-400 mx-auto stroke-1 animate-spin" />
          <p className="mt-4 text-base font-semibold text-slate-700">No properties fit these filters</p>
          <p className="text-xs text-slate-400 mt-1">Try expanding your search radius, adjusting your budget, or clearing the gender constraints.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedType('All');
              setMaxPrice(4000);
              setGenderFilter('All');
              setSelectedAmenity('All');
            }}
            className="mt-4 inline-flex items-center space-x-2 text-xs font-semibold bg-white border border-slate-200 text-blue-600 px-4 py-2 rounded-lg shadow hover:bg-slate-50"
          >
            Clear All Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        
        /* standard bento card grid mode */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" id="properties-bento-grid">
          {sortedProperties.map((property) => {
            const isSaved = savedIds.includes(property.id);
            return (
              <div 
                key={property.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300"
              >
                {/* Image Gallery Container */}
                <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
                  <img
                    src={property.images[0]}
                    alt={property.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                  {/* Floating badges */}
                  <span className="absolute top-3 left-3 rounded-md bg-white/90 backdrop-blur-sm px-2.5 py-1 text-[10px] font-bold text-slate-900 uppercase tracking-wider">
                    {property.type}
                  </span>

                  {property.genderPreference !== 'None' && (
                    <span className={`absolute top-3 left-24 rounded-md px-2 py-1 text-[10px] font-extrabold text-white uppercase tracking-wider ${
                      property.genderPreference === 'Female' ? 'bg-pink-600/90' : 'bg-blue-600/90'
                    }`}>
                      {property.genderPreference} ONLY
                    </span>
                  )}

                  {/* Wishlist toggle */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSave(property.id);
                    }}
                    className={`absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-sm transition-all ${
                      isSaved ? 'bg-red-50 text-red-500' : 'bg-white/80 text-slate-500 hover:scale-110 hover:text-red-500'
                    }`}
                  >
                    <Heart className={`h-4.5 w-4.5 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Content Details */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center text-xs font-semibold text-slate-500">
                      <MapPin className="h-3 w-3 mr-1 text-slate-400" />
                      {property.city}
                    </span>
                    <span className="flex items-center text-xs font-bold text-amber-500">
                      ★ {property.rating.toFixed(1)} <span className="text-[10px] text-slate-400 font-normal ml-0.5">({property.reviewsCount})</span>
                    </span>
                  </div>

                  <h3 className="mt-2 text-base font-bold text-slate-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
                    {property.title}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                    {property.description}
                  </p>

                  {/* Key amenities icons tag list */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {property.amenities.slice(0, 3).map((am, i) => (
                      <span key={i} className="text-[9px] font-medium bg-slate-100 text-slate-600 rounded px-2 py-0.5">
                        {am}
                      </span>
                    ))}
                    {property.amenities.length > 3 && (
                      <span className="text-[9px] font-medium bg-slate-50 text-slate-400 rounded px-1.5 py-0.5">
                        +{property.amenities.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Bottom pricing row */}
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                      <span className="text-xl font-extrabold text-slate-900">${property.price}</span>
                      <span className="text-[11px] text-slate-400"> / month</span>
                    </div>

                    <button
                      onClick={() => onSelectProperty(property)}
                      className="flex items-center space-x-1 text-xs font-bold text-blue-600 hover:text-blue-700"
                    >
                      <span>View Details</span>
                      <Eye className="h-3.5 w-3.5" />
                    </button>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      ) : (
        
        /* Interactive Split Map View Layout */
        <div className="flex flex-col lg:flex-row gap-6 border border-slate-200/60 rounded-3xl overflow-hidden bg-white shadow-xl h-[580px]" id="properties-split-map">
          
          {/* Left panel: Compact listings bento */}
          <div className="w-full lg:w-5/12 overflow-y-auto p-4 space-y-3.5 border-r border-slate-100 h-full">
            <p className="text-[11px] font-mono tracking-wider text-slate-400 uppercase mb-2">
              Showing Matches ({sortedProperties.length})
            </p>
            {sortedProperties.map((property) => {
              const isSelected = selectedMapProperty?.id === property.id;
              return (
                <div
                  key={property.id}
                  onClick={() => setSelectedMapProperty(property)}
                  className={`flex gap-3.5 p-3 rounded-xl border cursor-pointer transition-all ${
                    isSelected 
                      ? 'border-blue-500 bg-blue-50/20 ring-1 ring-blue-500/20' 
                      : 'border-slate-100 bg-white hover:border-slate-300'
                  }`}
                >
                  <img
                    src={property.images[0]}
                    alt={property.title}
                    className="h-20 w-24 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-bold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                        {property.type}
                      </span>
                      <span className="text-xs font-bold text-amber-500">
                        ★ {property.rating.toFixed(1)}
                      </span>
                    </div>
                    <h4 className="text-xs font-extrabold text-slate-900 truncate mt-1">
                      {property.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 truncate flex items-center mt-0.5">
                      <MapPin className="h-3 w-3 mr-0.5" /> {property.location}
                    </p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs font-extrabold text-slate-950">${property.price}/mo</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProperty(property);
                        }}
                        className="text-[10px] font-bold text-blue-600 hover:underline"
                      >
                        Launch Suite
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right panel: Stylized Google Maps simulator */}
          <div className="flex-1 bg-slate-50 relative h-full flex flex-col justify-between">
            <div className="absolute inset-0 bg-slate-900/5 [background-image:radial-gradient(#2563eb_0.8px,transparent_0.8px)] [background-size:20px_20px] opacity-25"></div>
            
            {/* Live Indicator overlay */}
            <div className="absolute top-4 left-4 z-10 rounded-lg bg-white/95 backdrop-blur-sm px-3.5 py-2 shadow border border-slate-100">
              <div className="flex items-center space-x-2">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
                <span className="text-[10px] font-bold text-slate-800">GOOGLE MAPS ACTIVE GRID</span>
              </div>
              {selectedMapProperty && (
                <p className="text-[10px] text-slate-500 font-mono mt-1">
                  LAT: 12.9716° N / LONG: 77.5946° E ({selectedMapProperty.city})
                </p>
              )}
            </div>

            {/* Stylized visual map components */}
            <div className="relative flex-1 flex items-center justify-center">
              
              {/* Center Map PIN locator */}
              {selectedMapProperty && (
                <div className="relative animate-bounce" id="map-marker-pin">
                  <div className="flex flex-col items-center bg-slate-950 text-white rounded-lg px-2.5 py-1.5 shadow-lg shadow-blue-500/25 border border-blue-500 text-xs font-extrabold">
                    <span>${selectedMapProperty.price}</span>
                    <span className="text-[9px] text-emerald-400">94% Safe Area</span>
                  </div>
                  <div className="h-3 w-3 bg-blue-600 rounded-full border-2 border-white mx-auto mt-1 animate-pulse"></div>
                </div>
              )}

              {/* Nearby landmark indicators relative placement on map */}
              <div className="absolute top-1/4 right-1/4 flex items-center space-x-1 text-[10px] font-semibold text-slate-500 bg-white/85 px-2 py-1 rounded border">
                <Landmark className="h-3 w-3 text-blue-600" />
                <span>Metro Station (0.4 km)</span>
              </div>

              <div className="absolute bottom-1/4 left-1/4 flex items-center space-x-1 text-[10px] font-semibold text-slate-500 bg-white/85 px-2 py-1 rounded border">
                <Landmark className="h-3 w-3 text-blue-600" />
                <span>Christ University</span>
              </div>

            </div>

            {/* Bottom Panel: Nearby colleges/hospitals summary of currently active property */}
            {selectedMapProperty && (
              <div className="relative z-10 m-4 rounded-2xl bg-white/95 backdrop-blur-sm p-4 shadow-lg border border-slate-150 animate-in fade-in slide-in-from-bottom-3">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div>
                    <span className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">Local Safety Index</span>
                    <div className="flex items-center space-x-1.5 mt-1">
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: `${selectedMapProperty.areaSafetyScore}%` }}></div>
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-800">{selectedMapProperty.areaSafetyScore}%</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">Nearest Transit</span>
                    <p className="text-xs font-bold text-slate-800 truncate mt-1">
                      {selectedMapProperty.nearbyMetro[0] || 'Metro Station (1.2 km)'}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold tracking-wider text-slate-400 uppercase">Academic Proximity</span>
                    <p className="text-xs font-bold text-slate-800 truncate mt-1">
                      {selectedMapProperty.nearbyColleges[0] || 'Local Engineering Institute'}
                    </p>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>
      )}
    </section>
  );
}
