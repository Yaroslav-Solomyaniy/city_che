import { LucideIcon, MoreHorizontal } from 'lucide-react';

interface Category {
    id: string;
    title: string;
    titleEn: string;
    icon: LucideIcon;
    color: string;
    iconColor: string;
    services: string[];
    count: number;
}

interface MobileNavProps {
    categories: Category[];
    onCategoryClick?: (categoryId: string) => void;
}

export function MobileNav({ categories, onCategoryClick }: MobileNavProps) {
    return (
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-2xl z-50">
            <div className="grid grid-cols-5 gap-1 px-2 py-3">
                {categories.map((category) => {
                    const Icon = category.icon;
                    return (
                        <button
                            key={category.id}
                            onClick={() => onCategoryClick?.(category.id)}
                            className="flex flex-col items-center gap-1 px-2 py-2 rounded-xl hover:bg-slate-50 active:bg-slate-100 transition-colors"
                        >
                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                                <Icon className={`w-5 h-5 ${category.iconColor}`} />
                            </div>
                            <span className="text-xs text-slate-700 text-center leading-tight line-clamp-1">
                {category.title.split(' ')[0]}
              </span>
                        </button>
                    );
                })}

                <button className="flex flex-col items-center gap-1 px-2 py-2 rounded-xl hover:bg-slate-50 active:bg-slate-100 transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                        <MoreHorizontal className="w-5 h-5 text-slate-600" />
                    </div>
                    <span className="text-xs text-slate-700 text-center leading-tight">
            Більше
          </span>
                </button>
            </div>
        </nav>
    );
}
