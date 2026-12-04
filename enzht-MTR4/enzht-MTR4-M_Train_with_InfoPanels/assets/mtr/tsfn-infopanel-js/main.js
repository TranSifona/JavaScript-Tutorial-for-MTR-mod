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

include(Resources.id("mtrsteamloco:scripts/display_helper.js"));

include("config.js");
include("formatting.js");
include("info-panel.js");
include("route-map.js");

let CANT_GET_MTR_VER = false, CANT_CALC_SCREEN = false;

let MTR_VER_FULL = "";
let MTR_VER = 3;
try {
  MTR_VER_FULL = String(Resources.getMTRVersion());
  MTR_VER = parseInt(/^(\d+)/.exec(MTR_VER_FULL)[1], 10);
}
catch {
  CANT_GET_MTR_VER = true;
}
const IS_MTR4 = MTR_VER >= 4;

let routePlats = [], prevRoutePlats = [];
let hasPrevRoutePlats = false, reverseMap = false;

let move = { x: 0.0, y: 0.0, z: 0.0 };
if (MODEL != undefined && MODEL === "k_train") {
  move.x = 0.07;
  move.y = 0.004;
}

let infoPanelConfig = {
  "version": 1,
  "texSize": [2000, 400],
  "slots": [
    {
      "name": "info-panel",
      "texArea": [0, 0, 2000, 400],
      "pos": [
        [
          [0.6595 - move.x, 2.088 + move.y, -0.4 + move.z],
          [0.7775 - move.x, 2.02 + move.y, -0.4 + move.z],
          [0.7775 - move.x, 2.02 + move.y, 0.4 + move.z],
          [0.6595 - move.x, 2.088 + move.y, 0.4 + move.z]
        ],
        [
          [-0.6595 + move.x, 2.088 + move.y, 0.4 + move.z],
          [-0.7775 + move.x, 2.02 + move.y, 0.4 + move.z],
          [-0.7775 + move.x, 2.02 + move.y, -0.4 + move.z],
          [-0.6595 + move.x, 2.088 + move.y, -0.4 + move.z]
        ]
      ],
      "offsets": [
        [0.0, 0.0, 7.5],
        [0.0, 0.0, 2.5],
        [0.0, 0.0, -2.5],
        [0.0, 0.0, -7.5]
      ]
    }
  ]
};

let routeMapLeftConfig = {
  "version": 1,
  "texSize": [2000, 400],
  "slots": [
    {
      "name": "route-map-left",
      "texArea": [0, 0, 2000, 400],
      "pos": [
        [
          [0.623 - move.x, 2.109 + move.y, -0.75 + move.z],
          [0.798 - move.x, 2.008 + move.y, -0.75 + move.z],
          [0.798 - move.x, 2.008 + move.y, 0.75 + move.z],
          [0.623 - move.x, 2.109 + move.y, 0.75 + move.z]
        ]
      ],
      "offsets": [
        [0.0, 0.0, 10.0],
        [0.0, 0.0, 5.0],
        [0.0, 0.0, 0.0],
        [0.0, 0.0, -5.0],
        [0.0, 0.0, -10.0]
      ]
    }
  ]
};

let routeMapRightConfig = {
  "version": 1,
  "texSize": [2000, 400],
  "slots": [
    {
      "name": "route-map-right",
      "texArea": [0, 0, 2000, 400],
      "pos": [
        [
          [-0.623 + move.x, 2.109 + move.y, 0.75 + move.z],
          [-0.798 + move.x, 2.008 + move.y, 0.75 + move.z],
          [-0.798 + move.x, 2.008 + move.y, -0.75 + move.z],
          [-0.623 + move.x, 2.109 + move.y, -0.75 + move.z]
        ]
      ],
      "offsets": [
        [0.0, 0.0, 10.0],
        [0.0, 0.0, 5.0],
        [0.0, 0.0, 0.0],
        [0.0, 0.0, -5.0],
        [0.0, 0.0, -10.0]
      ]
    }
  ]
};

