const generateBtn = document.getElementById("generate");
const storyText = document.getElementById("story");
const nameInput = document.getElementById("customName");

const stories = [
  "Once upon a time, :name: jumped into a giant bowl of spaghetti and danced for :time: minutes.",
  "One day, :name: met a talking banana that weighed :weight: and lived in the fridge.",
  "Suddenly, :name: was chased by a chicken wearing sunglasses for :time: minutes."
];

function randomValue(array) {
  return array[Math.floor(Math.random() * array.length)];
}

generateBtn.addEventListener("click", () => {
  let story = randomValue(stories);

  const name = nameInput.value || "Someone";
  story = story.replaceAll(":name:", name);

  let time = Math.floor(Math.random() * 60) + 1;
  let weight = Math.floor(Math.random() * 100) + 1;

  const unit = document.querySelector('input[name="unit"]:checked').value;

  if (unit === "uk") {
    weight = Math.round(weight / 2.205) + " kilograms";
    time = Math.round(time / 60) + " hours";
  } else {
    weight = weight + " pounds";
    time = time + " minutes";
  }

  story = story.replace(":time:", time);
  story = story.replace(":weight:", weight);

  storyText.textContent = story;
});
