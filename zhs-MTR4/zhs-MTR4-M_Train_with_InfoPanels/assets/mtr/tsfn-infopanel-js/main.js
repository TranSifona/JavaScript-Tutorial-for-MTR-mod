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

  if (SHOW_MESSAGE) MinecraftClient.displayMessage("仙全铁提示：少量报错可忽略", false);
  if (SHOW_MESSAGE) MinecraftClient.displayMessage("仙全铁提示：如需隐藏报错信息，请修改main.js的“玩家自定义选项”模块", false);

  if (CANT_GET_MTR_VER)
    if (SHOW_MESSAGE) MinecraftClient.displayMessage("仙全铁报错C1：无法获取MTR模组版本，可能你用了修改版MTR模组？", false);

  if (MODEL == undefined)
    if (SHOW_MESSAGE) MinecraftClient.displayMessage("仙全铁报错D1：无法识别车型，显示屏位置将跟随5门M-Train", false);

  if (CANT_CALC_SCREEN)
    if (SHOW_MESSAGE) MinecraftClient.displayMessage("仙全铁报错D2：无法计算显示屏尺寸或位置，请检查显示屏参数是否正确，并确认MTR模组不是修改版", false);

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
    if (SHOW_MESSAGE) MinecraftClient.displayMessage("仙全铁报错E1：graphicsFor错误，请尝试坐几站后，刷新路线并清除车辆", false);
  }

  try {
    gIP.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
    gRML.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
    gRMR.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
  }
  catch {
    if (SHOW_MESSAGE) MinecraftClient.displayMessage("仙全铁报错E2：setRenderingHint错误，请尝试坐几站后，刷新路线并清除车辆", false);
  }

  if (state.refreshRate.shouldUpdate()) {

    state.infoPanelCycle.tick();
    state.onOffCycle.tick();

    let distancePassed = 0;
    try {
      distancePassed = train.railProgress();
    }
    catch {
      if (SHOW_MESSAGE) MinecraftClient.displayMessage("仙全铁报错H1：无法获取车辆已行驶距离", false);
    }

    try {
      routePlats = train.getThisRoutePlatforms();
    }
    catch {
      if (SHOW_MESSAGE) MinecraftClient.displayMessage("仙全铁报错H2：无法获取当前路线站台列表", false);
    }

    let nextStopIndex = 0;
    if (train.getThisRoutePlatformsNextIndex() != undefined)
      try {
        nextStopIndex = train.getThisRoutePlatformsNextIndex();
      }
      catch {
        if (SHOW_MESSAGE) MinecraftClient.displayMessage("仙全铁报错H3：无法获取（当前路线内）前方最近的站台索引", false);
      }

    let hasArrived = false;
    if (nextStopIndex < routePlats.size()) {
      try {
        distanceOfPlatFromStart = routePlats.get(nextStopIndex).distance;
      }
      catch {
        if (SHOW_MESSAGE) MinecraftClient.displayMessage("仙全铁报错H4：无法获取站台轨道里程", false);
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
      if (SHOW_MESSAGE) MinecraftClient.displayMessage("仙全铁报错H5：无法获取全程站台列表", false);
    }

    let allPlatsNextIndex = 0;
    if (train.getAllPlatformsNextIndex() != undefined)
      try {
        allPlatsNextIndex = train.getAllPlatformsNextIndex();
      }
      catch {
        if (SHOW_MESSAGE) MinecraftClient.displayMessage("仙全铁报错H6：无法获取（全程范围）前方最近的站台索引", false);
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
          if (SHOW_MESSAGE) MinecraftClient.displayMessage("仙全铁报错H7：无法获取下一条路线的站台列表", false);
        }
    }

    let door = "none";
    if (USE_CUSTOM_DOOR_DATA) {
      if (allPlatsNextIndex < allPlats.size())
        try {
          door = CUSTOM_DOOR_DATA[allPlatsNextIndex];
        }
        catch {
          if (SHOW_MESSAGE) MinecraftClient.displayMessage("仙全铁报错H8：自定义开门方向列表项目数量与全程站台数量不一致", false);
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
