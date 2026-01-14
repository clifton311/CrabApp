import React, { useState, useEffect } from 'react';
import { Moon, Sun, Droplets, TrendingUp, Calendar, MapPin } from 'lucide-react';

const CrabSnaringApp = () => {
  const [forecast, setForecast] = useState([]);
  const [location, setLocation] = useState('Hayward, CA');
  const [nearestBeach, setNearestBeach] = useState(null);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [searching, setSearching] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [showAuthPage, setShowAuthPage] = useState(true);
  const [authMode, setAuthMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      generateForecast();
      findNearestBeach('Hayward, CA');
    }
  }, [isAuthenticated]);

  const handleGoogleSignIn = async () => {
    // Simulate Google OAuth (in production, use Google Sign-In SDK)
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const googleUser = {
      name: 'Demo User',
      email: 'user@gmail.com',
      picture: '👤',
      provider: 'google'
    };
    
    setUser(googleUser);
    setIsAuthenticated(true);
    setShowAuthPage(false);
  };

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    
    // Simulate email/password authentication
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const emailUser = {
      name: authMode === 'signup' ? name : 'Demo User',
      email: email,
      picture: '👤',
      provider: 'email'
    };
    
    setUser(emailUser);
    setIsAuthenticated(true);
    setShowAuthPage(false);
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
    setShowAuthPage(true);
    setEmail('');
    setPassword('');
    setName('');
  };

  const findNearestBeach = async (loc) => {
    setSearching(true);
    
    // Simulate finding nearest beach (in production, use Google Maps API or similar)
    const beaches = {
      'Hayward, CA': { name: 'Crown Memorial State Beach', distance: '8.5 miles', coords: '37.765, -122.217' },
      'San Francisco, CA': { name: 'Ocean Beach', distance: '2.1 miles', coords: '37.760, -122.510' },
      'Oakland, CA': { name: 'Crown Memorial State Beach', distance: '5.2 miles', coords: '37.765, -122.217' },
      'San Jose, CA': { name: 'Manresa State Beach', distance: '28 miles', coords: '36.972, -121.899' },
      'Los Angeles, CA': { name: 'Santa Monica Beach', distance: '4.3 miles', coords: '34.009, -118.497' },
      'San Diego, CA': { name: 'La Jolla Shores', distance: '3.8 miles', coords: '32.857, -117.256' },
      'Seattle, WA': { name: 'Alki Beach', distance: '5.6 miles', coords: '47.580, -122.407' },
      'Portland, OR': { name: 'Cannon Beach', distance: '78 miles', coords: '45.891, -123.961' },
      'Miami, FL': { name: 'South Beach', distance: '2.5 miles', coords: '25.790, -80.130' },
      'New York, NY': { name: 'Coney Island Beach', distance: '12 miles', coords: '40.574, -73.986' },
    };
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const beach = beaches[loc] || { 
      name: 'Nearest Coastal Area', 
      distance: 'Unknown',
      coords: 'N/A'
    };
    
    setNearestBeach(beach);
    setSearching(false);
  };

  const handleLocationChange = async () => {
    if (searchInput.trim()) {
      setLocation(searchInput);
      await findNearestBeach(searchInput);
      setShowLocationModal(false);
      generateForecast();
    }
  };

  const getMoonPhase = (date) => {
    const knownNewMoon = new Date('2025-01-13');
    const daysSince = Math.floor((date - knownNewMoon) / (1000 * 60 * 60 * 24));
    const phase = ((daysSince % 29.53) / 29.53);
    
    if (phase < 0.05 || phase > 0.95) return { name: 'New Moon', icon: '🌑', score: 95 };
    if (phase < 0.2) return { name: 'Waxing Crescent', icon: '🌒', score: 75 };
    if (phase < 0.3) return { name: 'First Quarter', icon: '🌓', score: 85 };
    if (phase < 0.45) return { name: 'Waxing Gibbous', icon: '🌔', score: 70 };
    if (phase < 0.55) return { name: 'Full Moon', icon: '🌕', score: 95 };
    if (phase < 0.7) return { name: 'Waning Gibbous', icon: '🌖', score: 70 };
    if (phase < 0.8) return { name: 'Last Quarter', icon: '🌗', score: 85 };
    return { name: 'Waning Crescent', icon: '🌘', score: 75 };
  };

  const getTideQuality = (date) => {
    // Simulate tide patterns (in reality, you'd use a tide API)
    const dayOfMonth = date.getDate();
    const hour = date.getHours();
    
    // Peak tides around new/full moon (days 1, 15, 29)
    const moonTideBonus = Math.abs(dayOfMonth - 15) < 3 || dayOfMonth < 3 || dayOfMonth > 27 ? 20 : 0;
    
    // Best snaring 2 hours before/after high tide (simulated at 6am and 6pm)
    const timeScore = Math.abs(hour - 6) < 2 || Math.abs(hour - 18) < 2 ? 30 : 0;
    
    const baseScore = 50 + moonTideBonus + timeScore;
    
    if (baseScore > 85) return { quality: 'Excellent', score: baseScore, times: '5-7 AM, 5-7 PM' };
    if (baseScore > 70) return { quality: 'Good', score: baseScore, times: '6-8 AM, 6-8 PM' };
    if (baseScore > 55) return { quality: 'Fair', score: baseScore, times: '7-9 AM, 7-9 PM' };
    return { quality: 'Poor', score: baseScore, times: 'Check local tide charts' };
  };

  const getWeatherScore = (date) => {
    // Simulate weather patterns
    const day = date.getDate();
    const seed = day * 17;
    const temp = 55 + (seed % 20);
    const cloudCover = seed % 100;
    
    let score = 70;
    if (temp > 50 && temp < 70) score += 15;
    if (cloudCover < 50) score += 15;
    
    return {
      score,
      temp,
      condition: cloudCover < 30 ? 'Sunny' : cloudCover < 60 ? 'Partly Cloudy' : 'Overcast'
    };
  };

  const generateForecast = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      const moon = getMoonPhase(date);
      const tide = getTideQuality(date);
      const weather = getWeatherScore(date);
      
      // Calculate overall score
      const overallScore = Math.round((moon.score * 0.4 + tide.score * 0.4 + weather.score * 0.2));
      
      let rating = 'Poor';
      let color = 'bg-red-100 border-red-300';
      if (overallScore >= 85) {
        rating = 'Excellent';
        color = 'bg-green-100 border-green-400';
      } else if (overallScore >= 70) {
        rating = 'Good';
        color = 'bg-blue-100 border-blue-300';
      } else if (overallScore >= 55) {
        rating = 'Fair';
        color = 'bg-yellow-100 border-yellow-300';
      }
      
      days.push({
        date,
        moon,
        tide,
        weather,
        overallScore,
        rating,
        color
      });
    }
    
    setForecast(days);
  };

  const formatDate = (date) => {
    const options = { weekday: 'short', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 p-4">
      {showAuthPage ? (
        // Authentication Page
        <div className="min-h-screen flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🦀</div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Crab Snaring Forecast</h1>
              <p className="text-gray-600">Find the best days to catch crabs</p>
            </div>

            <div className="space-y-4">
              {/* Google Sign In Button */}
              <button
                onClick={handleGoogleSignIn}
                className="w-full bg-white border-2 border-gray-300 rounded-lg px-4 py-3 flex items-center justify-center gap-3 hover:bg-gray-50 hover:border-gray-400 transition-all font-semibold text-gray-700"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">Or continue with email</span>
                </div>
              </div>

              {/* Email/Password Form */}
              <form onSubmit={handleEmailAuth} className="space-y-4">
                {authMode === 'signup' && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required={authMode === 'signup'}
                      placeholder="John Doe"
                      className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="you@example.com"
                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white rounded-lg px-4 py-3 font-semibold hover:bg-blue-700 transition-colors"
                >
                  {authMode === 'login' ? 'Sign In' : 'Create Account'}
                </button>
              </form>

              <div className="text-center">
                <button
                  onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
                  className="text-sm text-blue-600 hover:text-blue-700 font-semibold"
                >
                  {authMode === 'login' 
                    ? "Don't have an account? Sign up" 
                    : 'Already have an account? Sign in'}
                </button>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-xs text-center text-gray-500">
                By continuing, you agree to our Terms of Service and Privacy Policy
              </p>
            </div>
          </div>
        </div>
      ) : (
        // Main App Content
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="text-4xl">🦀</div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">Crab Snaring Forecast</h1>
                  <button 
                    onClick={() => setShowLocationModal(true)}
                    className="text-gray-600 flex items-center gap-1 mt-1 hover:text-blue-600 transition-colors"
                  >
                    <MapPin className="w-4 h-4" />
                    {location}
                    <span className="text-xs ml-1">✏️</span>
                  </button>
                </div>
              </div>

              {/* User Profile */}
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-800">{user?.name}</p>
                  <p className="text-xs text-gray-600">{user?.email}</p>
                </div>
                <div className="relative group">
                  <button className="text-3xl hover:scale-110 transition-transform">
                    {user?.picture}
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 hidden group-hover:block z-10">
                    <button
                      onClick={handleLogout}
                      className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              </div>
            </div>

          {nearestBeach && (
            <div className="bg-cyan-50 border-l-4 border-cyan-500 p-4 rounded mb-4">
              <div className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-cyan-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-800">Nearest Beach</p>
                  <p className="text-gray-700">{nearestBeach.name}</p>
                  <p className="text-sm text-gray-600">{nearestBeach.distance} away</p>
                </div>
              </div>
            </div>
          )}
          
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <p className="text-sm text-gray-700">
              <strong>Tip:</strong> Best crabbing occurs during new and full moons with strong tidal currents. 
              Go 1-2 hours before or after high tide for optimal results!
            </p>
          </div>
        </div>

        {/* Location Modal */}
        {showLocationModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Change Location</h2>
              <p className="text-sm text-gray-600 mb-4">
                Enter your city and state to find the nearest beach for crab snaring
              </p>
              
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLocationChange()}
                placeholder="e.g., San Francisco, CA"
                className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 mb-4 focus:border-blue-500 focus:outline-none"
              />
              
              <div className="bg-gray-50 rounded p-3 mb-4">
                <p className="text-xs font-semibold text-gray-700 mb-2">Popular locations:</p>
                <div className="flex flex-wrap gap-2">
                  {['San Francisco, CA', 'Los Angeles, CA', 'San Diego, CA', 'Seattle, WA', 'Portland, OR', 'Miami, FL'].map(loc => (
                    <button
                      key={loc}
                      onClick={() => {
                        setSearchInput(loc);
                      }}
                      className="text-xs bg-white border border-gray-300 px-2 py-1 rounded hover:bg-blue-50 hover:border-blue-400 transition-colors"
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={handleLocationChange}
                  disabled={!searchInput.trim() || searching}
                  className="flex-1 bg-blue-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  {searching ? 'Finding Beach...' : 'Update Location'}
                </button>
                <button
                  onClick={() => {
                    setShowLocationModal(false);
                    setSearchInput('');
                  }}
                  className="px-4 py-3 border-2 border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          {forecast.map((day, idx) => (
            <div 
              key={idx} 
              className={`${day.color} border-2 rounded-lg p-5 shadow-md transition-all hover:shadow-lg`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-bold text-gray-800">
                      {formatDate(day.date)}
                    </h3>
                    {isToday(day.date) && (
                      <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                        TODAY
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <TrendingUp className="w-5 h-5 text-gray-600" />
                    <span className="text-2xl font-bold text-gray-700">
                      {day.rating}
                    </span>
                    <span className="text-sm text-gray-600">
                      ({day.overallScore}/100)
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white bg-opacity-70 rounded p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Moon className="w-5 h-5 text-purple-600" />
                    <span className="font-semibold text-gray-700">Moon Phase</span>
                  </div>
                  <div className="text-2xl mb-1">{day.moon.icon}</div>
                  <p className="text-sm text-gray-700">{day.moon.name}</p>
                  <p className="text-xs text-gray-600">Score: {day.moon.score}/100</p>
                </div>

                <div className="bg-white bg-opacity-70 rounded p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Droplets className="w-5 h-5 text-blue-600" />
                    <span className="font-semibold text-gray-700">Tides</span>
                  </div>
                  <p className="text-lg font-semibold text-gray-800">{day.tide.quality}</p>
                  <p className="text-sm text-gray-700">{day.tide.times}</p>
                  <p className="text-xs text-gray-600">Score: {day.tide.score}/100</p>
                </div>

                <div className="bg-white bg-opacity-70 rounded p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Sun className="w-5 h-5 text-yellow-600" />
                    <span className="font-semibold text-gray-700">Weather</span>
                  </div>
                  <p className="text-lg font-semibold text-gray-800">{day.weather.condition}</p>
                  <p className="text-sm text-gray-700">{day.weather.temp}°F</p>
                  <p className="text-xs text-gray-600">Score: {day.weather.score}/100</p>
                </div>
              </div>

              {day.overallScore >= 85 && (
                <div className="mt-3 bg-green-200 border border-green-400 rounded p-2 text-center">
                  <p className="text-sm font-semibold text-green-800">
                    🎯 Prime crabbing day! Don't miss it!
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-xl p-6 mt-6">
          <h3 className="text-lg font-bold text-gray-800 mb-3">Understanding the Forecast</h3>
          <div className="space-y-2 text-sm text-gray-700">
            <p><strong>Excellent (85+):</strong> Perfect conditions - strong tides, optimal moon phase</p>
            <p><strong>Good (70-84):</strong> Favorable conditions - worth planning a trip</p>
            <p><strong>Fair (55-69):</strong> Moderate conditions - may still catch crabs</p>
            <p><strong>Poor (&lt;55):</strong> Suboptimal conditions - consider waiting</p>
          </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CrabSnaringApp;