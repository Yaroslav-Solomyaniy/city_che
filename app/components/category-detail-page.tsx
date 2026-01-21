import { ArrowLeft, ExternalLink, Search } from 'lucide-react';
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
    name: string;
    description: string;
    url: string;
    department: string;
}

interface CategoryDetailPageProps {
    category: Category;
    services: Service[];
    onBack: () => void;
    onServiceClick: (serviceId: string) => void;
}

export function CategoryDetailPage({ category, services: allServices, onBack, onServiceClick }: CategoryDetailPageProps) {
    const Icon = category.icon;

    // Filter services for this category, or generate default ones
    const categoryServices = allServices.filter(s => s.categoryId === category.id);
    const services: Service[] = categoryServices.length > 0 ? categoryServices : generateServicesForCategory(category);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-amber-50/20">
            {/* Header */}
            <header className={`bg-gradient-to-br ${category.color} border-b border-slate-200`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <button
                        onClick={onBack}
                        className="flex items-center gap-2 text-slate-700 hover:text-slate-900 mb-6 transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        <span>Назад до всіх категорій</span>
                    </button>

                    <div className="flex items-start gap-6">
                        <div className={`w-20 h-20 rounded-2xl bg-white shadow-lg flex items-center justify-center`}>
                            <Icon className={`w-10 h-10 ${category.iconColor}`} />
                        </div>
                        <div className="flex-1">
                            <h1 className="text-slate-900 mb-2">{category.title}</h1>
                            <p className="text-slate-600 mb-4">
                                {category.count} доступних послуг у цій категорії
                            </p>

                            {/* Search within category */}
                            <div className="relative max-w-md">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Пошук в категорії..."
                                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Services List */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-32 lg:pb-16">
                {/* Subcategories */}
                <div className="mb-8">
                    <h2 className="text-slate-900 mb-4">Підкатегорії</h2>
                    <div className="flex flex-wrap gap-3">
                        {category.services.map((service, index) => (
                            <button
                                key={index}
                                className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                            >
                                {service}
                            </button>
                        ))}
                    </div>
                </div>

                {/* All Services */}
                <div className="space-y-4">
                    <h2 className="text-slate-900 mb-4">Всі послуги ({services.length})</h2>

                    <div className="grid gap-4">
                        {services.map((service) => (
                            <button
                                key={service.id}
                                onClick={() => onServiceClick(service.id)}
                                className="group bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-lg hover:border-blue-300 transition-all text-left w-full"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2">
                                            <h3 className="text-slate-900 group-hover:text-blue-700 transition-colors">
                                                {service.name}
                                            </h3>
                                            <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
                                        </div>
                                        <p className="text-slate-600 mb-3">{service.description}</p>
                                        <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-sm">
                        <div className={`w-2 h-2 rounded-full ${category.iconColor.replace('text-', 'bg-')}`}></div>
                          {service.department}
                      </span>
                                            <span className="inline-flex items-center px-3 py-1 rounded-lg bg-green-100 text-green-700 text-sm">
                        Доступно онлайн
                      </span>
                                        </div>
                                    </div>
                                    <div className="flex-shrink-0">
                                        <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                                            <ExternalLink className="w-5 h-5 text-blue-600" />
                                        </div>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Help Section */}
                <div className="mt-12 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
                    <h3 className="text-slate-900 mb-2">Потрібна допомога?</h3>
                    <p className="text-slate-600 mb-6">
                        Якщо ви не знайшли потрібну послугу або маєте питання, зв'яжіться з нами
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

// Helper function to generate services for a category
function generateServicesForCategory(category: Category): Service[] {
    const servicesByCategory: Record<string, Service[]> = {
        health: [
            { id: '1', name: 'Електронний запис до лікаря', description: 'Онлайн-реєстрація на прийом до лікарів загальної практики та спеціалістів', url: '#', department: 'Міська поліклініка' },
            { id: '2', name: 'Результати аналізів онлайн', description: 'Перегляд результатів лабораторних досліджень в електронному кабінеті', url: '#', department: 'Лабораторний центр' },
            { id: '3', name: 'Електронна медична картка', description: 'Доступ до вашої медичної історії та документації', url: '#', department: 'eHealth' },
            { id: '4', name: 'Виклик швидкої допомоги', description: 'Екстрений виклик бригади швидкої медичної допомоги', url: '#', department: 'Швидка допомога' },
            { id: '5', name: 'Реєстр лікарів', description: 'Пошук лікарів за спеціальністю та медичним закладом', url: '#', department: 'Департамент охорони здоров\'я' },
            { id: '6', name: 'Довідка про щеплення', description: 'Інформація про обов\'язкові та рекомендовані щеплення', url: '#', department: 'Центр вакцинації' },
        ],
        education: [
            { id: '1', name: 'Запис дитини до школи', description: 'Електронна реєстрація дітей до загальноосвітніх навчальних закладів', url: '#', department: 'Департамент освіти' },
            { id: '2', name: 'Електронний щоденник', description: 'Доступ до оцінок, домашніх завдань та розкладу занять', url: '#', department: 'Освітні заклади' },
            { id: '3', name: 'Бібліотечний каталог', description: 'Онлайн-пошук книг у міських бібліотеках та резервування', url: '#', department: 'Міська бібліотека' },
            { id: '4', name: 'Курси та гуртки', description: 'Реєстрація на безкоштовні освітні програми та гуртки', url: '#', department: 'Центр розвитку' },
            { id: '5', name: 'Стипендії та гранти', description: 'Інформація про програми фінансової підтримки студентів', url: '#', department: 'Соціальний відділ' },
        ],
        council: [
            { id: '1', name: 'Довідка про місце проживання', description: 'Отримання електронної довідки про реєстрацію місця проживання', url: '#', department: 'ЦНАП' },
            { id: '2', name: 'Реєстрація місця проживання', description: 'Подання заяви на реєстрацію або зміну місця проживання', url: '#', department: 'ЦНАП' },
            { id: '3', name: 'Будівельні дозволи', description: 'Оформлення документів для будівництва та реконструкції', url: '#', department: 'Архітектурний відділ' },
            { id: '4', name: 'Електронні петиції', description: 'Створення та підтримка електронних звернень до міської ради', url: '#', department: 'Міська рада' },
            { id: '5', name: 'Розклад прийому депутатів', description: 'Запис на особистий прийом до депутатів міської ради', url: '#', department: 'Приймальня ради' },
        ],
        social: [
            { id: '1', name: 'Субсидії на комунальні послуги', description: 'Подання заяви та отримання житлових субсидій', url: '#', department: 'Соціальний захист' },
            { id: '2', name: 'Допомога малозабезпеченим', description: 'Оформлення соціальної допомоги для малозабезпечених сімей', url: '#', department: 'Соціальний захист' },
            { id: '3', name: 'Пільги для ветеранів', description: 'Інформація про пільги та соціальну підтримку ветеранів', url: '#', department: 'Відділ у справах ветеранів' },
            { id: '4', name: 'Допомога при народженні дитини', description: 'Оформлення одноразової допомоги при народженні дитини', url: '#', department: 'Соціальний захист' },
            { id: '5', name: 'Допомога з безробіття', description: 'Реєстрація безробітних та призначення допомоги', url: '#', department: 'Центр зайнятості' },
        ],
        utilities: [
            { id: '1', name: 'Передача показань лічильників', description: 'Онлайн-передача показань лічильників води, газу, електроенергії', url: '#', department: 'Комунальні служби' },
            { id: '2', name: 'Оплата комунальних послуг', description: 'Сплата рахунків за комунальні послуги онлайн', url: '#', department: 'Розрахунковий центр' },
            { id: '3', name: 'Заявки на ремонт', description: 'Подання заявок на аварійний ремонт та обслуговування', url: '#', department: 'Служба експлуатації' },
            { id: '4', name: 'Підключення до мереж', description: 'Заявки на підключення до комунальних мереж', url: '#', department: 'Водоканал' },
        ],
        business: [
            { id: '1', name: 'Реєстрація ФОП', description: 'Державна реєстрація фізичних осіб-підприємців', url: '#', department: 'ЦНАП' },
            { id: '2', name: 'Ліцензії та дозволи', description: 'Оформлення ліцензій на провадження господарської діяльності', url: '#', department: 'Ліцензійний відділ' },
            { id: '3', name: 'Програми підтримки бізнесу', description: 'Гранти та програми фінансової підтримки для підприємців', url: '#', department: 'Відділ економіки' },
            { id: '4', name: 'Оренда комунального майна', description: 'Подання заяв на оренду приміщень комунальної власності', url: '#', department: 'Управління майном' },
        ],
        transport: [
            { id: '1', name: 'Розклад громадського транспорту', description: 'Актуальний розклад руху автобусів, тролейбусів, трамваїв', url: '#', department: 'Транспортне управління' },
            { id: '2', name: 'Електронний квиток', description: 'Придбання та поповнення електронних проїзних квитків', url: '#', department: 'Транспортна компанія' },
            { id: '3', name: 'Дозвіл на паркування', description: 'Оформлення дозволів на паркування у житлових зонах', url: '#', department: 'Інспекція з паркування' },
            { id: '4', name: 'Обмін водійського посвідчення', description: 'Подання документів на обмін або отримання прав', url: '#', department: 'Сервісний центр МВС' },
        ],
        emergency: [
            { id: '1', name: 'Пожежна служба 101', description: 'Виклик пожежно-рятувальної служби в екстрених ситуаціях', url: '#', department: 'ДСНС' },
            { id: '2', name: 'Поліція 102', description: 'Виклик поліції для реагування на правопорушення', url: '#', department: 'Національна поліція' },
            { id: '3', name: 'Швидка допомога 103', description: 'Виклик екстреної медичної допомоги', url: '#', department: 'Швидка допомога' },
            { id: '4', name: 'Єдиний номер 112', description: 'Універсальний екстрений виклик усіх служб порятунку', url: '#', department: 'Служба 112' },
        ],
        appointments: [
            { id: '1', name: 'Запис до лікаря', description: 'Онлайн-реєстрація на прийом до лікарів', url: '#', department: 'Медичні заклади' },
            { id: '2', name: 'Запис у ЦНАП', description: 'Попередній запис на отримання адміністративних послуг', url: '#', department: 'ЦНАП' },
            { id: '3', name: 'Консультації юриста', description: 'Безкоштовні юридичні консультації для громадян', url: '#', department: 'Юридична служба' },
            { id: '4', name: 'Запис на прийом до керівництва', description: 'Особистий прийом міським головою та заступниками', url: '#', department: 'Приймальня мера' },
        ],
        schools: [
            { id: '1', name: 'ЗОШ №1 ім. Т.Шевченка', description: 'Початкова та середня загальноосвітня школа', url: '#', department: 'Освіта' },
            { id: '2', name: 'Гімназія №5', description: 'Гімназія з поглибленим вивченням іноземних мов', url: '#', department: 'Освіта' },
            { id: '3', name: 'Ліцей №3', description: 'Ліцей природничо-математичного профілю', url: '#', department: 'Освіта' },
            { id: '4', name: 'Школа мистецтв', description: 'Музична та художня школа для дітей', url: '#', department: 'Культура' },
        ],
        kindergartens: [
            { id: '1', name: 'Електронна черга до садочка', description: 'Реєстрація дитини в електронній черзі до дитячого садка', url: '#', department: 'Департамент освіти' },
            { id: '2', name: 'ДНЗ "Сонечко"', description: 'Державний дошкільний навчальний заклад', url: '#', department: 'Освіта' },
            { id: '3', name: 'ДНЗ "Веселка"', description: 'Дитячий садок комбінованого типу', url: '#', department: 'Освіта' },
            { id: '4', name: 'Приватний садочок "Малятко"', description: 'Приватний дошкільний заклад з денним перебуванням', url: '#', department: 'Приватний сектор' },
        ],
        hospitals: [
            { id: '1', name: 'Міська лікарня №1', description: 'Багатопрофільна лікарня швидкої медичної допомоги', url: '#', department: 'Охорона здоров\'я' },
            { id: '2', name: 'Поліклініка №2', description: 'Амбулаторно-поліклінічний заклад для дорослих', url: '#', department: 'Охорона здоров\'я' },
            { id: '3', name: 'Дитяча лікарня', description: 'Спеціалізована лікарня для дітей', url: '#', department: 'Охорона здоров\'я' },
            { id: '4', name: 'Стоматологічна поліклініка', description: 'Міська стоматологічна поліклініка', url: '#', department: 'Охорона здоров\'я' },
        ],
    };

    return servicesByCategory[category.id] || [];
}
