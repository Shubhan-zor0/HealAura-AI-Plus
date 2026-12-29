"use strict";

window.addEventListener("DOMContentLoaded", () => {
  const $ = selector => document.querySelector(selector);
  const menu = $("#side-menu");
  const menuButton = $("#menu-button");
  const backdrop = $("#menu-backdrop");
  const panel = $("#tool-panel");
  const panelContent = $("#tool-content");
  const toast = $("#toast");
  const topicBrowser = $("#topic-browser");
  const topicSearch = $("#topic-search");
  const messages = $("#messages");
  const input = $("#question");
  const clearInput = $("#clear-input");

  function setMenu(open) {
    menu.classList.toggle("open", open);
    menu.setAttribute("aria-hidden", String(!open));
    menuButton.setAttribute("aria-expanded", String(open));
    backdrop.hidden = !open;
  }

  menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  $("#close-menu").addEventListener("click", () => setMenu(false));
  backdrop.addEventListener("click", () => setMenu(false));

  let toastTimer;
  function showToast(text) {
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function openTool(title, html) {
    panelContent.innerHTML = `<h2>${title}</h2>${html}`;
    panel.hidden = false;
    setMenu(false);
  }
  $("#close-tool").addEventListener("click", () => { panel.hidden = true; });

  function openLibrary() {
    topicBrowser.hidden = false;
    topicSearch.value = "";
    topicSearch.dispatchEvent(new Event("input"));
    topicSearch.focus();
  }

  function openUnits() {
    openTool("Medical unit converter", `
      <p>Use only for reference conversions. Follow prescribed units and clinician instructions.</p>
      <div class="tool-fields">
        <input id="unit-value" type="number" inputmode="decimal" value="37" aria-label="Value">
        <select id="unit-kind" aria-label="Conversion type">
          <option value="temp">°C → °F</option>
          <option value="weight">kg → lb</option>
          <option value="length">cm → in</option>
        </select>
      </div>
      <div id="unit-result" class="tool-result">98.6 °F</div>
    `);
    const value = $("#unit-value");
    const kind = $("#unit-kind");
    const result = $("#unit-result");
    function convert() {
      const n = Number(value.value);
      let text = "Enter a number";
      if (Number.isFinite(n)) {
        if (kind.value === "temp") text = `${((n * 9 / 5) + 32).toFixed(1)} °F`;
        if (kind.value === "weight") text = `${(n * 2.2046226218).toFixed(1)} lb`;
        if (kind.value === "length") text = `${(n / 2.54).toFixed(1)} in`;
      }
      result.textContent = text;
    }
    value.addEventListener("input", convert);
    kind.addEventListener("change", convert);
  }

  function openCheckIn() {
    openTool("Two-minute symptom check-in", `
      <p>This is not a diagnosis. It helps organise information before speaking with a clinician.</p>
      <div class="tool-fields">
        <select id="check-system" aria-label="Affected area">
          <option>General / whole body</option><option>Head or neck</option><option>Chest or breathing</option>
          <option>Stomach or digestion</option><option>Skin</option><option>Muscles or joints</option>
        </select>
        <select id="check-severity" aria-label="Severity">
          <option>Mild</option><option>Moderate</option><option>Severe or worsening</option>
        </select>
        <select id="check-duration" aria-label="Duration">
          <option>Just started</option><option>Today</option><option>Several days</option><option>More than a week</option>
        </select>
        <select id="check-emergency" aria-label="Emergency sign">
          <option>No emergency signs</option><option>Breathing difficulty</option><option>Seizure or collapse</option>
          <option>Chest pain</option><option>Throat or tongue swelling</option><option>Severe bleeding</option>
        </select>
      </div>
      <button id="check-submit" class="send-button" type="button" style="width:auto;margin-top:12px;padding:0 14px">Review safely</button>
      <div id="check-result" class="tool-result">Complete the four fields.</div>
    `);
    $("#check-submit").addEventListener("click", () => {
      const emergency = $("#check-emergency").value;
      const severity = $("#check-severity").value;
      const area = $("#check-system").value;
      const duration = $("#check-duration").value;
      const result = $("#check-result");
      if (emergency !== "No emergency signs") {
        result.textContent = "This may be an emergency: call UAE ambulance services at 998 now.";
        result.style.border = "1px solid #ff6b7a";
      } else if (severity === "Severe or worsening") {
        result.textContent = `Because symptoms are severe or worsening (${area}, ${duration}), seek prompt medical assessment.`;
      } else {
        result.textContent = `Note: ${severity.toLowerCase()} ${area.toLowerCase()} symptoms for ${duration.toLowerCase()}. Monitor changes and contact a healthcare professional if they persist or worry you.`;
      }
    });
  }

  function openMedicine() {
    openTool("Medicine Centre", `
      <p>General medicine safety information—not dosing or prescription advice.</p>
      <div class="tool-fields">
        <button class="topic-choice" type="button" data-medicine="pain">Pain relievers</button>
        <button class="topic-choice" type="button" data-medicine="allergy">Antihistamines</button>
        <button class="topic-choice" type="button" data-medicine="storage">Medicine storage</button>
        <button class="topic-choice" type="button" data-medicine="children">Children's medicines</button>
      </div>
      <div id="medicine-result" class="tool-result">Choose a topic.</div>
    `);
    const facts = {
      pain: "Read the label and use only as directed. Avoid duplicate medicines containing the same ingredient.",
      allergy: "Some allergy medicines cause drowsiness. Do not drive or operate machinery when affected.",
      storage: "Store medicines exactly as directed, away from heat and moisture and in original child-resistant packaging.",
      children: "Use only medicines labelled for the child's age or weight, and ask a pharmacist or clinician before use."
    };
    document.querySelectorAll("[data-medicine]").forEach(button => {
      button.addEventListener("click", () => {
        $("#medicine-result").textContent = facts[button.dataset.medicine];
      });
    });
  }

  document.querySelectorAll("[data-action]").forEach(button => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;
      if (action === "library") openLibrary();
      if (action === "units") openUnits();
      if (action === "check") openCheckIn();
      if (action === "medicine") openMedicine();
      if (action === "shortcuts") openTool("Keyboard shortcuts", "<p><strong>/</strong> — focus question box<br><strong>Esc</strong> — close menus and panels<br><strong>Enter</strong> — send</p>");
    });
  });
  $("#attachment-button").addEventListener("click", () => openTool("Quick tools", `
    <p>Choose a focused tool.</p>
    <div class="tool-fields">
      <button class="topic-choice" type="button" id="quick-units">Unit converter</button>
      <button class="topic-choice" type="button" id="quick-check">Symptom check-in</button>
    </div>
  `));
  panelContent.addEventListener("click", event => {
    if (event.target.id === "quick-units") openUnits();
    if (event.target.id === "quick-check") openCheckIn();
  });

  input.addEventListener("input", () => {
    clearInput.hidden = input.value.length === 0;
  });
  clearInput.addEventListener("click", () => {
    input.value = "";
    clearInput.hidden = true;
    input.focus();
  });
  $("#chat-form").addEventListener("submit", () => {
    messages.classList.add("active");
  });

  $("#theme-button").addEventListener("click", () => {
    document.body.classList.toggle("light-preview");
    showToast(document.body.classList.contains("light-preview") ? "Light preview enabled" : "Dark mode enabled");
  });

  $("#voice-button").addEventListener("click", () => {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      showToast("Voice input is not supported by this browser");
      return;
    }
    const recognition = new Recognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.onresult = event => {
      input.value = event.results[0][0].transcript;
      clearInput.hidden = false;
      input.focus();
    };
    recognition.onerror = () => showToast("Voice input could not start");
    recognition.start();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "/" && document.activeElement !== input) {
      event.preventDefault();
      input.focus();
    }
    if (event.key === "Escape") {
      setMenu(false);
      topicBrowser.hidden = true;
      panel.hidden = true;
    }
  });

  function updateClock() {
    const now = new Date();
    $("#clock").textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });
  }
  updateClock();
  window.setInterval(updateClock, 30000);

  const count = $("#topic-count");
  if (typeof library !== "undefined") count.textContent = `${library.length}+ topics`;
});
