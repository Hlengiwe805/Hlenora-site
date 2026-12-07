const express = require('express');
const path = require('path');
const contactRouter = require('./routes/contact');
const contractRouter = require('./routes/contract');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use('/api', contactRouter);
app.use('/api', contractRouter);
app.use(express.static(path.join(__dirname, 'public')));

const pages = [
  ['/', 'home.html'],
  ['/about', 'about.html'],
  ['/services', 'services.html'],
  ['/pricing', 'pricing.html'],
  ['/portfolio', 'portfolio.html'],
  ['/contact', 'contact.html'],
  ['/contract', 'contract.html']
];

for (const [url, file] of pages) {
  app.get(url, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'pages', file));
  });
}

app.listen(PORT, () => {
  console.log(`HLÉNORA server running at http://localhost:${PORT}`);
});