const password_box = document.getElementById("password");
const copy = document.getElementById("copy");
const generate = document.getElementById("generate");
// const mix = document.getElementById("mix-btn");
// const char_num = document.getElementById("num-btn");
// const char = document.getElementById("char-btn");
const typeBtns = document.querySelectorAll(".type-btn");

const Pass_length = 10;

const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symble = "@#$%^&*!~";
window.addEventListener("onload", password_box.focus());
//const allChar = uppercase + lowercase + number + symble;
const TYPES = {
  mix: uppercase + lowercase + number + symble,
  chars: uppercase + lowercase,
  chars_num: uppercase + lowercase + number,
};

let selectedType = "mix";
typeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedType = btn.dataset.type;
    typeBtns.forEach((btn) => {
      btn.classList.remove("active");
    });
    btn.classList.add("active");
  });
  //highlight
});

function getRandomChar(str) {
  return str[Math.floor(Math.random() * str.length)];
}

function generatePassword() {
  let allCharacter = "";
  let password = "";

  switch (selectedType) {
    case "mix":
      allCharacter = uppercase + lowercase + number + symble;
      password += getRandomChar(uppercase);
      password += getRandomChar(lowercase);
      password += getRandomChar(number);
      password += getRandomChar(symble);
      break;
    case "chars":
      allCharacter = uppercase + lowercase;
      password += getRandomChar(uppercase);
      password += getRandomChar(lowercase);
      break;
    case "chars_num":
      allCharacter = uppercase + lowercase + number;
      password += getRandomChar(uppercase);
      password += getRandomChar(lowercase);
      password += getRandomChar(number);
      break;
    default:
      allCharacter = uppercase + lowercase + number + symble;
      password += getRandomChar(uppercase);
      password += getRandomChar(lowercase);
      password += getRandomChar(number);
      password += getRandomChar(symble);
      break;
  }
  while (Pass_length > password.length) {
    password += allCharacter[Math.floor(Math.random() * allCharacter.length)];
  }
  password_box.value = password
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("");
}
generate.addEventListener("click", generatePassword);
// mix.addEventListener("click", () => generatePassword("mix"));
// char.addEventListener("click", () => generatePassword("chars"));
// char_num.addEventListener("click", () => generatePassword("chars_num"));

// function createMixPassword() {
//   let password = "";
//   password += getRandomChar(uppercase);
//   password += getRandomChar(lowercase);
//   password += getRandomChar(number);
//   password += getRandomChar(symble);

//   while (Pass_length > password.length) {
//     password += allChar[Math.floor(Math.random() * allChar.length)];
//   }
//   password_box.value = password
//     .split("")
//     .sort(() => Math.random() - 0.5)
//     .join("");
// }
// mix.addEventListener("click", createMixPassword);

// function passwordWithOnlyChar() {
//   let allCharacter = uppercase + lowercase;
//   let password = "";
//   password += getRandomChar(uppercase);
//   password += getRandomChar(lowercase);
//   while (Pass_length > password.length) {
//     password += allCharacter[Math.floor(Math.random() * allCharacter.length)];
//   }
//   password_box.value = password
//     .split("")
//     .sort(() => Math.random() - 0.5)
//     .join("");
// }
// char.addEventListener("click", passwordWithOnlyChar);

// function PassWithOnlyChar_Number() {
//   let car_num = uppercase + lowercase + number;
//   let password = "";
//   password += getRandomChar(uppercase);
//   password += getRandomChar(lowercase);
//   password += getRandomChar(number);
//   while (Pass_length > password.length) {
//     password += car_num[Math.floor(Math.random() * car_num.length)];
//   }
//   password_box.value = password
//     .split("")
//     .sort(() => Math.random() - 0.5)
//     .join("");
// }
// char_num.addEventListener("click", PassWithOnlyChar_Number);

function copyPassWord() {
  if (!password_box.value) {
    alert("no value");
    return;
  }
  password_box.select();
  navigator.clipboard
    .writeText(password_box.value)
    .then(() => {
      toast.classList.add("show");
      setTimeout(() => {
        toast.classList.remove("show");
        password_box.value = "";
      }, 1500);
    })
    .catch(() => alert("Copy failed"));
}
copy.addEventListener("click", copyPassWord);
