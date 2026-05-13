document.addEventListener("DOMContentLoaded", function () {
  const MODELOS = {
    "gpt-4o":        { nome: "GPT-4o",            input: 2.50,  output: 10.00 },
    "gpt-4o-mini":   { nome: "GPT-4o mini",       input: 0.15,  output: 0.60 },
    "claude-opus":   { nome: "Claude Opus 4",     input: 15.00, output: 75.00 },
    "claude-sonnet": { nome: "Claude Sonnet 4",   input: 3.00,  output: 15.00 },
    "claude-haiku":  { nome: "Claude Haiku 4.5",  input: 1.00,  output: 5.00 },
    "gemini-pro":    { nome: "Gemini 1.5 Pro",    input: 1.25,  output: 5.00 },
    "gemini-flash":  { nome: "Gemini 1.5 Flash",  input: 0.075, output: 0.30 },
    "deepseek":      { nome: "DeepSeek V3",       input: 0.27,  output: 1.10 },
    "llama-405b":    { nome: "Llama 3.1 405B",    input: 5.00,  output: 5.00 },
  };

  const USD_BRL = 5.80;

  function calcular(modelo, tokensIn, tokensOut, reqDia) {
    const custoReq =
      (tokensIn / 1_000_000) * modelo.input +
      (tokensOut / 1_000_000) * modelo.output;
    const custoDia = custoReq * reqDia;
    return {
      porReq: custoReq,
      diario: custoDia,
      mensal: custoDia * 30,
      anual: custoDia * 365,
    };
  }

  function fmt(v) {
    return v < 0.01
      ? `$${v.toFixed(6)}`
      : `$${v.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`;
  }

  function fmtBRL(v) {
    return `R$ ${(v * USD_BRL).toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }

  function atualizar() {
    const sel = document.getElementById("modelo").value;
    const tIn = +document.getElementById("tokensIn").value || 0;
    const tOut = +document.getElementById("tokensOut").value || 0;
    const req = +document.getElementById("reqDia").value || 0;

    const r = calcular(MODELOS[sel], tIn, tOut, req);

    document.getElementById("custoReq").textContent = fmt(r.porReq);
    document.getElementById("custoDia").textContent = fmt(r.diario);
    document.getElementById("custoMes").textContent = fmt(r.mensal);
    document.getElementById("custoAno").textContent = fmt(r.anual);

    document.getElementById("reqBRL").textContent = fmtBRL(r.porReq);
    document.getElementById("diaBRL").textContent = fmtBRL(r.diario);
    document.getElementById("mesBRL").textContent = fmtBRL(r.mensal);
    document.getElementById("anoBRL").textContent = fmtBRL(r.anual);

    // Gráfico comparativo (custo mensal)
    const custosTodos = Object.entries(MODELOS).map(([key, m]) => ({
      key,
      nome: m.nome,
      custo: calcular(m, tIn, tOut, req).mensal,
    }));
    const maxCusto = Math.max(...custosTodos.map((c) => c.custo));

    const grafico = document.getElementById("grafico");
    grafico.innerHTML = custosTodos
      .map(
        (c) => `
          <div class="bar-row ${c.key === sel ? "active" : ""}">
            <span class="bar-label">${c.nome}</span>
            <div class="bar-track">
              <div class="bar-fill" style="width: ${
                (c.custo / maxCusto) * 100 || 0
              }%"></div>
            </div>
            <span class="bar-value">${fmt(c.custo)}</span>
          </div>
        `
      )
      .join("");
  }

  ["modelo", "tokensIn", "tokensOut", "reqDia"].forEach((id) => {
    document.getElementById(id).addEventListener("input", atualizar);
  });

  atualizar();
});
