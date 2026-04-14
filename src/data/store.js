const seed = require('./seed');

const db = JSON.parse(JSON.stringify(seed));

function findWorkerById(id) {
  return db.workers.find((w) => w.id === id);
}

function getTopWorkers(limit = 4) {
  return [...db.workers].sort((a, b) => b.rating - a.rating).slice(0, limit);
}

function filterWorkers(query) {
  return db.workers.filter((w) => {
    if (query.category && query.category !== 'All' && w.category !== query.category) return false;
    if (query.city && query.city !== 'All' && w.city !== query.city) return false;
    if (query.verified === 'true' && !w.verified) return false;
    if (query.maxRate && w.ratePerHour > Number(query.maxRate)) return false;
    if (query.minRating && w.rating < Number(query.minRating)) return false;
    if (query.experience && w.experience < Number(query.experience)) return false;
    return true;
  });
}

function addJob(payload) {
  const id = `j${db.jobs.length + 1}`;
  const job = { id, postedDate: new Date().toISOString().slice(0, 10), status: 'Open', ...payload };
  db.jobs.unshift(job);
  return job;
}

function addBooking(payload) {
  const id = `b${db.bookings.length + 1}`;
  const booking = { id, status: 'pending', ...payload };
  db.bookings.unshift(booking);
  return booking;
}

function addReview(payload) {
  const id = `r${db.reviews.length + 1}`;
  const review = { id, ...payload };
  db.reviews.unshift(review);
  return review;
}

function addMessage(payload) {
  const id = `m${db.messages.length + 1}`;
  const message = { id, at: new Date().toISOString(), ...payload };
  db.messages.push(message);
  return message;
}

module.exports = { db, findWorkerById, getTopWorkers, filterWorkers, addJob, addBooking, addReview, addMessage };
