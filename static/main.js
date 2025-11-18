document.addEventListener("DOMContentLoaded", () => {
  // ============================
  //   REFERENCIAS GENERALES
  // ============================

  // -------- CARTA 1 --------
  const btnCarta       = document.getElementById("btn-carta");
  const cartaOverlay1  = document.getElementById("carta-overlay");
  const cartaCerrar1   = document.getElementById("carta-cerrar");
  const btnContinuar1  = document.getElementById("btn-continuar");

  // -------- CARTA 2 --------
  const cartaOverlay2  = document.getElementById("carta-overlay-2");
  const cartaCerrar2   = document.getElementById("carta-cerrar-2");
  const btnRegresar2   = document.getElementById("btn-regresar-2");
  const btnContinuar2  = document.getElementById("btn-continuar-2");
  const heartAnim      = document.getElementById("heart-animation");
  const photoSection   = document.getElementById("photo-section");

  // -------- CARTA 3 --------
  const cartaOverlay3  = document.getElementById("carta-overlay-3");
  const cartaCerrar3   = document.getElementById("carta-cerrar-3");
  const btnRegresar3   = document.getElementById("btn-regresar-3");
  const btnContinuar3  = document.getElementById("btn-continuar-3");

  // -------- CARTA 4 --------
  const cartaOverlay4  = document.getElementById("carta-overlay-4");
  const cartaCerrar4   = document.getElementById("carta-cerrar-4");
  const btnRegresar4   = document.getElementById("btn-regresar-4");
  const btnContinuar4  = document.getElementById("btn-continuar-4");

  // -------- CARTA 5 --------
  const cartaOverlay5  = document.getElementById("carta-overlay-5");
  const cartaCerrar5   = document.getElementById("carta-cerrar-5");
  const btnRegresar5   = document.getElementById("btn-regresar-5");
  const btnContinuar5  = document.getElementById("btn-continuar-5");

  // -------- CARTA 6 --------
  const cartaOverlay6  = document.getElementById("carta-overlay-6");
  const cartaCerrar6   = document.getElementById("carta-cerrar-6");
  const btnRegresar6   = document.getElementById("btn-regresar-6");
  const btnContinuar6  = document.getElementById("btn-continuar-6");
  const photoSection6  = document.getElementById("photo-section-6");

  // -------- CARTA 7 --------
  const cartaOverlay7  = document.getElementById("carta-overlay-7");
  const cartaCerrar7   = document.getElementById("carta-cerrar-7");
  const btnRegresar7   = document.getElementById("btn-regresar-7");
  const btnContinuar7  = document.getElementById("btn-continuar-7");

  // -------- CARTA 8 (galería 6 fotos) --------
  const cartaOverlay8  = document.getElementById("carta-overlay-8");
  const cartaCerrar8   = document.getElementById("carta-cerrar-8");
  const btnRegresar8   = document.getElementById("btn-regresar-8");
  const btnContinuar8  = document.getElementById("btn-continuar-8");

  // -------- CARTA 9 (galería 9 fotos 3x3) --------
  const cartaOverlay9  = document.getElementById("carta-overlay-9");
  const cartaCerrar9   = document.getElementById("carta-cerrar-9");
  const btnRegresar9   = document.getElementById("btn-regresar-9");
  const btnContinuar9  = document.getElementById("btn-continuar-9");

  // -------- CARTA 10 (foto grande + textos + fotos) --------
  const cartaOverlay10 = document.getElementById("carta-overlay-10");
  const cartaCerrar10  = document.getElementById("carta-cerrar-10");
  const btnRegresar10  = document.getElementById("btn-regresar-10");
  const btnContinuar10 = document.getElementById("btn-continuar-10");

  // -------- CARTA 11 (final "Con mucho amor") --------
  const cartaOverlay11 = document.getElementById("carta-overlay-11");
  const cartaCerrar11  = document.getElementById("carta-cerrar-11");
  const btnRegresar11  = document.getElementById("btn-regresar-11"); // opcional


  // ============================
  //   FUNCIONES AUXILIARES
  // ============================

  // Cerrar carta al hacer click fuera del cuadro blanco
  function enableOverlayClickClose(overlay) {
    if (!overlay) return;
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) {
        overlay.classList.remove("activa");
      }
    });
  }

  // Cerrar con la "X"
  function enableCloseWithX(closeBtn, overlay) {
    if (!closeBtn || !overlay) return;
    closeBtn.addEventListener("click", () => {
      overlay.classList.remove("activa");
    });
  }

  // Navegar entre cartas
  function go(fromOverlay, toOverlay) {
    if (!fromOverlay || !toOverlay) return;
    fromOverlay.classList.remove("activa");
    toOverlay.classList.add("activa");
  }


  // ============================
  //   CARTA 1
  // ============================

  if (btnCarta && cartaOverlay1) {
    btnCarta.addEventListener("click", () => {
      cartaOverlay1.classList.add("activa");
    });
  }

  enableCloseWithX(cartaCerrar1, cartaOverlay1);
  enableOverlayClickClose(cartaOverlay1);

  // Carta 1 -> Carta 2
  if (btnContinuar1 && cartaOverlay1 && cartaOverlay2) {
    btnContinuar1.addEventListener("click", () => {
      go(cartaOverlay1, cartaOverlay2);
    });
  }


  // ============================
  //   CARTA 2
  // ============================

  enableCloseWithX(cartaCerrar2, cartaOverlay2);
  enableOverlayClickClose(cartaOverlay2);

  // Carta 2 -> Regresar a carta 1
  if (btnRegresar2 && cartaOverlay1 && cartaOverlay2) {
    btnRegresar2.addEventListener("click", () => {
      go(cartaOverlay2, cartaOverlay1);
    });
  }

  // Carta 2: 1er click -> corazón + foto, 2do click -> carta 3
  if (btnContinuar2 && heartAnim && photoSection) {
    btnContinuar2.addEventListener("click", () => {
      // Si la foto YA está visible, vamos a carta 3
      if (photoSection.classList.contains("visible")) {
        go(cartaOverlay2, cartaOverlay3);
        return;
      }

      // Si la foto aún no es visible, mostramos la animación
      btnContinuar2.disabled = true;

      heartAnim.classList.remove("activa");
      void heartAnim.offsetWidth; // reset animación
      heartAnim.classList.add("activa");

      const onAnimationEnd = () => {
        heartAnim.classList.remove("activa");
        photoSection.classList.add("visible");
        btnContinuar2.disabled = false;
        heartAnim.removeEventListener("animationend", onAnimationEnd);
      };

      heartAnim.addEventListener("animationend", onAnimationEnd);
    });
  }


  // ============================
  //   CARTA 3
  // ============================

  enableCloseWithX(cartaCerrar3, cartaOverlay3);
  enableOverlayClickClose(cartaOverlay3);

  // Carta 3 -> Regresar a carta 2
  if (btnRegresar3 && cartaOverlay2 && cartaOverlay3) {
    btnRegresar3.addEventListener("click", () => {
      go(cartaOverlay3, cartaOverlay2);
    });
  }

  // Carta 3 -> Carta 4
  if (btnContinuar3 && cartaOverlay3 && cartaOverlay4) {
    btnContinuar3.addEventListener("click", () => {
      go(cartaOverlay3, cartaOverlay4);
    });
  }


  // ============================
  //   CARTA 4
  // ============================

  enableCloseWithX(cartaCerrar4, cartaOverlay4);
  enableOverlayClickClose(cartaOverlay4);

  // Carta 4 -> Regresar a carta 3
  if (btnRegresar4 && cartaOverlay3 && cartaOverlay4) {
    btnRegresar4.addEventListener("click", () => {
      go(cartaOverlay4, cartaOverlay3);
    });
  }

  // Carta 4 -> Carta 5
  if (btnContinuar4 && cartaOverlay4 && cartaOverlay5) {
    btnContinuar4.addEventListener("click", () => {
      go(cartaOverlay4, cartaOverlay5);
    });
  }


  // ============================
  //   CARTA 5
  // ============================

  enableCloseWithX(cartaCerrar5, cartaOverlay5);
  enableOverlayClickClose(cartaOverlay5);

  // Carta 5 -> Regresar a carta 4
  if (btnRegresar5 && cartaOverlay4 && cartaOverlay5) {
    btnRegresar5.addEventListener("click", () => {
      go(cartaOverlay5, cartaOverlay4);
    });
  }

  // Carta 5 -> Carta 6
  if (btnContinuar5 && cartaOverlay5 && cartaOverlay6) {
    btnContinuar5.addEventListener("click", () => {
      go(cartaOverlay5, cartaOverlay6);
    });
  }


  // ============================
  //   CARTA 6 (doble click)
  // ============================

  enableCloseWithX(cartaCerrar6, cartaOverlay6);
  enableOverlayClickClose(cartaOverlay6);

  // Carta 6 -> Regresar a carta 5
  if (btnRegresar6 && cartaOverlay5 && cartaOverlay6) {
    btnRegresar6.addEventListener("click", () => {
      go(cartaOverlay6, cartaOverlay5);
    });
  }

  // Carta 6: 1er click -> muestra foto, 2do click -> carta 7
  if (btnContinuar6 && photoSection6) {
    btnContinuar6.addEventListener("click", () => {
      // Si la foto YA está visible, vamos a carta 7
      if (photoSection6.classList.contains("visible")) {
        go(cartaOverlay6, cartaOverlay7);
        return;
      }

      // Primera vez: mostrar foto + texto
      photoSection6.classList.add("visible");
      // opcional: hacer scroll suave hacia la foto
      photoSection6.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }


  // ============================
  //   CARTA 7 (video vertical)
  // ============================

  enableCloseWithX(cartaCerrar7, cartaOverlay7);
  enableOverlayClickClose(cartaOverlay7);

  // Carta 7 -> Regresar a carta 6
  if (btnRegresar7 && cartaOverlay6 && cartaOverlay7) {
    btnRegresar7.addEventListener("click", () => {
      go(cartaOverlay7, cartaOverlay6);
    });
  }

  // Carta 7 -> Carta 8 (galería de 6 fotos)
  if (btnContinuar7 && cartaOverlay7 && cartaOverlay8) {
    btnContinuar7.addEventListener("click", () => {
      go(cartaOverlay7, cartaOverlay8);
    });
  }


  // ============================
  //   CARTA 8 (galería 6 fotos)
  // ============================

  enableCloseWithX(cartaCerrar8, cartaOverlay8);
  enableOverlayClickClose(cartaOverlay8);

  // Carta 8 -> Regresar a carta 7
  if (btnRegresar8 && cartaOverlay7 && cartaOverlay8) {
    btnRegresar8.addEventListener("click", () => {
      go(cartaOverlay8, cartaOverlay7);
    });
  }

  // Carta 8 -> Carta 9 (galería 9 fotos)
  if (btnContinuar8 && cartaOverlay8 && cartaOverlay9) {
    btnContinuar8.addEventListener("click", () => {
      go(cartaOverlay8, cartaOverlay9);
    });
  }


  // ============================
  //   CARTA 9 (galería 9 fotos 3x3)
  // ============================

  enableCloseWithX(cartaCerrar9, cartaOverlay9);
  enableOverlayClickClose(cartaOverlay9);

  // Carta 9 -> Regresar a carta 8
  if (btnRegresar9 && cartaOverlay8 && cartaOverlay9) {
    btnRegresar9.addEventListener("click", () => {
      go(cartaOverlay9, cartaOverlay8);
    });
  }

  // Carta 9 -> Carta 10
  if (btnContinuar9 && cartaOverlay9 && cartaOverlay10) {
    btnContinuar9.addEventListener("click", () => {
      go(cartaOverlay9, cartaOverlay10);
    });
  }


  // ============================
  //   CARTA 10 (foto grande + textos + fotos)
  // ============================

  enableCloseWithX(cartaCerrar10, cartaOverlay10);
  enableOverlayClickClose(cartaOverlay10);

  // Carta 10 -> Regresar a carta 9
  if (btnRegresar10 && cartaOverlay9 && cartaOverlay10) {
    btnRegresar10.addEventListener("click", () => {
      go(cartaOverlay10, cartaOverlay9);
    });
  }

  // Carta 10 -> Carta 11 (final)
  if (btnContinuar10 && cartaOverlay10 && cartaOverlay11) {
    btnContinuar10.addEventListener("click", () => {
      go(cartaOverlay10, cartaOverlay11);
    });
  }


  // ============================
  //   CARTA 11 (final)
  // ============================

  enableCloseWithX(cartaCerrar11, cartaOverlay11);
  enableOverlayClickClose(cartaOverlay11);

  // Opcional: Regresar de carta 11 a carta 10
  if (btnRegresar11 && cartaOverlay10 && cartaOverlay11) {
    btnRegresar11.addEventListener("click", () => {
      go(cartaOverlay11, cartaOverlay10);
    });
  }


  // ============================
  //   VISOR DE IMÁGENES (lightbox)
  //   (Funciona para TODAS las galerías
  //    que usen .galeria-item img)
  // ============================

  const galeriaImgs     = document.querySelectorAll(".galeria-item img");
  const imgLightbox     = document.getElementById("img-lightbox");
  const imgLightboxImg  = document.getElementById("img-lightbox-img");
  const imgLightboxCerrar = document.getElementById("img-lightbox-cerrar");

  // Abrir lightbox al hacer click en cualquier imagen de galería
  if (galeriaImgs && imgLightbox && imgLightboxImg) {
    galeriaImgs.forEach((thumb) => {
      thumb.style.cursor = "zoom-in";

      thumb.addEventListener("click", () => {
        imgLightboxImg.src = thumb.src;
        imgLightbox.classList.add("activa");
      });
    });
  }

  // Cerrar con la X del lightbox
  if (imgLightboxCerrar && imgLightbox) {
    imgLightboxCerrar.addEventListener("click", () => {
      imgLightbox.classList.remove("activa");
    });
  }

  // Cerrar haciendo click fuera de la imagen
  if (imgLightbox) {
    imgLightbox.addEventListener("click", (event) => {
      if (event.target === imgLightbox) {
        imgLightbox.classList.remove("activa");
      }
    });
  }
});

    