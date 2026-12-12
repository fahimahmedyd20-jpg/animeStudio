import { mkdirSync, writeFileSync } from "node:fs";
import { cartoonCharacter, type CartoonLook } from "@anime-studio/kit";

const root = "apps/desktop/sample/fahim-story";
const chars = root + "/characters";
const scenes = root + "/scenes";
mkdirSync(chars, { recursive: true });
mkdirSync(scenes, { recursive: true });

const boyLook: CartoonLook = {
  name: "Fahim - outdoor",
  build: "teen",
  skin: "#C98F6D",
  hair: "bald",
  hairColor: "#171717",
  hat: "flatCap",
  hatColor: "#F8F7F2",
  top: "blazer",
  topColor: "#F4F0E6",
  top2: "#F4F0E6",
  bottom: "pants",
  bottomColor: "#E9E4D9",
  shoes: "canvas",
  shoeColor: "#4B443D",
  jaw: "round",
  nose: "button",
  limbs: "normal",
};

const girlLook: CartoonLook = {
  name: "Female lead - outdoor niqab",
  build: "teen",
  female: true,
  heavy: 0.12,
  skin: "#090A0D",
  hair: "bald",
  hairColor: "#090A0D",
  top: "dress",
  topColor: "#101115",
  bottom: "longSkirt",
  bottomColor: "#101115",
  shoes: "dress",
  shoeColor: "#101115",
  veil: "#090A0D",
  jaw: "round",
  nose: "button",
};

const boy = cartoonCharacter(boyLook, { style: "anime", anime: "tv" });
const girl = cartoonCharacter(girlLook, { style: "anime", anime: "tv" });
boy.meta = { ...(boy.meta ?? {}), description: "Teen boy, approved outdoor look: white cap, no visible hair, off-white long shirt and loose trousers. Semi-realistic 2D anime-film finish." };
girl.meta = { ...(girl.meta ?? {}), description: "Teen girl, approved outdoor look: loose black burqa and black niqab; face area is fully black with only clearly visible expressive eyes in a narrow eye opening. No hair visible." };
writeFileSync(chars + "/male-lead.toon.json", JSON.stringify(boy, null, 2));
writeFileSync(chars + "/female-lead.toon.json", JSON.stringify(girl, null, 2));

const scene = {
  format: "toon-scene",
  version: 1,
  width: 1920,
  height: 1080,
  fps: 24,
  duration: 8,
  background: "#E8E4D8",
  characters: {
    male: "../characters/male-lead.toon.json",
    female: "../characters/female-lead.toon.json"
  },
  camera: { x: 960, y: 540, zoom: 1 },
  world: { gravity: [0, 2200], ground: 900, walls: true },
  actors: [
    { id: "male", character: "male", x: 390, y: 900, scale: 1.38 },
    { id: "female", character: "female", x: 1530, y: 900, scale: 1.34, flip: true }
  ],
  layers: [
    { id: "sky", z: -100, parallax: 0, art: "<defs><linearGradient id='sky' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#B8D7E6'/><stop offset='1' stop-color='#F2EBDD'/></linearGradient></defs><rect x='-200' y='-200' width='2320' height='1480' fill='url(#sky)'/>" },
    { id: "far-village", z: -90, parallax: 0.18, art: "<path d='M-100 650 Q250 520 520 640 T1080 620 T2050 630 L2050 1000 L-100 1000Z' fill='#A7B88D'/><g fill='#D9C9A7' stroke='#8D806C' stroke-width='5'><path d='M170 610 L270 530 L370 610 V760 H170Z'/><path d='M1320 610 L1420 520 L1530 610 V770 H1320Z'/><path d='M1590 625 L1680 555 L1770 625 V780 H1590Z'/></g><g fill='#8D5540'><path d='M150 615 L270 505 L390 615Z'/><path d='M1300 615 L1420 495 L1550 615Z'/><path d='M1570 630 L1680 530 L1790 630Z'/></g>" },
    { id: "trees", z: -70, parallax: 0.35, art: "<g><path d='M70 790 V420 M1820 800 V390' stroke='#76563D' stroke-width='34'/><g fill='#547B53'><circle cx='70' cy='410' r='135'/><circle cx='0' cy='470' r='95'/><circle cx='145' cy='480' r='105'/><circle cx='1820' cy='380' r='150'/><circle cx='1730' cy='455' r='100'/><circle cx='1910' cy='470' r='100'/></g></g>" },
    { id: "road", z: -50, parallax: 0.6, art: "<path d='M660 680 L1260 680 L1900 1180 L20 1180Z' fill='#B8A58A'/><path d='M925 680 L995 680 L1120 1180 L800 1180Z' fill='#D6C6AA' opacity='.65'/><path d='M660 680 L1260 680' stroke='#8F806C' stroke-width='8'/><path d='M20 1180 L660 680 M1900 1180 L1260 680' stroke='#8F806C' stroke-width='7' opacity='.6'/>" },
    { id: "foreground", z: -20, parallax: 0.9, art: "<path d='M-100 900 Q280 840 550 920 T1100 900 T2050 900 L2050 1300 L-100 1300Z' fill='#6E9560'/><g fill='#47764C'><path d='M80 930 q30 -100 60 0 q35 -90 70 0Z'/><path d='M1660 940 q35 -110 70 0 q40 -90 80 0Z'/><path d='M1800 960 q25 -80 50 0 q30 -70 60 0Z'/></g>" }
  ],
  script: [
    { at: 0, actor: "male", action: "play", clip: "idle", loop: true, layer: -1 },
    { at: 0, actor: "female", action: "play", clip: "idle", loop: true, layer: -1 },
    { at: 0, actor: "female", action: "pose", control: "view", value: "profile", duration: 0 },
    { at: 0.25, actor: "male", action: "walkTo", x: 805, duration: 2.5 },
    { at: 0.25, actor: "female", action: "walkTo", x: 1115, duration: 2.5 },
    { at: 2.9, actor: "male", action: "lookAt", target: "female" },
    { at: 2.9, actor: "female", action: "lookAt", target: "male" },
    { at: 3.2, actor: "male", action: "play", clip: "wave", duration: 1.9, fadeIn: 0.18, fadeOut: 0.25 },
    { at: 5.2, actor: "male", action: "play", clip: "idle", loop: true, layer: -1 },
    { at: 5.3, actor: "female", action: "pose", control: "emotion", value: "calm", duration: 0.3 },
    { at: 6.4, action: "camera", x: 960, y: 555, zoom: 1.05, duration: 1.2 }
  ]
};
writeFileSync(scenes + "/character-meet.scene.json", JSON.stringify(scene, null, 2));
console.log("Generated two lead characters and their village-road scene.");
