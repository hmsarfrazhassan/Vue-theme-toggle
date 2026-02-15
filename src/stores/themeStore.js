// import { reactive } from "vue";

// export const themeStore = reactive({
//   dark: false,
//   themeToggle() {
//     this.dark = !this.dark;

//     const html = document.querySelector;
//     html.classList.remove("light", "dark");
//     if (this.dark) {
//       html.classList.add("dark");
//     } else {
//       html.classList.add("light");
//     }
//   },
// });

import { reactive } from "vue";

export const themeStore = reactive({
  dark: false,
  toggleTheme() {
    this.dark = !this.dark;

    const html = document.documentElement;

    if (this.dark) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
  },
});
