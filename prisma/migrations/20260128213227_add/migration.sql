-- CreateTable
CREATE TABLE "Settings" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "communityName" TEXT NOT NULL DEFAULT 'Черкаська міська територіальна громада',
    "title" TEXT NOT NULL DEFAULT 'Ваш путівник до електронних сервісів громади',
    "subtitle" TEXT NOT NULL DEFAULT 'Знайдіть та отримайте доступ до різних державних послуг, онлайн-сервісів та інформаційних ресурсів громади',
    "portalDescription" TEXT NOT NULL DEFAULT 'Єдиний портал доступу до муніципальних послуг',
    "contactMail" TEXT NOT NULL DEFAULT 'irm.chmr@gmail.com',
    "aboutDescription" TEXT NOT NULL DEFAULT 'Портал доступу до електронних сервісів громади — це єдина інформаційно-сервісна платформа, створена для мешканців Черкаської територіальної громади. Головна мета проєкту — забезпечити швидкий, зручний та прозорий доступ до муніципальних послуг, державних сервісів та актуальної інформації про життя міста в цифровому форматі.',
    "orgName" TEXT NOT NULL DEFAULT 'Комунальне підприємство «Інститут розвитку міста та цифрової трансформації» Черкаської міської ради',
    "ideaAuthor" TEXT NOT NULL DEFAULT 'Катерина Холупняк',
    "contentAuthors" TEXT[],
    "developers" TEXT[],
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Settings_pkey" PRIMARY KEY ("id")
);
