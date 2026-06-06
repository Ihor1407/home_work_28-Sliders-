import { TouchSlider } from "./touch_slider.js";

const mySlider = new TouchSlider("#slider", {
  interval: 5000,
  arrows: true,
  dots: true,
});

mySlider.init();

