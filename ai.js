
let enginePromise = null;

const history = [
  {
    role: "system",
    content: "Ты Маша — русскоязычный ИИ-ассистент. Отвечай понятно, дружелюбно и точно."
  }
];

window.MashaAI = {
  provider: "webllm",

  async ask(message) {
    if (!enginePromise) {
      enginePromise = (async () => {
        const webllm = await import(
          "https://esm.run/@mlc-ai/web-llm"
        );

        const model = webllm.prebuiltAppConfig.model_list.find(
          item =>
            item.model_id.includes("Qwen3-0.6B") &&
            item.model_id.includes("q4f16_1")
        );

        if (!model) {
          throw new Error("Модель Qwen3-0.6B не найдена");
        }

        return await webllm.CreateMLCEngine(
          model.model_id,
          {
            initProgressCallback: (progress) => {
              const status = document.querySelector("#status");

              if (status) {
                status.textContent = progress.text;
              }

              console.log("Загрузка модели:", progress);
            }
          }
        );
      })();
    }

    const engine = await enginePromise;

    history.push({
      role: "user",
      content: message
    });

    const result = await engine.chat.completions.create({
      messages: history
    });

    const answer = result.choices[0].message.content;

    history.push({
      role: "assistant",
      content: answer
    });

    return answer;
  }
};
