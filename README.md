# BMI Calculator — Assignment 1

**Name:** Yerketay Zhanserik
**Group:** SE-2513



Then open http://localhost:3000 in the browser.

## Project structure

```
bmi-calculator/
├── server.js        — Express server and routes
├── bmi.js           — validation, BMI formula, category
├── page.js          — HTML page (form + result)
└── public/
    ├── style.css    — design
    ├── script.js    — check in the browser before sending
    └── background.jpg
```

I split the code into three files so it is easier to read: `server.js` only handles requests, `bmi.js` only does the math, and `page.js` only builds the HTML.

---

## Step 1 — Creating the project

I created a folder, ran `npm init -y` to get `package.json`, and installed Express with `npm install express`.

![Step 1](screenshots/step1.png)

## Step 2 — Express server

In `server.js` I created the app and started it on port 3000. I added two middlewares:
- `express.urlencoded({ extended: true })` — without it `req.body` is empty when the form is sent
- `express.static` — so the browser can load the CSS, JS and background picture

![Step 2](screenshots/step2.png)

## Step 3 — Routes

- `GET /` — shows the page with the form
- `POST /calculate-bmi` — gets weight and height from `req.body`, checks them and sends back the page with the result

The form has `method="POST"` and `action="/calculate-bmi"`, so when you press the button the browser sends the data to this route.

![Step 3](screenshots/step3.png)

## Step 4 — Validation

The server checks that both values are filled in, are real numbers and are bigger than 0. If something is wrong, it returns status 400 and shows a red message.

There is also a check in the browser (`script.js`): it shows an alert and doesn't send the form at all if the numbers are wrong. But the server check is still needed, because someone can send a request without using the form.

![Step 4](screenshots/step4.png)

## Step 5 — BMI calculation

Formula: **BMI = weight (kg) / height² (m)**. Height is entered in centimeters because it's more natural, so I divide it by 100 first.

Categories:

| BMI | Category | Color |
|---|---|---|
| less than 18.5 | Underweight | blue |
| 18.5 – 24.9 | Normal | green |
| 25 – 29.9 | Overweight | yellow |
| 30 and more | Obese | red |

![Step 5](screenshots/step5.png)

## Step 6 — Design

For the style I used a dark navy palette (#141E30 → #35577D) with rounded "pill" inputs and a glass-like card. The background is a dark blue picture, and I put a dark layer over it so the text is readable. The result block glows in the color of the category. The page also works on a phone screen.

![Step 6](screenshots/step6.png)

Be fun!