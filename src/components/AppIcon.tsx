import {
  ArrowDownLeft,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Camera,
  Car,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  DatabaseBackup,
  Download,
  FileSpreadsheet,
  LayoutDashboard,
  Moon,
  Plus,
  PlusCircle,
  Receipt,
  ReceiptText,
  Search,
  Share2,
  ShoppingBag,
  Sun,
  Tag,
  Trash2,
  Upload,
  Utensils,
  Wallet,
  Banknote,
  X,
} from 'lucide-react';

export interface AppIconProps {
  readonly name: string;
  readonly className?: string;
  readonly strokeWidth?: number;
}

export function AppIcon({ name, className = 'w-5 h-5', strokeWidth = 2 }: AppIconProps) {
  switch (name) {
    case 'dashboard':
      return <LayoutDashboard className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'add_circle':
      return <PlusCircle className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'receipt_long':
      return <ReceiptText className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'bar_chart':
      return <BarChart3 className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'payments':
      return <Banknote className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'account_balance_wallet':
      return <Wallet className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'south_west':
      return <ArrowDownLeft className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'north_east':
      return <ArrowUpRight className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'add':
      return <Plus className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'chevron_right':
      return <ChevronRight className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'chevron_left':
      return <ChevronLeft className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'backup':
      return <DatabaseBackup className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'light_mode':
      return <Sun className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'dark_mode':
      return <Moon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'restaurant':
      return <Utensils className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'directions_car':
      return <Car className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'shopping_bag':
      return <ShoppingBag className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'receipt':
      return <Receipt className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'work':
      return <Briefcase className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'menu_book':
      return <BookOpen className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'category':
      return <Tag className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'delete':
      return <Trash2 className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'close':
      return <X className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'check':
      return <Check className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'check_circle':
      return <CheckCircle2 className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'add_a_photo':
      return <Camera className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'search':
      return <Search className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'download':
      return <Download className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'table_view':
      return <FileSpreadsheet className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'upload':
      return <Upload className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'share':
      return <Share2 className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    case 'copy':
      return <Copy className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
    default:
      return <Tag className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
  }
}
