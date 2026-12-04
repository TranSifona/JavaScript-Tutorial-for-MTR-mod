/* ---[Please use the DIY version for more code annotations]--- */
/* ---[如需查閲更詳細的程式碼註解，請使用DIY版]--- */

// [MTR mod] M-Train with InfoPanels 資趣台 v3
// Copyright 2026-present TranSifona & Lewen Choiee
// Our YouTube channel: https://www.youtube.com/@transifona
// Use these code in alignment with MIT License | 使用此程式碼時請遵從MIT授權條款

/* [FULL DESCRIPTION OF THIS PACK | 資源包完整資訊] */
// https://modrinth.com/resourcepack/mtr-mod-m-train-with-infopanels
/* [MORE RESOURCES & TOOLS | 更多研究資料、實用工具等] */
// https://transifona.pages.dev

/* [RECOMMENDED VERSIONS | 建議的游戲及mod版本] */
// Minecraft Java 1.19.2
// fabric 0.17.2
// fabric api 0.77.0
// MTR 3.2.2 hotfix 1
// ANTE 1.1.0
// --- Or | 或 ---
// Minecraft Java 1.20.1
// fabric 0.17.3
// fabric api 0.92.12
// MTR 4.0.5
// JCM 2.2.5

importPackage(java.awt);
importPackage(java.awt.geom);
importPackage(java.lang.math);

const WIDTH1 = 2000, HEIGHT1 = 400;

const SERIF = Resources.getSystemFont("Noto Serif"),
    SANS = Resources.getSystemFont("Noto Sans");

const BLACK = Color.decode("#202020"),
    ORANGE = Color.decode("#FF8000"),
    GREEN = Color.decode("#00C000"),
    RED = Color.decode("#C00000");

function AlignText(g, text, x, y, wLimit, align) {

    let xNew = 0, yNew = 0, wNow = 0, wNew = 0;

    try {
        wNow = g.getFontMetrics().stringWidth(text);
    }
    catch {
        if (SHOW_MESSAGE) MinecraftClient.displayMessage("Error M2: Can't read text for AlignText. Make sure the text you used is really text", false);
    }

    if (wLimit > 0 && wNow > wLimit) {
        transform0 = g.getTransform();
        g.scale(wLimit / wNow, 1);
        x /= wLimit / wNow;
    }

    try {
        wNew = g.getFontMetrics().stringWidth(text);
    }
    catch {
        if (SHOW_MESSAGE) MinecraftClient.displayMessage("Error M2: Can't read text for AlignText. Make sure the text you used is really text", false);
    }

    if (align === "center")
        xNew = x - wNew / 2;
    else if (align === "right")
        xNew = x - wNew;
    else
        xNew = x;

    yNew = y;

    g.drawString(text, xNew, yNew);

    if (wLimit > 0 && wNow > wLimit) {
        g.scale(1 / (wLimit / wNow), 1);
        g.setTransform(transform0);
    }
}

function AlignShape(g, shape, x, y, w, h, align) {

    let xNew = 0, yNew = 0;

    if (align === "center")
        xNew = x - w / 2;
    else if (align === "right")
        xNew = x - w;
    else
        xNew = x;

    yNew = y;

    if (shape === "rect")
        g.fillRect(xNew, yNew, w, h);
    else if (shape === "oval")
        g.fillOval(xNew, yNew, w, h);
}
