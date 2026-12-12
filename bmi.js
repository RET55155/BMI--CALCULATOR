// BMI logic: validation, formula and category.

// Returns an error message, or null if the value is OK
function validate(value, name) {
  if (value === undefined || value.trim() === '') {
    return 'Please enter your ' + name + '.';
  }
  const number = Number(value);
  if (!Number.isFinite(number)) {
    return name + ' must be a number.';
  }
  if (number <= 0) {
    return name + ' must be greater than 0.';
  }
  return null;
}

// BMI = weight (kg) / height² (m). Height comes in cm, so we divide by 100.
function calculateBmi(weight, heightCm) {
  const heightM = heightCm / 100;
  return weight / (heightM * heightM);
}

function getCategory(bmi) {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

module.exports = { validate, calculateBmi, getCategory };
