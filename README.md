# Accordion (Responsive JavaScript Project)


![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)
![Responsive](https://img.shields.io/badge/Responsive-Yes-brightgreen?style=for-the-badge)
![Beginner Friendly](https://img.shields.io/badge/Beginner-Friendly-blue?style=for-the-badge)

A clean and interactive **Responsive Accordion** built using **HTML, CSS, and Vanilla JavaScript**.  
This project is created by **Sachin Singh (Full Stack Web Engineer)** and is specially designed for **beginners and students** to understand real-world accordion logic using core JavaScript concepts.

---

## 📌 Features

- 📱 Fully Responsive (Desktop & Mobile)
- Smooth open and close animation
- Only **one accordion opens at a time**
- Plus (+) and Minus (–) icon toggle
- Dynamic height handling using `scrollHeight`
- Prevents multiple accordions from staying open
- Clean and beginner-friendly code
- No external JavaScript libraries used

---

## 🛠️ Technologies Used

- **HTML5** – Structure  
- **CSS3** – Styling, transitions & layout  
- **JavaScript (Vanilla JS)** – Accordion logic & DOM manipulation  

---

## 📂 Project Structure
```
accordion/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## 🧠 How It Works (Concept)

- Each accordion item contains:
  - A clickable **header**
  - A hidden **content section**
- Initially:
  - Content height is set to `0`
  - `overflow: hidden` keeps it invisible
- On header click:
  - Accordion toggles its open state
  - `scrollHeight` calculates the real content height
  - JavaScript sets height dynamically for smooth animation
  - Icon switches from **plus** to **minus**
- A `close()` function ensures:
  - When one accordion opens, all others close automatically

---

## 🔑 Core JavaScript Concepts Used

- `querySelectorAll()` for selecting elements
- `forEach()` to attach click events
- `classList.toggle()` for open / close states
- `scrollHeight` for dynamic height animation
- DOM traversal and manipulation
- Handling multiple components with shared logic

---

## 📱 Responsive Design

- Works smoothly on desktop and mobile devices
- Layout adapts automatically to screen size
- No separate JavaScript required for mobile view

---

## ▶️ How to Run the Project

1. Clone the repository  
   ```bash
   git clone https://github.com/trsachinn/accordion-project.git
    ```
2. Open `index.html` in your browser  
3. Click on accordion headers to expand or collapse sections  
4. Resize the screen to test responsiveness  

---

## 🎯 Learning Outcomes

- Understanding real-world accordion UI logic  
- Using `scrollHeight` in JavaScript projects  
- Working with DOM elements and events  
- Writing clean and structured JavaScript  
- Managing UI state efficiently  
- Building interview-ready frontend components  

---

## 📚 Ideal For

- JavaScript beginners  
- Frontend development students  
- DOM manipulation practice  
- Responsive UI learning  
- Teaching accordion logic in classes  

---

## 🤝 Contributing

Feel free to fork this repository and improve the project by adding:

- Arrow rotation animations  
- Multiple open mode option  
- Keyboard accessibility  
- Better transitions and easing  
- Dark mode version  

---

## 👨‍💻 Author

**Sachin Singh**  
Full Stack Web Engineer  

- Passionate about teaching web development  
- Focused on strong JavaScript fundamentals  
- Creating real-world projects for students  

---

## 📄 License

This project is **open-source** and free to use for **learning and teaching purposes**.

---

### 👨‍🏫 Created for Students

Made with ❤️ by **Sachin Singh** to help students understand **real-world JavaScript accordion logic**.