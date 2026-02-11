# Frontend Mentor - Age Calculator App Solution

This is a solution to the [Age calculator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/age-calculator-app-dF9D1s-2z). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshots](#screenshots)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

This is a professional and responsive age calculator application built with React and TypeScript. It features robust date validation, smooth number animations, and a polished UI that adapts seamlessly to desktop and mobile devices.

### The challenge

Users should be able to:

- View an age in years, months, and days after submitting a valid date through the form
- Receive validation errors if:
  - Any field is empty when the form is submitted
  - The day number is not between 1-31
  - The month number is not between 1-12
  - The date is in the future
  - The date is invalid e.g. 31/04/1991 (there are 30 days in April)
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- **Bonus**: See the age numbers animate to their final number when the form is submitted

### Screenshots

#### Desktop Design
![Desktop Design Output](./screenshots/desktop-view.jpeg)

#### Mobile Design
![Mobile Design Output](./screenshots/mobile-view.jpeg)

#### Tablet Design
![Tablet Design Output](./screenshots/tablet-view.jpeg)


### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library
- [TypeScript](https://www.typescriptlang.org/) - Strictly typed JS
- [Vite](https://vitejs.dev/) - Fast build tool

### What I learned

During this project, I focused on robust date validation and smooth UI animations. One of the key challenges was handling edge cases for dates (like leap years and months with different number of days) without using external libraries like Moment.js or Date-fns.

I also implemented a custom number animation using `requestAnimationFrame` to provide a premium feel to the age results.

```tsx
const animate = (currentTime: number) => {
  const elapsed = currentTime - startTime;
  const progress = Math.min(elapsed / duration, 1);
  
  const currentNumber = Math.floor(progress * (end - start) + start);
  setDisplayValue(currentNumber);

  if (progress < 1) {
    requestAnimationFrame(animate);
  }
};
```

### Continued development

In future projects, I'd like to explore:
- More complex animations using libraries like Framer Motion.
- Advanced state management for larger forms.
- Deeper integration of accessibility patterns.

### Useful resources

- [MDN Web Docs - Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) - Helped with native date manipulation logic.
- [Google Fonts - Poppins](https://fonts.google.com/specimen/Poppins) - The primary font used in this design.

## Author

- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)

## Acknowledgments

Thanks to Frontend Mentor for this great challenge!
