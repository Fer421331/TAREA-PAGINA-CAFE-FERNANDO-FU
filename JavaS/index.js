// HEADER SHADOW
window.addEventListener("scroll",()=>{
  document.getElementById("header")
    .classList.toggle("scrolled",window.scrollY>40);
});

// MENU MOBILE
const btn=document.getElementById("menuBtn");
const nav=document.getElementById("navMenu");

btn.addEventListener("click",()=>{
  nav.classList.toggle("open");
});

// ANIMAR CARDS
const cards=document.querySelectorAll(".item");

const observer=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add("show");
    }
  });
},{threshold:.2});

cards.forEach(c=>observer.observe(c));

// FORMULARIO
const form=document.getElementById("contactForm");
const msg=document.getElementById("formMsg");

form.addEventListener("submit",e=>{
  e.preventDefault();

  const nombre=document.getElementById("nombre").value.trim();
  const correo=document.getElementById("correo").value.trim();
  const texto=document.getElementById("mensajeTxt").value.trim();

  if(!nombre||!correo||!texto){
    msg.textContent="⚠️ Complete todos los campos.";
    msg.style.color="yellow";
    return;
  }

  msg.textContent="✅ Gracias por contactarnos.";
  msg.style.color="lightgreen";

  form.reset();
});
