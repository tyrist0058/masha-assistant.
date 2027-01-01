
(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);

  const chat = $(".chat");
  const status = $("#status");
  const startBtn = $("#micBtn");
  const modelsBtn = $("#modelsBtn");
  const settingsBtn = $("#settingsBtn");
  const modelsDialog = $("#modelsDialog");
  const settingsDialog = $("#settingsDialog");

  if (!chat || !startBtn || !modelsBtn || !settingsBtn) {
    console.error("Маша: не найдены необходимые элементы index.html.");
    return;
  }

  let composer = null;

  function addBubble(message, kind = "assistant") {
    const bubble = document.createElement("div");
    bubble.className =
      kind === "user" ? "bubble user-bubble" : "bubble";
    bubble.textContent = message;
    chat.appendChild(bubble);
    chat.scrollTop = chat.scrollHeight;
  }

  function openChat() {
    if (composer) {
      composer.querySelector("input")?.focus();
      return;
    }

    status.textContent = "Чат открыт · ИИ ещё не подключён";

    composer = document.createElement("form");
    composer.className = "chat-composer";
    composer.style.cssText =
      "display:flex;gap:8px;margin-top:12px;width:100%;";

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Напиши Маше сообщение…";
    input.setAttribute("aria-label", "Сообщение Маше");
    input.autocomplete = "off";
    input.style.cssText =
      "min-width:0;flex:1;padding:13px;border-radius:14px;border:1px solid #77698e;background:#211b2e;color:#fff;font:inherit;";

    const send = document.createElement("button");
    send.type = "submit";
    send.textContent = "Отправить";
    send.style.cssText =
      "padding:12px 14px;border:0;border-radius:14px;background:#a78bfa;color:#171321;font:inherit;font-weight:600;";

    composer.append(input, send);
    chat.appendChild(composer);

   composer.addEventListener("submit", async (event) => {
  event.preventDefault();

  const message = input.value.trim();
  if (!message) return;

  addBubble(message, "user");
  input.value = "";
  send.disabled = true;

  try {
    if (!window.MashaAI || typeof window.MashaAI.ask !== "function") {
      throw new Error("Модуль ИИ не найден");
    }

    status.textContent = "Маша думает...";
    const answer = await window.MashaAI.ask(message);

    addBubble(answer);
    status.textContent = "Маша готова к общению";
  } catch (error) {
    addBubble("Не удалось получить ответ. Проверь подключение.");
    status.textContent = "Ошибка подключения";
    console.error(error);
  } finally {
    send.disabled = false;
  }
});

    input.focus();
    chat.scrollTop = chat.scrollHeight;
  }

  function openDialog(dialog) {
    if (!dialog) return;

    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  startBtn.addEventListener("click", openChat);

  modelsBtn.addEventListener("click", () => {
    openDialog(modelsDialog);
  });

  settingsBtn.addEventListener("click", () => {
    openDialog(settingsDialog);
  });

  document.addEventListener("click", (event) => {
    const closeButton = event.target.closest("[data-close]");
    if (!closeButton) return;

    const dialog = document.getElementById(
      closeButton.dataset.close
    );

    if (!dialog) return;

    if (typeof dialog.close === "function") {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
    }
  });

  [modelsDialog, settingsDialog].forEach((dialog) => {
    if (!dialog) return;

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  });
})();
