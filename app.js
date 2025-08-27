const background = document.getElementById("background");
const sun = document.getElementById("sun");
const slider = document.getElementById("slider");
const circle = document.getElementById("circle");

let x = 0;
let y = 0;
let clientX = 0;
let clientY = 0;

circle.addEventListener("mousedown", (e) => {
  e.preventDefault();

  const sliderRect = slider.getBoundingClientRect();
  const sliderLeft = sliderRect.left;
  const sliderWidth = sliderRect.width;

  const nightTop = [34, 34, 59]; //
  const nightBottom = [34, 34, 59];

  const dayTop = [242, 233, 228]; //
  const dayBottom = [242, 233, 228];

  function circleMove(e) {
    let relativeX = e.clientX - sliderLeft;
    const circleWidth = circle.offsetWidth;
    relativeX = Math.max(0, Math.min(relativeX, sliderWidth - circleWidth));
    const percent = relativeX / (sliderWidth - circleWidth);

    let t = percent < 0.5 ? percent * 2 : (1 - percent) * 2;

    function lerp(a, b, t) {
      return a + (b - a) * t;
    }

    const topR = lerp(nightTop[0], dayTop[0], t);
    const topG = lerp(nightTop[1], dayTop[1], t);
    const topB = lerp(nightTop[2], dayTop[2], t);

    const bottomR = lerp(nightBottom[0], dayBottom[0], t);
    const bottomG = lerp(nightBottom[1], dayBottom[1], t);
    const bottomB = lerp(nightBottom[2], dayBottom[2], t);

    const sunMaxX = background.offsetWidth - sun.offsetWidth;
    const sunX = percent * sunMaxX;

    const maxHeight = 400;
    const sunY = -4 * maxHeight * (percent - 0.5) ** 2 + maxHeight;

    circle.style.left = relativeX + "px";
    sun.style.left = sunX + "px";
    sun.style.bottom = sunY + "px";

    background.style.background = `linear-gradient(rgb(${topR},${topG},${topB}), rgb(${bottomR},${bottomG},${bottomB}))`;
  }

  function circleStop() {
    document.removeEventListener("mousemove", circleMove);
    document.removeEventListener("mouseup", circleStop);
  }

  document.addEventListener("mousemove", circleMove);
  document.addEventListener("mouseup", circleStop);
});
