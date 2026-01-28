interface AboutPortalModalProps {
    setShowAboutModal: (value:boolean) => void;
}

export function AboutPortalModal({setShowAboutModal}: AboutPortalModalProps) {
    return (
   <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
                     onClick={() => setShowAboutModal(false)}>
                    <div className="bg-white rounded-2xl p-8 max-w-md w-full" onClick={(e) => e.stopPropagation()}>
                        <h3 className="text-slate-900 mb-4">Про Портал</h3>
                        <p className="text-slate-600 mb-4">
                            Портал доступу до електронних сервісів громади — це інформаційно-сервісна платформа для мешканців Черкаської територіальної громади.
                        </p>
                        <p className="text-slate-600 mb-4">
                            Ініціатором створення, розробником та технічним оператором платформи є комунальне підприємство
                            «Інститут розвитку міста та цифрової трансформації» Черкаської міської ради.
                        </p>
                        <p className="text-slate-600 mb-4">
                        Проєкт реалізується у співпраці з Черкаською міською радою з метою забезпечення зручного доступу до електронних сервісів і публічних послуг громади.
                        </p>
                        <button
                            onClick={() => setShowAboutModal(false)}
                            className="w-full px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                        >
                            Закрити
                        </button>
                    </div>
                </div>
    )
}