var infoPanelGenerator, routeMapLeftGenerator, routeMapRightGenerator;
try {
  infoPanelGenerator = new DisplayHelper(infoPanelConfig);
  routeMapLeftGenerator = new DisplayHelper(routeMapLeftConfig);
  routeMapRightGenerator = new DisplayHelper(routeMapRightConfig);
}
catch {
  CANT_CALC_SCREEN = true;
}

function create(ctx, state, train) {

  if (SHOW_MESSAGE) MinecraftClient.displayMessage("TranSifona: To hide error info, go to PLAYER CUSTOMISATION in main.js", false);

  if (CANT_GET_MTR_VER)
    if (SHOW_MESSAGE) MinecraftClient.displayMessage("Error C1: Can't get MTR mod version. Perhaps you're using a modified MTR mod?", false);

  if (MODEL == undefined)
    if (SHOW_MESSAGE) MinecraftClient.displayMessage("Error D1: Can't get train type. Default screen position will be used", false);

  if (CANT_CALC_SCREEN)
    if (SHOW_MESSAGE) MinecraftClient.displayMessage(
      "Error D2: Can't calculate screen size or position.Please check 1. All screen configurations are correct; 2. You're not using modified MTR mod",
      false);

  state.refreshRate = new RateLimit(0.05);

  state.infoPanelCycle = new CycleTracker(["next", 4.25, "news", 19, "ad-1", 12.5, "weather", 10.5]);
  state.onOffCycle = new CycleTracker(["off", 0.5, "on", 0.5]);

  state.infoPanel = infoPanelGenerator.create();
  state.routeMapLeft = routeMapLeftGenerator.create();
  state.routeMapRight = routeMapRightGenerator.create();
}

