import { LucideIcon, ArrowRight } from 'lucide-react';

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

interface CategoryCardProps {
    category: Category;
    onClick?: () => void;
}

export function CategoryCard({ category, onClick }: CategoryCardProps) {
    const Icon = category.icon;

    return (
        <button
            onClick={onClick}
            className="group relative bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-xl hover:border-blue-300 transition-all duration-300 text-left w-full"
        >
            {/* Gradient Background on Hover */}
            <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

            <div className="relative">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-7 h-7 ${category.iconColor}`} />
                </div>

                {/* Title */}
                <h3 className="text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">
                    {category.title}
                </h3>
                <p className="text-slate-500 text-sm mb-4">{category.count} послуг</p>

                {/* Services List */}
                <div className="space-y-2 mb-4">
                    {category.services.map((service, index) => (
                        <div
                            key={index}
                            className="flex items-center gap-2 text-sm text-slate-600 group-hover:text-slate-700"
                        >
                            <div className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-blue-400 transition-colors"></div>
                            <span>{service}</span>
                        </div>
                    ))}
                </div>

                {/* Action */}
                <div className="flex items-center gap-2 text-blue-600 group-hover:gap-3 transition-all">
                    <span>Переглянути все</span>
                    <ArrowRight className="w-4 h-4" />
                </div>
            </div>

            {/* Badge */}
            <div className="absolute top-4 right-4 px-2 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                Доступно
            </div>
        </button>
    );
}
