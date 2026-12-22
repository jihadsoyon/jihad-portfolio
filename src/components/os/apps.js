import { FolderOpen, Mail, Sparkles, SquareTerminal, User, Wrench } from "lucide-react";

// Position ar size desktop area-er bhitore (TopBar-er niche, Dock-er upore).
// Default windows (projects, about) ekta 1280px screen-e ekshathe fit kore.
export const APPS = [
  { id: "projects", title: "Projects", icon: FolderOpen, x: 40, y: 24, width: 560, height: 460 },
  { id: "about", title: "About_Me.md", icon: User, x: 620, y: 24, width: 520, height: 460 },
  { id: "skills", title: "Skills", icon: Sparkles, x: 160, y: 60, width: 560, height: 440 },
  { id: "services", title: "Services", icon: Wrench, x: 240, y: 80, width: 640, height: 460 },
  { id: "terminal", title: "Terminal.sh", icon: SquareTerminal, x: 300, y: 120, width: 560, height: 380 },
  { id: "contact", title: "Contact", icon: Mail, x: 360, y: 100, width: 480, height: 460 },
];

export function getApp(id) {
  return APPS.find((app) => app.id === id);
}