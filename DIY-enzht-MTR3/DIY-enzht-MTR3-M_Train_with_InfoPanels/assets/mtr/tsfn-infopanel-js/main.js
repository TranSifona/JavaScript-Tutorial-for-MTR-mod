// Scripting tutorial for MTR mod - Example code | MTR mod編程教學-程式碼範例
// Screen - Base code | 螢幕-基礎架構（v3）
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


/* [IMPORT EXTERNAL RESOURCES | 載入外部資源] */

// Import some Java resources for drawing graphics and doing some math calculations | 載入一些Java資源，用於繪圖或進行部分數學計算
importPackage(java.awt);
importPackage(java.awt.geom);
importPackage(java.lang.math);

// Import build-in display_helper.js from the mod for creating the screen | 載入mod內置的display_helper.js，用於輔助建立螢幕
include(Resources.id("mtrsteamloco:scripts/display_helper.js"));


/* [SCREEN CONFIGURATIONS | 螢幕參數] */

// The following configurations are for 5-door M-Train by default. You may use condition checks for other train types
// 以下參數預設適配5門M-Train，可使用條件檢測適配其它車型

// Check train type (MODEL needs to be created in mtr_custom_resources.json)
// 識別列車車型（MODEL常數須於mtr_custom_resources.json預先建立）
let move = { x: 0.0, y: 0.0, z: 0.0 };
if (MODEL != undefined && MODEL === "k_train") {
  move.x = 0.07;
  move.y = 0.004;
}

// Size and position of InfoPanel above window (for 5-door M-Train) | 窗上資趣台的尺寸及位置（以5門M-Train為例）
let infoPanelConfig = {
  "version": 1,
  "texSize": [2000, 400],
  "slots": [
    {
      "name": "info-panel",
      "texArea": [0, 0, 2000, 400],

      // "pos" controls the position of every vertex | "pos"控制螢幕每個頂點的位置
      // There are 4 vertices: upper-left, bottom-left, bottom-right, upper-right (in respect of the screen's shape)
      // 有四個頂點：左上、左下、右下、右上（以螢幕形狀為基準）
      // For each vertex, there are 3 values: to left, to up, to front (in respect of the train's direction)
      // 每個頂點的坐標有三個數值：往左、往上、往前（以列車行駛方向為基準）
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

      // "offsets" controls the amount of screen copies and their transform distance | "offsets"調較螢幕的複製數目及平移距離
      // For each copy, there are 3 values: to left, to up, to front (in respect of the train's direction)
      // 每個複製品的坐標都包含三個數值：往左、往上、往前（以列車行駛方向為基準）
      "offsets": [
        [0.0, 0.0, 7.5],
        [0.0, 0.0, 2.5],
        [0.0, 0.0, -2.5],
        [0.0, 0.0, -7.5]
      ]
    }
  ]
};

// Process the screen configurations with the built-in display_helper.js from the mod | 調取mod內置的display_helper.js，處理螢幕參數
var infoPanelGenerator = new DisplayHelper(infoPanelConfig);


/* [SET UP RENDERING TOOLS | 調取渲染工具] */

// Create some resources for rendering | 建立一些資源，用於渲染
function create(ctx, state, train) {

  // Set screen refresh rate - refresh every 0.05 second | 設定螢幕更新速率，每0.05秒更新一次
  state.refreshRate = new RateLimit(0.05);

  // Load the screen into the state (for internal process by the mod) | 將螢幕資料裝入state（mod內部處理需要）
  state.infoPanel = infoPanelGenerator.create();
}

// Main part of rendering | 正式開始渲染
function render(ctx, state, train) {

  // Create a brush named g for a screen named "info-panel" | 新開一個名為g的畫筆，用於名為"info-panel"的螢幕
  let g = state.infoPanel.graphicsFor("info-panel");

  // Apply anti-alias effect | 啟用畫面抗鋸齒效果
  g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);

  // Refresh every refreshRate seconds | 每refreshRate秒更新一次
  if (state.refreshRate.shouldUpdate()) {

    // Call function to draw the screen | 調用函數繪製螢幕
    DrawInfoPanel(g);

    // Update the screen state | 更新螢幕狀態
    state.infoPanel.upload();
  }

  // Upload the screen to every carriage | 逐個車卡上載螢幕
  for (let i = 0; i < train.trainCars(); i++) {
    ctx.drawCarModel(state.infoPanel.model, i, null);
  }
}

