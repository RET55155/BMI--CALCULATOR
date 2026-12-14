const form = document.getElementById('bmi-form');

form.addEventListener('submit', (event) => {
  const weight = Number(document.getElementById('weight').value);
  const height = Number(document.getElementById('height').value);

  if (!(weight > 0) || !(height > 0)) {
    event.preventDefault();
    alert('Weight and height must be positive numbers.');
  }
});
