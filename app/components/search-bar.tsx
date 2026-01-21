import { Search, X } from 'lucide-react';

interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
    return (
        <div className="max-w-3xl mx-auto">
            <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-amber-500/20 rounded-2xl blur-xl"></div>

                <div className="relative bg-white rounded-2xl shadow-xl border border-slate-200">
                    <div className="flex items-center gap-3 px-6 py-4">
                        <Search className="w-6 h-6 text-blue-600 flex-shrink-0" />
                        <input
                            type="text"
                            value={value}
                            onChange={(e) => onChange(e.target.value)}
                            placeholder="Знайти послугу, відомство або категорію..."
                            className="flex-1 bg-transparent text-slate-900 placeholder-slate-400 focus:outline-none"
                        />
                        {value && (
                            <button
                                onClick={() => onChange('')}
                                className="p-1 hover:bg-slate-100 rounded-lg transition-colors"
                            >
                                <X className="w-5 h-5 text-slate-400" />
                            </button>
                        )}
                    </div>

                    {/* Popular Searches */}
                    <div className="border-t border-slate-100 px-6 py-3 bg-slate-50/50 rounded-b-2xl">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="text-slate-500 text-sm">Популярні:</span>
                            {['Документи', 'Субсидії', 'Школи', 'Лікарні', 'Дозволи'].map((term) => (
                                <button
                                    key={term}
                                    onClick={() => onChange(term)}
                                    className="px-3 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-blue-300 hover:bg-blue-50 transition-colors text-sm"
                                >
                                    {term}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
