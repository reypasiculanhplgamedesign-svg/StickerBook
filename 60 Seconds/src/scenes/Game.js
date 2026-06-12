import Phaser from "phaser";

import { adStart, onAudioVolumeChange } from "../networkPlugin";
import { audioBGMMP3 } from "../../media/audio_BGM.mp3.js";
import { audioCorrectAnswerMP3 } from "../../media/audio_Correct Answer.mp3.js";
import { audioFinishedMP3 } from "../../media/audio_Finished.mp3.js";
import { audioWrongAnswerMP3 } from "../../media/audio_Wrong Answer.mp3.js";

const BATCH_SIZE = 3;
const IDLE_HINT_DELAY = 2000;
const SNAP_DISTANCE_RATIO = 0.12;
const DEBUG_SHOW_ALL_TARGETS = false;
const LANDSCAPE_TARGET_SCALE = 0.45;
const LANDSCAPE_BACKGROUND_TOP_OFFSET = 0;
const BACKGROUND_WALL_Y_RATIO = 0.334;
const PORTRAIT_DRAGGABLE_STICKER_SCALE = 0.92;
const LANDSCAPE_DRAGGABLE_STICKER_SCALE = 1.2;
const PORTRAIT_DRAGGABLE_BADGE_SCALE = 2.9;
const LANDSCAPE_DRAGGABLE_BADGE_SCALE = 2.1;

const TARGET_LAYOUT = {
  1: { x: 0.4, y: 0.49, size: 0.15, depth: 8, numX: 0, numY: 0, landscapeX: 0.43, landscapeY: 0.46, landscapeSize: 0.30  },
  2: { x: 0.65, y: 0.61, size: 0.15, depth: 10, numX: 0, numY: 0, landscapeX: 0.615, landscapeY: 0.58, landscapeSize: 0.30  },
  3: { x: 0.28, y: 0.705, size: 0.15, depth: 16, numX: 0, numY: 0, landscapeX: 0.3, landscapeY: 0.69, landscapeSize: 0.32 },
  4: { x: 0.15, y: 0.445, size: 0.16, depth: 12, numX: 0, numY: 0, tabletPortraitX: 0.10, landscapeX: 0.24, landscapeY: 0.425, landscapeSize: 0.25 },
  5: { x: 0.42, y: 0.13, size: 0.11, depth: 10, numX: 0, numY: 0, landscapeX: 0.42, landscapeY: 0.14, landscapeSize: 0.22 },
  6: { x: 0.78, y: 0.05, size: 0.07, depth: 12, numX: 0, numY: 30, allowTopPlacement: true, tabletPortraitY: 0.05, landscapeX: 0.78, landscapeY: 0.055, landscapeSize: 0.14  },
  7: { x: 0.78, y: 0.42, size: 0.20, depth: 10, numX: -20, numY: -24, landscapeX: 0.72, landscapeY: 0.42, landscapeSize: 0.34  },
  8: { x: 0.52, y: 0.62, size: 0.12, depth: 12, numX: 0, numY: 50, landscapeX: 0.52, landscapeY: 0.57, landscapeSize: 0.23 },
  9: { x: 0.87, y: 0.68, size: 0.16, depth: 12, numX: 0, numY: 0, landscapeX: 0.85, landscapeY: 0.68, landscapeSize: 0.32 },
  10: { x: 0.10, y: 0.49, size: 0.25, depth: 10, numX: 2, numY: 2, landscapeX: 0.25, landscapeY: 0.46, landscapeSize: 0.35 },
  11: { x: 0.34, y: 0.25, size: 0.15, depth: 10, numX: 0, numY: 0, landscapeX: 0.36, landscapeY: 0.25, landscapeSize: 0.32 },
  12: { x: 0.7, y: 0.050, size: 0.13, depth: 10, numX: 0, numY: 40, allowTopPlacement: true, landscapeX: 0.69, landscapeY: 0.05, landscapeSize: 0.28 },
  13: { x: 0.82, y: 0.38, size: 0.12, depth: 12, numX: 0, numY: 0, landscapeX: 0.745, landscapeY: 0.385, landscapeSize: 0.22 },
  14: { x: 0.55, y: 0.55, size: 0.52, depth: 2, numX: 110, numY: 50, landscapeX: 0.52, landscapeY: 0.52, landscapeSize: 0.90 },
  15: { x: 0.05, y: 0.53, size: 0.15, depth: 10, numX: 0, numY: 0, allowLeftPlacement: true, landscapeX: 0.18, landscapeY: 0.495, landscapeSize: 0.30 },
  16: { x: 0.37, y: 0.35, size: 0.13, depth: 10, numX: 0, numY: 0, landscapeX: 0.40, landscapeY: 0.40, landscapeSize: 0.22 },
  17: { x: 0.42, y: 0.05, size: 0.12, depth: 10, numX: 0, numY: 0, allowTopPlacement: true, landscapeX: 0.42, landscapeY: 0.05, landscapeSize: 0.25 },
  18: { x: 0.64, y: 0.25, size: 0.19, depth: 10, numX: 0, numY: 0, landscapeX: 0.64, landscapeY: 0.255, landscapeSize: 0.32 },
  19: { x: 0.70, y: 0.49, size: 0.16, depth: 12, numX: 0, numY: 0, landscapeX: 0.62, landscapeY: 0.48, landscapeSize: 0.26 },
  20: { x: 0.62, y: 0.72, size: 0.16, depth: 13, numX: 0, numY: 0, landscapeX: 0.62, landscapeY: 0.76, landscapeSize: 0.30 },
  21: { x: 0.21, y: 0.585, size: 0.14, depth: 24, numX: 0, numY: 0, landscapeX: 0.25, landscapeY: 0.54, landscapeSize: 0.28 },
  22: { x: 0.125, y: 0.35, size: 0.11, depth: 12, numX: 0, numY: 0, landscapeX: 0.15, landscapeY: 0.345, landscapeSize: 0.22 },
  23: { x: 0.69, y: 0.15, size: 0.08, depth: 10, numX: 0, numY: 0, landscapeX: 0.67, landscapeY: 0.15, landscapeSize: 0.175 },
  24: { x: 0.55, y: 0.45, size: 0.10, depth: 12, numX: 0, numY: -20, landscapeX: 0.52, landscapeY: 0.45, landscapeSize: 0.18 },
  25: { x: 0.79, y: 0.59, size: 0.14, depth: 13, numX: 0, numY: 0, landscapeX: 0.755, landscapeY: 0.56, landscapeSize: 0.28 },
  26: { x: 0.19, y: 0.25, size: 0.25, depth: 9, numX: 0, numY: 0, landscapeX: 0.195, landscapeY: 0.25, landscapeSize: 0.50 },
  27: { x: 0.83, y: 0.27, size: 0.15, depth: 10, numX: 0, numY: 0, landscapeX: 0.825, landscapeY: 0.27, landscapeSize: 0.32 },
  28: { x: 0.57, y: 0.54, size: 0.09, depth: 10, numX: 0, numY: 0, landscapeX: 0.5, landscapeY: 0.50, landscapeSize: 0.18 },
  29: { x: 0.29, y: 0.35, size: 0.23, depth: 9, numX: -70, numY: 0, landscapeX: 0.30, landscapeY: 0.35, landscapeSize: 0.45 },
  30: { x: 0.55, y: 0.13, size: 0.10, depth: 10, numX: 0, numY: 0, landscapeX: 0.55, landscapeY: 0.13, landscapeSize: 0.24 },
  31: { x: 0.79, y: 0.49, size: 0.15, depth: 12, numX: 0, numY: 0, landscapeX: 0.69, landscapeY: 0.465, landscapeSize: 0.325 },
  32: { x: 0.35, y: 0.60, size: 0.15, depth: 12, numX: 0, numY: 0, landscapeX: 0.40, landscapeY: 0.57, landscapeSize: 0.28 },
  33: { x: 0.09, y: 0.30, size: 0.08, depth: 10, numX: 0, numY: 0, landscapeX: 0.10, landscapeY: 0.30, landscapeSize: 0.24 },
  34: { x: 0.84, y: 0.02, size: 0.12, depth: 10, numX: 0, numY: 40, allowTopPlacement: true, landscapeX: 0.84, landscapeY: 0.055, landscapeSize: 0.22 },
  35: { x: 0.61, y: 0.36, size: 0.18, depth: 11, numX: 0, numY: 0, landscapeX: 0.60, landscapeY: 0.40, landscapeSize: 0.34 },
  36: { x: 0.43, y: 0.71, size: 0.23, depth: 13, numX: 0, numY: 0, landscapeX: 0.48, landscapeY: 0.75, landscapeSize: 0.43 },
  37: { x: 0.325, y: 0.43, size: 0.25, depth: 7, numX: 0, numY: 0, landscapeX: 0.39, landscapeY: 0.42, landscapeSize: 0.46 },
  38: { x: 0.90, y: 0.355, size: 0.13, depth: 10, numX: 0, numY: 0, landscapeX: 0.85, landscapeY: 0.38, landscapeSize: 0.26 },
  39: { x: 0.77, y: 0.72, size: 0.17, depth: 13, numX: 0, numY: 0, landscapeX: 0.75, landscapeY: 0.77, landscapeSize: 0.30 },
  40: { x: 0.15, y: 0.68, size: 0.20, depth: 25, numX: 0, numY: 0, landscapeX: 0.18, landscapeY: 0.75, landscapeSize: 0.40 },
  41: { x: 0.48, y: 0.38, size: 0.18, depth: 11, numX: 0, numY: 0, landscapeX: 0.50, landscapeY: 0.40, landscapeSize: 0.36 },
  42: { x: 0.58, y: 0.05, size: 0.18, depth: 10, numX: 0, numY: -20, allowTopPlacement: true, landscapeX: 0.60, landscapeY: 0.08, landscapeSize: 0.30 },
  43: { x: 0.74, y: 0.37, size: 0.12, depth: 10, numX: 0, numY: 0, landscapeX: 0.78, landscapeY: 0.40, landscapeSize: 0.22 },
  44: { x: 0.24, y: 0.51, size: 0.16, depth: 20, numX: 0, numY: 0, landscapeX: 0.30, landscapeY: 0.55, landscapeSize: 0.30 },
  45: { x: 0.82, y: 0.16, size: 0.15, depth: 9, numX: 0, numY: 0, landscapeX: 0.85, landscapeY: 0.20, landscapeSize: 0.28 },
  46: { x: 0.68, y: 0.44, size: 0.15, depth: 10, numX: 0, numY: 0, landscapeX: 0.70, landscapeY: 0.45, landscapeSize: 0.28 },
  47: { x: 0.50, y: 0.265, size: 0.19, depth: 11, numX: 0, numY: 0, landscapeX: 0.50, landscapeY: 0.27, landscapeSize: 0.36   },
  48: { x: 0.92, y: 0.49, size: 0.12, depth: 10, numX: 0, numY: 0, landscapeX: 0.90, landscapeY: 0.50, landscapeSize: 0.22 },
  49: { x: 0.47, y: 0.56, size: 0.12, depth: 10, numX: 0, numY: -10, landscapeX: 0.49, landscapeY: 0.50, landscapeSize: 0.24 },
  50: { x: 0.42, y: 0.22, size: 0.15, depth: 4, numX: 0, numY: 0, landscapeX: 0.42, landscapeY: 0.20, landscapeSize: 0.30 },
};

