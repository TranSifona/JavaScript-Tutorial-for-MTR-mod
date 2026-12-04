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


// ---------------------------------[VISUAL SETTINGS | 視覺設定]-----------------------------------


/* ---[INFOPANEL | 資趣台]--- */

// Screen dot matrix effect | 螢幕點陣效果
// Set true to turn on LCD dot matrix effect, false to turn off
// 開啟點陣LCD效果，true為開啟，false為關閉
const DOTS_ON = true;


/* ---[ROUTE MAP | 綫路圖]--- */

// Backgroud brightness (0-100) | 綫路圖背景亮度（0-100）
// Recommended: full-screen LCD (90), only LED bulbs glow (55)
// 建議：全螢幕LCD（90）、只有LED燈珠發光（55）
const BRIGHTNESS = 90;

// Keep route map unchanged from the first route
// 將綫路圖固定（回程時綫路圖保持去程時的外觀）
// Useful for fixed map with only LED bulbs glowing
// 適合以LED燈珠組成的閃燈圖
// --- Important: when activated, only 2 routes are allowed to run (first route + return route), and their stops must be the same ---
// --- 重要：如啟用，列車全程只允許行駛兩條路綫：一條去程，一條回程，且途經車站必須相同！---
const USE_FIXED_MAP = false;


// ----------------------------------[DATA SETTINGS | 資料設定]------------------------------------


/* ---[INFOPANEL | 資趣台]--- */

// Set the text to show on InfoPanels
// 修改資趣台顯示的文字

// Hint for next stop / arrived | 下一站/已抵達提示
const NEXT_MAIN_ZH = "下一站：", NEXT_MAIN_EN = "Next station : ",
    ARRIVED_MAIN_ZH = "已抵達：", ARRIVED_MAIN_EN = "Now at : ";

// Hint when next stop is / arrived at a depot | 下一站/已抵達車廠時的提示
const DEPOT_MAIN_ZH = "車廠", DEPOT_MAIN_EN = "Depot";

// News opening title | 新聞開場標題
const NEWS_MAIN = "新 聞 短 訊";

// News contents | 新聞內容
const NEWS_1A = "碼頭吞吐量", NEWS_1B = "創新高",
    NEWS_2A = "高山積雪", NEWS_2B = "有車輛被困",
    NEWS_3A = "村莊改建方案", NEWS_3B = "開始徵求意見";

// Ads text | 廣告文字
const AD_1A = "歡迎乘搭", AD_1B = "Welcome aboard",
    AD_2A = "打開config.js", AD_2B = "即可修改文字",
    AD_3A = "更多遊戲交通好物  盡在", AD_3B = "transifona.pages.dev",
    AD_4A = "TranSifona", AD_4B = "仙全鐵";

// Weather opening title | 天氣開場標題
const WEATHER_MAIN = "天 氣 報 告";

// Weather contents | 天氣內容
const WEATHER_ZH = "現在天氣", WEATHER_EN = "Weather";
const SUNNY_ZH = "晴", SUNNY_EN = "SUNNY",
    RAIN_ZH = "雨", RAIN_EN = "RAIN";


/* ---[ROUTE MAP | 綫路圖]--- */

// Door opening side for every stop, in respect of the train's direction when leaving depot
// 自訂每一站的開門方向（以離開車廠時的方向為基準）
// If not specified, MTR mod will read from the position of platform blocks when the train is stopped
// 如不建立列表，MTR mod在停車時讀取月台方塊的位置
// --- Important: amount of items must be the same as total number of platforms to stop ---
// --- 重要：項目數目必須與全程停靠的月台數目相同，回程需重複計算！---
const CUSTOM_DOOR_DATA = [
    "both", // Both sides will open | 兩邊都開門
    "left", // Open on left | 左邊開門
    "right" // Open on right | 右邊開門
];

// Activate the list for door opening side
// 啟用自訂開門方向列表
const USE_CUSTOM_DOOR_DATA = false;


// --------------------------------[DEVELOPER OPTIONS | 開發人員選項]-----------------------------------

// Show debug message in chat
// 是否在游戲畫面顯示訊息，主要用於報錯
const SHOW_MESSAGE = true;
