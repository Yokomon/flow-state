export const getThemeColors = (theme: string | undefined) => ({
  text: theme === "dark" ? "text-white" : "text-zinc-950",
  textMuted: theme === "dark" ? "text-zinc-400" : "text-zinc-600",
  textDim: theme === "dark" ? "text-zinc-700" : "text-zinc-400",
  bg: theme === "dark" ? "bg-black/80" : "bg-white/90",
  cardBg: theme === "dark" ? "bg-zinc-900/50" : "bg-white/70",
  border: theme === "dark" ? "border-white/10" : "border-zinc-200",
  icon: theme === "dark" ? "text-white" : "text-zinc-900",
  buttonHover: theme === "dark" ? "hover:bg-white/10" : "hover:bg-zinc-100",
});
