// Highlight active nav link on scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// Simple form submission (demo only)
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you! Your message has been sent.");
  this.reset();
});

<script>
  // Array of your social media icons and links
  const socials = [
    { name: "snapchat", link: "https://www.snapchat.com/add/yourusername" },
    { name: "instagram", link: "https://www.instagram.com/yourusername" },
    { name: "facebook", link: "https://www.facebook.com/yourusername" },
    { name: "x-twitter", link: "https://twitter.com/yourusername" },
    { name: "linkedin", link: "https://www.linkedin.com/in/yourusername" },
  ];

  // Get the container
  const container = document.getElementById("social-icons");

  // Loop through and create icons
  socials.forEach((social) => {
    const a = document.createElement("a");
    a.href = social.link;
    a.target = "_blank";

    const icon = document.createElement("i");
    icon.className = `fa-brands fa-${social.name}`;
    icon.style.fontSize = "30px";
    icon.style.margin = "10px";
    icon.style.color = "#fff";
    icon.style.cursor = "pointer";

    // Hover effect
    icon.addEventListener("mouseover", () => (icon.style.color = "#fffc00"));
    icon.addEventListener("mouseout", () => (icon.style.color = "#fff"));

    a.appendChild(icon);
    container.appendChild(a);
  });
</script>

