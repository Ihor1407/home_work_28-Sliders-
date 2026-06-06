export function BaseSlider(selector, options) {
  const defaults = {
    interval: 5000,
    arrows: true,
    dots: true,
  };

  this.config = Object.assign({}, defaults, options);
  this.slider = document.querySelector(selector);
  this.slides = Array.from(this.slider.children);
  this.currentIndex = 0;
  this.autoPlayInterval = null;
}

BaseSlider.prototype.goto = function (index) {
  if (index >= this.slides.length) {
    index = 0;
  } else if (index < 0) {
    index = this.slides.length - 1;
  }

  this.currentIndex = index;

  this.slides.forEach((slide, index) => {
    if (index === this.currentIndex) {
      slide.classList.remove("hidden");
    } else {
      slide.classList.add("hidden");
    }
  });

  if (this.dots && this.dots.length > 0) {
    this.dots.forEach((dot, index) => {
      if (index === this.currentIndex) {
        dot.classList.add("bg-[#6de1e3]", "scale-125");
        dot.classList.remove("bg-slate-400");
      } else {
        dot.classList.remove("bg-[#6de1e3]", "scale-125");
        dot.classList.add("bg-slate-400");
      }
    });
  }
};

BaseSlider.prototype.next = function () {
  this.goto(this.currentIndex + 1);
};
BaseSlider.prototype.prev = function () {
  this.goto(this.currentIndex - 1);
};

BaseSlider.prototype.startAutoPlay = function () {
  this.stopAutoPlay();
  this.autoPlayInterval = setInterval(() => {
    this.next();
  }, this.config.interval);
};

BaseSlider.prototype.stopAutoPlay = function () {
  if (this.autoPlayInterval) {
    clearInterval(this.autoPlayInterval);
    this.autoPlayInterval = null;
  }
};

BaseSlider.prototype.createArrows = function () {
  if (!this.config.arrows) return;

  this.slider.classList.add("relative", "mx-auto", "px-12");

  const prevButton = document.createElement("button");
  prevButton.innerHTML = `<span class="material-icons">arrow_back</span>`;
  prevButton.className =
    "absolute top-1/2 -translate-y-1/2 left-0 z-10 flex items-center justify-center w-10 h-10 bg-[#6de1e3]  rounded-full hover:bg-[#58b7b9] transition  cursor-pointer";

  const nextButton = document.createElement("button");
  nextButton.innerHTML = `<span class="material-icons">arrow_forward</span>`;
  nextButton.className =
    "absolute top-1/2 -translate-y-1/2 right-0 z-10 flex items-center justify-center w-10 h-10 bg-[#6de1e3] rounded-full hover:bg-[#58b7b9] transition  cursor-pointer";

  prevButton.addEventListener("click", () => {
    this.stopAutoPlay();
    this.prev();
    this.startAutoPlay();
  });

  nextButton.addEventListener("click", () => {
    this.stopAutoPlay();
    this.next();
    this.startAutoPlay();
  });

  this.slider.appendChild(prevButton);
  this.slider.appendChild(nextButton);
};

BaseSlider.prototype.createDots = function () {
  if (!this.config.dots) return;

  const dotsContainer = document.createElement("div");
  dotsContainer.className = "flex justify-center mt-4 gap-2";

  this.dots = [];

  this.slides.forEach((slide, index) => {
    const dot = document.createElement("button");

    dot.className =
      "w-3 h-3 bg-brand-accent cursor-pointer text-transparent rounded-full";

    dot.addEventListener("click", () => {
      this.stopAutoPlay();
      this.goto(index);
      this.startAutoPlay();
    });

    dotsContainer.appendChild(dot);
    this.dots.push(dot);
  });
  this.slider.after(dotsContainer);
};

BaseSlider.prototype.init = function () {
  this.createArrows();
  this.createDots();
  this.goto(this.currentIndex);
  this.startAutoPlay();
};

