const express = require('express');
const {
  db,
  findWorkerById,
  getTopWorkers,
  filterWorkers,
  addJob,
  addBooking,
  addReview,
  addMessage
} = require('../data/store');

const router = express.Router();

router.use((req, res, next) => {
  res.locals.appName = 'KaamWala';
  res.locals.path = req.path;
  next();
});

router.get('/', (req, res) => {
  res.render('pages/home', {
    categories: db.categories,
    topWorkers: getTopWorkers(),
    recentJobs: db.jobs.slice(0, 4),
    cities: db.cities
  });
});

router.get('/workers', (req, res) => {
  let workers = filterWorkers(req.query);
  const sort = req.query.sort || 'top_rated';
  const sorters = {
    top_rated: (a, b) => b.rating - a.rating,
    lowest_price: (a, b) => a.ratePerHour - b.ratePerHour,
    most_experienced: (a, b) => b.experience - a.experience,
    recently_active: (a, b) => Number(b.active) - Number(a.active),
    nearest: (a, b) => a.city.localeCompare(b.city)
  };
  workers = workers.sort(sorters[sort] || sorters.top_rated);
  res.render('pages/workers', { workers, filters: req.query, categories: db.categories, cities: db.cities, sort });
});

router.get('/workers/:id', (req, res) => {
  const worker = findWorkerById(req.params.id);
  if (!worker) return res.status(404).render('pages/not-found', { message: 'Worker not found' });
  const workerReviews = db.reviews.filter((r) => r.workerId === worker.id);
  res.render('pages/worker-profile', { worker, workerReviews });
});

router.get('/jobs', (req, res) => {
  res.render('pages/jobs', { jobs: db.jobs, categories: db.categories, cities: db.cities });
});

router.get('/jobs/post', (req, res) => {
  res.render('pages/post-job', { categories: db.categories, cities: db.cities, errors: null, values: {} });
});

router.post('/jobs/post', (req, res) => {
  const { title, category, description, location, dateTime, budget, urgency, requiredExperience, workersNeeded, city } = req.body;
  const errors = [];
  if (!title) errors.push('Job title required');
  if (!category) errors.push('Category required');
  if (!description) errors.push('Description required');
  if (!city) errors.push('City required');
  if (errors.length) {
    return res.status(422).render('pages/post-job', { categories: db.categories, cities: db.cities, errors, values: req.body });
  }
  addJob({ title, category, description, location, dateTime, budget: Number(budget), urgency, requiredExperience, workersNeeded: Number(workersNeeded || 1), city, customerId: 'c1' });
  res.redirect('/customer/dashboard');
});

router.get('/customer/dashboard', (req, res) => {
  res.render('pages/customer-dashboard', {
    customer: db.customers[0],
    postedJobs: db.jobs.filter((j) => j.customerId === 'c1'),
    bookings: db.bookings.filter((b) => b.customerId === 'c1'),
    notifications: db.notifications.filter((n) => n.userId === 'c1')
  });
});

router.get('/worker/dashboard', (req, res) => {
  res.render('pages/worker-dashboard', {
    worker: db.workers[0],
    bookings: db.bookings.filter((b) => b.workerId === 'w1'),
    notifications: db.notifications.filter((n) => n.userId === 'w1'),
    reviews: db.reviews.filter((r) => r.workerId === 'w1')
  });
});

router.get('/chat', (req, res) => {
  res.render('pages/chat', { bookings: db.bookings, messages: db.messages });
});

router.post('/chat/send', (req, res) => {
  const { bookingId, from, to, text } = req.body;
  addMessage({ bookingId, from, to, text });
  res.redirect('/chat');
});

router.get('/bookings/:id', (req, res) => {
  const booking = db.bookings.find((b) => b.id === req.params.id);
  if (!booking) return res.status(404).render('pages/not-found', { message: 'Booking not found' });
  const worker = findWorkerById(booking.workerId);
  const customer = db.customers.find((c) => c.id === booking.customerId);
  const job = db.jobs.find((j) => j.id === booking.jobId);
  res.render('pages/booking', { booking, worker, customer, job });
});

router.get('/auth/login', (req, res) => res.render('pages/login', { mode: 'login' }));
router.get('/auth/signup', (req, res) => res.render('pages/login', { mode: 'signup' }));

router.get('/admin', (req, res) => {
  res.render('pages/admin', {
    stats: {
      users: db.customers.length + db.workers.length,
      workers: db.workers.length,
      customers: db.customers.length,
      jobs: db.jobs.length,
      bookings: db.bookings.length
    },
    workers: db.workers,
    jobs: db.jobs,
    reports: db.adminReports
  });
});

router.get('/about', (req, res) => res.render('pages/content', { title: 'About Us', content: 'KaamWala Bharat ka trusted local workforce marketplace hai.' }));
router.get('/faq', (req, res) => res.render('pages/content', { title: 'FAQ', content: 'How to hire? Search worker, chat, book, track and review.' }));
router.get('/contact', (req, res) => res.render('pages/content', { title: 'Contact Us', content: 'Email: support@kaamwala.in | Helpline: +91-90000-00000' }));
router.get('/terms', (req, res) => res.render('pages/content', { title: 'Terms', content: 'Usage, safety, cancellation and community standards apply.' }));
router.get('/privacy', (req, res) => res.render('pages/content', { title: 'Privacy', content: 'Your profile, chat and booking data stays protected.' }));
router.get('/help', (req, res) => res.render('pages/content', { title: 'Help & Safety', content: 'Always verify identity badges and use in-app chat.' }));

// API-ready endpoints
router.post('/api/auth/register', (req, res) => res.json({ ok: true, message: 'Registration placeholder', next: '/onboarding' }));
router.post('/api/auth/login', (req, res) => res.json({ ok: true, token: 'demo-jwt-token', role: req.body.role || 'customer' }));
router.get('/api/workers', (req, res) => res.json(filterWorkers(req.query)));
router.get('/api/jobs', (req, res) => res.json(db.jobs));
router.post('/api/bookings', (req, res) => res.status(201).json(addBooking(req.body)));
router.patch('/api/bookings/:id/status', (req, res) => {
  const booking = db.bookings.find((b) => b.id === req.params.id);
  if (!booking) return res.status(404).json({ error: 'Not found' });
  booking.status = req.body.status;
  return res.json(booking);
});
router.post('/api/reviews', (req, res) => res.status(201).json(addReview(req.body)));
router.get('/api/notifications/:userId', (req, res) => res.json(db.notifications.filter((n) => n.userId === req.params.userId)));

module.exports = router;
