const path = require('path');
const express = require('express');
const app = express();

const dirPublic = path.join(__dirname, 'public');
app.use(express.static(dirPublic));
app.get('/', (req, res) => res.sendFile(path.join(dirPublic, 'index.html')));

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Buka http://localhost:${port}`));
}

module.exports = app;
