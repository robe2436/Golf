document.addEventListener("DOMContentLoaded", function () {
  const themeBtn = document.getElementById("themeBtn");

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      if (document.body.style.backgroundColor === "white") {
        document.body.style.backgroundColor = "#0f1411";
        document.body.style.color = "white";
      } else {
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
      }
    });
  }

  const scoreForm = document.getElementById("scoreForm");

  if (scoreForm) {
    scoreForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const par = document.getElementById("parInput").value;
      const strokes = document.getElementById("strokesInput").value;
      const result = document.getElementById("scoreResult");

      if (strokes == par) {
        result.textContent = "You made par!";
      } else if (strokes < par) {
        result.textContent = "You were under par. Nice job!";
      } else {
        result.textContent = "You were over par. Keep practicing!";
      }
    });
  }
});
