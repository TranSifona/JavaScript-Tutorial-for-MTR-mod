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

function DrawRouteMap(g, state, routePlats, nextStopIndex, hasArrived, shouldShowNextRoute, nextRoutePlats, isNextDepot, isInDepot, door, side) {

    g.setColor(Color.decode("#e8f2f0"));
    g.fillRect(0, 0, 2000, 400);

    let onOffNow = "off";
    try {
        onOffNow = state.onOffCycle.stateNow();
    }
    catch {
        if (SHOW_MESSAGE) MinecraftClient.displayMessage("Error L1: Can't get LED on/off state. Have you named the states correctly in onOffCycle?", false);
    }

    let plats = (shouldShowNextRoute && !USE_FIXED_MAP) ? nextRoutePlats : routePlats;

    if (hasArrived && isNextDepot && !USE_FIXED_MAP)
        prevRoutePlats = routePlats;

    if (isInDepot && nextStopIndex === routePlats.length)
        plats = prevRoutePlats;

    let routeName = "";
    let routeColor = Color(0, 0, 0, 0);
    if (plats[1] != undefined && plats[1].route != undefined) {
        routeName = plats[1].route.name;
        routeColor = Color(plats[1].route.color);
    }

    g.setColor(Color(routeColor));
    g.fillRect(200, 190, 1600, 20);

    let stnGap = 0, stnTextLimit = 2000;
    stnGap = 1600 / (plats.length - 1);
    stnTextLimit = Math.min(0.95 * stnGap, 300);

    for (let i = 0, a = 0; i < plats.length; i++, a += stnGap) {

        if (a >= 200 + 1600)
            break;

        if (plats[i] == undefined || plats[i].station == undefined)
            continue;

        g.setStroke(BasicStroke(4));
        g.setColor(Color.decode("#000000"));
        g.drawOval(185 + a, 185, 30, 30);

        let next = "", nextZh = "", nextEn = "";
        try {
            next = plats[i].station.name;
        }
        catch {
            if (SHOW_MESSAGE) MinecraftClient.displayMessage(
                "Error L2: Can't get station name. Make sure 1. All platforms are inside station range; 2. All stations are named",
                false);
        }
        try {
            nextZh = TextUtil.getCjkParts(next);
            nextEn = TextUtil.getNonCjkParts(next);
        }
        catch {
            if (SHOW_MESSAGE) MinecraftClient.displayMessage(
                "Error L3: Can't detect English/Chinese-Japanese-Korean station names. Please use \"|\" to separate English and CJK parts",
                false);
        }

        g.setColor(Color.decode("#564c61"));
        g.setFont(SANS.deriveFont(0, 30));
        let nextZhY = 190 + 80;
        AlignText(g, nextZh, 185 + a + 15, nextZhY, stnTextLimit, "center");
        g.setFont(SANS.deriveFont(0, 20));
        AlignText(g, nextEn, 185 + a + 15, nextZhY + 40, stnTextLimit, "center");

        let trans = [];
        if (IS_MTR4)
            try {
                trans = plats[i].routeInterchanges;
            }
            catch {
                if (SHOW_MESSAGE) MinecraftClient.displayMessage("Error L4: Can't get transfer list", false);
            }
        else
            trans = getMTR3TransferList(plats, i, routeName, routeColor);

        g.setFont(SANS.deriveFont(0, 15));
        if (trans.length > 0) {

            if (trans.length <= 4)
                for (let j = 0; j < trans.length; j++) {
                    g.setColor(Color(trans[j].color));
                    AlignShape(g, "rect", 185 + a + 15, 150 - j * 26, stnTextLimit * 0.6 + 6, 22, "center");
                    g.setColor(Color.decode("#e8f2f0"));
                    AlignText(g, trans[j].name, 185 + a + 15, 167 - j * 26, stnTextLimit * 0.6, "center");
                }
            else {
                for (let j = 0; j < 4; j++) {
                    g.setColor(Color(trans[j].color));
                    AlignShape(g, "rect", 185 + a + 15 - stnTextLimit * 0.6 / 4 - 3, 150 - j * 26, stnTextLimit * 0.3 + 3, 22, "center");
                    g.setColor(Color.decode("#e8f2f0"));
                    AlignText(g, trans[j].name, 185 + a + 15 - stnTextLimit * 0.6 / 4 - 3, 167 - j * 26, stnTextLimit * 0.3, "center");
                }
                for (let j = 4; j < trans.length; j++) {
                    if (j > 7)
                        break;
                    g.setColor(Color(trans[j].color));
                    AlignShape(g, "rect", 185 + a + 15 + stnTextLimit * 0.6 / 4 + 3, 150 - (j - 4) * 26, stnTextLimit * 0.3 + 3, 22, "center");
                    g.setColor(Color.decode("#e8f2f0"));
                    AlignText(g, trans[j].name, 185 + a + 15 + stnTextLimit * 0.6 / 4 + 3, 167 - (j - 4) * 26, stnTextLimit * 0.3, "center");
                }
            }
        }
    }

    g.setStroke(BasicStroke(4));
    g.setColor(Color.decode("#000000"));
    g.drawOval(20, 20, 30, 30);

    g.setColor(Color.decode("#564c61"));
    g.setFont(SANS.deriveFont(0, 24));
    g.drawString("請在這邊落車", 59, 47);
    g.setFont(SANS.deriveFont(0, 16));
    g.drawString("Please exit this side", 208, 47);

    g.setColor(Color(0, 0, 0, 1 - BRIGHTNESS / 100));
    g.fillRect(0, 0, 2000, 400);

    for (let i = 0, a = 0; i < plats.length; i++, a += stnGap) {

        if (nextStopIndex === routePlats.size())
            nextStopIndex--;

        if (plats === nextRoutePlats)
            nextStopIndex = 0;

        g.setColor(Color.decode(isInDepot ? "#404040" : a < stnGap * nextStopIndex ? "#e00000" : "#00e0a0"));
        g.fillOval(reverseMap ? 2000 - 26 - (185 + a + 2) : 185 + a + 2, 185 + 2, 26, 26);
        g.setColor(Color.decode((onOffNow == "on" || hasArrived) ? "#f0a000" : "#404040"));
        g.fillOval(reverseMap ? 2000 - 26 - (185 + stnGap * nextStopIndex + 2) : 185 + stnGap * nextStopIndex + 2, 185 + 2, 26, 26);
    }

    g.setColor(Color.decode("#404040"));
    if (door === "both")
        g.setColor(Color.decode("#f0a000"));
    else if (door === "left") {
        if (side === "left")
            g.setColor(Color.decode("#f0a000"));
    }
    else if (door === "right") {
        if (side === "right")
            g.setColor(Color.decode("#f0a000"));
    }
    g.fillOval(22, 22, 26, 26);
}

function getMTR3TransferList(plats, nextStopIndex, routeName, routeColor) {

    let routesInStn;
    let transferList = [];

    try {
        for (let stnAndRoutes of MTRClientData.DATA_CACHE.stationIdToRoutes.entrySet())
            if (stnAndRoutes.getKey() == plats.get(nextStopIndex).station.id)
                routesInStn = stnAndRoutes.getValue();
    }
    catch {
        if (SHOW_MESSAGE) MinecraftClient.displayMessage("Error M1: Can't get transfer list from game cache", false);
    }

    function toRGB24(color) {
        if (color == undefined)
            return;
        if (typeof color === "number")
            return (color & 0xFFFFFF);
        if (typeof color.getRGB === "function")
            return (color.getRGB() & 0xFFFFFF);
        return;
    }

    function sameColor(color1, color2) {
        return (toRGB24(color1) === toRGB24(color2));
    }

    if (routesInStn != undefined) {
        for (let routeInStn of routesInStn.values())
            if (routeInStn.name !== TextUtil.getNonExtraParts(routeName) && !sameColor(routeInStn.color, routeColor))
                transferList.push({
                    name: routeInStn.name,
                    color: new Color(routeInStn.color)
                });
    }

    return transferList;
}
