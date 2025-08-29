const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

const userInfo = {
  userId: "varshith_eturu_01032005",
  email: "varshith.22bce7295@vitapstudent.ac.in",
  rollNumber: "22BCE7295"
};

app.post("/bfhl", (req, res) => {
  const inputArray = req.body.data;

  if (!Array.isArray(inputArray)) {
    return res.status(400).json({ is_success: false, message: "Input must be an array" });
  }

  let evenNumbers = [];
  let oddNumbers = [];
  let alphabets = [];
  let specialChars = [];
  let sum = 0;

  inputArray.forEach(item => {
    if (!isNaN(item) && item.trim() !== "") {
      const num = parseInt(item, 10);
      if (!isNaN(num)) {
        if (num % 2 === 0) {
          evenNumbers.push(item); 
        } else {
          oddNumbers.push(item);
        }
        sum += num;
      }
    }
    else if (/^[a-zA-Z]$/.test(item)) {
      alphabets.push(item.toUpperCase());
    }
    else {
      specialChars.push(item);
    }
  });

  res.json({
    is_success: true,
    user_id: userInfo.userId,
    email: userInfo.email,
    roll_number: userInfo.rollNumber,
    odd_numbers: oddNumbers,
    even_numbers: evenNumbers,
    alphabets: alphabets,
    special_characters: specialChars,
    sum: sum.toString()
  });
});

module.exports = app;


