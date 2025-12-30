const button = document.querySelector("#changeColorButton");

const createRandomColor = () => {
  const hue = Math.floor(Math.random() * 360);
  const saturation = 70;
  const lightness = 60;
  return `hsl(${hue} ${saturation}% ${lightness}%)`;
};

const applyBackgroundColor = (color) => {
  document.body.style.backgroundColor = color;
};

const handleChangeColor = () => {
  const nextColor = createRandomColor();
  applyBackgroundColor(nextColor);
};

if (button) {
  handleChangeColor();
  button.addEventListener("click", handleChangeColor);
}
