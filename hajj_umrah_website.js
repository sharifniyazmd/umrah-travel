import React, { useState } from 'react';
import { Heart, MapPin, Calendar, Users, DollarSign, Menu, X, LogOut, Plus, Trash2, Edit2 } from 'lucide-react';

export default function HajjUmrahWebsite() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('home');
  const [packages, setPackages] = useState([
    {
      id: 1,
      name: 'Umrah Deluxe Package',
      type: 'umrah',
      duration: '7 days',
      price: 1299,
      image: '🕋',
      location: 'Makkah & Madinah',
      accommodation: '4-star',
      includes: ['Flight', 'Hotel', 'Meals', 'Transport', 'Guide'],
      description: 'Experience the spiritual journey with premium accommodations.',
      capacity: 150,
      groupSize: 45
    },
    {
      id: 2,
      name: 'Hajj Complete Experience',
      type: 'hajj',
      duration: '10 days',
      price: 2499,
      image: '🌙',
      location: 'Makkah, Madinah & Arafat',
      accommodation: '5-star',
      includes: ['Flight', 'Hotel', 'All Meals', 'Transport', 'Guide', 'Ihram'],
      description: 'Complete hajj pilgrimage with expert guidance.',
      capacity: 200,
      groupSize: 120
    },
    {
      id: 3,
      name: 'Budget Umrah',
      type: 'umrah',
      duration: '5 days',
      price: 799,
      image: '⛪',
      location: 'Makkah & Madinah',
      accommodation: '3-star',
      includes: ['Flight', 'Hotel', 'Basic Meals', 'Transport'],
      description: 'Affordable umrah with essential services.',
      capacity: 100,
      groupSize: 60
    }
  ]);
  const [favorites, setFavorites] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [bookingForm, setBookingForm] = useState({ name: '', email: '', passengers: 1, packageId: null });
  const [editingId, setEditingId] = useState(null);
  const [newPackageForm, setNewPackageForm] = useState({
    name: '',
    type: 'umrah',
    duration: '',
    price: '',
    location: '',
    accommodation: '',
    description: '',
    capacity: '',
    groupSize: ''
  });
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', message: '' });

  const toggleFavorite = (pkgId) => {
    setFavorites(fav => fav.includes(pkgId) ? fav.filter(id => id !== pkgId) : [...fav, pkgId]);
  };

  const handleBooking = () => {
    if (bookingForm.name && bookingForm.email && bookingForm.passengers) {
      alert(`Booking confirmed for ${bookingForm.passengers} passenger(s)!\nConfirmation sent to ${bookingForm.email}`);
      setBookingForm({ name: '', email: '', passengers: 1, packageId: null });
      setSelectedPackage(null);
    }
  };

  const handleAddPackage = () => {
    if (newPackageForm.name && newPackageForm.price) {
      const newPkg = {
        id: Math.max(...packages.map(p => p.id), 0) + 1,
        ...newPackageForm,
        price: parseFloat(newPackageForm.price),
        capacity: parseInt(newPackageForm.capacity),
        groupSize: parseInt(newPackageForm.groupSize),
        image: '🕋',
        includes: ['Flight', 'Hotel', 'Meals', 'Transport', 'Guide']
      };
      setPackages([...packages, newPkg]);
      setNewPackageForm({
        name: '',
        type: 'umrah',
        duration: '',
        price: '',
        location: '',
        accommodation: '',
        description: '',
        capacity: '',
        groupSize: ''
      });
      alert('Package added successfully!');
    }
  };

  const handleDeletePackage = (id) => {
    setPackages(packages.filter(pkg => pkg.id !== id));
  };

  const handleEditPackage = (pkg) => {
    setEditingId(pkg.id);
    setNewPackageForm({
      name: pkg.name,
      type: pkg.type,
      duration: pkg.duration,
      price: pkg.price.toString(),
      location: pkg.location,
      accommodation: pkg.accommodation,
      description: pkg.description,
      capacity: pkg.capacity.toString(),
      groupSize: pkg.groupSize.toString()
    });
  };

  const handleUpdatePackage = () => {
    setPackages(packages.map(pkg => pkg.id === editingId ? {
      ...pkg,
      ...newPackageForm,
      price: parseFloat(newPackageForm.price),
      capacity: parseInt(newPackageForm.capacity),
      groupSize: parseInt(newPackageForm.groupSize)
    } : pkg));
    setEditingId(null);
    setNewPackageForm({
      name: '',
      type: 'umrah',
      duration: '',
      price: '',
      location: '',
      accommodation: '',
      description: '',
      capacity: '',
      groupSize: ''
    });
    alert('Package updated successfully!');
  };

  const handleContactSubmit = () => {
    if (contactForm.name && contactForm.email && contactForm.message) {
      alert(`Thank you ${contactForm.name}! We received your message and will get back to you soon.`);
      setContactForm({ name: '', email: '', phone: '', message: '' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-amber-50 flex flex-col">
      {/* Navigation */}
      <nav className="bg-gradient-to-r from-emerald-700 to-teal-700 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="text-2xl font-bold">
            🕋 Al-Mumin
          </button>
          
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className={`${mobileMenuOpen ? 'block' : 'hidden'} md:flex gap-4 absolute md:static top-16 left-0 right-0 md:top-auto bg-emerald-700 md:bg-transparent p-4 md:p-0 flex-col md:flex-row`}>
            <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }} className="hover:bg-emerald-600 px-4 py-2 rounded">Packages</button>
            {currentUser?.role === 'admin' && (
              <button onClick={() => { setCurrentPage('admin'); setMobileMenuOpen(false); }} className="hover:bg-emerald-600 px-4 py-2 rounded">Admin</button>
            )}
            <button onClick={() => { setCurrentPage('contact'); setMobileMenuOpen(false); }} className="hover:bg-emerald-600 px-4 py-2 rounded">Contact</button>
            {currentUser ? (
              <button onClick={() => setCurrentUser(null)} className="flex items-center gap-2 hover:bg-emerald-600 px-4 py-2 rounded">
                <LogOut size={18} /> Logout
              </button>
            ) : (
              <button onClick={() => setCurrentUser({ role: 'admin', name: 'Admin' })} className="hover:bg-emerald-600 px-4 py-2 rounded">Admin</button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {currentPage === 'home' && (
          <>
            <div className="relative bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-20 overflow-hidden">
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
                  <pattern id="geometric" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M10,0 L20,10 L10,20 L0,10 Z" fill="none" stroke="white" strokeWidth="0.5"/>
                    <circle cx="10" cy="10" r="2" fill="white"/>
                  </pattern>
                  <rect width="100" height="100" fill="url(#geometric)"/>
                </svg>
              </div>
              <div className="relative max-w-6xl mx-auto px-4 text-center">
                <h1 className="text-5xl font-bold mb-4">Hajj & Umrah Packages</h1>
                <p className="text-xl">Begin your spiritual journey with us today.</p>
              </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 py-16">
              <h2 className="text-4xl font-bold mb-12 text-center text-emerald-900">Featured Packages</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {packages.map(pkg => (
                  <div key={pkg.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition">
                    <div className="relative bg-gradient-to-br from-amber-100 to-emerald-100 h-32 flex items-center justify-center text-6xl">
                      <span>{pkg.image}</span>
                      <button
                        onClick={() => toggleFavorite(pkg.id)}
                        className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-red-50 z-20"
                      >
                        <Heart size={20} fill={favorites.includes(pkg.id) ? 'red' : 'none'} color={favorites.includes(pkg.id) ? 'red' : 'gray'} />
                      </button>
                    </div>
                    
                    <div className="p-6">
                      <div className="inline-block bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-semibold mb-2">
                        {pkg.type.charAt(0).toUpperCase() + pkg.type.slice(1)}
                      </div>
                      <h3 className="text-2xl font-bold text-emerald-900 mb-2">{pkg.name}</h3>
                      <p className="text-gray-600 mb-4 text-sm">{pkg.description}</p>
                      
                      <div className="space-y-2 mb-4 text-sm text-gray-700">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} className="text-emerald-600" />
                          <span>{pkg.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={16} className="text-emerald-600" />
                          <span>{pkg.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users size={16} className="text-emerald-600" />
                          <span>{pkg.groupSize} in group</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <DollarSign size={16} className="text-emerald-600" />
                          <span className="font-semibold text-emerald-700">${pkg.price}/person</span>
                        </div>
                      </div>

                      <div className="mb-4 pb-4 border-b">
                        <p className="text-xs font-semibold text-gray-600 mb-2">INCLUDES:</p>
                        <div className="flex flex-wrap gap-1">
                          {pkg.includes.map((inc, i) => (
                            <span key={i} className="text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded">{inc}</span>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <button
                          onClick={() => { setSelectedPackage(pkg); setBookingForm({...bookingForm, packageId: pkg.id}); }}
                          className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-2 rounded font-semibold hover:opacity-90"
                        >
                          Book Now
                        </button>
                        <button
                          onClick={() => setSelectedPackage(pkg)}
                          className="w-full border-2 border-emerald-600 text-emerald-600 py-2 rounded font-semibold hover:bg-emerald-50"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {currentPage === 'admin' && (
          <div className="max-w-6xl mx-auto px-4 py-12">
            <h2 className="text-4xl font-bold mb-8 text-emerald-900">Package Management</h2>
            
            <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
              <h3 className="text-2xl font-bold mb-6 text-emerald-900">{editingId ? 'Edit Package' : 'Add New Package'}</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <input type="text" placeholder="Package Name" value={newPackageForm.name} onChange={(e) => setNewPackageForm({...newPackageForm, name: e.target.value})} className="border rounded px-4 py-2" />
                <select value={newPackageForm.type} onChange={(e) => setNewPackageForm({...newPackageForm, type: e.target.value})} className="border rounded px-4 py-2">
                  <option value="umrah">Umrah</option>
                  <option value="hajj">Hajj</option>
                </select>
                <input type="text" placeholder="Duration" value={newPackageForm.duration} onChange={(e) => setNewPackageForm({...newPackageForm, duration: e.target.value})} className="border rounded px-4 py-2" />
                <input type="number" placeholder="Price" value={newPackageForm.price} onChange={(e) => setNewPackageForm({...newPackageForm, price: e.target.value})} className="border rounded px-4 py-2" />
                <input type="text" placeholder="Location" value={newPackageForm.location} onChange={(e) => setNewPackageForm({...newPackageForm, location: e.target.value})} className="border rounded px-4 py-2" />
                <input type="text" placeholder="Accommodation" value={newPackageForm.accommodation} onChange={(e) => setNewPackageForm({...newPackageForm, accommodation: e.target.value})} className="border rounded px-4 py-2" />
                <input type="number" placeholder="Capacity" value={newPackageForm.capacity} onChange={(e) => setNewPackageForm({...newPackageForm, capacity: e.target.value})} className="border rounded px-4 py-2" />
                <input type="number" placeholder="Group Size" value={newPackageForm.groupSize} onChange={(e) => setNewPackageForm({...newPackageForm, groupSize: e.target.value})} className="border rounded px-4 py-2" />
                <textarea placeholder="Description" value={newPackageForm.description} onChange={(e) => setNewPackageForm({...newPackageForm, description: e.target.value})} className="border rounded px-4 py-2 md:col-span-2" rows="2" />
                <button onClick={editingId ? handleUpdatePackage : handleAddPackage} className="md:col-span-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-2 rounded font-semibold hover:opacity-90 flex items-center justify-center gap-2">
                  <Plus size={20} /> {editingId ? 'Update Package' : 'Add Package'}
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-emerald-600 text-white">
                    <tr>
                      <th className="px-6 py-3 text-left">Name</th>
                      <th className="px-6 py-3 text-left">Type</th>
                      <th className="px-6 py-3 text-left">Price</th>
                      <th className="px-6 py-3 text-left">Location</th>
                      <th className="px-6 py-3 text-left">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {packages.map((pkg, idx) => (
                      <tr key={pkg.id} className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                        <td className="px-6 py-4 font-semibold">{pkg.name}</td>
                        <td className="px-6 py-4"><span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm">{pkg.type}</span></td>
                        <td className="px-6 py-4 text-emerald-700 font-semibold">${pkg.price}</td>
                        <td className="px-6 py-4">{pkg.location}</td>
                        <td className="px-6 py-4 flex gap-2">
                          <button onClick={() => handleEditPackage(pkg)} className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
                            <Edit2 size={18} />
                          </button>
                          <button onClick={() => handleDeletePackage(pkg.id)} className="bg-red-500 text-white p-2 rounded hover:bg-red-600">
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {currentPage === 'contact' && (
          <div className="max-w-6xl mx-auto px-4 py-16">
            <h2 className="text-4xl font-bold mb-12 text-center text-emerald-900">Contact Us</h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-2xl font-bold mb-6 text-emerald-900">Get In Touch</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Full Name</label>
                    <input type="text" placeholder="Your Name" value={contactForm.name} onChange={(e) => setContactForm({...contactForm, name: e.target.value})} className="w-full border rounded px-4 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email</label>
                    <input type="email" placeholder="Your Email" value={contactForm.email} onChange={(e) => setContactForm({...contactForm, email: e.target.value})} className="w-full border rounded px-4 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone</label>
                    <input type="tel" placeholder="Your Phone" value={contactForm.phone} onChange={(e) => setContactForm({...contactForm, phone: e.target.value})} className="w-full border rounded px-4 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Message</label>
                    <textarea placeholder="Your Message" value={contactForm.message} onChange={(e) => setContactForm({...contactForm, message: e.target.value})} className="w-full border rounded px-4 py-2" rows="4"></textarea>
                  </div>
                  <button onClick={handleContactSubmit} className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3 rounded font-semibold hover:opacity-90">
                    Send Message
                  </button>
                </div>
              </div>

              <div className="space-y-8">
                <div className="bg-white rounded-lg shadow-lg p-8">
                  <h3 className="text-xl font-bold mb-4 text-emerald-900">Phone</h3>
                  <p className="text-gray-600">+1 (555) 123-4567</p>
                  <p className="text-gray-600">+1 (555) 987-6543</p>
                </div>
                <div className="bg-white rounded-lg shadow-lg p-8">
                  <h3 className="text-xl font-bold mb-4 text-emerald-900">Email</h3>
                  <p className="text-gray-600">info@almumin.com</p>
                  <p className="text-gray-600">support@almumin.com</p>
                </div>
                <div className="bg-white rounded-lg shadow-lg p-8">
                  <h3 className="text-xl font-bold mb-4 text-emerald-900">Address</h3>
                  <p className="text-gray-600">123 Pilgrimage Street</p>
                  <p className="text-gray-600">Holy City, SA 12345</p>
                </div>
                <div className="bg-white rounded-lg shadow-lg p-8">
                  <h3 className="text-xl font-bold mb-4 text-emerald-900">Business Hours</h3>
                  <p className="text-gray-600">Mon-Fri: 9:00 AM - 6:00 PM</p>
                  <p className="text-gray-600">Sat: 10:00 AM - 4:00 PM</p>
                  <p className="text-gray-600">Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedPackage && !bookingForm.packageId && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-96 overflow-y-auto">
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-3xl font-bold text-emerald-900">{selectedPackage.name}</h2>
                  <button onClick={() => setSelectedPackage(null)} className="text-gray-500 hover:text-gray-700 text-2xl">X</button>
                </div>
                <p className="text-gray-600 mb-4">{selectedPackage.description}</p>
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <div><strong>Duration:</strong> {selectedPackage.duration}</div>
                  <div><strong>Location:</strong> {selectedPackage.location}</div>
                  <div><strong>Accommodation:</strong> {selectedPackage.accommodation}</div>
                  <div><strong>Price:</strong> ${selectedPackage.price}/person</div>
                </div>
                <button onClick={() => setBookingForm({...bookingForm, packageId: selectedPackage.id})} className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3 rounded font-semibold hover:opacity-90">
                  Proceed to Booking
                </button>
              </div>
            </div>
          </div>
        )}

        {bookingForm.packageId && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full">
              <div className="p-8">
                <h2 className="text-2xl font-bold mb-6 text-emerald-900">Complete Your Booking</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Full Name</label>
                    <input type="text" value={bookingForm.name} onChange={(e) => setBookingForm({...bookingForm, name: e.target.value})} className="w-full border rounded px-4 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email</label>
                    <input type="email" value={bookingForm.email} onChange={(e) => setBookingForm({...bookingForm, email: e.target.value})} className="w-full border rounded px-4 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Number of Passengers</label>
                    <input type="number" min="1" value={bookingForm.passengers} onChange={(e) => setBookingForm({...bookingForm, passengers: parseInt(e.target.value)})} className="w-full border rounded px-4 py-2" />
                  </div>
                  <div className="bg-emerald-50 p-4 rounded mb-6">
                    <p className="text-sm font-semibold text-emerald-900">Total: ${packages.find(p => p.id === bookingForm.packageId)?.price * bookingForm.passengers}</p>
                  </div>
                  <button onClick={handleBooking} className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white py-3 rounded font-semibold hover:opacity-90">
                    Confirm Booking
                  </button>
                  <button onClick={() => { setBookingForm({...bookingForm, packageId: null}); setSelectedPackage(null); }} className="w-full border-2 border-emerald-600 text-emerald-600 py-2 rounded font-semibold hover:bg-emerald-50">
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-emerald-900 to-teal-900 text-white mt-20">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-lg font-bold mb-4">Al-Mumin</h4>
              <p className="text-emerald-100">Your trusted partner in spiritual pilgrimage journeys to the Holy Land.</p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-emerald-100">
                <li><button onClick={() => setCurrentPage('home')} className="hover:text-white">Packages</button></li>
                <li><button onClick={() => setCurrentPage('contact')} className="hover:text-white">Contact Us</button></li>
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-emerald-100">
                <li><a href="#" className="hover:text-white">Umrah Packages</a></li>
                <li><a href="#" className="hover:text-white">Hajj Packages</a></li>
                <li><a href="#" className="hover:text-white">Visa Assistance</a></li>
                <li><a href="#" className="hover:text-white">Travel Insurance</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-emerald-100">
                <li>info@almumin.com</li>
                <li>+1 (555) 123-4567</li>
                <li>123 Pilgrimage Street</li>
                <li>Holy City, SA 12345</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-emerald-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-emerald-100 text-sm">
              <p>© 2025 Al-Mumin Pilgrimage. All rights reserved.</p>
              <div className="flex gap-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-white">Privacy Policy</a>
                <a href="#" className="hover:text-white">Terms of Service</a>
                <a href="#" className="hover:text-white">Cookie Policy</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}