// 遊戲攻略數據
export const guideData = [
  {
    id: 1,
    title: "新手入門指南",
    tags: ["新手", "基礎"],
    content: [
      { type: "text", value: "歡迎來到遊戲世界！本指南將幫助您快速上手。" },
      { type: "heading", value: "基本操作" },
      { type: "list", value: ["WASD移動", "鼠標瞄準", "左鍵攻擊"] },
      { type: "heading", value: "初期建議" },
      { type: "text", value: "先完成教程關卡，熟悉基本機制。" }
    ]
  },
  {
    id: 2,
    title: "角色系統詳解",
    tags: ["系統", "角色"],
    content: [
      { type: "text", value: "遊戲中有多個可玩角色，各具特色。" },
      { type: "heading", value: "戰士" },
      { type: "list", value: ["高生命值", "高物理傷害", "移動速度較慢"] },
      { type: "heading", value: "法師" },
      { type: "list", value: ["低生命值", "高魔法傷害", "移動速度快"] }
    ]
  },
  {
    id: 3,
    title: "第一章攻略",
    tags: ["攻略", "劇情"],
    content: [
      { type: "text", value: "第一章主要介紹遊戲背景和基本玩法。" },
      { type: "heading", value: "Boss戰：火焰騎士" },
      { type: "list", value: ["弱點：冰系法術", "推薦等級：10級", "獎勵：傳奇寶劍"] }
    ]
  },
  {
    id: 4,
    title: "裝備強化指南",
    tags: ["系統", "装備"],
    content: [
      { type: "text", value: "強化系統讓您的裝備越來越強。" },
      { type: "heading", value: "強化步驟" },
      { type: "list", value: ["收集強化石", "前往鐵匠鋪", "選擇裝備進行強化"] },
      { type: "text", value: "提示：強化石可在副本獲得。" }
    ]
  },
  {
    id: 5,
    title: "副本挑戰",
    tags: ["副本", "攻略"],
    content: [
      { type: "text", value: "副本是獲得寶貴資源的途徑。" },
      { type: "heading", value: "推薦副本" },
      { type: "table", value: {
        headers: ["副本名稱", "推薦等級", "獎勵"],
        rows: [
          ["廢墟秘穴", "15+", "強化石×5"],
          ["冰雪城堡", "20+", "魔法書×3"],
          ["龍之巢穴", "30+", "傳奇寶藏×1"]
        ]
      }},
      { type: "text", value: "每日可進行3次副本。" }
    ]
  },
  {
    id: 6,
    title: "PvP對戰技巧",
    tags: ["PvP", "進階"],
    content: [
      { type: "text", value: "在競技場中與其他玩家對戰。" },
      { type: "heading", value: "基本策略" },
      { type: "list", value: ["了解對手職業", "合理使用技能", "保持走位", "管理資源"] },
      { type: "text", value: "排位賽每周一重置。" }
    ]
  }
];

// 所有可用的標籤
export const allTags = [...new Set(guideData.flatMap(guide => guide.tags))];

// 本地存儲 key
export const STORAGE_KEY = 'guideLibraryData';
