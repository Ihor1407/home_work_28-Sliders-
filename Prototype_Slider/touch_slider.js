import { BaseSlider } from "./base_slider.js";

export function TouchSlider(selector, options) {
  BaseSlider.call(this, selector, options);

  this.startX = 0;
  this.endX = 0;
  this.isDragging = false;
}

TouchSlider.prototype = Object.create(BaseSlider.prototype);
TouchSlider.prototype.constructor = TouchSlider;

TouchSlider.prototype.handleTouch = function () {
  const swipeDistance = this.startX - this.endX;
  const threshold = 50;

  if (swipeDistance > threshold) {
    this.stopAutoPlay();
    this.next();

    if (!this.slider.matches(":hover")) {
      this.startAutoPlay();
    }
  } else if (swipeDistance < -threshold) {
    this.stopAutoPlay();
    this.prev();

    if (!this.slider.matches(":hover")) {
      this.startAutoPlay();
    }
  }
};

TouchSlider.prototype.init = function () {
  BaseSlider.prototype.init.call(this);

  this.slider.addEventListener("mouseenter", () => this.stopAutoPlay());

  this.slider.addEventListener("mouseleave", () => this.startAutoPlay());

  this.slider.addEventListener("touchstart", (e) => {
    this.startX = e.touches[0].clientX;
  });

  this.slider.addEventListener("touchend", (e) => {
    this.endX = e.changedTouches[0].clientX;
    this.handleTouch();
  });

  this.slider.addEventListener("mousedown", (event) => {
    this.isDragging = true;
    this.startX = event.clientX;
  });

  window.addEventListener("mouseup", (event) => {
    if (!this.isDragging) return;
    this.isDragging = false;
    this.endX = event.clientX;
    this.handleTouch();
  });
};

