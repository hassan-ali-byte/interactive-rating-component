# ⭐ Interactive Rating Component

## Frontend Mentor – Interactive Rating Component Solution

This is a solution to the [Interactive Rating Component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI).  
Frontend Mentor challenges help you improve your coding skills by building realistic frontend components.

---

## 📌 Project Overview

This project is a **state-driven interactive rating component** where users can select a rating, submit it, and view a thank-you confirmation screen.

Beyond replicating the UI, the main focus of this project was to practice **real-world frontend engineering concepts**, such as:

- Form-based state management
- DOM event handling and delegation
- Class-driven UI state transitions
- Clean separation between logic and presentation
- Progressive UX improvements beyond the original task

---

## 🎯 Core Functionality

- User selects a rating from predefined options
- On submit:
  - If a rating is selected → **Thank-you state is shown**
  - If no rating is selected → **Custom error message appears**
- Selected rating is displayed dynamically in the thank-you message
- User can close the thank-you state and return to the rating state

> ⚠️ **Note:**  
> The error message and close button were **not part of the original challenge**.  
> They were intentionally added to improve UX and practice real-world decision-making.

---

## 🌟 Key Features

- Rating selection using semantic radio inputs
- Form submission handled via JavaScript (no page reload)
- Dynamic thank-you state with selected rating feedback
- Custom validation error message for empty submission
- Error message clears automatically when user interacts again
- Close button to return from thank-you state
- Fully responsive layout (mobile → desktop)
- No frameworks — pure HTML, CSS, and JavaScript

---

## 🛠 Tech Stack

- **HTML5** – Semantic markup, accessible form structure
- **CSS3** – CSS variables, modern selectors, state-based styling
- **JavaScript (ES6+)** – Event handling, FormData API, UI state management

---

## ⚙ Architecture & Approach

### UI State Strategy

The application is built around **two primary UI states**:

1. **Rating State (Initial)**
   - Displays rating options and submit button
   - Validates user input before submission

2. **Thank-you State**
   - Displays selected rating
   - Shows confirmation message
   - Can be dismissed via a close button

State transitions are controlled **entirely through CSS classes**, not inline styles.

---

### JavaScript Strategy

- A single `submit` event handler manages form validation
- `FormData` is used to retrieve the selected rating cleanly
- CSS classes control visibility and layout changes
- Event delegation is used for rating option interactions

```js
const formData = new FormData(form);
const selectedOption = formData.get("ratingValue");
```
## ✅ Validation & Error Handling (Custom Enhancement)

- If the user submits the form **without selecting a rating**:
  - A custom error message is displayed

- When the user clicks a rating option again:
  - The error message is automatically removed

This behavior mirrors **real-world form UX patterns** and significantly improves usability by providing immediate, contextual feedback.

---

## ❌ Close Button (Custom Enhancement)

- Added to the thank-you state for better user control
- Allows the user to return to the initial rating state
- Designed with **future extensibility** in mind:
  - Resetting the form state
  - Reusing the component as a modal
  - Restarting the interaction without refreshing the page

---

## 🎨 CSS Structure & Styling Philosophy

CSS is organized with **scalability, clarity, and maintainability** in mind:

1. Modern CSS reset
2. CSS variables for colors, fonts, and spacing
3. Base typography and layout styles
4. Component styles (rating card, buttons, states)
5. State-based classes:
   - `.active`
   - `.in-active`
   - `.show`
6. Responsive media queries

### Notable Techniques

- `:has(input:checked)` for clean, declarative state styling
- Grid-based layout for predictable spacing
- No JavaScript-controlled styling
- Smooth hover and focus interactions

---

## ♿ Accessibility Considerations

- Semantic form structure (`<form>`, `<fieldset>`, radio inputs)
- Screen-reader-only utility class (`.sr-only`)
- Keyboard-accessible inputs
- Text-based error messaging (not icon-only)
- Focus states preserved for usability

---

## 📚 Learning Outcomes

### JavaScript & DOM

- Practical use of `FormData` for form handling
- Event delegation using `closest()`
- Cleaner state-driven logic using class toggling
- Avoiding unnecessary conditionals and DOM queries

### State-Driven UI Thinking

- Treated UI as a set of states, not pages
- Clear separation between logic (JavaScript) and presentation (CSS)
- Learned how small UX improvements greatly impact usability

### CSS & Layout

- Built a reusable design system using CSS variables
- Used modern selectors instead of JS-heavy solutions
- Managed visibility purely through CSS states
- Improved responsiveness without extra markup

### Engineering Mindset

- Started with a simple solution, then refined it
- Added non-required features intentionally
- Focused on maintainability and clarity
- Thought beyond just “passing the challenge”

---
## 🖥️ Screenshots

### 📱 Mobile — UI States (Side by Side)

| ⭐ Active / Rating State | ⚠️ Error State | 🙌 Thank You State |
|------------------------|---------------|-------------------|
| ![Rating state](design/rating-state.png) | ![Error state](design/error-state.png) | ![Thank you state](design/thanks-state.png) |

> These screenshots highlight the different UI states on mobile, focusing on  
> **state transitions, validation feedback, and user flow clarity**.

---

### 🖥️ Desktop View

![Desktop version](design/desktop-version.png)

---

## 🌐 Live Demo

[Click here to view live demo](https://interactive-rating-component-js-rho.vercel.app/)

---

## 👨‍💻 Author

**Hassan Ali**  
Frontend Mentor Profile:  
https://www.frontendmentor.io/profile/hassan-ali-byte

---

## 💬 Feedback

Feedback, suggestions, and code reviews are always welcome.  
If you have ideas around UX improvements, state management, or accessibility, feel free to share.

