// Імпортуємо тільки наш прокачаний мобільний слайдер
import { TouchSlider } from "./touch_slider.js";

// Створюємо ОДИН екземпляр TouchSlider.
// Він автоматично всередині себе запустить і базові стрілочки, і тач-події
const mySlider = new TouchSlider("#slider", {
  interval: 5000,
  arrows: true,
  dots: true,
});

// Запускаємо всю логіку (і базову, і мобільну)
mySlider.init();
