/*【如需查看更详细的代码注释，请使用DIY版】*/

// MTR模组M-Train资趣台v3
// 2026年-当前 仙芳佳全域通达铁路、乐文彩雨 版权所有
// 作者b站：https://space.bilibili.com/104383166
// 使用时请遵守MIT开源协议

// 资源包介绍及下载链接
// https://modrinth.com/resourcepack/mtr-mod-m-train-with-infopanels
// 更多仙全铁研究资源、实用工具等
// https://transifona.pages.dev

// 建议使用以下游戏及模组版本：
// Minecraft Java 1.19.2
// fabric 0.17.2
// fabric api 0.77.0
// MTR 3.2.2 hotfix 1
// ANTE 1.1.0
// --- 或者 ---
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
        if (SHOW_MESSAGE) MinecraftClient.displayMessage("仙全铁报错M2：无法获取需绘制的文字，请确认AlignText的text参数是一段文字", false);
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
        if (SHOW_MESSAGE) MinecraftClient.displayMessage("仙全铁报错M2：无法获取需绘制的文字，请确认AlignText的text参数是一段文字", false);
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
