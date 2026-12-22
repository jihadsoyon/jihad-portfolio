import { FolderOpen, Mail, Sparkles, SquareTerminal, User, Wrench } from "lucide-react";

export const APPS = [
  { id: "projects", title: "Projects", icon: FolderOpen },
  { id: "about", title: "About_Me.md", icon: User },
  { id: "skills", title: "Skills", icon: Sparkles },
  { id: "services", title: "Services", icon: Wrench },
  { id: "terminal", title: "Terminal.sh", icon: SquareTerminal },
  { id: "contact", title: "Contact", icon: Mail },
];

export function getApp(id) {
  return APPS.find((app) => app.id === id);
}