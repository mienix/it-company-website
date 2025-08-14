# 🛠 Руководство по разработке

## Быстрый старт для разработчиков

### 1. Настройка окружения
```bash
# Клонирование и установка
git clone https://github.com/mienix/it-company-website.git
cd it-company-website/frontend
npm ci
```

### 2. Запуск в режиме разработки
```bash
npm run dev
```
Сайт будет доступен на `http://localhost:5173`

## 🏗 Архитектура проекта

### Компонентная структура
```
src/components/
├── ui/              # Базовые UI компоненты (shadcn/ui)
├── Navigation.tsx   # Навигационное меню
├── Hero.tsx        # Главная секция
├── About.tsx       # О компании
├── Services.tsx    # Услуги
├── Contact.tsx     # Контакты
└── Footer.tsx      # Подвал
```

### Принципы разработки
- **Single Responsibility**: Каждый компонент отвечает за одну функцию
- **Composition over Inheritance**: Используем композицию компонентов
- **Mobile First**: Сначала мобильная версия, затем десктоп
- **TypeScript First**: Строгая типизация для всех компонентов

## 🎨 Дизайн-система

### Цветовая палитра
```css
/* Основные цвета */
--primary: #2563eb;      /* blue-600 */
--secondary: #64748b;    /* slate-500 */
--accent: #8b5cf6;       /* violet-500 */

/* Нейтральные */
--background: #ffffff;   /* white */
--foreground: #111827;   /* gray-900 */
--muted: #f8fafc;       /* slate-50 */
```

### Типографика
- **Заголовки**: font-bold, text-3xl/4xl/5xl/6xl
- **Основной текст**: text-base/lg/xl
- **Мелкий текст**: text-sm
- **Шрифт**: system-ui (по умолчанию)

### Отступы и размеры
- **Контейнер**: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
- **Секции**: py-20 (вертикальные отступы)
- **Элементы**: space-y-4/6/8 (вертикальные отступы между элементами)

## 🧩 Компоненты

### Navigation
**Файл**: `src/components/Navigation.tsx`
**Функции**:
- Адаптивное меню
- Мобильный гамбургер
- Плавная прокрутка к секциям

### Hero
**Файл**: `src/components/Hero.tsx`
**Функции**:
- Привлекательный заголовок
- CTA кнопки
- Статистика
- Анимированный код-блок

### About
**Файл**: `src/components/About.tsx`
**Функции**:
- Информация о компании
- Ключевые преимущества
- Статистические данные

### Services
**Файл**: `src/components/Services.tsx`
**Функции**:
- Список услуг с ценами
- Карточки услуг
- Призыв к консультации

### Contact
**Файл**: `src/components/Contact.tsx`
**Функции**:
- Форма обратной связи
- Контактная информация
- Часы работы

### Footer
**Файл**: `src/components/Footer.tsx`
**Функции**:
- Дополнительная информация
- Социальные сети
- Правовые ссылки

## 🔧 Инструменты разработки

### Vite
- **Hot Reload**: Мгновенное обновление
- **Fast Build**: Быстрая сборка
- **TypeScript**: Встроенная поддержка

### Tailwind CSS
- **Utility Classes**: Быстрая стилизация
- **Responsive**: Адаптивный дизайн
- **Dark Mode**: Поддержка темной темы

### TypeScript
- **Type Safety**: Проверка типов
- **IntelliSense**: Автодополнение
- **Refactoring**: Безопасный рефакторинг

## 📱 Адаптивность

### Breakpoints
```css
sm: 640px   /* Маленькие планшеты */
md: 768px   /* Планшеты */
lg: 1024px  /* Маленькие ноутбуки */
xl: 1280px  /* Десктопы */
2xl: 1536px /* Большие экраны */
```

### Mobile First подход
```tsx
// Сначала мобильная версия
<div className="text-sm md:text-base lg:text-lg">
  
// Затем планшеты и десктоп
<div className="grid md:grid-cols-2 lg:grid-cols-3">
```

## 🚀 Развертывание

### Сборка для продакшена
```bash
npm run build
```

### Предварительный просмотр
```bash
npm run preview
```

### Рекомендуемые платформы
- **Vercel**: Автоматическое развертывание из GitHub
- **Netlify**: Простое развертывание с CI/CD
- **GitHub Pages**: Бесплатный хостинг

## 🔍 Отладка

### Полезные команды
```bash
# Проверка типов
npm run type-check

# Анализ сборки
npm run build -- --analyze

# Очистка кэша
rm -rf node_modules/.vite
```

### Частые проблемы
1. **Ошибки TypeScript**: Проверьте типы в компонентах
2. **Стили не применяются**: Убедитесь в правильности Tailwind классов
3. **Медленная сборка**: Очистите кэш Vite

## 📚 Полезные ресурсы

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)
- [shadcn/ui Components](https://ui.shadcn.com/)
