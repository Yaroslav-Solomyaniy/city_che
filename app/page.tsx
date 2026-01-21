"use client"

import './globals.css'

import type {LucideIcon} from "lucide-react";
import {
    AlertCircle,
    Baby,
    Briefcase,
    Building2,
    Bus,
    Calendar,
    GraduationCap,
    Heart,
    Hospital,
    School,
    Users,
    Zap
} from 'lucide-react';
import {useEffect, useState} from "react";
import {AdminPanel} from "@/app/components/admin-panel";
import {ServiceDetailPage} from "@/app/components/service-detail-page";
import {CategoryDetailPage} from "@/app/components/category-detail-page";
import {HeroSection} from "@/app/components/hero-section";
import {SearchBar} from "@/app/components/search-bar";
import {CategoryCard} from "@/app/components/category-card";
import {MobileNav} from "@/app/components/mobile-nav";

interface Service {
    id: string;
    categoryId: string;
    name: string;
    description: string;
    url: string;
    department: string;
}

interface Resource {
    id: string;
    serviceId: string;
    name: string;
    description: string;
    url: string;
    address?: string;
    phone?: string;
    rating?: number;
    workingHours?: string;
}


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

export default function App() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [selectedService, setSelectedService] = useState<string | null>(null);
    const [showAdmin, setShowAdmin] = useState(false);
    const [showContactModal, setShowContactModal] = useState(false);
    const [showAboutModal, setShowAboutModal] = useState(false);
    const [currentLanguage, setCurrentLanguage] = useState<'uk' | 'en'>('uk');

    const initialCategories: Category[] = [
        {
            id: 'health',
            title: "Здоров'я",
            titleEn: 'Health',
            icon: Heart,
            color: 'from-red-50 to-pink-50',
            iconColor: 'text-red-600',
            services: ['Лікарні', 'Поліклініки', 'Аптеки', 'Лабораторії'],
            count: 24
        },
        {
            id: 'education',
            title: 'Освіта',
            titleEn: 'Education',
            icon: GraduationCap,
            color: 'from-blue-50 to-indigo-50',
            iconColor: 'text-blue-600',
            services: ['Школи', 'Університети', 'Бібліотеки', 'Курси'],
            count: 32
        },
        {
            id: 'council',
            title: 'Міська Рада',
            titleEn: 'City Council',
            icon: Building2,
            color: 'from-amber-50 to-yellow-50',
            iconColor: 'text-amber-600',
            services: ['Документи', 'Дозволи', 'Реєстрація', 'Петиції'],
            count: 18
        },
        {
            id: 'social',
            title: 'Соціальні Послуги',
            titleEn: 'Social Services',
            icon: Users,
            color: 'from-purple-50 to-violet-50',
            iconColor: 'text-purple-600',
            services: ['Допомога', 'Пільги', 'Субсидії', 'Підтримка'],
            count: 28
        },
        {
            id: 'utilities',
            title: 'Комунальні Послуги',
            titleEn: 'Utilities',
            icon: Zap,
            color: 'from-green-50 to-emerald-50',
            iconColor: 'text-green-600',
            services: ['Вода', 'Електрика', 'Газ', 'Опалення'],
            count: 15
        },
        {
            id: 'business',
            title: 'Бізнес',
            titleEn: 'Business',
            icon: Briefcase,
            color: 'from-cyan-50 to-blue-50',
            iconColor: 'text-cyan-600',
            services: ['Ліцензії', 'Реєстрація', 'Підтримка', 'Звіти'],
            count: 22
        },
        {
            id: 'transport',
            title: 'Транспорт',
            titleEn: 'Transport',
            icon: Bus,
            color: 'from-orange-50 to-amber-50',
            iconColor: 'text-orange-600',
            services: ['Розклад', 'Парковка', 'Дороги', 'Права'],
            count: 16
        },
        {
            id: 'emergency',
            title: 'Екстрені Служби',
            titleEn: 'Emergency',
            icon: AlertCircle,
            color: 'from-red-50 to-rose-50',
            iconColor: 'text-red-700',
            services: ['Пожежна', 'Поліція', 'Швидка', 'ДСНС'],
            count: 8
        },
        {
            id: 'appointments',
            title: 'Онлайн Запис',
            titleEn: 'Online Appointments',
            icon: Calendar,
            color: 'from-teal-50 to-cyan-50',
            iconColor: 'text-teal-600',
            services: ['Лікарі', 'Документи', 'Консультації', 'Прийом'],
            count: 19
        },
        {
            id: 'schools',
            title: 'Школи',
            titleEn: 'Schools',
            icon: School,
            color: 'from-indigo-50 to-blue-50',
            iconColor: 'text-indigo-600',
            services: ['Початкові', 'Середні', 'Ліцеї', 'Гімназії'],
            count: 12
        },
        {
            id: 'kindergartens',
            title: 'Дитячі Садки',
            titleEn: 'Kindergartens',
            icon: Baby,
            color: 'from-pink-50 to-rose-50',
            iconColor: 'text-pink-600',
            services: ['Державні', 'Приватні', 'Запис', 'Черга'],
            count: 14
        },
        {
            id: 'hospitals',
            title: 'Медичні Заклади',
            titleEn: 'Hospitals',
            icon: Hospital,
            color: 'from-blue-50 to-cyan-50',
            iconColor: 'text-blue-700',
            services: ['Стаціонари', 'Амбулаторії', 'Центри', 'Диспансери'],
            count: 18
        }
    ];

    const initialServices: Service[] = [];
    const initialResources: Resource[] = [];

    const [categories, setCategories] = useState(initialCategories);
    const [services, setServices] = useState<Service[]>(initialServices);
    const [resources, setResources] = useState<Resource[]>(initialResources);

    // Load from localStorage
    useEffect(() => {
        const savedCategories = localStorage.getItem('portal-categories');
        const savedServices = localStorage.getItem('portal-services');
        const savedResources = localStorage.getItem('portal-resources');

        Promise.resolve().then(() => {
            if (savedCategories) {
                try {
                    const parsed = JSON.parse(savedCategories) as Partial<Category>[];

                    if (Array.isArray(parsed)) {
                        const restored: Category[] = initialCategories.map(cat => {
                            const saved = parsed.find(p => p?.id === cat.id);
                            return saved ? {...cat, ...saved} : cat;
                        });

                        setCategories(restored);
                    }
                } catch {
                    console.error("Failed to load categories");
                }
            }


            if (savedServices) {
                try {
                    setServices(JSON.parse(savedServices));
                } catch (e) {
                    console.error('Failed to parse services');
                }
            }

            if (savedResources) {
                try {
                    setResources(JSON.parse(savedResources));
                } catch (e) {
                    console.error('Failed to parse resources');
                }
            }
        });
    }, []);


    // Save to localStorage
    const handleUpdateCategories = (newCategories: typeof categories) => {
        setCategories(newCategories);
        localStorage.setItem('portal-categories', JSON.stringify(newCategories));
    };

    const handleUpdateServices = (newServices: Service[]) => {
        setServices(newServices);
        localStorage.setItem('portal-services', JSON.stringify(newServices));
    };

    const handleUpdateResources = (newResources: Resource[]) => {
        setResources(newResources);
        localStorage.setItem('portal-resources', JSON.stringify(newResources));
    };

    const filteredCategories = searchQuery
        ? categories.filter(cat =>
            cat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            cat.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
            cat.services.some(service => service.toLowerCase().includes(searchQuery.toLowerCase()))
        )
        : categories;

    // Find selected category and service
    const currentCategory = categories.find(cat => cat.id === selectedCategory);
    const currentService = services.find(srv => srv.id === selectedService);

    // Show admin panel
    if (showAdmin) {
        return (
            <AdminPanel
                categories={categories}
                services={services}
                resources={resources}
                onUpdateCategories={handleUpdateCategories}
                onUpdateServices={handleUpdateServices}
                onUpdateResources={handleUpdateResources}
                onBack={() => setShowAdmin(false)}
            />
        );
    }

    // If service is selected, show service detail page with resources
    if (currentService && currentCategory) {
        return (
            <ServiceDetailPage
                service={currentService}
                resources={resources.filter(r => r.serviceId === currentService.id)}
                categoryTitle={currentCategory.title}
                onBack={() => {
                    setSelectedService(null);
                }}
            />
        );
    }

    // If category is selected, show detail page
    if (currentCategory) {
        return (
            <CategoryDetailPage
                category={currentCategory}
                services={services}
                onBack={() => setSelectedCategory(null)}
                onServiceClick={(serviceId) => setSelectedService(serviceId)}
            />
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-amber-50/20">
            {/* Hero Section */}
            <HeroSection
                onContactClick={() => setShowContactModal(true)}
                onAboutClick={() => setShowAboutModal(true)}
                onLanguageToggle={() => setCurrentLanguage(currentLanguage === 'uk' ? 'en' : 'uk')}
                currentLanguage={currentLanguage}
            />

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32 lg:pb-16">
                {/* Search Section */}
                <div className="sticky top-4 z-40 mb-12 -mt-8">
                    <SearchBar value={searchQuery} onChange={setSearchQuery}/>
                </div>

                {/* Services Grid */}
                <div className="space-y-6 mb-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-slate-900">Категорії Послуг</h2>
                            <p className="text-slate-600 mt-1">
                                {filteredCategories.length === categories.length
                                    ? `${categories.length} категорій • 200+ послуг`
                                    : `Знайдено ${filteredCategories.length} категорій`
                                }
                            </p>
                        </div>

                        {/* Secret Admin Button (hold Ctrl+Shift+A) */}
                        <button
                            onClick={(e) => {
                                if (e.ctrlKey && e.shiftKey) {
                                    setShowAdmin(true);
                                } else {
                                    alert('Адмін-панель: Ctrl+Shift+A + клік');
                                }
                            }}
                            className="text-slate-400 hover:text-slate-600 text-sm transition-colors"
                            title="Ctrl+Shift+A + клік для адмін-панелі"
                        >
                            ⚙️
                        </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredCategories.map(category => (
                            <CategoryCard
                                key={category.id}
                                category={category}
                                onClick={() => setSelectedCategory(category.id)}
                            />
                        ))}
                    </div>

                    {filteredCategories.length === 0 && (
                        <div className="text-center py-16">
                            <div
                                className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
                                <AlertCircle className="w-8 h-8 text-slate-400"/>
                            </div>
                            <h3 className="text-slate-900 mb-2">Послуги не знайдено</h3>
                            <p className="text-slate-600">Спробуйте змінити пошуковий запит</p>
                        </div>
                    )}
                </div>

                {/* Info Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                        <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                            <Zap className="w-6 h-6 text-blue-600"/>
                        </div>
                        <h3 className="text-slate-900 mb-2">Швидкий Доступ</h3>
                        <p className="text-slate-600">Одним кліком до будь-якої муніципальної послуги</p>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                        <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center mb-4">
                            <Users className="w-6 h-6 text-amber-600"/>
                        </div>
                        <h3 className="text-slate-900 mb-2">Для Громадян</h3>
                        <p className="text-slate-600">Усі послуги територіальної громади в одному місці</p>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                        <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center mb-4">
                            <Calendar className="w-6 h-6 text-green-600"/>
                        </div>
                        <h3 className="text-slate-900 mb-2">Цілодобово</h3>
                        <p className="text-slate-600">Доступ до інформації про послуги 24/7</p>
                    </div>
                </div>
            </main>

            {/* Mobile Navigation */}
            <MobileNav
                categories={categories.slice(0, 5)}
                onCategoryClick={setSelectedCategory}
            />

            {/* Contact Modal */}
            {showContactModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
                     onClick={() => setShowContactModal(false)}>
                    <div className="bg-white rounded-2xl p-8 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
                        <h3 className="text-slate-900 mb-4">Контактна Інформація</h3>
                        <div className="space-y-3">
                            <div>
                                <p className="text-slate-600 text-sm">Телефон</p>
                                <p className="text-slate-900">+380 44 123 45 67</p>
                            </div>
                            <div>
                                <p className="text-slate-600 text-sm">Email</p>
                                <p className="text-slate-900">info@community.gov.ua</p>
                            </div>
                            <div>
                                <p className="text-slate-600 text-sm">Адреса</p>
                                <p className="text-slate-900">вул. Центральна, 1, Київ, Україна</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setShowContactModal(false)}
                            className="mt-6 w-full px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                        >
                            Закрити
                        </button>
                    </div>
                </div>
            )}

            {/* About Modal */}
            {showAboutModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
                     onClick={() => setShowAboutModal(false)}>
                    <div className="bg-white rounded-2xl p-8 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
                        <h3 className="text-slate-900 mb-4">Про Портал</h3>
                        <p className="text-slate-600 mb-4">
                            Єдиний цифровий портал Територіальної Громади створений для зручного доступу громадян до
                            всіх муніципальних послуг.
                        </p>
                        <p className="text-slate-600 mb-4">
                            Портал об&#39;єднує понад 200 послуг у 12 категоріях та надає швидкий доступ до інформації
                            про
                            роботу державних установ.
                        </p>
                        <button
                            onClick={() => setShowAboutModal(false)}
                            className="w-full px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                        >
                            Закрити
                        </button>
                    </div>
                </div>
            )}
        </div>)
}