const STICKERS = [
  { id: 10, coloredKey: "coloredSticker10Kursi", outlineKey: "draggableSticker10KursiOutline", numberKey: "numbered10" },
  { id: 14, coloredKey: "coloredSticker14Karpet", outlineKey: "draggableSticker14KarpetOutline", numberKey: "numbered14" },
  { id: 7, coloredKey: "coloredSticker7Meja", outlineKey: "draggableSticker7MejaOutline", numberKey: "numbered7" },
  { id: 47, coloredKey: "coloredSticker47Cat", outlineKey: "draggableSticker47CatOutline", numberKey: "numbered47" },
  { id: 18, coloredKey: "coloredSticker18Bantal", outlineKey: "draggableSticker18BantalOutline", numberKey: "numbered18" },
  { id: 11, coloredKey: "coloredSticker11GirlSleep", outlineKey: "draggableSticker11GirlSleepOutline", numberKey: "numbered11" },
  { id: 2, coloredKey: "coloredSticker2GirlDuduk", outlineKey: "draggableSticker2GirlDudukOutline", numberKey: "numbered2" },
  { id: 3, coloredKey: "coloredSticker3GirlTea2", outlineKey: "draggableSticker3GirlTea2Outline", numberKey: "numbered3" },
  { id: 4, coloredKey: "coloredSticker4Telfon", outlineKey: "draggableSticker4TelfonOutline", numberKey: "numbered4" },
  { id: 8, coloredKey: "coloredSticker8Majalah", outlineKey: "draggableSticker8MajalahOutline", numberKey: "numbered8" },
  { id: 9, coloredKey: "coloredSticker9IbuMasak", outlineKey: "draggableSticker9IbuMasakOutline", numberKey: "numbered9" },
  { id: 22, coloredKey: "coloredSticker22Bear", outlineKey: "draggableSticker22BearOutline", numberKey: "numbered22" },
  { id: 13, coloredKey: "coloredSticker13Cheesecake", outlineKey: "draggableSticker13CheesecakeOutline", numberKey: "numbered13" },
  { id: 17, coloredKey: "coloredSticker17JamDinding", outlineKey: "draggableSticker17JamDindingOutline", numberKey: "numbered17" },
  { id: 19, coloredKey: "coloredSticker19Bayi", outlineKey: "draggableSticker19BayiOutline", numberKey: "numbered19" },
  { id: 20, coloredKey: "coloredSticker20BoyKucing", outlineKey: "draggableSticker20BoyKucingOutline", numberKey: "numbered20" },
  { id: 21, coloredKey: "coloredSticker21Keys", outlineKey: "draggableSticker21KeysOutline", numberKey: "numbered21" },
  { id: 25, coloredKey: "coloredSticker25BoyJuice", outlineKey: "draggableSticker25BoyJuiceOutline", numberKey: "numbered25" },
  { id: 1, coloredKey: "coloredSticker1GirlPinkDuduk", outlineKey: "draggableSticker1GirlPinkDudukOutline", numberKey: "numbered1" },
  { id: 6, coloredKey: "coloredSticker6PewangiRuangan", outlineKey: "draggableSticker6PewangiRuanganOutline", numberKey: "numbered6" },
  { id: 5, coloredKey: "coloredSticker5PigoraGunung", outlineKey: "draggableSticker5PigoraGunungOutline", numberKey: "numbered5" },
  { id: 31, coloredKey: "coloredSticker31IbuBayi", outlineKey: "draggableSticker31IbuBayiOutline", numberKey: "numbered31" },
  { id: 23, coloredKey: "coloredSticker23PigoraTulip", outlineKey: "draggableSticker23PigoraTulipOutline", numberKey: "numbered23" },
  { id: 24, coloredKey: "coloredSticker24BalokMenara", outlineKey: "draggableSticker24BalokMenaraOutline", numberKey: "numbered24" },
  { id: 26, coloredKey: "coloredSticker26Pot", outlineKey: "draggableSticker26PotOutline", numberKey: "numbered26" },
  { id: 27, coloredKey: "coloredSticker27BoyHideLamp", outlineKey: "draggableSticker27BoyHideLampOutline", numberKey: "numbered27" },
  { id: 28, coloredKey: "coloredSticker28DotSusu", outlineKey: "draggableSticker28DotSusuOutline", numberKey: "numbered28" },
  { id: 29, coloredKey: "coloredSticker29Yarn", outlineKey: "draggableSticker29YarnOutline", numberKey: "numbered29" },
  { id: 15, coloredKey: "coloredSticker15Water", outlineKey: "draggableSticker15WaterOutline", numberKey: "numbered15" },
  { id: 30, coloredKey: "coloredSticker30Dekorasi", outlineKey: "draggableSticker30DekorasiOutline", numberKey: "numbered30" },
  { id: 32, coloredKey: "coloredSticker32BoyDudukSila", outlineKey: "draggableSticker32BoyDudukSilaOutline", numberKey: "numbered32" },
  { id: 33, coloredKey: "coloredSticker33TongSampah", outlineKey: "draggableSticker33TongSampahOutline", numberKey: "numbered33" },
  { id: 37, coloredKey: "coloredSticker37BoyTiduran", outlineKey: "draggableSticker37BoyTiduranOutline", numberKey: "numbered37" },
  { id: 34, coloredKey: "coloredSticker34Kaktus", outlineKey: "draggableSticker34KaktusOutline", numberKey: "numbered34" },
  { id: 35, coloredKey: "coloredSticker35BoyCookie", outlineKey: "draggableSticker35BoyCookieOutline", numberKey: "numbered35" },
  { id: 36, coloredKey: "coloredSticker36BoyPlane", outlineKey: "draggableSticker36BoyPlaneOutline", numberKey: "numbered36" },
  { id: 49, coloredKey: "coloredSticker49BalokAngka", outlineKey: "draggableSticker49BalokAngkaOutline", numberKey: "numbered49" },
  { id: 38, coloredKey: "coloredSticker38BoyLaper", outlineKey: "draggableSticker38BoyLaperOutline", numberKey: "numbered38" },
  { id: 39, coloredKey: "coloredSticker39BapakMauMakan", outlineKey: "draggableSticker39BapakMauMakanOutline", numberKey: "numbered39" },
  { id: 40, coloredKey: "coloredSticker40GirlTea1", outlineKey: "draggableSticker40GirlTea1Outline", numberKey: "numbered40" },
  { id: 12, coloredKey: "coloredSticker12Buku", outlineKey: "draggableSticker12BukuOutline", numberKey: "numbered12" },
  { id: 50, coloredKey: "coloredSticker50Blanket", outlineKey: "draggableSticker50BlanketOutline", numberKey: "numbered50" },
  { id: 41, coloredKey: "coloredSticker41BoyTelp", outlineKey: "draggableSticker41BoyTelpOutline", numberKey: "numbered41" },
  { id: 43, coloredKey: "coloredSticker43Teh", outlineKey: "draggableSticker43TehOutline", numberKey: "numbered43" },
  { id: 44, coloredKey: "coloredSticker44GirlRead", outlineKey: "draggableSticker44GirlReadOutline", numberKey: "numbered44" },
  { id: 45, coloredKey: "coloredSticker45GantunganTopi", outlineKey: "draggableSticker45GantunganTopiOutline", numberKey: "numbered45" },
  { id: 46, coloredKey: "coloredSticker46Truck", outlineKey: "draggableSticker46TruckOutline", numberKey: "numbered46" },
  { id: 48, coloredKey: "coloredSticker48GirlBoneka", outlineKey: "draggableSticker48GirlBonekaOutline", numberKey: "numbered48" },
  { id: 42, coloredKey: "coloredSticker42Cicak", outlineKey: "draggableSticker42CicakOutline", numberKey: "numbered42" },
  { id: 16, coloredKey: "coloredSticker16Remote", outlineKey: "draggableSticker16RemoteOutline", numberKey: "numbered16" },
];

