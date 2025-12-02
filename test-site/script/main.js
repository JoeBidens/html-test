const myHeading = document.querySelector("h1");
myHeading.textContent = "Hello world!";
alert("你好！111111111111111111111111111111111111");
document.querySelector("html").addEventListener("click", () => {
  alert("别戳我，我怕疼！");
});
const myImage = document.querySelector("img");
myImage.onclick = function () {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "image/photo1.png") {
    myImage.setAttribute("src", "image/photo2.png");
  } else {
    myImage.setAttribute("src", "image/photo1.png");
  }
};
