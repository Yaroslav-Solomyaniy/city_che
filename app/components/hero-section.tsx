import {MapPin, Phone, Globe, Info} from 'lucide-react';

interface HeroSectionProps {
    onContactClick: () => void;
    onAboutClick: () => void;
    onLanguageToggle: () => void;
    currentLanguage: 'uk' | 'en';
}

export function HeroSection({ onContactClick, onAboutClick, onLanguageToggle, currentLanguage }: HeroSectionProps) {
    return (
        <header className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-500 to-amber-400 text-white pb-10">
            {/* Decorative Elements */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-300 rounded-full blur-3xl"></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
                {/* Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                            <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-xl bg-gradient-to-br from-blue-400 to-amber-400 flex items-center justify-center border">
                                <Phone className="w-4 h-4" />
                            </div>
                        </div>
                        <div>
                            <div className="text-white/90 text-sm">{`КП "Інститут розвитку міста та цифрової трансформації" ЧМР`}</div>
                            <h1 className="text-white">Черкаська територіальна громада</h1>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <button
                            onClick={onContactClick}
                            className="px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors flex items-center gap-2"
                        >
                            <Phone className="w-4 h-4" />
                            <span className="hidden sm:inline">Контакти</span>
                        </button>
                        <button
                            onClick={onContactClick}
                            className="px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors flex items-center gap-2"
                        >
                            <Info className="w-4 h-4" />
                            <span className="hidden sm:inline">Про портал</span>
                        </button>
                        <button
                            onClick={onLanguageToggle}
                            className="px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors flex items-center gap-2"
                        >
                            <Globe className="w-4 h-4" />
                            <span className="hidden sm:inline">{currentLanguage === 'uk' ? 'EN' : 'UA'}</span>
                        </button>
                    </div>
                </div>

                {/* Hero Content */}
                <div className="max-w-3xl">
                    <h2 className="text-3xl lg:text-4xl text-white mb-4">
                        Портал доступу до електронних сервісів громади
                    </h2>
                    <p className="text-lg text-white/90 mb-8">
                        Знайдіть та отримайте доступ до понад 50 державних послуг, онлайн-сервісів та інформаційних ресурсів громади
                    </p>

                </div>

                {/* Location Info */}
                <div className="mt-8 flex items-center gap-2 text-white/80">
                    <MapPin className="w-4 h-4" />
                    <span>Україна, м. Черкаси</span>
                </div>
            </div>

            {/* Bottom Wave */}
            <div className="absolute bottom-0 left-0 right-0 h-8">
                <svg className="w-full h-full" viewBox="0 0 1200 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0,30 C200,50 400,10 600,30 C800,50 1000,10 1200,30 L1200,60 L0,60 Z" fill="rgb(248, 250, 252)" />
                </svg>
            </div>
        </header>
    );
}

