const categories = [
  'Plumber', 'Electrician', 'Carpenter', 'Painter', 'Cleaner', 'Driver', 'Delivery Helper',
  'Mechanic', 'AC Technician', 'Mason', 'Welder', 'Gardener', 'Mover', 'Construction Labor',
  'House Maid', 'Cook', 'Security Guard', 'Bike Repair', 'Car Repair', 'General Helper'
];

const cities = ['Delhi', 'Mumbai', 'Lucknow', 'Jaipur', 'Patna', 'Bhopal', 'Indore', 'Pune', 'Surat', 'Kanpur', 'Uttar Pradesh'];

const workers = [
  { id: 'w1', name: 'Rakesh Verma', category: 'Plumber', city: 'Delhi', ratePerHour: 499, rating: 4.8, reviewsCount: 124, experience: 8, verified: true, languages: ['Hindi', 'English'], skills: ['Pipeline fitting', 'Leak fix', 'Bathroom setup'], availability: 'Available Today', active: true, completedJobs: 312, bio: 'Specialist in emergency plumbing and bathroom renovation.', portfolio: ['Kitchen pipe overhaul', 'Society leakage fix'], timings: '8 AM - 8 PM' },
  { id: 'w2', name: 'Imran Shaikh', category: 'Electrician', city: 'Mumbai', ratePerHour: 550, rating: 4.9, reviewsCount: 210, experience: 11, verified: true, languages: ['Hindi', 'Marathi'], skills: ['Wiring', 'Inverter install', 'Panel repair'], availability: 'Busy till 6 PM', active: true, completedJobs: 540, bio: 'Licensed electrician for homes, shops and offices.', portfolio: ['Office rewiring', 'Smart switch setup'], timings: '10 AM - 9 PM' },
  { id: 'w3', name: 'Sanjay Kumar', category: 'Carpenter', city: 'Lucknow', ratePerHour: 430, rating: 4.6, reviewsCount: 89, experience: 6, verified: false, languages: ['Hindi'], skills: ['Wardrobe', 'Modular shelves', 'Polish work'], availability: 'Available', active: false, completedJobs: 168, bio: 'Custom furniture and fast repair work.', portfolio: ['TV unit build', 'Door frame repair'], timings: '9 AM - 7 PM' },
  { id: 'w4', name: 'Pooja Singh', category: 'Cleaner', city: 'Jaipur', ratePerHour: 320, rating: 4.7, reviewsCount: 156, experience: 5, verified: true, languages: ['Hindi', 'English'], skills: ['Deep cleaning', 'Post-construction clean', 'Sofa cleaning'], availability: 'Available Tomorrow', active: true, completedJobs: 410, bio: 'Trained team for home and office deep cleaning.', portfolio: ['3BHK deep clean', 'Clinic sanitization'], timings: '7 AM - 6 PM' },
  { id: 'w5', name: 'Arjun Yadav', category: 'AC Technician', city: 'Pune', ratePerHour: 650, rating: 4.9, reviewsCount: 98, experience: 9, verified: true, languages: ['Hindi', 'English'], skills: ['AC install', 'Gas refill', 'Compressor repair'], availability: 'Available', active: true, completedJobs: 260, bio: 'Fast AC repairs with genuine spare parts.', portfolio: ['Split AC install', 'AMC contracts'], timings: '9 AM - 10 PM' },
  { id: 'w6', name: 'Neha Raj', category: 'Painter', city: 'Patna', ratePerHour: 390, rating: 4.5, reviewsCount: 72, experience: 4, verified: false, languages: ['Hindi'], skills: ['Wall putty', 'Texture paint', 'Exterior coating'], availability: 'Available', active: true, completedJobs: 130, bio: 'Affordable and clean paint jobs for homes.', portfolio: ['2-floor exterior', 'Kids room texture'], timings: '8 AM - 5 PM' }
];

const jobs = [
  { id: 'j1', title: 'Bathroom leakage repair', category: 'Plumber', city: 'Delhi', location: 'Dwarka Sector 6', budget: 2000, urgency: 'Urgent', postedDate: '2026-04-12', status: 'Open', description: 'Water leakage from pipeline near wash basin.', requiredExperience: '3+ years', workersNeeded: 1, customerId: 'c1' },
  { id: 'j2', title: '1BHK full cleaning', category: 'Cleaner', city: 'Mumbai', location: 'Powai', budget: 2500, urgency: 'Normal', postedDate: '2026-04-11', status: 'Open', description: 'Deep cleaning needed before tenant move in.', requiredExperience: '2+ years', workersNeeded: 2, customerId: 'c2' },
  { id: 'j3', title: 'Home inverter wiring', category: 'Electrician', city: 'Kanpur', location: 'Swaroop Nagar', budget: 3200, urgency: 'High', postedDate: '2026-04-10', status: 'Assigned', description: 'Need safe inverter wiring with changeover.', requiredExperience: '5+ years', workersNeeded: 1, customerId: 'c3' }
];

const customers = [
  { id: 'c1', name: 'Ankita Sharma', city: 'Delhi', phone: '+91-9876543210' },
  { id: 'c2', name: 'Rahul Mehta', city: 'Mumbai', phone: '+91-9820011223' },
  { id: 'c3', name: 'Sakshi Tiwari', city: 'Kanpur', phone: '+91-9797979797' }
];

const bookings = [
  { id: 'b1', jobId: 'j1', workerId: 'w1', customerId: 'c1', status: 'in_progress', amount: 2000, schedule: '2026-04-15 10:00', notes: 'Carry spare pipe joints' },
  { id: 'b2', jobId: 'j3', workerId: 'w2', customerId: 'c3', status: 'accepted', amount: 3200, schedule: '2026-04-16 11:30', notes: 'Power backup available' }
];

const reviews = [
  { id: 'r1', workerId: 'w1', customerId: 'c1', bookingId: 'b1', stars: 5, text: 'Bahut fast service, issue same day solve hua.' },
  { id: 'r2', workerId: 'w2', customerId: 'c3', bookingId: 'b2', stars: 4, text: 'Professional behavior and clean wiring.' }
];

const notifications = [
  { id: 'n1', userId: 'w1', type: 'booking', text: 'New booking request for Bathroom leakage repair', read: false, at: '2026-04-13T10:30:00Z' },
  { id: 'n2', userId: 'c1', type: 'status', text: 'Your booking is now in progress', read: false, at: '2026-04-13T11:00:00Z' }
];

const messages = [
  { id: 'm1', bookingId: 'b1', from: 'c1', to: 'w1', text: 'Bhaiya kal 10 baje aa sakte ho?', at: '2026-04-13T08:10:00Z' },
  { id: 'm2', bookingId: 'b1', from: 'w1', to: 'c1', text: 'Haan ji, tools lekar aaunga.', at: '2026-04-13T08:12:00Z' }
];

const adminReports = [
  { id: 'ar1', targetUserId: 'w3', reason: 'No show complaint', status: 'under_review' }
];

module.exports = { categories, cities, workers, jobs, customers, bookings, reviews, notifications, messages, adminReports };
