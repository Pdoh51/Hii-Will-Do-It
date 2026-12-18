// Envia uma mensagem para o Discord pela função da Vercel (/api/discord).
// Uso: enviarDiscord("texto que você quiser");
const DISCORD_ENDPOINT = "/api/discord";
const DISCORD_ENVIAR_NO_TESTE = true; // true = envia mesmo com TESTE.ativo; false = só mostra no console

function enviarDiscord(mensagem) {
    if (!DISCORD_ENVIAR_NO_TESTE && typeof TESTE !== "undefined" && TESTE.ativo) {
        console.log("[Discord] modo teste, não enviado:", mensagem);
        return;
    }
    fetch(DISCORD_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mensagem }),
        keepalive: true
    })
        .then(r => r.ok ? console.log("[Discord] enviado:", mensagem) : console.warn("[Discord] falhou:", r.status))
        .catch(err => console.error("[Discord] erro:", err));
}