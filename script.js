const userInput = document.querySelector("#userInput");
const passInput = document.querySelector("#passInput");
const leftEye = document.querySelector("#lefteye");
const rightEye = document.querySelector("#righteye");

const userInputFocus = () => {
   leftEye.style.top = "85px";
   leftEye.style.left = "105px";
   rightEye.style.top = "85px";
   rightEye.style.left = "168px";
   userInputMove();
};

const userInputBlur = () => {
   leftEye.style.top = "75px";
   leftEye.style.left = "110px";
   rightEye.style.top = "75px";
   rightEye.style.left = "174px";
};

const userInputMove = () => {
   const move = Math.min(userInput.value.length, 8);
   leftEye.style.left = 105 + move + "px";
   rightEye.style.left = 168 + move + "px";
};

const passInputFocus = () => {
   leftEye.style.top = "60px";
   rightEye.style.top = "60px";
};

const passInputBlur = () => {
   leftEye.style.top = "75px";
   rightEye.style.top = "75px";
};

userInput.addEventListener("focus", userInputFocus);
userInput.addEventListener("input", userInputMove);
userInput.addEventListener("blur", userInputBlur);
passInput.addEventListener("focus", passInputFocus);
passInput.addEventListener("focus", passInputBlur);
