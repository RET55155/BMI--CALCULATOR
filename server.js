const express = require('express');
const path = require('path');
const { validate, calculateBmi, getCategory } = require('./bmi');
const renderPage = require('./page');

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.send(renderPage());
});

app.post('/calculate-bmi', (req, res) => {
  const { weight, height } = req.body;

  const error = validate(weight, 'Weight') || validate(height, 'Height');
  if (error) {
    return res.status(400).send(renderPage({ error, weight, height }));
  }

  const bmi = calculateBmi(Number(weight), Number(height));
  const result = {
    bmi: bmi.toFixed(1),
    category: getCategory(bmi),
  };

  res.send(renderPage({ result, weight, height }));
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
