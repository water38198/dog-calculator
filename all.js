const birthdayInput = document.getElementById("dogBirthday");
const btn = document.getElementById("calculateBtn");
const result = document.getElementById("result");

// 👉 頁面載入時，自動讀取 localStorage
window.onload = () => {
  const savedDate = localStorage.getItem("dogBirthday");
  if (savedDate) {
    birthdayInput.value = savedDate;
  }
};

// 👉 計算年齡
btn.addEventListener("click", () => {
  const birthday = birthdayInput.value;

  if (!birthday) {
    result.innerHTML = "請先選擇生日！";
    return;
  }

  // 存到 localStorage
  localStorage.setItem("dogBirthday", birthday);

  const birthDate = new Date(birthday);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();

  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  // 👉 狗 → 人類年齡（簡化算法）
  let humanAge;
  if (age <= 2) {
    humanAge = age * 10.5;
  } else {
    humanAge = 21 + (age - 2) * 4;
  }

  result.innerHTML = `
    🐶 狗狗現在大約 <strong>${age}</strong> 歲<br>
    👤 換算成人類約 <strong>${humanAge}</strong> 歲
  `;
});