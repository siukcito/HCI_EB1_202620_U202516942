document.addEventListener("DOMContentLoaded", () => {
  /* ========================================================================
     1. PRINCIPIO HCI: REVELACIÓN PROGRESIVA (Aplicado en los 3 segmentos)
     ======================================================================== */
  const toggleButtons = document.querySelectorAll(".btn-toggle-detail");

  toggleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("aria-controls");
      const panel = document.getElementById(targetId);
      const isExpanded = btn.getAttribute("aria-expanded") === "true";

      btn.setAttribute("aria-expanded", String(!isExpanded));
      if (panel) {
        panel.hidden = isExpanded;
      }
      btn.textContent = btn.textContent.replace(
        isExpanded ? "▴" : "▾",
        isExpanded ? "▾" : "▴"
      );
    });
  });

  /* ========================================================================
     2. SEGMENTO 1: CLASIFICACIÓN MÚLTIPLE Y CONFIRMACIÓN DE REMITENTE IA
     ======================================================================== */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const depositItems = document.querySelectorAll(".deposit-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.dataset.filter;
      depositItems.forEach((item) => {
        if (category === "todos" || item.dataset.category === category) {
          item.style.display = "block";
        } else {
          item.style.display = "none";
        }
      });
    });
  });

  const btnConfirmOrigin = document.getElementById("btnConfirmOrigin");
  if (btnConfirmOrigin) {
    btnConfirmOrigin.addEventListener("click", () => {
      const alertBox = btnConfirmOrigin.closest(".alert-amber");
      alertBox.innerHTML =
        "<strong>✔ Remitente etiquetado por IA:</strong> El depósito de <b>S/ 350.00</b> quedó guardado como <em>Diseño Logo - Valeria M.</em>";
      alertBox.style.backgroundColor = "#DCFCE7";
      alertBox.style.borderLeftColor = "#15803D";
      alertBox.style.color = "#14532D";
    });
  }

  /* ========================================================================
     3. SEGMENTO 2: DISEÑO INCLUSIVO (TAMAÑO DE TEXTO, VOZ Y ASISTENTE)
     ======================================================================== */
  const btnIncreaseText = document.getElementById("btnIncreaseText");
  if (btnIncreaseText) {
    btnIncreaseText.addEventListener("click", () => {
      document.body.classList.toggle("large-text");
      const active = document.body.classList.contains("large-text");
      btnIncreaseText.textContent = active
        ? "Restaurar tamaño normal (A-)"
        : "Aumentar tamaño de letra (A+)";
    });
  }

  const qaButtons = document.querySelectorAll(".btn-chip");
  const aiPlainAnswer = document.getElementById("aiPlainAnswer");

  qaButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (aiPlainAnswer) {
        aiPlainAnswer.textContent = btn.dataset.answer;
      }
    });
  });

  const btnReadSummary = document.getElementById("btnReadSummary");
  if (btnReadSummary) {
    btnReadSummary.addEventListener("click", () => {
      const text =
        "Resumen de Conecta Pay: Ayer viernes 11 de diciembre pagaste 85 soles de luz. El miércoles 9 de diciembre recibiste 1,505 soles.";
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "es-ES";
        window.speechSynthesis.speak(utterance);
      } else {
        alert(text);
      }
    });
  }

  /* ========================================================================
     4. SEGMENTO 3: COMANDOS DE VOZ Y SEGURIDAD BIOMÉTRICA IA
     ======================================================================== */
  const btnMicTrigger = document.getElementById("btnMicTrigger");
  const micLabel = document.getElementById("micLabel");
  const voiceFeedbackPanel = document.getElementById("voiceFeedbackPanel");
  const transcriptText = document.getElementById("transcriptText");
  const voiceSecurityAlert = document.getElementById("voiceSecurityAlert");
  const presetCmdButtons = document.querySelectorAll("[data-cmd]");

  function processVoiceCommand(commandText) {
    if (!voiceFeedbackPanel || !transcriptText) return;
    voiceFeedbackPanel.hidden = false;
    transcriptText.textContent = `"${commandText}"`;

    // Detección IA de riesgo por monto alto o cuenta desconocida
    const isHighRisk =
      commandText.includes("1,200") || commandText.toLowerCase().includes("desconocida");

    if (voiceSecurityAlert) {
      if (isHighRisk) {
        voiceSecurityAlert.innerHTML =
          "<strong>⚠️ Alerta Alta de Seguridad IA (10% Ámbar):</strong> Monto elevado hacia destinatario nuevo. Se requiere confirmación manual obligatoria para proteger tus datos.";
      } else {
        voiceSecurityAlert.innerHTML =
          "<strong>Validación de Seguridad (10% Ámbar):</strong> Destinatario frecuente verificado. Confirma para ejecutar el pago cifrado.";
      }
    }
  }

  if (btnMicTrigger) {
    btnMicTrigger.addEventListener("click", () => {
      const isListening = btnMicTrigger.classList.toggle("listening");
      btnMicTrigger.setAttribute("aria-pressed", String(isListening));
      micLabel.textContent = isListening
        ? "Escuchando huella vocal..."
        : "Presionar para hablar";

      if (isListening) {
        setTimeout(() => {
          btnMicTrigger.classList.remove("listening");
          btnMicTrigger.setAttribute("aria-pressed", "false");
          micLabel.textContent = "Presionar para hablar";
          processVoiceCommand("Pagar 45 soles a Internet Fibra");
        }, 1200);
      }
    });
  }

  presetCmdButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      processVoiceCommand(btn.dataset.cmd);
    });
  });

  const btnAuthorizePay = document.getElementById("btnAuthorizePay");
  const btnCancelPay = document.getElementById("btnCancelPay");

  if (btnAuthorizePay) {
    btnAuthorizePay.addEventListener("click", () => {
      voiceSecurityAlert.innerHTML =
        "<strong>✔ Operación Cifrada Completada:</strong> Pago autorizado con huella vocal. Datos personales protegidos.";
      voiceSecurityAlert.style.backgroundColor = "#DCFCE7";
      voiceSecurityAlert.style.borderLeftColor = "#15803D";
      voiceSecurityAlert.style.color = "#14532D";
    });
  }

  if (btnCancelPay) {
    btnCancelPay.addEventListener("click", () => {
      voiceFeedbackPanel.hidden = true;
    });
  }
});