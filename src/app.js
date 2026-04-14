const path = require('path');
const express = require('express');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const webRoutes = require('./routes/web');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(morgan('dev'));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(webRoutes);

app.use((req, res) => {
  res.status(404).render('pages/not-found', { message: 'Page not found' });
});

app.listen(PORT, () => {
  console.log(`KaamWala app running at http://localhost:${PORT}`);
});
