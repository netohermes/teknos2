document.addEventListener("DOMContentLoaded", function () {
  const DADOS = {
    ia: {
      label: "Portal · Inteligência Artificial",
      title: "Seis territórios do raciocínio sintético",
      cats: [
        {
          id: "llm", num: "01", nome: "Modelos de linguagem",
          desc: "Modelos generalistas que entendem e geram texto em escala. A camada base sobre a qual tudo o mais foi construído nos últimos 24 meses.",
          itens: ["GPT-4o", "Claude Opus 4", "Gemini 1.5 Pro", "Llama 3.1", "Mistral Large", "DeepSeek V3"],
        },
        {
          id: "imagem", num: "02", nome: "Geração de imagem",
          desc: "Modelos text-to-image que produzem composições fotorrealistas a partir de prompts curtos — e às vezes longos demais.",
          itens: ["DALL·E 3", "Midjourney v6", "Stable Diffusion 3", "Flux.1", "Imagen 3", "Adobe Firefly"],
        },
        {
          id: "video", num: "03", nome: "Geração de vídeo",
          desc: "A nova fronteira: modelos que produzem vídeos de até um minuto com consistência temporal e física razoável.",
          itens: ["Sora", "Veo 2", "Runway Gen-3", "Pika 1.5", "Kling AI", "Luma Dream Machine"],
        },
        {
          id: "code", num: "04", nome: "Assistentes de código",
          desc: "Os companheiros de programação que viraram colaboradores: escrevem, revisam e refatoram em múltiplas linguagens.",
          itens: ["GitHub Copilot", "Cursor", "Claude Code", "Windsurf", "Cline", "Aider"],
        },
        {
          id: "audio", num: "05", nome: "Áudio & voz",
          desc: "Síntese de voz hiper-realista, transcrição em tempo real e a geração de música por modelos generativos.",
          itens: ["ElevenLabs", "Whisper", "Suno", "Udio", "OpenAI Voice", "Resemble AI"],
        },
        {
          id: "agentes", num: "06", nome: "Agentes autônomos",
          desc: "Sistemas que decidem o próximo passo. A palavra mais esvaziada do ano — e a mais transformadora se feita direito.",
          itens: ["AutoGPT", "Cognition Devin", "LangGraph", "CrewAI", "AutoGen", "Replit Agent"],
        },
      ],
    },
    obj: {
      label: "Portal · Dispositivos Físicos",
      title: "Seis vitrines da matéria conectada",
      cats: [
        {
          id: "phones", num: "01", nome: "Smartphones",
          desc: "Os flagships de 2026: chips dedicados a IA local, câmeras computacionais e telas mais brilhantes do que nunca.",
          itens: ["iPhone 16 Pro", "Galaxy S25 Ultra", "Pixel 9 Pro", "Xiaomi 15 Ultra", "OnePlus 13", "Nothing Phone 3"],
        },
        {
          id: "laptops", num: "02", nome: "Laptops",
          desc: "ARM, x86 e o nicho crescente de máquinas pensadas para rodar modelos grandes localmente.",
          itens: ["MacBook Pro M4", "Dell XPS 16", "ThinkPad X1 Carbon", "ASUS ROG", "Framework 16", "Surface Laptop Studio"],
        },
        {
          id: "wearables", num: "03", nome: "Wearables",
          desc: "Relógios e anéis que viraram plataformas de saúde — ECG, SpO₂, sono, estresse, glicose chegando.",
          itens: ["Apple Watch Ultra 2", "Galaxy Watch 7", "Garmin Fenix 8", "WHOOP 4.0", "Oura Ring 4", "Pixel Watch 3"],
        },
        {
          id: "arvr", num: "04", nome: "AR / VR",
          desc: "Pancake lenses, eye-tracking e passthrough colorido. A próxima geração de headsets quer ser óculos.",
          itens: ["Apple Vision Pro", "Meta Quest 4", "Pico 5", "HTC Vive XR Elite", "Magic Leap 2", "Rokid AR Studio"],
        },
        {
          id: "iot", num: "05", nome: "IoT &amp; smart home",
          desc: "Hubs, sensores e assistentes domésticos finalmente conversando via padrão Matter.",
          itens: ["Google Nest Hub", "Amazon Echo Show 10", "Apple HomePod", "Aqara M3", "Philips Hue Bridge", "Matter Hub"],
        },
        {
          id: "robotica", num: "06", nome: "Robótica humanoide",
          desc: "Humanoides em pilotos industriais e domésticos. A categoria que mais cresceu em capital aplicado em 2026.",
          itens: ["Boston Dynamics Atlas", "Tesla Optimus Gen 2", "Figure 02", "Unitree G1", "1X Neo", "Sanctuary AI Phoenix"],
        },
      ],
    },
  };

  const detail = document.getElementById("detail");
  const detailGrid = document.getElementById("detailGrid");
  const detailKicker = document.getElementById("detailKicker");
  const detailTitle = document.getElementById("detailTitle");
  const detailClose = document.getElementById("detailClose");

  let activePortal = null;

  function openPortal(key) {
    activePortal = key;
    const data = DADOS[key];
    detailKicker.textContent = data.label;
    detailTitle.textContent = data.title;

    detailGrid.innerHTML = data.cats
      .map(
        (c) => `
          <article class="cat-card" data-id="${c.id}">
            <div class="cat-card__head">
              <span class="cat-card__name">${c.nome}</span>
              <span class="cat-card__count">N° ${c.num}</span>
            </div>
            <p class="cat-card__desc">${c.desc}</p>
            <ul class="cat-card__items">
              ${c.itens.map((it) => `<li>${it}</li>`).join("")}
            </ul>
          </article>
        `
      )
      .join("");

    detail.classList.add("is-active");

    // Scroll to detail smoothly
    setTimeout(() => {
      detail.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }

  function closePortal() {
    detail.classList.remove("is-active");
    activePortal = null;
    document
      .querySelector(".portals__intro")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  document.querySelectorAll(".portal").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.portal;
      openPortal(key);
    });
  });

  detailClose.addEventListener("click", closePortal);
});
