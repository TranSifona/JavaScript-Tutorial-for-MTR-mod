// MTR模组JS教程-示例代码（显示屏-基本框架v3）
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


/*【 导 入 外 部 资 源 】*/

// 导入一些Java资源，用于绘图或进行部分数学运算
importPackage(java.awt);
importPackage(java.awt.geom);
importPackage(java.lang.math);

// 导入模组内置的display_helper.js，用于辅助显示屏的创建
include(Resources.id("mtrsteamloco:scripts/display_helper.js"));


/*【 显 示 屏 参 数 】*/

// 以下参数默认适配5门M-Train，可使用条件检测适配其它车型

// 识别当前列车的车型，MODEL常数需在mtr_custom_resources.json预先创建
let move = { x: 0.0, y: 0.0, z: 0.0 };
if (MODEL != undefined && MODEL === "k_train") {
  move.x = 0.07;
  move.y = 0.004;
}

// 窗户上资趣台的尺寸与位置（以5门M-Train为例）
let infoPanelConfig = {
  "version": 1,
  "texSize": [2000, 400],
  "slots": [
    {
      "name": "info-panel",
      "texArea": [0, 0, 2000, 400],

      // pos控制显示屏每个顶点的位置
      // 有四个顶点，代表：左上、左下、右下、右上（相对于显示屏形状）
      // 每个顶点的坐标有三个数值，代表：往左、往上、往前（相对于列车前进方向）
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

      // offsets控制上述显示屏的复制数量与平移距离
      // 每个复制品的坐标有三个数值，代表：往左、往上、往前（相对于列车前进方向）
      "offsets": [
        [0.0, 0.0, 7.5],
        [0.0, 0.0, 2.5],
        [0.0, 0.0, -2.5],
        [0.0, 0.0, -7.5]
      ]
    }
  ]
};

// 调用模组内置的display_helper.js，处理显示屏参数
var infoPanelGenerator = new DisplayHelper(infoPanelConfig);


/*【 调 用 渲 染 工 具 】*/

// 创建一些资源，用于渲染
function create(ctx, state, train) {

  // 设置屏幕刷新率，每0.05秒更新一次
  state.refreshRate = new RateLimit(0.05);

  // 将显示屏信息装进state（模组内部处理用）
  state.infoPanel = infoPanelGenerator.create();
}

// 正式开始渲染
function render(ctx, state, train) {

  // 创建一个名为g的画笔，用于绘制显示屏info-panel的画面
  let g = state.infoPanel.graphicsFor("info-panel");

  // 开启画面抗锯齿效果
  g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);

  // 每refreshRate秒更新一次
  if (state.refreshRate.shouldUpdate()) {

    // 调用函数DrawInfoPanel，绘制显示屏
    DrawInfoPanel(g);

    // 更新显示屏状态
    state.infoPanel.upload();
  }

  // 逐个车厢上传显示屏
  for (let i = 0; i < train.trainCars(); i++) {
    ctx.drawCarModel(state.infoPanel.model, i, null);
  }
}

// 渲染完成后，清理不必要的资源
function dispose(ctx, state, train) {
  state.infoPanel.close();
}


/*【 图 形 样 式 常 数 】*/

// 创建颜色常数
const WHITE = Color(240 / 255, 240 / 255, 240 / 255),
  CYAN = Color.decode("#0faa9b"),
  YELLOW = Color(255 / 255, 200 / 255, 10 / 255);

// 创建图片常数
// 此模板并没有调用图片常数，如需调用可使用g.drawImage(图片常数名称, x坐标, y坐标, 宽, 高, null);
// --- 重要：自定义路径不能包含大写字母，且后缀必须为png或jpeg！---
//const IMAGE_1 = Resources.readBufferedImage(Resources.idRelative("图片文件路径"));

// 创建字体常数
const SERIF = Resources.getSystemFont("Noto Serif"),
  SANS = Resources.getSystemFont("Noto Sans");
// --- 重要：自定义路径不能包含大写字母！---
//const FONT_1 = Resources.readFont(Resources.idr("字体文件路径"));


/*【 绘 制 显 示 屏 内 容 】*/

// 绘制显示屏用的主函数
function DrawInfoPanel(g) {

  // 清空显示屏，全部填充为白色，作为背景
  g.setColor(WHITE);
  g.fillRect(0, 0, 2000, 400);

  // 填充一个黄色长方形
  g.setColor(YELLOW);
  g.fillRect(100, 175, 300, 100);

  // 画一个黄色椭圆形和一个黄色不规则多边形，只有轮廓（宽度为5）
  g.setStroke(BasicStroke(5));
  g.drawOval(500, 175, 300, 100);
  g.drawPolygon([900, 1200, 950], [175, 225, 275], 3);

  // 绘制浅青色文字，字体大小为150
  // 这里没用g.drawString，而是用了在本文件创建的函数AlignText
  g.setColor(CYAN);
  g.setFont(SANS.deriveFont(0, 150));
  AlignText(g, "您正在使用DIY版，更多示例代码见tsfn-infopanel-js文件夹", 1000, 150, 2000, "center");
  AlignText(g, "You're using the DIY version. Go to tsfn-infopanel-js folder for more examples", 1000, 350, 2000, "center");
}


/*【 实 用 函 数 】*/

// 该函数用于调整文字对齐方式（左/中/右），并将文字压缩到规定的宽度以内
// 取代了模板资源包v1的CentreText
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

  yNew = y; // y坐标预留给新功能用，暂时不处理

  g.drawString(text, xNew, yNew);

  if (wLimit > 0 && wNow > wLimit) {
    g.scale(1 / (wLimit / wNow), 1);
    g.setTransform(transform0);
  }
}
