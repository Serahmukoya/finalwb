/* ===== Contact Form Validation ===== */
document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");
  
    if (contactForm) {
      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
  
        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let message = document.getElementById("message").value.trim();
  
        if (name === "" || email === "" || message === "") {
          formMessage.style.color = "red";
          formMessage.textContent = "Please fill in all fields.";
          return;
        }
  
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          formMessage.style.color = "red";
          formMessage.textContent = "Please enter a valid email address.";
          return;
        }
  
        formMessage.style.color = "green";
        formMessage.textContent = "Thank you for contacting us! We’ll reply soon.";
        contactForm.reset();
      });
    }
  
    /* ===== Image Slider (Home Page) ===== */
    const slides = document.querySelectorAll(".slide");
    let currentSlide = 0;
  
    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.classList.remove("active");
        if (i === index) {
          slide.classList.add("active");
        }
      });
    }
  
    if (slides.length > 0) {
      showSlide(currentSlide);
      setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
      }, 4000); // change every 4s
    }
  
    /* ===== FAQ Accordion (Contact Page) ===== */
    const faqItems = document.querySelectorAll(".faq div");
  
    faqItems.forEach((item) => {
      item.addEventListener("click", () => {
        // collapse other items
        faqItems.forEach((faq) => {
          if (faq !== item) {
            faq.classList.remove("open");
          }
        });
  
        // toggle clicked one
        item.classList.toggle("open");
      });
    });
  });
   
  