Got it 👍 You want a simple student portfolio website code that you can copy into CodePen (HTML, CSS, JavaScript panels). Here’s a neat example for you:

---

HTML (put this in the HTML panel)

<!DOCTYPE html>

<html lang="en">

<head>

  <meta charset="UTF-8">

  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>Student Portfolio</title>

</head>

<body>

  <!-- Header -->

  <header>

    <h1>Hi, I'm [Your Name]</h1>

    <p>Aspiring Web Developer | Student</p>

    <nav>

      <a href="#about">About</a>

      <a href="#projects">Projects</a>

      <a href="#contact">Contact</a>

    </nav>

  </header>

  <!-- About Section -->

  <section id="about">

    <h2>About Me</h2>

    <p>Hello! I'm a student passionate about coding, design, and building creative projects. I love learning new technologies and solving real-world problems.</p>

  </section>

  <!-- Projects Section -->

  <section id="projects">

    <h2>My Projects</h2>

    <div class="project">

      <h3>Portfolio Website</h3>

      <p>A personal website showcasing my skills and work.</p>

    </div>

    <div class="project">

      <h3>Calculator App</h3>

      <p>A simple calculator built using HTML, CSS, and JavaScript.</p>

    </div>

  </section>

  <!-- Contact Section -->

  <section id="contact">

    <h2>Contact Me</h2>

    <form id="contactForm">

      <input type="text" placeholder="Your Name" required>

      <input type="email" placeholder="Your Email" required>

      <textarea placeholder="Your Message" required></textarea>

      <button type="submit">Send</button>

    </form>

  </section>

  <footer>

    <p>© 2025 [Your Name]. All Rights Reserved.</p>

  </footer>

</body>

</html>

---

CSS (put this in the CSS panel)

* {

  margin: 0;

  padding: 0;

  box-sizing: border-box;

  font-family: "Poppins", sans-serif;

}

body {

  line-height: 1.6;

  background: #f9f9f9;

  color: #333;

}

header {

  background: #4CAF50;

  color: white;

  text-align: center;

  padding: 2rem;

}

header h1 {

  margin-bottom: 0.5rem;

}

nav a {

  margin: 0 1rem;

  color: white;

  text-decoration: none;

  font-weight: bold;

}

nav a:hover {

  text-decoration: underline;

}

section {

  padding: 2rem;

  max-width: 900px;

  margin: auto;

}

h2 {

  margin-bottom: 1rem;

  color: #4CAF50;

}

.project {

  background: white;

  padding: 1rem;

  margin: 1rem 0;

  border-radius: 8px;

  box-shadow: 0 2px 5px rgba(0,0,0,0.1);

}

form input, form textarea, form button {

  width: 100%;

  margin: 0.5rem 0;

  padding: 0.8rem;

  border: 1px solid #ccc;

  border-radius: 5px;

}

form button {

  background: #4CAF50;

  color: white;

  border: none;

  cursor: pointer;

}

form button:hover {

  background: #45a049;

}

footer {

  text-align: center;

  padding: 1rem;

  background: #333;

  color: white;

  margin-top: 2rem;

}

---

JavaScript (put this in the JS panel)

// Simple form submission alert

document.getElementById("contactForm").addEventListener("submit", function(e) {

  e.preventDefault();

  alert("Thank you! Your message has been sent.");

});

---

✨ This portfolio includes:

A header with navigation

An About Me section

A Projects section

A Contact form with JS alert

A footer

---

Do you want me to make this more advanced with animations and profile photo, or keep it simple and minimal for a beginner?