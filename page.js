// Builds the HTML page. "result" and "error" are optional.

// Makes user text safe to put inside HTML
function escape(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderPage({ result, error, weight, height } = {}) {
  let message = '';

  if (error) {
    message = `<div class="error">${escape(error)}</div>`;
  }

  if (result) {
    message = `
      <div class="result ${result.category.toLowerCase()}">
        <p>Your BMI</p>
        <h2>${result.bmi}</h2>
        <p class="category">${result.category}</p>
      </div>`;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI Calculator</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <div class="card">
    <h1>BMI Calculator</h1>

    <form id="bmi-form" method="POST" action="/calculate-bmi">
      <label for="weight">Weight (kg)</label>
      <input type="number" id="weight" name="weight" step="any" placeholder="70" value="${escape(weight)}">

      <label for="height">Height (cm)</label>
      <input type="number" id="height" name="height" step="any" placeholder="175" value="${escape(height)}">

      <button type="submit">Calculate</button>
    </form>

    ${message}
  </div>

  <script src="/script.js"></script>
</body>
</html>`;
}

module.exports = renderPage;
