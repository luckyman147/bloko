import { createElement } from 'react'
import {
  ArrowLeft, ArrowRight, BookOpen, Camera, Check, CircleCheck, CircleHelp, Clapperboard, Clock, ClipboardList, ClipboardCheck, Library, NotebookText,
  CreditCard, DollarSign, Divide, Eye, FileText, Frown, GraduationCap, Gift, Globe, Handshake, Heart, Lightbulb, Map, Megaphone,
  Menu, Mail, MousePointerClick, Moon, Pause, Pencil, Percent, Play, Repeat, RotateCcw, Scale, Scissors, Search, ShoppingCart,
  Sparkles, Star, Store, Sun, Target, TriangleAlert, Type, Undo2, User, UserCheck, Users, Video, X, Zap,
} from 'lucide'

type Node = [string, Record<string, string>][]
const REG: Record<string, Node> = {
  ArrowLeft, ArrowRight, BookOpen, Camera, Check, CircleCheck, CircleHelp, Clapperboard, Clock, ClipboardList, ClipboardCheck, Library, NotebookText,
  CreditCard, DollarSign, Divide, Eye, FileText, Frown, GraduationCap, Gift, Globe, Handshake, Heart, Lightbulb, Map, Megaphone,
  Menu, Mail, MousePointerClick, Moon, Pause, Pencil, Percent, Play, Repeat, RotateCcw, Scale, Scissors, Search, ShoppingCart,
  Sparkles, Star, Store, Sun, Target, TriangleAlert, Type, Undo2, User, UserCheck, Users, Video, X, Zap,
} as unknown as Record<string, Node>

export const iconNode = (name: string): Node => REG[name] ?? REG.CircleHelp

/** Lucide icon as a React element (24x24 stroke icon scaled to `size`). */
export function I({ name, size = 16, className }: { name: string; size?: number; className?: string }) {
  return createElement(
    'svg',
    {
      width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.75,
      strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, className: `ico ${className ?? ''}`,
    },
    iconNode(name).map(([tag, attrs], i) => createElement(tag, { key: i, ...attrs })),
  )
}
