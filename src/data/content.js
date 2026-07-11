/* ============================================================
   Content — 黄世鹏个人作品集
   Acid Green Cyberpunk Academic Profile
   ============================================================ */

export const profile = {
  name: "黄世鹏",
  nameEn: "Huang Shipeng",
  role: "AI Researcher",
  roleEn: "Perception × Intelligence",
  tagline: "设计智能与感知系统，让看不见的信息变得可见。",
  taglineEn: "Designing intelligent & perceptual systems — making the unseen visible.",
  location: "福建莆田 / 河南郑州",
  email: "1290539851@qq.com",
  phone: "13338516181",
  birthDate: "2003.07",
  school: "郑州大学",
  schoolEn: "Zhengzhou University",
  schoolTags: ["211", "双一流"],
  college: "计算机与人工智能学院",
  major: "软件工程",
  majorEn: "Software Engineering",
  gpa: "3.66 / 4",
  rank: "4 / 35",
  courseAvg: "87.61",
  cet4: "467",
  educationPeriod: "2021.09 — 2025.06",
  statement: "在人工智能与计算机科学的前沿探索：聚焦空间具身智能、开放世界机器学习与以数据为中心的人工智能三大方向。致力于世界模型、三维生成、具身VLA大模型、分布外泛化、脑启发持续学习、扩散模型与合成数据等核心问题的研究与实践。",
  interests: ["跑步", "骑行", "电影", "时事"],
  traits: "做事认真严谨、有责任心、敢于挑战、能够吃苦",
}

export const courses = [
  { name: "概率论", score: 99, category: "数学" },
  { name: "微积分", score: 95, category: "数学" },
  { name: "离散数学", score: 90, category: "数学" },
  { name: "操作系统", score: 97, category: "专业课" },
  { name: "程序设计基础", score: 96, category: "专业课" },
  { name: "面向对象原理与语言", score: 93, category: "专业课" },
  { name: "数据库技术与应用", score: 91, category: "专业课" },
  { name: "计算机网络", score: 87, category: "专业课" },
]

export const nav = [
  { id: "about", label: "简介", labelEn: "About" },
  { id: "projects", label: "项目", labelEn: "Projects" },
  { id: "awards", label: "荣誉", labelEn: "Awards" },
  { id: "contact", label: "联系", labelEn: "Contact" },
]

/* Hero corner readouts — instrument-panel feel */
export const heroReadouts = [
  "LAT 34.74°N · LON 113.62°E",
  "SCAN ACTIVE",
  "PERCEPTION MODE: ONLINE",
]

export const stats = [
  { value: "3+", label: "核心项目", labelEn: "Core Projects" },
  { value: "02", label: "国家级 / 省级奖", labelEn: "National / Provincial Awards" },
  { value: "1", label: "NLOS 感知研究", labelEn: "NLOS Perception Research" },
  { value: "4/35", label: "专业排名", labelEn: "Major Rank" },
]

/* Research directions */
export const researchDirections = [
  {
    index: "01",
    title: "空间具身智能",
    titleEn: "Spatial Embodied Intelligence",
    keywords: "世界模型 · 三维生成 · 具身VLA基础大模型",
    keywordsEn: "World Model · 3D Generation · Embodied VLA Foundation Model",
    progress: 95,
    tags: ["World Model", "3D Gen", "VLA", "Embodied AI"],
  },
  {
    index: "02",
    title: "开放世界机器学习",
    titleEn: "Open-World Machine Learning",
    keywords: "分布外泛化 · 脑启发持续学习 · 测试时自适应",
    keywordsEn: "OOD Generalization · Brain-inspired Continual Learning · Test-Time Adaptation",
    progress: 88,
    tags: ["OOD", "Continual Learn", "TTA", "Open World"],
  },
  {
    index: "03",
    title: "以数据为中心的人工智能",
    titleEn: "Data-Centric Artificial Intelligence",
    keywords: "数据价值评估 · 扩散模型 · 合成数据生成 · 主动学习",
    keywordsEn: "Data Valuation · Diffusion Models · Synthetic Data · Active Learning",
    progress: 92,
    tags: ["Data-Centric", "Diffusion", "Synthetic", "Active Learn"],
  },
]

