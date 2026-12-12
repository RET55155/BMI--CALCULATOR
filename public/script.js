// Checks the form in the browser before sending it to the server
const form = document.getElementById('bmi-form');

form.addEventListener('submit', (event) => {
  const weight = Number(document.getElementById('weight').value);
  const height = Number(document.getElementById('height').value);

  if (!(weight > 0) || !(height > 0)) {
    event.preventDefault(); // do not send the form
    alert('Weight and height must be positive numbers.');
  }
});