export class Game extends Phaser.Scene {
  constructor() {
    super("Game");
  }

  init() {
    console.log("%cSCENE::Game", "color: #fff; background: #f0f;");
  }

  adNetworkSetup() {
    adStart();
    onAudioVolumeChange(this.scene);
  }

  applyHandCursor() {
    const handImage = this.textures.get("handIcon")?.getSourceImage?.();
    if (!handImage) {
      return;
    }

    const cursorSize = 64;
    const canvas = document.createElement("canvas");
    canvas.width = cursorSize;
    canvas.height = cursorSize;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const sourceWidth = handImage.naturalWidth || handImage.width || cursorSize;
    const sourceHeight = handImage.naturalHeight || handImage.height || cursorSize;
    const scale = Math.min(cursorSize / sourceWidth, cursorSize / sourceHeight);
    const drawWidth = sourceWidth * scale;
    const drawHeight = sourceHeight * scale;
    ctx.drawImage(
      handImage,
      (cursorSize - drawWidth) * 0.5,
      (cursorSize - drawHeight) * 0.5,
      drawWidth,
      drawHeight,
    );

    const cursorUrl = canvas.toDataURL("image/png");
    this.handCursor = "none";
    this.input.setDefaultCursor(this.handCursor);
    document.documentElement.style.cursor = this.handCursor;
    document.body.style.cursor = this.handCursor;
    if (this.game?.canvas?.style) {
      this.game.canvas.style.cursor = this.handCursor;
    }
    if (this.game?.canvas?.parentElement?.style) {
      this.game.canvas.parentElement.style.cursor = this.handCursor;
    }
    if (!this.handCursorStyle) {
      this.handCursorStyle = document.createElement("style");
      document.head.appendChild(this.handCursorStyle);
    }
    this.handCursorStyle.textContent = `
      *,
      html,
      body,
      #app,
      #app *,
      #ad-container,
      #ad-container *,
      canvas {
        cursor: ${this.handCursor} !important;
      }
`;
    if (!this.handCursorOverlay) {
      this.handCursorOverlay = document.createElement("div");
      this.handCursorOverlay.setAttribute("aria-hidden", "true");
      document.body.appendChild(this.handCursorOverlay);
      window.addEventListener("pointermove", (event) => {
        if (!this.handCursorOverlay) {
          return;
        }
        this.handCursorOverlay.style.transform = `translate(${event.clientX - 18}px, ${event.clientY - 12}px)`;
      }, { passive: true });
    }
    this.handCursorOverlay.style.cssText = `
      position: fixed;
      left: 0;
      top: 0;
      width: ${cursorSize}px;
      height: ${cursorSize}px;
      pointer-events: none;
      z-index: 2147483647;
      background: url("${cursorUrl}") center / contain no-repeat;
      transform: translate(-100px, -100px);
    `;
  }