export const projects = [
  {
    index: "01",
    title: "未来视野 · 非视域智能感知成像系统",
    titleEn: "Future Vision · NLOS Perception Imaging",
    summary:
      "面向公共安全保障的非视域成像系统。通过多模态融合感知与目标检测，重建被遮挡目标的可见信息，让视线之外的世界重新可见。",
    summaryEn:
      "A non-line-of-sight imaging system for public security — reconstructing occluded targets via multimodal fusion perception and object detection.",
    role: "研究成员",
    roleEn: "Research Member",
    period: "2023.10 — 至今",
    tags: ["多模态融合", "目标检测", "非视域成像", "Perception", "Python"],
    accent: true,
    category: "research",
  },
  {
    index: "02",
    title: "RoboCup 仿真 3D · 全国二等奖",
    titleEn: "RoboCup Simulation 3D · National 2nd Prize",
    summary:
      "作为主力开发，优化机器人踢球策略与运动参数（距离/高度/落点/踢球速度），并设计避障路径规划算法，在全国大赛中获二等奖。",
    summaryEn:
      "Lead developer — optimized kicking strategy & motion parameters and designed collision-avoidance path planning, winning national 2nd prize.",
    role: "主力开发",
    roleEn: "Lead Developer",
    period: "2022.11 — 2023.10",
    tags: ["策略优化", "路径规划", "仿真机器人", "C/C++"],
    accent: false,
    category: "competition",
  },
  {
    index: "03",
    title: "卓越快递管理系统",
    titleEn: "Excellent Express Management System",
    summary:
      "团队主导与主程。Vue 前端 + Spring Boot 后端架构，实现包裹管理、配送数据可视化、实时地图路线规划与到点时间预测功能。",
    summaryEn:
      "Team lead & main developer. Vue + Spring Boot with package management, delivery analytics, real-time map routing & ETA prediction.",
    role: "团队主导 / 主程",
    roleEn: "Team Lead / Main Dev",
    period: "2024.02 — 2024.06",
    tags: ["Vue", "Spring Boot", "Redis", "数据可视化", "JWT"],
    accent: false,
    category: "engineering",
  },
]

export const awards = [
  {
    index: "01",
    title: "RoboCup 中国机器人大赛",
    titleEn: "RoboCup China Open",
    desc: "仿真 3D 组 · 全国二等奖",
    descEn: "Simulation 3D · National 2nd Prize",
    year: "2023",
  },
  {
    index: "02",
    title: "蓝桥杯全国软件大赛",
    titleEn: "Lanqiao Cup National Software Competition",
    desc: "C/C++ 程序设计 A 组 · 河南省二等奖",
    descEn: "C/C++ Programming Group A · Henan Provincial 2nd Prize",
    year: "2024",
  },
  {
    index: "03",
    title: "蓝桥杯全国软件大赛",
    titleEn: "Lanqiao Cup National Software Competition",
    desc: "C/C++ 程序设计 A 组 · 河南省三等奖",
    descEn: "C/C++ Programming Group A · Henan Provincial 3rd Prize",
    year: "2023",
  },
  {
    index: "04",
    title: "郑州大学奖学金",
    titleEn: "Zhengzhou University Scholarship",
    desc: "二等奖学金",
    descEn: "Second-class Scholarship",
    year: "2022",
  },
  {
    index: "05",
    title: "郑州大学奖学金",
    titleEn: "Zhengzhou University Scholarship",
    desc: "三等奖学金",
    descEn: "Third-class Scholarship",
    year: "2023",
  },
  {
    index: "06",
    title: "郑州大学荣誉称号",
    titleEn: "Zhengzhou University Honor",
    desc: "三好学生",
    descEn: "Merit Student",
    year: "2022",
  },
]

export const skillTags = [
  "Python", "PyTorch", "Diffusion", "World Model",
  "3D Vision", "Embodied AI", "VLA", "Active Learning",
  "Synthetic Data", "Continual Learning", "OOD", "C/C++"
]

export const skillLevels = [
  { name: "Python", level: 95, category: "Languages" },
  { name: "C/C++", level: 85, category: "Languages" },
  { name: "Java", level: 80, category: "Languages" },
  { name: "Git", level: 88, category: "Tools" },
  { name: "PyTorch", level: 92, category: "AI/ML" },
  { name: "Diffusion Models", level: 88, category: "AI/ML" },
  { name: "World Model", level: 85, category: "AI/ML" },
  { name: "3D Generation", level: 82, category: "AI/ML" },
  { name: "Embodied AI", level: 90, category: "AI/ML" },
  { name: "VLA Models", level: 80, category: "AI/ML" },
  { name: "Continual Learning", level: 78, category: "AI/ML" },
  { name: "Active Learning", level: 85, category: "AI/ML" },
  { name: "Data Valuation", level: 75, category: "AI/ML" },
  { name: "OpenCV", level: 88, category: "Vision" },
]
