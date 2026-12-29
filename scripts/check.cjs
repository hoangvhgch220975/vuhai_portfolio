require("fs").mkdirSync("work", { recursive: true });
const { chromium } = require("playwright-core");
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const p = await b.newPage();
    p.on("pageerror", console.error);
    for (const width of [768, 1280, 390]) {
      await p.setViewportSize({ width, height: 820 });
      for (const path of [
        "",
        "du-an",
        "tong-ket",
        ...[
          "tep-tin",
          "tra-cuu",
          "prompt",
          "hop-tac",
          "sang-tao",
          "liem-chinh",
        ].map((s) => "du-an/" + s),
        "ban-in",
      ]) {
        await p.goto("http://localhost:5173/" + path);
        await p.waitForSelector("h1");
        if (!path) console.log(width, await p.evaluate(() => scrollY));
        await p.evaluate(() => document.fonts.ready);
        if (
          await p.evaluate(
            () =>
              document.body.scrollWidth > innerWidth ||
              [...document.images].some((i) => !i.naturalWidth),
          )
        )
          console.log("check", width, path);
        if (!path) {
          await p.waitForTimeout(800);
          await p.screenshot({ path: "work/" + width + ".jpg" });
        }
        if (
          (width === 1280 && path.includes("/")) ||
          (width === 1280 && path === "ban-in")
        ) {
          const name =
            path === "ban-in"
              ? "portfolio"
              : "bai-" +
                Number(
                  (await p.locator("small").first().innerText()).match(
                    /\d+/,
                  )[0],
                );
          await p.pdf({
            path: "public/" + name + ".pdf",
            preferCSSPageSize: true,
          });
        }
      }
    }
  } finally {
    await b.close();
  }
})();
