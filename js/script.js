
// SELECCIONAR ELEMENTOS DEL MENU
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// ABRIR Y CERRAR EL MENU
menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú" : "Abrir menú"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// CERRAR EL MENU AL SELECCIONAR UNA SECCION
document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");
        menuToggle.textContent = "☰";

    });

});


// INFORMACIÓN DE LOS PLATILLOS

const dishes = [
    {
        name: "Burrata mediterránea",
        description: "Burrata fresca, tomates cherry, albahaca y aceite de oliva.",
        price: 185,
        image: "assets/images/burrata.jpg"
    },
    {
        name: "Risotto de hongos",
        description: "Arroz cremoso, hongos silvestres y parmesano.",
        price: 220,
        image: "assets/images/risotto.jpg"
    },
    {
        name: "Salmón a las hierbas",
        description: "Salmón a la plancha con vegetales y hierbas frescas.",
        price: 285,
        image: "assets/images/salmon.jpg"
    },
    {
        name: "Pasta al pesto",
        description: "Pasta artesanal con pesto de albahaca y parmesano.",
        price: 195,
        image: "assets/images/pasta.jpg"
    }
];

// SELECCIONAR EL CONTENEDOR

const menuGrid = document.querySelector("#menu-grid");

// GENERAR LAS TARJETAS

dishes.forEach(dish => {

    const card = document.createElement("article");

    card.classList.add("dish-card");

    card.innerHTML = `
        <img
            src="${dish.image}"
            alt="${dish.name}"
            class="dish-image"
            loading="lazy"
        >

        <div class="dish-info">

            <div class="dish-heading">
                <h3>${dish.name}</h3>
                <span class="dish-price">$${dish.price}</span>
            </div>

            <p>${dish.description}</p>

        </div>
    `;

    menuGrid.appendChild(card);

});


// FORMULARIO DE CONTACTO

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

// NUMERO DE DEMOSTRACION CASA OLIVA
// ** Nota: Cambiar el número de WhatsApp a uno real para producción. **
const whatsappNumber = "528100000000";

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // OBTENER LOS VALORES DEL FORMULARIO
    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();

    // PREPARAR EL MENSAJE PARA WHATSAPP
    const whatsappMessage = `
Hola, soy ${name}.

Mi correo es: ${email}.

Mensaje:
${message}

Me gustaría contactar con Casa Oliva.
    `;

    // CODIFICAR EL MENSAJE PARA URL
    const encodedMessage = encodeURIComponent(whatsappMessage);

    // CONSTRUIR EL ENLACE DE WHATSAPP
    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // MOSTRAR CONFIRMACIÓN
    formStatus.textContent =
        "Abriendo WhatsApp para continuar con tu mensaje...";

    // ABRIR WHATSAPP
    window.open(whatsappURL, "_blank", "noopener,noreferrer");

});