  create() {
    this.adNetworkSetup();
    this.applyHandCursor();
    this.bgmSfx = this.sound.add("bgm", { loop: true, volume: 0.2 });
    this.correctSfx = this.sound.add("audioCorrectAnswer", { volume: 0.35 });
    this.wrongSfx = this.sound.add("audioWrongAnswer", { volume: 0.3 });
    this.finishedSfx = this.sound.add("audioFinished", { volume: 0.4 });
    this.setupHtmlAudioFallback();
    this.hasStartedBgm = false;

    this.batchIndex = 0;
    this.completedCount = 0;
    this.currentBatch = [];
    this.targetNodes = new Map();
    this.draggableNodes = new Map();
    this.placedNodes = [];
    this.motionGhosts = [];
    this.isDragging = false;

    this.background = this.add
      .image(0, 0, "backgroundBgColoredWhiteExtended1")
      .setOrigin(0.5)
      .setDepth(-10);
    this.wallLine = this.add
      .rectangle(0, 0, 1, 2, 0x222222, 1)
      .setOrigin(0, 0.5)
      .setDepth(-11)
      .setVisible(false);
    this.tray = this.add.image(0, 0, "blueCointainer").setOrigin(0.5).setDepth(200);
    this.handGuide = this.add
      .image(0, 0, "handIcon")
      .setOrigin(0.25, 0.15)
      .setDepth(250)
      .setVisible(false);

    this.createAllTargets();

    this.input.on("dragstart", this.handleDragStart, this);
    this.input.on("drag", this.handleDrag, this);
    this.input.on("dragend", this.handleDragEnd, this);
    this.input.on("pointerdown", () => {
      this.startAudioOnFirstInteraction();
      this.resetIdleGuide();
    });

    this.onViewportLayoutChange = () => {
      this.applyResponsiveLayout(this.scale.gameSize);
      if (this.viewportLayoutTimeout) {
        window.clearTimeout(this.viewportLayoutTimeout);
      }
      this.viewportLayoutTimeout = window.setTimeout(() => {
        this.applyResponsiveLayout(this.scale.gameSize);
        this.viewportLayoutTimeout = null;
      }, 120);
    };
    window.addEventListener("resize", this.onViewportLayoutChange);
    window.addEventListener("orientationchange", this.onViewportLayoutChange);
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", this.onViewportLayoutChange);
    }

