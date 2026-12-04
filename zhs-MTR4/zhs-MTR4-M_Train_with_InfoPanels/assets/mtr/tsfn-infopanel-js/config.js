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


// ----------------------------------【 视 效 设 置 】------------------------------------


/* ---窗上资趣台--- */

//【显示屏点阵效果】
// 开启点阵LCD效果
// true为开启，false为关闭
const DOTS_ON = true;


/* ---门上路线图--- */

// 路线图背景亮度（0-100）
// 推荐：全屏LCD（90）、仅LED灯珠发光（55）
const BRIGHTNESS = 90;

// 是否使用固定路线图（回程时路线图与去程一致）
// 主要用于由LED灯珠组成的闪灯图
// --- 重要：如启用，列车全程只允许行走两条路线：一条去程、一条回程，且途经车站必须相同！---
const USE_FIXED_MAP = false;


// ----------------------------------【 数 据 设 置 】------------------------------------


/* ---窗上资趣台--- */

//【文字显示】
// 修改资趣台显示的文字

// 下一站/已到达提示
const NEXT_MAIN_ZH = "下一站：", NEXT_MAIN_EN = "Next station : ",
    ARRIVED_MAIN_ZH = "已抵達：", ARRIVED_MAIN_EN = "Now at : ";

// 下一站/已到达车厂时的提示
const DEPOT_MAIN_ZH = "車廠", DEPOT_MAIN_EN = "Depot";

// 新闻开场标题
const NEWS_MAIN = "新 聞 短 訊";

// 新闻内容
const NEWS_1A = "碼頭吞吐量", NEWS_1B = "創新高",
    NEWS_2A = "高山積雪", NEWS_2B = "有車輛被困",
    NEWS_3A = "村莊改建方案", NEWS_3B = "開始徵求意見";

// 广告文字
const AD_1A = "歡迎乘搭", AD_1B = "Welcome aboard",
    AD_2A = "打開config.js", AD_2B = "即可修改文字",
    AD_3A = "更多遊戲交通好物  盡在", AD_3B = "transifona.pages.dev",
    AD_4A = "TranSifona", AD_4B = "仙全鐵";

// 天气开场标题
const WEATHER_MAIN = "天 氣 報 告";

// 天气内容
const WEATHER_ZH = "現在天氣", WEATHER_EN = "Weather";
const SUNNY_ZH = "晴", SUNNY_EN = "SUNNY",
    RAIN_ZH = "雨", RAIN_EN = "RAIN";


/* ---门上路线图--- */

// 哪一边的车门开启（相对于离开车厂时的前进方向）
// MTR模组难以预测下一站的开门方向，因为要实时检测车身旁边是否有站台方块
// 如果你想让路线图提前显示下一站的开门方向信息，可以像这样，预先设置每一站的开门方向
// --- 重要：列表里项目的数量必须与列车全程停靠的站台数量一致，返程需重复计算！---
const CUSTOM_DOOR_DATA = [
    "both", // 两边都开门
    "left", // 左边开门
    "right" // 右边开门
];

// 是否启用自定义开门方向列表
const USE_CUSTOM_DOOR_DATA = false;


// ---------------------------------【 开 发 者 选 项 】-----------------------------------

// 是否在游戏画面显示信息，主要用于报错
const SHOW_MESSAGE = true;