function render(ctx, state, train) {

  let gIP, gRML, gRMR;
  try {
    gIP = state.infoPanel.graphicsFor("info-panel");
    gRML = state.routeMapLeft.graphicsFor("route-map-left");
    gRMR = state.routeMapRight.graphicsFor("route-map-right");
  }
  catch {
    if (SHOW_MESSAGE) MinecraftClient.displayMessage(
      "Error E1: Can't use graphicsFor. Please try riding a few stops, then refresh route and clear vehicles",
      false);
  }

  try {
    gIP.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
    gRML.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
    gRMR.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
  }
  catch {
    if (SHOW_MESSAGE) MinecraftClient.displayMessage(
      "Error E2: Can't use setRenderingHint. Please try riding a few stops, then refresh route and clear vehicles",
      false);
  }

  if (state.refreshRate.shouldUpdate()) {

    state.infoPanelCycle.tick();
    state.onOffCycle.tick();

    let distancePassed = 0;
    try {
      distancePassed = train.railProgress();
    }
    catch {
      if (SHOW_MESSAGE) MinecraftClient.displayMessage("Error H1: Can't get distance passed", false);
    }

    try {
      routePlats = train.getThisRoutePlatforms();
    }
    catch {
      if (SHOW_MESSAGE) MinecraftClient.displayMessage("Error H2: Can't get list of platforms on current route", false);
    }

    let nextStopIndex = 0;
    if (train.getThisRoutePlatformsNextIndex() != undefined)
      try {
        nextStopIndex = train.getThisRoutePlatformsNextIndex();
      }
      catch {
        if (SHOW_MESSAGE) MinecraftClient.displayMessage("Error H3: Can't get index of nearest stop ahead on current route", false);
      }

    let hasArrived = false;
    if (nextStopIndex < routePlats.size()) {
      try {
        distanceOfPlatFromStart = routePlats.get(nextStopIndex).distance;
      }
      catch {
        if (SHOW_MESSAGE) MinecraftClient.displayMessage("Error H4: Can't get platform's distance from depot", false);
      }
      hasArrived = (distancePassed >= distanceOfPlatFromStart - 40 && distancePassed <= distanceOfPlatFromStart + 20);
    }
    else if (nextStopIndex >= routePlats.size())
      hasArrived = true;

    let allPlats = [];
    try {
      allPlats = train.getAllPlatforms();
    }
    catch {
      if (SHOW_MESSAGE) MinecraftClient.displayMessage("Error H5: Can't get list of platforms on full journey", false);
    }

    let allPlatsNextIndex = 0;
    if (train.getAllPlatformsNextIndex() != undefined)
      try {
        allPlatsNextIndex = train.getAllPlatformsNextIndex();
      }
      catch {
        if (SHOW_MESSAGE) MinecraftClient.displayMessage("Error H6: Can't get index of nearest stop ahead on full journey", false);
      }

    if (USE_FIXED_MAP && !hasPrevRoutePlats && allPlatsNextIndex === 1) {
      prevRoutePlats = routePlats;
      hasPrevRoutePlats = true;
    }
    if (allPlatsNextIndex === 0) {
      hasPrevRoutePlats = false;
    }
    if (USE_FIXED_MAP) {
      reverseMap = (nextStopIndex !== allPlatsNextIndex && hasPrevRoutePlats);
    }
    if (USE_FIXED_MAP && reverseMap) {
      routePlats = prevRoutePlats;
    }

    let isNextDepot = false;
    isNextDepot = ((allPlatsNextIndex === allPlats.size() - 1) && hasArrived);

    let isInDepot = false;
    isInDepot = (allPlatsNextIndex === 0 && !hasArrived) || (allPlatsNextIndex >= allPlats.size());

    let shouldShowNextRoute = false;
    let nextRoutePlats = [];
    if (IS_MTR4) {
      shouldShowNextRoute = (nextStopIndex === routePlats.length - 1 && hasArrived && !isNextDepot);
      if (!USE_FIXED_MAP)
        try {
          nextRoutePlats = train.getNextRoutePlatforms();
        }
        catch {
          if (SHOW_MESSAGE) MinecraftClient.displayMessage("Error H7: Can't get list of platforms on next route", false);
        }
    }

    let door = "none";
    if (USE_CUSTOM_DOOR_DATA) {
      if (allPlatsNextIndex < allPlats.size())
        try {
          door = CUSTOM_DOOR_DATA[allPlatsNextIndex];
        }
        catch {
          if (SHOW_MESSAGE) MinecraftClient.displayMessage(
            "Error H8: Amount of custom door opening list items is different from number of platforms on full journey",
            false);
        }
    }
    else {
      for (let i = 0; i < train.trainCars(); i++) {
        if (train.doorLeftOpen[i] && train.doorRightOpen[i])
          door = "both";
        else if (train.doorLeftOpen[i])
          door = "left";
        else if (train.doorRightOpen[i])
          door = "right";
      }
    }

    let timeMC = MinecraftClient.worldDayTime();
    let timeH = timeMC / 1000;
    let timeM = timeH % 1;
    timeM = Math.trunc((timeM * 1000) / (50 / 3));

    if (timeH >= 0 && timeH < 18)
      timeH += 6;
    else if (timeH >= 18 && timeH < 24)
      timeH -= 18;
    else
      timeH = 0;

    timeH = Math.trunc(timeH);
    let time = (timeH == 0 ? 12 : timeH < 13 ? timeH : timeH - 12) + ":" + (timeM < 10 ? "0" : "") + timeM + (timeH < 12 ? " am" : " pm");

    let isRaining = MinecraftClient.worldIsRaining();

    DrawInfoPanel(gIP, state, routePlats, nextStopIndex, hasArrived, time, isRaining, isNextDepot, isInDepot);
    DrawRouteMap(gRML, state, routePlats, nextStopIndex, hasArrived, shouldShowNextRoute, nextRoutePlats, isNextDepot, isInDepot, door, "left");
    DrawRouteMap(gRMR, state, routePlats, nextStopIndex, hasArrived, shouldShowNextRoute, nextRoutePlats, isNextDepot, isInDepot, door, "right");

    state.infoPanel.upload();
    state.routeMapLeft.upload();
    state.routeMapRight.upload();
  }

  for (let i = 0; i < train.trainCars(); i++) {
    ctx.drawCarModel(state.infoPanel.model, i, null);
    ctx.drawCarModel(state.routeMapLeft.model, i, null);
    ctx.drawCarModel(state.routeMapRight.model, i, null);
  }
}

function dispose(ctx, state, train) {
  state.infoPanel.close();
  state.routeMapLeft.close();
  state.routeMapRight.close();
}
