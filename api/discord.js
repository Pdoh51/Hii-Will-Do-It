module.exports = async (req, res) => {
    if (req.method !== "POST") return res.status(405).end();

    const url = process.env.DISCORD_WEBHOOK_URL;
    if (!url) return res.status(500).json({ erro: "DISCORD_WEBHOOK_URL não configurada" });

    // O Discord aceita até 2000 caracteres por mensagem; 1900 deixa folga.
    // (o jogo já divide cartas longas em várias mensagens de até ~1750 caracteres)
    const texto = String((req.body && req.body.mensagem) || "").trim().slice(0, 1900);
    if (!texto) return res.status(400).json({ erro: "mensagem vazia" });

    try {
        const r = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ content: texto, allowed_mentions: { parse: ["everyone"] } })
        });
        res.status(r.ok ? 204 : 502).end();
    } catch (e) {
        res.status(502).end();
    }
};