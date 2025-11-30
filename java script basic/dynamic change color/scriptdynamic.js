console.log("connected");
const btn1El = document.querySelector(".btn1");
const btn2El = document.querySelector(".btn2");
//const btn3El = document.querySelector(".btn3");
const titleEl = document.querySelector(".title");
const resetBtn = document.querySelector(".reset");
const bodyEl = document.querySelector("body");
//console.log(btn1El, btn2El, titleEl, resetBtn);

btn1El.addEventListener("click", function () {
  bodyEl.style.backgroundColor = "red";
});

btn2El.addEventListener("click", function () {
  titleEl.style.fontSize = "80px";
});
