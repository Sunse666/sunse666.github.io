import type { Lang } from "../i18n/ui";

/** Hand-maintained activity feed; a static site cannot aggregate GitHub events. */
export const TIMELINE: { date: string; href: string; pinned?: boolean; text: Record<Lang, string> }[] = [
  {
    date: "2026-12-01",
    href: "/projects/mixbywebview2/",
    pinned: true,
    text: {
      zh: "Mix 更新：标签分组、命令面板与 9 套主题。",
      en: "Mix update: tab groups, a command palette and 9 themes.",
    },
  },
  {
    date: "2026-10-27",
    href: "/projects/selinga/",
    text: {
      zh: "Selinga 加入 AI 视觉翻译，框选结果可直接交给大模型。",
      en: "Selinga adds AI vision translation for any selected region.",
    },
  },
  {
    date: "2026-10-06",
    href: "/projects/andloading/",
    text: { zh: "Andloading 首个版本发布。", en: "First release of Andloading." },
  },
  {
    date: "2026-08-16",
    href: "/projects/vimina-plugin/",
    text: {
      zh: "Vimina 的 DSH 插件完成，26 个 GUI 工具接入模型。",
      en: "The Vimina DSH plugin ships 26 GUI tools to the model.",
    },
  },
];
