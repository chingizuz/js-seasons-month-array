const form = document.querySelector(".form");
const input = document.querySelector(".inp");
const box = document.querySelector(".div");

form.addEventListener("submit", function (evt) {
  evt.preventDefault();

  const oy = input.value.trim().toLowerCase();
  input.value = "";

  let kunlar = "";
  let fasl = "";

  if (
    ["yanvar", "mart", "may", "iyul", "avgust", "oktyabr", "dekabr"].includes(
      oy
    )
  ) {
    kunlar = "31";
  } else if (["aprel", "iyun", "sentyabr", "noyabr"].includes(oy)) {
    kunlar = "30";
  } else if (oy === "fevral") {
    kunlar = "28/29";
  } else {
    box.textContent = "❌ Xato! Bunday oy yo‘q.";
    box.className = "div";
    return;
  }

  // 🎨 Determine season
  if (["dekabr", "yanvar", "fevral"].includes(oy)) fasl = "winter";
  else if (["mart", "aprel", "may"].includes(oy)) fasl = "spring";
  else if (["iyun", "iyul", "avgust"].includes(oy)) fasl = "summer";
  else if (["sentyabr", "oktyabr", "noyabr"].includes(oy)) fasl = "autumn";

  // 🌈 Update box
  box.textContent = `${oy.toUpperCase()} oyida ${kunlar} kun bor.`;
  box.className = `div ${fasl}`;
});