// After rendering, clear unnecessary resources | 渲染完成後，清除不必要的資源
function dispose(ctx, state, train) {
  state.infoPanel.close();
}


/* [CONSTANTS FOR GRAPHIC STYLES | 圖形風格常數] */

// Colours | 顔色
const WHITE = Color(240 / 255, 240 / 255, 240 / 255),
  CYAN = Color.decode("#0faa9b"),
  YELLOW = Color(255 / 255, 200 / 255, 10 / 255);

// Images | 圖片
// You may use g.drawImage to draw an image | 你可使用g.drawImage繪製圖片
// --- Important: 1. custom path must have no upper-case letters; 2. file name must end with png or jpeg ---
// --- 重要：自訂路徑不得包含大寫字母，且後綴必須為png或jpeg！---
//const IMAGE_1 = Resources.readBufferedImage(Resources.idRelative("path to image | 圖片檔案路徑"));

// Fonts | 字體
const SERIF = Resources.getSystemFont("Noto Serif"),
  SANS = Resources.getSystemFont("Noto Sans");
// --- Important: custom path must have no upper-case letters ---
// --- 重要：自訂路徑不得包含大寫字母！---
//const CUSTOM_FONT_1 = Resources.readFont(Resources.idr("path to font | 字體檔案路徑"));


/* [DRAW SCREEN CONTENT | 繪製螢幕內容] */

// This function draws the screen content | 此函數將會繪製螢幕內容
function DrawInfoPanel(g) {

  // Clear the screen with white as background | 清理螢幕，全部填充成白色，作為背景
  g.setColor(WHITE);
  g.fillRect(0, 0, 2000, 400);

  // Fill a yellow rectangle | 填充一個黃色長方形
  g.setColor(YELLOW);
  g.fillRect(100, 175, 300, 100);

  // Draw a yellow oval and a yellow polygon, with outline only (stroke width: 5)
  // 繪製黃色橢圓形及多邊形，只有輪廓（粗細為5）
  g.setStroke(BasicStroke(5));
  g.drawOval(500, 175, 300, 100);
  g.drawPolygon([900, 1200, 950], [175, 225, 275], 3);

  // Draw cyan text (size: 150) | 繪製淺青色文字，字體大小為150
  g.setColor(CYAN);
  g.setFont(SANS.deriveFont(0, 150));
  AlignText(g, "You're using the DIY version. Go to tsfn-infopanel-js folder for more examples", 1000, 150, 2000, "center");
  AlignText(g, "你現正使用DIY版，更多程式碼範例見tsfn-infopanel-js資料夾", 1000, 350, 2000, "center");
}

// A function that aligns text to left / center / right, and squeezes it to a certain width
// 此函數會將文字對齊於左/中/右，並壓縮至指定的闊度以內
function AlignText(g, text, x, y, wLimit, align) {

  let xNew = 0, yNew = 0, wNow = 0, wNew = 0;

  wNow = g.getFontMetrics().stringWidth(text);

  if (wLimit > 0 && wNow > wLimit) {
    transform0 = g.getTransform();
    g.scale(wLimit / wNow, 1);
    x /= wLimit / wNow;
  }

  wNew = g.getFontMetrics().stringWidth(text);

  if (align === "center")
    xNew = x - wNew / 2;
  else if (align === "right")
    xNew = x - wNew;
  else
    xNew = x;

  yNew = y; // y value is reserved for future use and not calculated for now | y坐標留給未來使用，暫不作處理

  g.drawString(text, xNew, yNew);

  if (wLimit > 0 && wNow > wLimit) {
    g.scale(1 / (wLimit / wNow), 1);
    g.setTransform(transform0);
  }
}
