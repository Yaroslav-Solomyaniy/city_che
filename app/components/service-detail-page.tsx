import { ArrowLeft, ExternalLink, MapPin, Phone, Clock, Star } from 'lucide-react';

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

interface ServiceDetailPageProps {
    service: Service;
    resources: Resource[];
    categoryTitle: string;
    onBack: () => void;
}

export function ServiceDetailPage({ service, resources, categoryTitle, onBack }: ServiceDetailPageProps) {
    // If no resources, redirect to URL directly
    if (resources.length === 0 && service.url && service.url !== '#') {
        window.open(service.url, '_blank');
        onBack();
        return null;
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-amber-50/20">
            {/* Header */}
            <header className="bg-white border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-slate-700 hover:text-slate-900 mb-4 transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        <span>Назад до {categoryTitle}</span>
                    </button>

                    <div>
                        <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-lg bg-blue-50 text-blue-600 text-sm">
                {service.department}
              </span>
                        </div>
                        <h1 className="text-slate-900 mb-2">{service.name}</h1>
                        <p className="text-slate-600 max-w-3xl">{service.description}</p>
                    </div>
                </div>
            </header>

            {/* Resources List */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-32">
                <div className="mb-6">
                    <h2 className="text-slate-900 mb-2">Доступні заклади та ресурси</h2>
                    <p className="text-slate-600">
                        Оберіть заклад зі списку для переходу на офіційний ресурс ({resources.length} доступно)
                    </p>
                </div>

                <div className="grid gap-4">
                    {resources.map((resource) => (
                        <a
                            key={resource.id}
                            href={resource.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group bg-white rounded-xl p-6 border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-slate-900 group-hover:text-blue-700 transition-colors">
                                            {resource.name}
                                        </h3>
                                        {resource.rating && (
                                            <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50">
                                                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                                                <span className="text-sm text-amber-700">{resource.rating}</span>
                                            </div>
                                        )}
                                    </div>

                                    <p className="text-slate-600 mb-4">{resource.description}</p>

                                    <div className="flex flex-wrap gap-4 text-sm">
                                        {resource.address && (
                                            <div className="flex items-center gap-2 text-slate-600">
                                                <MapPin className="w-4 h-4 text-slate-400" />
                                                <span>{resource.address}</span>
                                            </div>
                                        )}
                                        {resource.phone && (
                                            <div className="flex items-center gap-2 text-slate-600">
                                                <Phone className="w-4 h-4 text-slate-400" />
                                                <span>{resource.phone}</span>
                                            </div>
                                        )}
                                        {resource.workingHours && (
                                            <div className="flex items-center gap-2 text-slate-600">
                                                <Clock className="w-4 h-4 text-slate-400" />
                                                <span>{resource.workingHours}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="flex-shrink-0">
                                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                                        <ExternalLink className="w-6 h-6 text-blue-600" />
                                    </div>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>

                {resources.length === 0 && (
                    <div className="text-center py-16 bg-white rounded-xl border border-slate-200">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
                            <ExternalLink className="w-8 h-8 text-slate-400" />
                        </div>
                        <h3 className="text-slate-900 mb-2">Ресурси відсутні</h3>
                        <p className="text-slate-600 mb-4">Наразі немає доступних ресурсів для цієї послуги</p>
                        {service.url && service.url !== '#' && (
                            <a
                                href={service.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                            >
                                Перейти до основного ресурсу
                                <ExternalLink className="w-4 h-4" />
                            </a>
                        )}
                    </div>
                )}

                {/* Help Section */}
                <div className="mt-12 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
                    <h3 className="text-slate-900 mb-2">Не знайшли потрібний заклад?</h3>
                    <p className="text-slate-600 mb-6">
                        Якщо ви не можете знайти потрібний заклад або маєте питання, зв'яжіться з нами
                    </p>
                    <div className="flex flex-wrap gap-3">
                        <button
                            onClick={() => window.open('tel:+380441234567', '_self')}
                            className="px-6 py-3 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                        >
                            Зателефонувати
                        </button>
                        <button
                            onClick={() => window.open('mailto:info@community.gov.ua', '_blank')}
                            className="px-6 py-3 rounded-xl bg-white text-blue-600 border border-blue-200 hover:bg-blue-50 transition-colors"
                        >
                            Написати повідомлення
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}
