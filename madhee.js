// Typing animation
const texts = ["Computer Science Engineer",  "Full Stack Developer"];
let i = 0, j = 0, isDeleting = false;

function type() {
  const typing = document.querySelector(".typing");
  const current = texts[i];
  typing.textContent = isDeleting ? current.substring(0, j--) : current.substring(0, j++);

  const speed = isDeleting ? 60 : 100;

  if (!isDeleting && j === current.length + 1) {
    isDeleting = true;
    setTimeout(type, 500);
  } else if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % texts.length;
    setTimeout(type, 300);
  } else {
    setTimeout(type, speed);
  }
}
type();

// Contact form alert
function sendMessage(e) {
  e.preventDefault();
  alert("✅ Thank you! Your message has been sent successfully.");
  document.querySelector('.contact-form').reset();
}