    this.scale.on("resize", this.handleResize, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off("resize", this.handleResize, this);
      this.input.off("dragstart", this.handleDragStart, this);
      this.input.off("drag", this.handleDrag, this);
      this.input.off("dragend", this.handleDragEnd, this);
      this.clearIdleGuide();
      this.removeHtmlAudioLifecycle();
      this.pauseHtmlAudio(this.htmlBgmSfx);
      this.pauseHtmlAudio(this.htmlCorrectSfx, true);
      this.pauseHtmlAudio(this.htmlWrongSfx, true);
      this.pauseHtmlAudio(this.htmlFinishedSfx, true);

      if (this.onViewportLayoutChange) {
        window.removeEventListener("resize", this.onViewportLayoutChange);
        window.removeEventListener("orientationchange", this.onViewportLayoutChange);
        if (window.visualViewport) {
          window.visualViewport.removeEventListener("resize", this.onViewportLayoutChange);
        }
      }
      if (this.viewportLayoutTimeout) {
        window.clearTimeout(this.viewportLayoutTimeout);
        this.viewportLayoutTimeout = null;
      }
    });

    this.applyResponsiveLayout(this.scale.gameSize);
    this.showNextBatch();
  }

  showNextBatch() {
    this.clearBatchNodes();
    this.currentBatch = STICKERS.slice(this.batchIndex, this.batchIndex + BATCH_SIZE);

    if (!this.currentBatch.length) {
      this.finishGame();
      return;
    }

    this.currentBatch.forEach((sticker) => {
      const draggable = this.createDraggableNode(sticker);

      this.draggableNodes.set(sticker.id, draggable);

      const target = this.targetNodes.get(sticker.id);
      if (target) {
        target.setVisible(true);
      }
    });

    this.layoutGameObjects();
    this.resetIdleGuide();
  }

  createTargetNode(sticker) {
    const targetLayout = TARGET_LAYOUT[sticker.id];
    const depth = targetLayout ? targetLayout.depth : 2;
    const numX = targetLayout && targetLayout.numX ? targetLayout.numX : 0;
    const numY = targetLayout && targetLayout.numY ? targetLayout.numY : 0;

    // Draw the empty target outline above all placed stickers (which go up to ~40)
    // but keep it behind the tray (which is 100)
    const container = this.add.container(0, 0).setDepth(90 + depth);
    const outline = this.add.image(0, 0, sticker.numberKey).setOrigin(0.5);
    const number = this.add
      .text(numX, numY, String(sticker.id), {
        fontFamily: "Arial",
        fontSize: "34px",
        fontStyle: "700",
        color: "#222222",
        align: "center",
      })
      .setOrigin(0.5);

    container.add([outline, number]);
    container.sticker = sticker;
    container.outline = outline;
    container.number = number;
    container.isPlaced = false;
    container.setVisible(DEBUG_SHOW_ALL_TARGETS);
    return container;
  }

  createAllTargets() {
    STICKERS.forEach((sticker) => {
      if (!this.targetNodes.has(sticker.id)) {
        this.targetNodes.set(sticker.id, this.createTargetNode(sticker));
      }
    });
  }

  createDraggableNode(sticker) {
    const container = this.add.container(0, 0).setDepth(210);
    const image = this.add.image(0, 0, sticker.outlineKey).setOrigin(0.5);
    const badgeCircle = this.add.circle(0, 0, 34, 0xffffff, 1).setStrokeStyle(4, 0x222222, 1);
    const badgeText = this.add
      .text(0, 0, String(sticker.id), {
        fontFamily: "Arial",
        fontSize: "34px",
        fontStyle: "700",
        color: "#222222",
        align: "center",
      })
      .setOrigin(0.5);

    container.add([badgeCircle, badgeText, image]);
    container.setSize(image.width, image.height);
    container.sticker = sticker;
    container.image = image;
    container.inputTarget = image;
    container.badgeCircle = badgeCircle;
    container.badgeText = badgeText;
    container.isPlaced = false;
    container.homeX = 0;
    container.homeY = 0;
    container.baseScale = 1;

    image.sticker = sticker;
    image.dragContainer = container;
    image.setInteractive({ cursor: this.handCursor || "pointer" });
    this.input.setDraggable(image);
    return container;
  }

  clearBatchNodes() {
    this.clearIdleGuide();
    this.draggableNodes.forEach((node) => node.destroy(true));
    this.draggableNodes.clear();
    this.motionGhosts.forEach((ghost) => ghost.destroy());
    this.motionGhosts = [];
  }

  applyBackgroundLayout(width, height, isLandscape, viewportAspect) {
    if (!this.background) {
      return;
    }

    const backgroundKey = isLandscape
      ? "backgroundBgColoredWhiteExtended1Landscape"
      : "backgroundBgColoredWhiteExtended1";
    if (this.background.texture?.key !== backgroundKey) {
      this.background.setTexture(backgroundKey);
    }

    const sourceWidth = Math.max(this.background.width || 1, 1);
    const sourceHeight = Math.max(this.background.height || 1, 1);
    // Portrait contains the room art so device aspect changes do not crop or zoom it.
    // Landscape keeps the room art fitted by height, then extends the wall line
    // across the viewport so the composition matches the reference.
    const scale = isLandscape
      ? height / sourceHeight
      : Math.min(width / sourceWidth, height / sourceHeight);
    const backgroundX = width * 0.5;
    const backgroundY = isLandscape
      ? height * 0.5 + height * LANDSCAPE_BACKGROUND_TOP_OFFSET
      : (sourceHeight * scale) * 0.5;
    this.background.setPosition(backgroundX, backgroundY);
    this.background.setScale(scale);
    this.backgroundBounds = {
      x: backgroundX - (sourceWidth * scale) * 0.5,
      y: backgroundY - (sourceHeight * scale) * 0.5,
      width: sourceWidth * scale,
      height: sourceHeight * scale,
    };

    if (this.wallLine) {
      const wallY = this.backgroundBounds.y + sourceHeight * BACKGROUND_WALL_Y_RATIO * scale;
      this.wallLine
        .setVisible(isLandscape)
        .setPosition(0, wallY)
        .setSize(width, Math.max(1, scale * 1.5));
    }
  }

  getVisibleBoardBounds(width, height) {
    const artBoard = this.backgroundBounds || { x: 0, y: 0, width, height };
    const left = Math.max(artBoard.x, 0);
    const top = Math.max(artBoard.y, 0);
    const right = Math.min(artBoard.x + artBoard.width, width);
    const bottom = Math.min(artBoard.y + artBoard.height, height);
    const visibleWidth = right - left;
    const visibleHeight = bottom - top;

    if (visibleWidth <= 0 || visibleHeight <= 0) {
      return artBoard;
    }

    return {
      x: left,
      y: top,
      width: visibleWidth,
      height: visibleHeight,
    };
  }

  applyResponsiveLayout(gameSize) {
    const width = Math.max(gameSize?.width || this.scale.width, 1);
    const height = Math.max(gameSize?.height || this.scale.height, 1);
    const viewportWidth = Math.max(
      Math.round(window.visualViewport?.width || window.innerWidth || width),
      1,
    );
    const viewportHeight = Math.max(
      Math.round(window.visualViewport?.height || window.innerHeight || height),
      1,
    );
    const viewportAspect = viewportWidth / viewportHeight;
    const isLandscape = viewportWidth > viewportHeight;

    this.applyBackgroundLayout(width, height, isLandscape, viewportAspect);
    this.currentLayout = this.computeLayout(width, height, isLandscape);
    this.layoutGameObjects();
    this.resetIdleGuide();
  }

  computeLayout(width, height, isLandscape) {
    const board = { x: 0, y: 0, width, height };
    const isTabletPortrait = !isLandscape && Math.min(width, height) >= 700;
    const trayMinHeight = isLandscape ? Math.min(90, board.height * 0.2) : Math.min(210, board.height * 0.2);
    const trayMaxHeight = isLandscape ? Math.min(160, board.height * 0.24) : Math.min(390, board.height * 0.28);
    const trayHeight = Phaser.Math.Clamp(board.height * (isLandscape ? 0.216 : 0.205), trayMinHeight, trayMaxHeight);
    const trayTop = board.y + board.height - trayHeight;
    const trayBottom = board.y + board.height;
    const trayY = board.y + board.height - trayHeight * 0.5;
    const boardInsetX = board.width * 0.015;
    const boardTop = board.y + board.height * 0.02;
    const boardBottom = board.y + board.height - trayHeight - board.height * 0.025;
    const playLeft = board.x + boardInsetX;
    const playWidth = board.width - boardInsetX * 2;
    const playTop = boardTop;
    const playBottom = Math.max(boardBottom, playTop + board.height * 0.45);
    const playHeight = Math.max(playBottom - playTop, board.height * 0.45);
    const landscapeTargetScale = isLandscape ? LANDSCAPE_TARGET_SCALE : 1;
    const targetArea = this.backgroundBounds
      ? this.backgroundBounds
      : board;
    const contentCenterX = isLandscape
      ? board.x + board.width * 0.535
      : board.x + board.width * 0.5;
    const targetBandWidth = isLandscape
      ? Math.min(board.width * 0.34, board.height * 0.62)
      : board.width;
    const draggableBandWidth = isLandscape
      ? Math.min(board.width * 0.5, board.height * 0.82)
      : playWidth;
    const targetBandLeft = contentCenterX - targetBandWidth * 0.5;
    const draggableBandLeft = contentCenterX - draggableBandWidth * 0.5;
    const targetY = playTop + playHeight * 0.68;
    const targetXs = [
      playLeft + playWidth * 0.22,
      playLeft + playWidth * 0.5,
      playLeft + playWidth * 0.78,
    ];
    const draggableXs = [
      draggableBandLeft + draggableBandWidth * 0.19,
      draggableBandLeft + draggableBandWidth * 0.5,
      draggableBandLeft + draggableBandWidth * 0.81,
    ];

    return {
      width,
      height,
      isLandscape,
      isTabletPortrait,
      board,
      playLeft,
      playWidth,
      playTop,
      playBottom,
      playHeight,
      targetBandLeft,
      targetBandWidth,
      targetY,
      targetXs,
      draggableXs,
      trayHeight,
      trayTop,
      trayBottom,
      trayY,
      targetArea,
      landscapeTargetScale,
      snapDistance: Math.max(Math.min(playWidth, playHeight) * SNAP_DISTANCE_RATIO, 34),
    };
  }

  layoutGameObjects() {
    if (!this.currentLayout) {
      return;
    }

    const layout = this.currentLayout;
    if (this.tray) {
      this.tray
        .setPosition(layout.board.x + layout.board.width * 0.5, layout.trayY)
        .setDepth(200);

      if (layout.isLandscape) {
        this.tray.setDisplaySize(layout.board.width, layout.trayHeight);
      } else {
        const trayScale = Math.max(
          layout.board.width / this.tray.width,
          layout.trayHeight / this.tray.height,
        );
        this.tray.setScale(trayScale);
      }
    }

    this.targetNodes.forEach((target) => {
      const targetLayout = TARGET_LAYOUT[target.sticker.id];
      if (!targetLayout) {
        return;
      }

      const xRatio = this.getTargetLayoutValue(targetLayout, "x");
      const yRatio = this.getTargetLayoutValue(targetLayout, "y");
      const sizeRatio = this.getTargetLayoutValue(targetLayout, "size");
      this.layoutTargetNode(
        target,
        this.getTargetX(xRatio),
        layout.targetArea.y + layout.targetArea.height * yRatio,
        sizeRatio,
        targetLayout,
      );
    });
    this.layoutPlacedImages();

    this.currentBatch.forEach((sticker, index) => {
      const draggable = this.draggableNodes.get(sticker.id);
      const dragX = layout.draggableXs[index] ?? layout.width * 0.5;
      const dragY = layout.trayY;

      if (draggable && !draggable.isPlaced && !draggable.isDragging) {
        this.layoutDraggableNode(draggable, dragX, dragY);
      }
    });
  }

  layoutTargetNode(target, x, y, sizeRatio = 0.16, targetLayout = null) {
    const widthBasis = this.currentLayout.targetArea
      ? Math.min(this.currentLayout.targetArea.width, this.currentLayout.targetArea.height * 1.1)
      : this.currentLayout.board.width;
    const maxWidth = widthBasis * sizeRatio;
    const maxHeight = Math.min(this.currentLayout.targetArea.height, this.currentLayout.board.height) * sizeRatio * 1.15;
    const sourceWidth = Math.max(target.outline.width, 1);
    const sourceHeight = Math.max(target.outline.height, 1);
    const scale = Math.min(maxWidth / sourceWidth, maxHeight / sourceHeight, 1.15)
      * this.currentLayout.landscapeTargetScale;
    const numberScale = Math.min(1.2 / scale, Math.max(0.26 / scale, 0.62));
    const margin = Math.max(this.currentLayout.board.width * 0.025, 8);
    const halfWidth = sourceWidth * scale * 0.5;
    const halfHeight = sourceHeight * scale * 0.5;
    const minX = targetLayout?.allowLeftPlacement
      ? this.currentLayout.board.x - halfWidth * 0.35
      : this.currentLayout.board.x + halfWidth + margin;
    const safeX = Phaser.Math.Clamp(
      x,
      minX,
      this.currentLayout.board.x + this.currentLayout.board.width - halfWidth - margin,
    );
    const safeY = Phaser.Math.Clamp(
      y,
      targetLayout?.allowTopPlacement
        ? this.currentLayout.board.y + halfHeight
        : this.currentLayout.playTop + halfHeight + margin,
      this.currentLayout.playBottom - halfHeight - margin,
    );

    target.setPosition(safeX, safeY).setScale(scale);
    target.number.setScale(numberScale);
    target.dropX = safeX;
    target.dropY = safeY;
    target.dropScale = scale;
  }

  layoutPlacedImages() {
    this.placedNodes.forEach((placed) => this.layoutPlacedImage(placed));
  }

  layoutPlacedImage(placed) {
    const targetLayout = TARGET_LAYOUT[placed.stickerId];
    if (!this.currentLayout || !targetLayout) {
      return;
    }

    const target = this.targetNodes.get(placed.stickerId);
    if (target) {
      placed
        .setPosition(target.dropX, target.dropY)
        .setScale(this.getPlacedScaleFromTarget(placed, target));
      return;
    }

    const xRatio = this.getTargetLayoutValue(targetLayout, "x");
    const yRatio = this.getTargetLayoutValue(targetLayout, "y");
    const boardX = this.getTargetX(xRatio);
    const y = this.currentLayout.targetArea.y + this.currentLayout.targetArea.height * yRatio;
    placed.setPosition(boardX, y).setScale(this.getPlacedScaleFromLayout(placed, targetLayout));
  }

  getTargetX(ratio) {
    return this.currentLayout.targetArea.x + this.currentLayout.targetArea.width * ratio;
  }

  getTargetLayoutValue(targetLayout, key) {
    const tabletPortraitKey = `tabletPortrait${key[0].toUpperCase()}${key.slice(1)}`;
    if (this.currentLayout?.isTabletPortrait && targetLayout[tabletPortraitKey] !== undefined) {
      return targetLayout[tabletPortraitKey];
    }

    const landscapeKey = `landscape${key[0].toUpperCase()}${key.slice(1)}`;
    if (this.currentLayout?.isLandscape && targetLayout[landscapeKey] !== undefined) {
      return targetLayout[landscapeKey];
    }

    return targetLayout[key];
  }

  layoutDraggableNode(draggable, x, y) {
    const maxWidth = this.currentLayout.playWidth * 0.31;
    const maxHeight = this.currentLayout.trayHeight * (this.currentLayout.isLandscape ? 0.68 : 0.85);
    const sourceWidth = Math.max(draggable.image.width, 1);
    const sourceHeight = Math.max(draggable.image.height, 1);
    const scaleMultiplier = this.currentLayout.isLandscape
      ? LANDSCAPE_DRAGGABLE_STICKER_SCALE
      : PORTRAIT_DRAGGABLE_STICKER_SCALE;
    const scale = Math.min(maxWidth / sourceWidth, maxHeight / sourceHeight, 1.05) * scaleMultiplier;
    const margin = Math.max(this.currentLayout.board.width * 0.025, 8);
    const halfWidth = sourceWidth * scale * 0.5;
    const halfHeight = sourceHeight * scale * 0.5;
    const safeX = Phaser.Math.Clamp(
      x,
      this.currentLayout.board.x + halfWidth + margin,
      this.currentLayout.board.x + this.currentLayout.board.width - halfWidth - margin,
    );
    const minY = this.currentLayout.trayTop + halfHeight + margin;
    const maxY = this.currentLayout.trayBottom - halfHeight - margin;
    const safeY = minY <= maxY
      ? Phaser.Math.Clamp(this.currentLayout.isLandscape ? this.currentLayout.trayY : y, minY, maxY)
      : this.currentLayout.trayY;

    draggable.homeX = safeX;
    draggable.homeY = safeY;
    draggable.baseScale = scale;
    draggable.setPosition(safeX, safeY).setScale(scale);
    const badgeX = sourceWidth * 0.25;
    const badgeY = -sourceHeight * 0.28;
    const badgeTargetScale = this.currentLayout.isLandscape
      ? LANDSCAPE_DRAGGABLE_BADGE_SCALE
      : PORTRAIT_DRAGGABLE_BADGE_SCALE;
    const badgeScale = Math.min(badgeTargetScale / scale, 1.7);
    draggable.badgeCircle.setPosition(badgeX, badgeY).setScale(badgeScale);
    draggable.badgeText.setPosition(badgeX, badgeY).setScale(badgeScale);
  }

  handleResize(gameSize) {
    const width = Math.max(gameSize.width || this.scale.width, 1);
    const height = Math.max(gameSize.height || this.scale.height, 1);
    this.cameras.main.setSize(width, height);
    this.applyResponsiveLayout({ width, height });
  }

  resolveDraggableNode(gameObject) {
    return gameObject?.dragContainer || gameObject;
  }

  handleDragStart(_pointer, gameObject) {
    const draggable = this.resolveDraggableNode(gameObject);
    if (!draggable?.sticker || draggable.isPlaced) {
      return;
    }

    this.clearIdleGuide();
    this.startAudioOnFirstInteraction();
    this.isDragging = true;
    draggable.isDragging = true;
    draggable.setDepth(220);
    draggable.setScale(draggable.baseScale * 1.08);
    this.createMotionGhosts(draggable);
  }

  handleDrag(pointer, gameObject) {
    const draggable = this.resolveDraggableNode(gameObject);
    if (!draggable?.sticker || draggable.isPlaced) {
      return;
    }

    draggable.setPosition(pointer.x, pointer.y);
    this.updateMotionGhosts(draggable);
  }

  handleDragEnd(_pointer, gameObject) {
    const draggable = this.resolveDraggableNode(gameObject);
    if (!draggable?.sticker || draggable.isPlaced) {
      return;
    }

    this.isDragging = false;
    draggable.isDragging = false;
    this.fadeMotionGhosts();

    const target = this.targetNodes.get(draggable.sticker.id);
    const distance = target
      ? Phaser.Math.Distance.Between(draggable.x, draggable.y, target.dropX, target.dropY)
      : Number.POSITIVE_INFINITY;

    if (target && distance <= this.currentLayout.snapDistance) {
      this.placeSticker(draggable, target);
      return;
    }

    this.playWrongSound();
    this.tweens.add({
      targets: draggable,
      x: draggable.homeX,
      y: draggable.homeY,
      scale: draggable.baseScale,
      duration: 260,
      ease: "Back.Out",
      onComplete: () => this.resetIdleGuide(),
    });
  }

  placeSticker(draggable, target) {
    draggable.isPlaced = true;
    draggable.inputTarget?.disableInteractive();
    target.isPlaced = true;
    target.setVisible(false);

    this.playCorrectSound();

    const targetLayout = TARGET_LAYOUT[draggable.sticker.id];
    const depth = targetLayout ? targetLayout.depth : 4;

    const placed = this.add
      .image(target.dropX, target.dropY, draggable.sticker.coloredKey)
      .setOrigin(0.5)
      .setDepth(depth)
      .setAlpha(0);
    placed.stickerId = draggable.sticker.id;
    this.placedNodes.push(placed);
    this.layoutPlacedImage(placed);

    this.tweens.add({
      targets: draggable,
      x: target.dropX,
      y: target.dropY,
      scale: target.dropScale,
      duration: 160,
      ease: "Quad.Out",
      onComplete: () => draggable.setVisible(false),
    });
    this.tweens.add({
      targets: placed,
      alpha: { from: 0, to: 1 },
      scale: { from: placed.scale * 0.9, to: placed.scale },
      duration: 180,
      ease: "Sine.Out",
    });

    this.playStarBurst(target.dropX, target.dropY, target.dropScale);
    this.completedCount += 1;

    if (this.currentBatch.every((sticker) => this.targetNodes.get(sticker.id)?.isPlaced)) {
      this.time.delayedCall(520, () => {
        this.batchIndex += BATCH_SIZE;
        this.showNextBatch();
      });
      return;
    }

    this.resetIdleGuide();
  }

  getPlacedScale(draggable, target) {
    return this.getPlacedScaleFromTarget(draggable.image, target);
  }

  getPlacedScaleFromLayout(image, targetLayout) {
    const widthBasis = this.currentLayout.targetArea
      ? Math.min(this.currentLayout.targetArea.width, this.currentLayout.targetArea.height * 1.1)
      : this.currentLayout.board.width;
    const sizeRatio = this.getTargetLayoutValue(targetLayout, "size");
    const maxWidth = widthBasis * sizeRatio * 0.98;
    const maxHeight = Math.min(this.currentLayout.targetArea.height, this.currentLayout.board.height) * sizeRatio * 1.12;
    const scale = Math.min(
      maxWidth / Math.max(image.width, 1),
      maxHeight / Math.max(image.height, 1),
      1.15,
    );
    return scale * this.currentLayout.landscapeTargetScale;
  }

  getPlacedScaleFromTarget(image, target) {
    const maxWidth = target.outline.width * target.dropScale * 0.98;
    const maxHeight = target.outline.height * target.dropScale * 0.98;
    return Math.min(
      maxWidth / Math.max(image.width, 1),
      maxHeight / Math.max(image.height, 1),
      target.dropScale * 1.2,
    );
  }

  createMotionGhosts(draggable) {
    this.motionGhosts.forEach((ghost) => ghost.destroy());
    this.motionGhosts = [0.18, 0.12, 0.07].map((alpha, index) =>
      this.add
        .image(draggable.x, draggable.y, draggable.sticker.outlineKey)
        .setOrigin(0.5)
        .setScale(draggable.scale)
        .setAlpha(alpha)
        .setTint(0x93c8ff)
        .setDepth(45 - index),
    );
  }

  updateMotionGhosts(draggable) {
    this.motionGhosts.forEach((ghost, index) => {
      this.tweens.killTweensOf(ghost);
      this.tweens.add({
        targets: ghost,
        x: draggable.x,
        y: draggable.y,
        scale: draggable.scale * (1 + index * 0.04),
        duration: 55 + index * 45,
        ease: "Sine.Out",
      });
    });
  }

  fadeMotionGhosts() {
    this.motionGhosts.forEach((ghost) => {
      this.tweens.add({
        targets: ghost,
        alpha: 0,
        duration: 140,
        onComplete: () => ghost.destroy(),
      });
    });
    this.motionGhosts = [];
  }

  playStarBurst(x, y, targetScale) {
    const burst = this.add
      .image(x, y, "starBurst")
      .setOrigin(0.5)
      .setScale(targetScale * 0.18)
      .setAlpha(0.95)
      .setDepth(20);

    this.tweens.add({
      targets: burst,
      scale: targetScale * 0.55,
      alpha: 0,
      angle: 35,
      duration: 420,
      ease: "Cubic.Out",
      onComplete: () => burst.destroy(),
    });
  }

  playBackgroundCompleteBurst() {
    const width = this.currentLayout?.width || this.scale.width;
    const height = this.currentLayout?.height || this.scale.height;
    const centerX = width * 0.5;
    const centerY = height * 0.48;
    const baseScale = Math.min(width, height) / 900;

    const flash = this.add
      .circle(centerX, centerY, Math.min(width, height) * 0.2, 0xffffff, 0.28)
      .setDepth(18);

    this.tweens.add({
      targets: flash,
      scale: 2.4,
      alpha: 0,
      duration: 520,
      ease: "Cubic.Out",
      onComplete: () => flash.destroy(),
    });

    for (let index = 0; index < 12; index += 1) {
      const angle = Phaser.Math.DegToRad((360 / 12) * index + Phaser.Math.Between(-12, 12));
      const distance = Phaser.Math.Between(55, 170) * baseScale;
      const burst = this.add
        .image(centerX, centerY, "starBurst")
        .setOrigin(0.5)
        .setScale(baseScale * Phaser.Math.FloatBetween(0.1, 0.22))
        .setAlpha(0.95)
        .setAngle(Phaser.Math.Between(0, 360))
        .setDepth(19);

      this.tweens.add({
        targets: burst,
        x: centerX + Math.cos(angle) * distance,
        y: centerY + Math.sin(angle) * distance,
        scale: baseScale * Phaser.Math.FloatBetween(0.28, 0.5),
        alpha: 0,
        angle: burst.angle + Phaser.Math.Between(45, 150),
        duration: Phaser.Math.Between(520, 760),
        ease: "Cubic.Out",
        onComplete: () => burst.destroy(),
      });
    }
  }

  resetIdleGuide() {
    this.clearIdleGuide();
    this.idleGuideTimer = this.time.delayedCall(IDLE_HINT_DELAY, () => this.showIdleGuide());
  }

  clearIdleGuide() {
    if (this.idleGuideTimer) {
      this.idleGuideTimer.remove(false);
      this.idleGuideTimer = null;
    }
    if (this.handGuideTween) {
      this.handGuideTween.stop();
      this.handGuideTween = null;
    }
    if (this.handGuide) {
      this.handGuide.setVisible(false);
    }
  }

  showIdleGuide() {
    if (this.isDragging || !this.handGuide) {
      return;
    }

    const draggable = [...this.draggableNodes.values()]
      .filter((node) => node.active && !node.isPlaced)
      .sort((a, b) => b.x - a.x)[0];
    if (!draggable) {
      return;
    }

    const target = this.targetNodes.get(draggable.sticker.id);
    if (!target || target.isPlaced) {
      return;
    }

    const handScale = Math.min(this.currentLayout.width / 1080, this.currentLayout.height / 1920) * 1.15;
    this.handGuide
      .setVisible(true)
      .setAlpha(0)
      .setScale(handScale)
      .setPosition(draggable.x + draggable.displayWidth * 0.18, draggable.y + draggable.displayHeight * 0.08);

    this.handGuideTween = this.tweens.add({
      targets: this.handGuide,
      x: target.dropX + target.outline.displayWidth * 0.1,
      y: target.dropY + target.outline.displayHeight * 0.05,
      alpha: { from: 1, to: 0.25 },
      duration: 900,
      ease: "Sine.InOut",
      repeat: -1,
      repeatDelay: 280,
      onRepeat: () => {
        this.handGuide
          .setAlpha(1)
          .setPosition(draggable.x + draggable.displayWidth * 0.18, draggable.y + draggable.displayHeight * 0.08);
      },
    });
  }

  unlockMobileAudio(onUnlocked = null) {
    const soundManager = this.sound;
    const context = this.sound?.context;
    const markUnlocked = () => {
      if (soundManager) {
        soundManager.locked = false;
        soundManager.unlocked = true;
      }
    };

    if (context && (context.state === "suspended" || context.state === "interrupted") && typeof context.resume === "function") {
      const resumePromise = context.resume();
      if (resumePromise?.then) {
        resumePromise
          .then(() => {
            markUnlocked();
            if (typeof onUnlocked === "function") {
              onUnlocked();
            }
          })
          .catch(() => {});
      }
      return;
    }

    markUnlocked();
    if (typeof onUnlocked === "function") {
      onUnlocked();
    }
  }

  createHtmlAudio(src, loop, volume) {
    if (typeof Audio === "undefined") {
      return null;
    }

    const audio = new Audio(src);
    audio.loop = loop;
    audio.volume = volume;
    audio.preload = "auto";
    audio.setAttribute("playsinline", "true");
    audio.setAttribute("webkit-playsinline", "true");
    audio.load();
    return audio;
  }

  setupHtmlAudioFallback() {
    this.htmlBgmSfx = this.createHtmlAudio(audioBGMMP3, true, 0.2);
    this.htmlCorrectSfx = this.createHtmlAudio(audioCorrectAnswerMP3, false, 0.35);
    this.htmlWrongSfx = this.createHtmlAudio(audioWrongAnswerMP3, false, 0.3);
    this.htmlFinishedSfx = this.createHtmlAudio(audioFinishedMP3, false, 0.4);
    this.hasUnlockedHtmlSfx = false;
    this.setupHtmlAudioLifecycle();
  }

  playHtmlAudio(audio, restart = false, onRejected = null) {
    if (!audio) {
      return false;
    }

    if (restart) {
      try {
        audio.currentTime = 0;
      } catch {
        // Some mobile WebViews briefly reject seeking before playback unlocks.
      }
    }

    const playPromise = audio.play();
    if (playPromise?.catch) {
      playPromise.catch(() => {
        if (typeof onRejected === "function") {
          onRejected();
        }
      });
    }
    return true;
  }

  pauseHtmlAudio(audio, reset = false) {
    if (!audio) {
      return;
    }

    audio.pause();
    if (reset) {
      try {
        audio.currentTime = 0;
      } catch {
        // Some mobile WebViews briefly reject seeking before playback unlocks.
      }
    }
  }

  setupHtmlAudioLifecycle() {
    this.wasHtmlBgmPlayingBeforeHide = false;
    this.handlePageHidden = () => {
      this.wasHtmlBgmPlayingBeforeHide = !!this.htmlBgmSfx && !this.htmlBgmSfx.paused;
      this.pauseHtmlAudio(this.htmlBgmSfx);
      this.pauseHtmlAudio(this.htmlCorrectSfx, true);
      this.pauseHtmlAudio(this.htmlWrongSfx, true);
      this.pauseHtmlAudio(this.htmlFinishedSfx, true);
      if (this.bgmSfx?.isPlaying) {
        this.bgmSfx.pause();
      }
    };
    this.handlePageShown = () => {
      if (this.hasStartedBgm && this.wasHtmlBgmPlayingBeforeHide && this.scene.isActive()) {
        this.playHtmlAudio(this.htmlBgmSfx);
      }
    };
    this.handleVisibilityChange = () => {
      if (document.hidden) {
        this.handlePageHidden();
      } else {
        this.handlePageShown();
      }
    };

    document.addEventListener("visibilitychange", this.handleVisibilityChange);
    window.addEventListener("pagehide", this.handlePageHidden);
    window.addEventListener("pageshow", this.handlePageShown);
    window.addEventListener("blur", this.handlePageHidden);
    window.addEventListener("focus", this.handlePageShown);
  }

  removeHtmlAudioLifecycle() {
    if (this.handleVisibilityChange) {
      document.removeEventListener("visibilitychange", this.handleVisibilityChange);
    }
    if (this.handlePageHidden) {
      window.removeEventListener("pagehide", this.handlePageHidden);
      window.removeEventListener("blur", this.handlePageHidden);
    }
    if (this.handlePageShown) {
      window.removeEventListener("pageshow", this.handlePageShown);
      window.removeEventListener("focus", this.handlePageShown);
    }
  }

  unlockHtmlSfx() {
    if (this.hasUnlockedHtmlSfx) {
      return;
    }

    this.hasUnlockedHtmlSfx = true;
    [this.htmlCorrectSfx, this.htmlWrongSfx, this.htmlFinishedSfx].forEach((audio) => {
      if (!audio) {
        return;
      }

      const originalVolume = audio.volume;
      audio.muted = true;
      audio.volume = 0;
      const unlockPromise = audio.play();
      const restore = () => {
        audio.pause();
        try {
          audio.currentTime = 0;
        } catch {
          // Some mobile WebViews briefly reject seeking before playback unlocks.
        }
        audio.volume = originalVolume;
        audio.muted = false;
      };

      if (unlockPromise?.then) {
        unlockPromise.then(restore).catch(restore);
      } else {
        restore();
      }
    });
  }

  playCorrectSound() {
    this.unlockMobileAudio();
    if (this.playHtmlAudio(this.htmlCorrectSfx, true, () => this.correctSfx?.play())) {
      return;
    }
    if (this.correctSfx) {
      this.correctSfx.play();
    } else {
      this.playSwitchComboSound(this.completedCount + 1);
    }
  }

  playWrongSound() {
    this.unlockMobileAudio();
    if (this.playHtmlAudio(this.htmlWrongSfx, true, () => this.wrongSfx?.play())) {
      return;
    }
    if (this.wrongSfx) {
      this.wrongSfx.play();
    } else {
      this.playSwitchSound();
    }
  }

  playFinishedSound() {
    this.unlockMobileAudio();
    if (this.playHtmlAudio(this.htmlFinishedSfx, true, () => this.finishedSfx?.play())) {
      return;
    }
    if (this.finishedSfx) {
      this.finishedSfx.play();
    }
  }

  finishGame() {
    this.clearIdleGuide();
    if (this.background) {
      this.background.setTexture("backgroundBgColoredExtended1");
      this.applyResponsiveLayout(this.scale.gameSize);
    }
    this.playBackgroundCompleteBurst();
    this.time.delayedCall(1050, () => {
      this.pauseBGMSound();
      this.playFinishedSound();
      this.scene.launch("EndScene");
      this.scene.pause();
    });
  }

  playSwitchSound() {
    if (!this.sound || !this.sound.get("switch") || !this.switchSfx) return;
    if (this.switchSfx.isPlaying) {
      this.switchSfx.stop();
    }
    this.switchSfx.play();
  }

  playSwitchComboSound(combo) {
    const normalizedCombo = ((Math.max(combo, 1) - 1) % 3) + 1;
    const comboKey = `switchCombo${normalizedCombo}`;
    if (!this.sound || !this.sound.get(comboKey)) return;

    const comboSfx = this[`switchCombo${normalizedCombo}Sfx`];
    if (!comboSfx) {
      return;
    }

    if (comboSfx.isPlaying) {
      comboSfx.stop();
    }
    comboSfx.play();
  }

  playBGMSound() {
    if (this.playHtmlAudio(this.htmlBgmSfx)) {
      if (this.bgmSfx?.isPlaying) {
        this.bgmSfx.stop();
      }
      return true;
    }
    if (!this.sound || !this.sound.get("bgm")) return false;
    if (!this.bgmSfx) return false;
    if (this.bgmSfx.isPlaying) return true;
    if (this.bgmSfx.isPaused) {
      this.bgmSfx.resume();
      return true;
    }
    return this.bgmSfx.play();
  }

  pauseBGMSound() {
    this.pauseHtmlAudio(this.htmlBgmSfx);
    if (this.bgmSfx?.isPlaying) {
      this.bgmSfx.pause();
    }
  }

  startAudioOnFirstInteraction() {
    if (!this.gameTimerStarted) {
      this.gameTimerStarted = true;
      this.time.delayedCall(60000, () => {
        this.pauseBGMSound();
        this.playFinishedSound();
        this.scene.launch("EndScene");
        this.scene.pause();
      });
    }

    if (this.hasStartedBgm) {
      return;
    }

    const tryStartBgm = () => {
      if (!this.hasStartedBgm) {
        this.hasStartedBgm = this.playBGMSound() || this.bgmSfx?.isPlaying || false;
      }
    };

    this.unlockMobileAudio(tryStartBgm);
    this.unlockHtmlSfx();
    tryStartBgm();
  }
}
