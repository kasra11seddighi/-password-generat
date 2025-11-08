const generatedPassword = document.querySelector(".generated-password");
const passwordPropInputs = document.querySelectorAll(".password-prop");
const generateButton = document.querySelector(".generate-button");
const charactersCount = document.querySelector(".characters-count");
const rangeInput = document.querySelector("#count-range");
const strengthStatus = document.querySelector(".strength-status");
const copyButton = document.querySelector(".copy-button");

//  وقتی اسلایدر تغییر کنه عدد نمایش داده‌شده آپدیت میشه
rangeInput.addEventListener("input", () => {
  charactersCount.textContent = rangeInput.value
});
//  وقتی کاربر تیک هر گزینه رو بزنه یا برداره، قدرت رمز فوراً آپدیت میشه
passwordPropInputs.forEach((input) => {
  input.addEventListener("change", updateLiveStrength);
});
//ست کردن پسورد 
function setPasswordProps() {
  const passwordProps = getSelectedProps();
  const password = generatePassword(passwordProps);
  generatedPassword.textContent = password;
}
//  تابع گرفتن گزینه‌های انتخاب‌شده
function getSelectedProps() {
  const props = [];
  passwordPropInputs.forEach((input) => {
    if (input.checked) props.push(input.dataset.value);
  });
  return props;
}
//  تولید رمز بر اساس گزینه‌ها
function generatePassword(props) {
  const numbers = "0123456789";
  const lowerCaseLetters = "abcdefghijklmnopqrstuvwxyz";
  const upperCaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const symbols = "!?@#$%^&*()}{]/,[";
  let allChars = "";

  if (props.includes("uppercase")) allChars += upperCaseLetters;
  if (props.includes("lowercases")) allChars += lowerCaseLetters;
  if (props.includes("numbers")) allChars += numbers;
  if (props.includes("symbols")) allChars += symbols;

  if (allChars === "") return "هیچ گزینه‌ای انتخاب نشده!";

  let password = "";
  const count = parseInt(rangeInput.value);

  for (let i = 0; i < count; i++) {
    const randomIndex = Math.floor(Math.random() * allChars.length);
    password += allChars[randomIndex];
  }

  return password;
}
//  بروزرسانی زنده‌ی وضعیت قدرت رمز
function updateLiveStrength() {
  const props = getSelectedProps();
  const bars = strengthStatus.querySelectorAll("div");

  strengthStatus.classList.remove("very-bad", "bad", "good", "strong");
  bars.forEach((bar) => (bar.style.opacity = "0.2"));

  let score = props.length; // فقط بر اساس تعداد گزینه‌ها

  if (score === 0) strengthStatus.classList.add("very-bad");
  else if (score === 1) strengthStatus.classList.add("bad");
  else if (score === 2 || score === 3) strengthStatus.classList.add("good");
  else if (score === 4) strengthStatus.classList.add("strong");

  // پر شدن نوارها بر اساس تعداد انتخاب‌ها
  bars.forEach((bar, i) => {
    bar.style.opacity = i < score ? "1" : "0.2";
  });
}
// کپی کردن رمز
function copyPassword() {
  const password = generatedPassword.textContent.trim();

  if (!password || password === "هیچ گزینه‌ای انتخاب نشده!") {
    showToast("رمزی برای کپی وجود ندارد ❌");
    return;
  }

  navigator.clipboard
.writeText(password)
copyButton.classList.add("active")
}
// وقتی روی "ایجاد" کلیک بشه، رمز جدید ساخته میشه
generateButton.addEventListener("click", setPasswordProps);
//  کپی رمز
copyButton.addEventListener("click", copyPassword);
