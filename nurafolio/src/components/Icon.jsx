import {
  ArrowDown, ArrowLeft, ArrowUp, BadgeCheck, Code, Contact, ExternalLink, LayoutDashboard, LayoutGrid,
  Link2, Menu, PenTool, Rocket, Server, ShieldCheck, SlidersHorizontal, Sparkles, Terminal, X, Zap,
  BrainCircuit, ChevronLeft, ChevronRight,
} from 'lucide-react';

// Central icon map: data files refer to icons by these short keys.
const ICONS = {
  sparkles: Sparkles, rocket: Rocket, down: ArrowDown, up: ArrowUp, left: ArrowLeft, bolt: Zap,
  menu: Menu, close: X, design: PenTool, code: Code, server: Server, brain: BrainCircuit,
  shield: ShieldCheck, link: Link2, chevron: ChevronLeft, next: ChevronLeft, prev: ChevronRight,
  verified: BadgeCheck, grid: LayoutGrid, terminal: Terminal, dashboard: LayoutDashboard,
  badge: Contact, tune: SlidersHorizontal, external: ExternalLink,
};

export default function Icon({ name, size = 20, strokeWidth = 2, ...rest }) {
  const Cmp = ICONS[name];
  if (!Cmp) return null;
  return <Cmp size={size} strokeWidth={strokeWidth} aria-hidden="true" focusable="false" {...rest} />;
}
