# Frontend Mentor - Tip calculator app solution

This is my solution to the [Tip calculator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/tip-calculator-app-ugJNGbJUX). The goal was to build a responsive calculator that matches the provided design, handles the tip calculation accurately, and gives clear feedback when the number of people is invalid.

## Overview

### The challenge

Users should be able to:

- View an optimal layout for the app depending on their device screen size
- See hover and focus states for all interactive elements
- Select a preset tip percentage or enter a custom value
- Calculate the tip amount and total bill per person
- Reset the calculator back to its initial state
- Receive an inline error when the number of people is zero

### Screenshot

![Screenshot of the finished tip calculator](./screenshot.png)

### Links

- Solution URL: [GitHub repository](https://github.com/meligavincent/tip-calculator-app-main)
- Live Site URL: [GitHub Pages deployment](https://meligavincent.github.io/tip-calculator-app-main/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- CSS Grid and Flexbox
- Mobile-first responsive layout
- Vanilla JavaScript
- Accessible form labels, live error text, and keyboard focus states

### What I learned

This challenge was a good exercise in keeping form state predictable without reaching for a framework. The calculator has three pieces of input state: the bill, the selected tip, and the number of people. I kept the JavaScript centered around a single `calculate()` function so every input event updates the same rendering path.

```js
const tipTotal = bill * (tipPercentage / 100);
const tipPerPerson = tipTotal / people;
const totalPerPerson = (bill + tipTotal) / people;
```

I also practiced making custom-looking radio options while keeping the actual radio inputs in the DOM. That keeps the preset tip values keyboard-accessible and easier to reason about than plain buttons with manual selected state.

### Continued development

In future form-heavy projects I want to keep improving:

- More robust validation patterns for edge cases and pasted values
- Better automated browser checks for interactive states
- Small accessibility details, especially around custom controls and live feedback

### Useful resources

- [MDN - Constraint validation](https://developer.mozilla.org/en-US/docs/Web/HTML/Constraint_validation) - Useful reference for thinking through native form behavior and validation.
- [MDN - Intl.NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat) - Used to format the per-person amounts consistently as US dollars.
- [Frontend Mentor](https://www.frontendmentor.io) - Provided the challenge brief, assets, and design reference.

## Author

- GitHub - [@meligavincent](https://github.com/meligavincent)
- Frontend Mentor - [@meligavincent](https://www.frontendmentor.io/profile/meligavincent)
