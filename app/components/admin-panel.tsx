import { useState } from 'react';
import {
    Plus,
    Edit2,
    Trash2,
    X,
    Save,
    ArrowLeft,
    Settings,
    List,
    LayoutGrid
} from 'lucide-react';
import { LucideIcon } from 'lucide-react';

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

interface AdminPanelProps {
    categories: Category[];
    services: Service[];
    resources: Resource[];
    onUpdateCategories: (categories: Category[]) => void;
    onUpdateServices: (services: Service[]) => void;
    onUpdateResources: (resources: Resource[]) => void;
    onBack: () => void;
}

type TabType = 'categories' | 'services' | 'resources' | 'settings';

export function AdminPanel({
                               categories,
                               services,
                               resources,
                               onUpdateCategories,
                               onUpdateServices,
                               onUpdateResources,
                               onBack
                           }: AdminPanelProps) {
    const [activeTab, setActiveTab] = useState<TabType>('categories');
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);
    const [editingService, setEditingService] = useState<Service | null>(null);
    const [editingResource, setEditingResource] = useState<Resource | null>(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);

    const handleDeleteCategory = (id: string) => {
        onUpdateCategories(categories.filter(c => c.id !== id));
        // Also delete all services in this category
        onUpdateServices(services.filter(s => s.categoryId !== id));
        setShowDeleteConfirm(null);
    };

    const handleDeleteService = (id: string) => {
        onUpdateServices(services.filter(s => s.id !== id));
        // Also delete all resources in this service
        onUpdateResources(resources.filter(r => r.serviceId !== id));
        setShowDeleteConfirm(null);
    };

    const handleDeleteResource = (id: string) => {
        onUpdateResources(resources.filter(r => r.id !== id));
        setShowDeleteConfirm(null);
    };

    const handleSaveCategory = (category: Category) => {
        const exists = categories.find(c => c.id === category.id);
        if (exists) {
            onUpdateCategories(categories.map(c => c.id === category.id ? category : c));
        } else {
            onUpdateCategories([...categories, category]);
        }
        setEditingCategory(null);
    };

    const handleSaveService = (service: Service) => {
        const exists = services.find(s => s.id === service.id);
        if (exists) {
            onUpdateServices(services.map(s => s.id === service.id ? service : s));
        } else {
            onUpdateServices([...services, service]);
        }
        setEditingService(null);
    };

    const handleSaveResource = (resource: Resource) => {
        const exists = resources.find(r => r.id === resource.id);
        if (exists) {
            onUpdateResources(resources.map(r => r.id === resource.id ? resource : r));
        } else {
            onUpdateResources([...resources, resource]);
        }
        setEditingResource(null);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-amber-50/20">
            {/* Header */}
            <header className="bg-gradient-to-r from-slate-900 to-slate-800 text-white border-b border-slate-700">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={onBack}
                                className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                            >
                                <ArrowLeft className="w-5 h-5" />
                                <span>Назад до порталу</span>
                            </button>
                            <div className="w-px h-6 bg-white/20"></div>
                            <div>
                                <h1 className="text-white">Адмін-панель</h1>
                                <p className="text-white/60 text-sm">Управління послугами та категоріями</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="px-3 py-1 rounded-lg bg-green-500/20 text-green-300 text-sm border border-green-500/30">
                                Онлайн
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex gap-2 mt-6">
                        <button
                            onClick={() => setActiveTab('categories')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                                activeTab === 'categories'
                                    ? 'bg-white/10 text-white border border-white/20'
                                    : 'text-white/60 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            <LayoutGrid className="w-4 h-4" />
                            <span>Категорії ({categories.length})</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('services')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                                activeTab === 'services'
                                    ? 'bg-white/10 text-white border border-white/20'
                                    : 'text-white/60 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            <List className="w-4 h-4" />
                            <span>Послуги ({services.length})</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('resources')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                                activeTab === 'resources'
                                    ? 'bg-white/10 text-white border border-white/20'
                                    : 'text-white/60 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            <LayoutGrid className="w-4 h-4" />
                            <span>Ресурси ({resources.length})</span>
                        </button>
                        <button
                            onClick={() => setActiveTab('settings')}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                                activeTab === 'settings'
                                    ? 'bg-white/10 text-white border border-white/20'
                                    : 'text-white/60 hover:text-white hover:bg-white/5'
                            }`}
                        >
                            <Settings className="w-4 h-4" />
                            <span>Налаштування</span>
                        </button>
                    </div>
                </div>
            </header>

            {/* Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {activeTab === 'categories' && (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-slate-900">Управління Категоріями</h2>
                            <button
                                onClick={() => setEditingCategory({
                                    id: `cat-${Date.now()}`,
                                    title: '',
                                    titleEn: '',
                                    icon: null as any,
                                    color: 'from-blue-50 to-indigo-50',
                                    iconColor: 'text-blue-600',
                                    services: [],
                                    count: 0
                                })}
                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                            >
                                <Plus className="w-4 h-4" />
                                <span>Додати категорію</span>
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {categories.map(category => (
                                <div key={category.id} className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm">
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="flex-1">
                                            <h3 className="text-slate-900">{category.title}</h3>
                                            <p className="text-slate-500 text-sm">{category.count} послуг</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => setEditingCategory(category)}
                                            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                            <span>Редагувати</span>
                                        </button>
                                        <button
                                            onClick={() => setShowDeleteConfirm(category.id)}
                                            className="px-3 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'services' && (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-slate-900">Управління Послугами</h2>
                            <button
                                onClick={() => setEditingService({
                                    id: `service-${Date.now()}`,
                                    categoryId: categories[0]?.id || '',
                                    name: '',
                                    description: '',
                                    url: '#',
                                    department: ''
                                })}
                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                            >
                                <Plus className="w-4 h-4" />
                                <span>Додати послугу</span>
                            </button>
                        </div>

                        <div className="space-y-3">
                            {services.map(service => {
                                const category = categories.find(c => c.id === service.categoryId);
                                return (
                                    <div key={service.id} className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm">
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="text-slate-900">{service.name}</h3>
                                                    {category && (
                                                        <span className="px-2 py-0.5 rounded text-xs bg-blue-50 text-blue-600">
                              {category.title}
                            </span>
                                                    )}
                                                </div>
                                                <p className="text-slate-600 text-sm mb-2">{service.description}</p>
                                                <p className="text-slate-500 text-sm">{service.department}</p>
                                            </div>
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => setEditingService(service)}
                                                    className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                                                >
                                                    <Edit2 className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => setShowDeleteConfirm(service.id)}
                                                    className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {activeTab === 'resources' && (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-slate-900">Управління Ресурсами</h2>
                            <button
                                onClick={() => setEditingResource({
                                    id: `resource-${Date.now()}`,
                                    serviceId: services[0]?.id || '',
                                    name: '',
                                    description: '',
                                    url: '#',
                                    address: '',
                                    phone: '',
                                    rating: 0,
                                    workingHours: ''
                                })}
                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                            >
                                <Plus className="w-4 h-4" />
                                <span>Додати ресурс</span>
                            </button>
                        </div>

                        <div className="space-y-3">
                            {resources.map(resource => {
                                const service = services.find(s => s.id === resource.serviceId);
                                const category = service ? categories.find(c => c.id === service.categoryId) : null;
                                return (
                                    <div key={resource.id} className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm">
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="text-slate-900">{resource.name}</h3>
                                                    {service && (
                                                        <span className="px-2 py-0.5 rounded text-xs bg-green-50 text-green-600">
                              {service.name}
                            </span>
                                                    )}
                                                    {category && (
                                                        <span className="px-2 py-0.5 rounded text-xs bg-blue-50 text-blue-600">
                              {category.title}
                            </span>
                                                    )}
                                                </div>
                                                <p className="text-slate-600 text-sm mb-2">{resource.description}</p>
                                                <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                                                    {resource.address && <span>📍 {resource.address}</span>}
                                                    {resource.phone && <span>📞 {resource.phone}</span>}
                                                    {resource.rating && <span>⭐ {resource.rating}</span>}
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => setEditingResource(resource)}
                                                    className="p-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                                                >
                                                    <Edit2 className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => setShowDeleteConfirm(resource.id)}
                                                    className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {activeTab === 'settings' && (
                    <div className="space-y-6">
                        <h2 className="text-slate-900">Налаштування Порталу</h2>

                        <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm space-y-4">
                            <div>
                                <label className="block text-slate-700 mb-2">Назва громади</label>
                                <input
                                    type="text"
                                    defaultValue="Центральна Міська Громада"
                                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-slate-700 mb-2">Опис порталу</label>
                                <textarea
                                    defaultValue="Єдиний портал доступу до муніципальних послуг"
                                    rows={3}
                                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-slate-700 mb-2">Контактний телефон</label>
                                <input
                                    type="text"
                                    defaultValue="+380 44 123 45 67"
                                    className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <button className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                                Зберегти налаштування
                            </button>
                        </div>
                    </div>
                )}
            </main>

            {/* Edit Category Modal */}
            {editingCategory && (
                <CategoryEditModal
                    category={editingCategory}
                    onSave={handleSaveCategory}
                    onClose={() => setEditingCategory(null)}
                />
            )}

            {/* Edit Service Modal */}
            {editingService && (
                <ServiceEditModal
                    service={editingService}
                    categories={categories}
                    onSave={handleSaveService}
                    onClose={() => setEditingService(null)}
                />
            )}

            {/* Edit Resource Modal */}
            {editingResource && (
                <ResourceEditModal
                    resource={editingResource}
                    services={services}
                    categories={categories}
                    onSave={handleSaveResource}
                    onClose={() => setEditingResource(null)}
                />
            )}

            {/* Delete Confirmation */}
            {showDeleteConfirm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl p-6 max-w-md w-full">
                        <h3 className="text-slate-900 mb-2">Підтвердження видалення</h3>
                        <p className="text-slate-600 mb-6">Ви впевнені, що хочете видалити цей елемент?</p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => {
                                    if (categories.find(c => c.id === showDeleteConfirm)) {
                                        handleDeleteCategory(showDeleteConfirm);
                                    } else if (services.find(s => s.id === showDeleteConfirm)) {
                                        handleDeleteService(showDeleteConfirm);
                                    } else {
                                        handleDeleteResource(showDeleteConfirm);
                                    }
                                }}
                                className="flex-1 px-4 py-2 rounded-xl bg-red-600 text-white hover:bg-red-700 transition-colors"
                            >
                                Видалити
                            </button>
                            <button
                                onClick={() => setShowDeleteConfirm(null)}
                                className="flex-1 px-4 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                            >
                                Скасувати
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// Category Edit Modal
function CategoryEditModal({
                               category,
                               onSave,
                               onClose
                           }: {
    category: Category;
    onSave: (category: Category) => void;
    onClose: () => void;
}) {
    const [formData, setFormData] = useState(category);

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-slate-900">
                        {category.title ? 'Редагувати категорію' : 'Нова категорія'}
                    </h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                        <X className="w-5 h-5 text-slate-500" />
                    </button>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-slate-700 mb-2">Назва (українською)</label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-slate-700 mb-2">Назва (англійською)</label>
                        <input
                            type="text"
                            value={formData.titleEn}
                            onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-slate-700 mb-2">Кількість послуг</label>
                        <input
                            type="number"
                            value={formData.count}
                            onChange={(e) => setFormData({ ...formData, count: parseInt(e.target.value) || 0 })}
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            onClick={() => onSave(formData)}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                        >
                            <Save className="w-4 h-4" />
                            <span>Зберегти</span>
                        </button>
                        <button
                            onClick={onClose}
                            className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                        >
                            Скасувати
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Resource Edit Modal
function ResourceEditModal({
                               resource,
                               services,
                               categories,
                               onSave,
                               onClose
                           }: {
    resource: Resource;
    services: Service[];
    categories: Category[];
    onSave: (resource: Resource) => void;
    onClose: () => void;
}) {
    const [formData, setFormData] = useState(resource);

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-slate-900">
                        {resource.name ? 'Редагувати ресурс' : 'Новий ресурс'}
                    </h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                        <X className="w-5 h-5 text-slate-500" />
                    </button>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-slate-700 mb-2">Послуга</label>
                        <select
                            value={formData.serviceId}
                            onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            {services.map(srv => {
                                const category = categories.find(c => c.id === srv.categoryId);
                                return (
                                    <option key={srv.id} value={srv.id}>
                                        {srv.name} ({category?.title})
                                    </option>
                                );
                            })}
                        </select>
                    </div>

                    <div>
                        <label className="block text-slate-700 mb-2">Назва закладу/ресурсу</label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="наприклад: Школа №1 ім. Т.Шевченка"
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-slate-700 mb-2">Опис</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            rows={3}
                            placeholder="Короткий опис закладу або ресурсу"
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-slate-700 mb-2">Адреса</label>
                            <input
                                type="text"
                                value={formData.address || ''}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                placeholder="вул. Центральна, 1"
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-slate-700 mb-2">Телефон</label>
                            <input
                                type="text"
                                value={formData.phone || ''}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                placeholder="+380 44 123 45 67"
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-slate-700 mb-2">Рейтинг (0-5)</label>
                            <input
                                type="number"
                                min="0"
                                max="5"
                                step="0.1"
                                value={formData.rating || 0}
                                onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) || 0 })}
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-slate-700 mb-2">Години роботи</label>
                            <input
                                type="text"
                                value={formData.workingHours || ''}
                                onChange={(e) => setFormData({ ...formData, workingHours: e.target.value })}
                                placeholder="Пн-Пт 9:00-18:00"
                                className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-slate-700 mb-2">URL посилання</label>
                        <input
                            type="text"
                            value={formData.url}
                            onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                            placeholder="https://example.com"
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            onClick={() => onSave(formData)}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                        >
                            <Save className="w-4 h-4" />
                            <span>Зберегти</span>
                        </button>
                        <button
                            onClick={onClose}
                            className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                        >
                            Скасувати
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Service Edit Modal
function ServiceEditModal({
                              service,
                              categories,
                              onSave,
                              onClose
                          }: {
    service: Service;
    categories: Category[];
    onSave: (service: Service) => void;
    onClose: () => void;
}) {
    const [formData, setFormData] = useState(service);

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-slate-900">
                        {service.name ? 'Редагувати послугу' : 'Нова послуга'}
                    </h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                        <X className="w-5 h-5 text-slate-500" />
                    </button>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-slate-700 mb-2">Категорія</label>
                        <select
                            value={formData.categoryId}
                            onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            {categories.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.title}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-slate-700 mb-2">Назва послуги</label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-slate-700 mb-2">Опис</label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            rows={3}
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-slate-700 mb-2">Відомство</label>
                        <input
                            type="text"
                            value={formData.department}
                            onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div>
                        <label className="block text-slate-700 mb-2">URL посилання</label>
                        <input
                            type="text"
                            value={formData.url}
                            onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    <div className="flex gap-3 pt-4">
                        <button
                            onClick={() => onSave(formData)}
                            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                        >
                            <Save className="w-4 h-4" />
                            <span>Зберегти</span>
                        </button>
                        <button
                            onClick={onClose}
                            className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
                        >
                            Скасувати
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
