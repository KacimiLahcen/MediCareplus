    // slider js

let slides = document.querySelectorAll('.slide');
let current = 0;

function autoSlider() {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
}
setInterval(autoSlider, 2000);




// Search bar in the home page 

document.querySelector('#default-search');
addEventListener('input', filterList);

function filterList() {
    const searchInput = document.querySelector('#default-search');
    const filter = searchInput.value.toLowerCase();
    const listItems = document.querySelectorAll('.formation-card');

    listItems.forEach((item) => {
        let text = item.textContent;
        if(text.toLowerCase().includes(filter.toLowerCase())){
            item.style.display = '';
        }else {
            item.style.display = 'none';
        }
    });
}



                        // rendez-vous formulaire validation


  const form = document.querySelector("form");
  const nom = document.getElementById("nom");
  const email = document.getElementById("email");
  const date = document.getElementById("telephone");
  const medecin = document.getElementById("genre");

  
  function validateField(field, condition, message) {
    let error = field.nextElementSibling;
    if (!error || !error.classList.contains("error-message")) {
      error = document.createElement("small");
      error.classList.add("error-message");
      error.style.color = "red";
      field.parentNode.appendChild(error);
    }

    if (!condition) {
      error.textContent = message;
      field.style.borderColor = "red";
      return false;
    } else {
      error.textContent = "";
      field.style.borderColor = "#00BD7A";
      return true;
    }
  }

  // validation en temps réel
//   nom.addEventListener("input", () => {
//     validateField(nom, nom.value.trim() !== "", "Veuillez entrer votre nom complet");
//   });

//   email.addEventListener("input", () => {
//     const regex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
//     validateField(email, regex.test(email.value), "Adresse e-mail invalide");
//   });

//   date.addEventListener("change", () => {
//     validateField(date, date.value !== "", "Veuillez choisir une date");
//   });

//   medecin.addEventListener("change", () => {
//     validateField(medecin, medecin.value !== "", "Veuillez choisir un médecin");
//   });

  // validation while sending
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const isNomValid = validateField(nom, nom.value.trim() !== "", "Veuillez entrer votre nom complet");
    const isEmailValid = validateField(email, /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value), "Adresse e-mail invalide");
    const isDateValid = validateField(date, date.value !== "", "Veuillez choisir une date");
    const isMedecinValid = validateField(medecin, medecin.value !== "", "Veuillez choisir un médecin");

    if (!isNomValid || !isEmailValid || !isDateValid || !isMedecinValid){
      
      alert("Veuillez remplir tous les champs correctement ! ");
      return;
    }
    else if (isNomValid && isEmailValid && isDateValid && isMedecinValid)
    {
      alert("Votre rendez-vous a été programmé ✅");
      form.reset();
      [nom, email, date, medecin].forEach(f => f.style.borderColor = ""); // get back origin colors
    }
  });