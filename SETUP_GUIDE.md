# Руководство по настройке инструментов

## ✅ Что было настроено:

### 1. **Алиасы пути (Path Aliases)**

- Добавлены в `tsconfig.app.json` и `vite.config.ts`
- Доступные алиасы:
  - `@/*` → `src/*`
  - `@entities/*` → `src/entities/*`
  - `@features/*` → `src/features/*`
  - `@pages/*` → `src/pages/*`
  - `@shared/*` → `src/shared/*`
  - `@widgets/*` → `src/widgets/*`
  - `@app/*` → `src/app/*`

**Пример использования:**

```typescript
import { Header } from '@widgets/header';
import { Button } from '@shared/ui/button/view/Button';
```

### 2. **Prettier (форматирование кода)**

Файл конфигурации: `.prettierrc`

**Настройки:**

- ✅ 2 пробела для табуляции (`tabWidth: 2`)
- ✅ Одинарные кавычки (`singleQuote: true`)
- ✅ Точка с запятой в конце строки (`semi: true`)

**Команды:**

```bash
npm run format          # Форматировать все файлы
npm run format:check    # Проверить форматирование
```

### 3. **ESLint (проверка кода)**

Файл конфигурации: `eslint.config.js`

**Правила (ошибки при несоблюдении):**

- ❌ Неправильная табуляция (ожидается 2 пробела)
- ❌ Двойные кавычки (должны быть одинарные)
- ❌ Отсутствие точки с запятой в конце строки
- ❌ Другие стандартные правила ESLint

**Команды:**

```bash
npm run lint            # Проверить код
npm run lint:fix        # Автоисправить ошибки
```

### 4. **Husky (git hooks)**

Директория: `.husky/`

**Установленный hook:**

- `pre-commit` - автоматически запускается перед каждым коммитом

**Что происходит при коммите:**

1. Запускается `lint-staged`
2. На измененные файлы применяются правила:
   - `*.{ts,tsx}` → `eslint --fix` + `prettier --write`
   - `*.{json,md}` → `prettier --write`

**Если есть ошибки:** коммит не пройдет, пока вы не исправите проблемы.

## 📝 Полезные скрипты в package.json:

```bash
npm run dev              # Запуск dev сервера
npm run build            # Сборка проекта
npm run lint             # Проверка кода
npm run lint:fix         # Автоисправление ошибок
npm run format           # Форматирование кода
npm run format:check     # Проверка форматирования
npm run preview          # Предпросмотр сборки
```

## 🔧 Как использовать:

1. **Перед началом разработки:**

   ```bash
   npm install
   npm run lint:fix
   npm run format
   ```

2. **Во время разработки:**
   - IDE автоматически подсвечивает ошибки ESLint
   - Можно использовать команду `npm run lint:fix` для автоисправления

3. **Перед коммитом:**
   - Husky автоматически проверит и отформатирует код
   - Если есть ошибки, коммит будет отклонен

## ⚙️ Где найти конфиги:

- `tsconfig.app.json` - TypeScript и алиасы
- `vite.config.ts` - Vite и алиасы
- `eslint.config.js` - ESLint правила
- `.prettierrc` - Prettier правила
- `package.json` - lint-staged конфиг
- `.husky/pre-commit` - Pre-commit hook

---

**Все готово! 🎉 Ваш проект полностью настроен на качественную разработку.**
