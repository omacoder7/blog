# Блог на Laravel + React

Простой блог с REST API на Laravel и фронтендом на React.

## Технологии

- **Backend**: Laravel 12
- **Frontend**: React 18, React Router
- **База данных**: MySQL 8.0
- **Веб-сервер**: Nginx
- **Контейнеризация**: Docker

## Функционал

### Backend (Laravel)
- REST API для статей (CRUD)
- Просмотр списка статей (GET /api/articles)
- Просмотр одной статьи (GET /api/articles/{id})
- Добавление статьи (POST /api/articles, без авторизации)
- Добавление комментария к статье (POST /api/articles/{id}/comments)
- Модели: Article и Comment
- Миграции и сидеры для тестовых данных

### Frontend (React)
- Страница со списком статей (заголовок, дата, краткое содержание)
- Страница статьи с комментариями и формой добавления нового комментария
- Форма добавления новой статьи

## Установка и запуск

### С Docker

1. Клонируйте репозиторий:
```bash
git clone <repository-url>
cd blog
```

2. Скопируйте файл окружения:
```bash
cp .env.example .env
```

3. Настройте `.env` файл:
```env
DB_CONNECTION=mysql
DB_HOST=db
DB_PORT=3306
DB_DATABASE=blog
DB_USERNAME=blog
DB_PASSWORD=root

APP_URL=http://localhost:8080
```

4. Запустите Docker контейнеры:
```bash
docker-compose up -d --build
```

5. Выполните миграции и сидеры:
```bash
docker-compose exec app php artisan migrate --seed
```

6. Приложение будет доступно по адресу: http://localhost:8080

### Без Docker (локальная разработка)

1. Установите зависимости:
```bash
composer install
npm install
```

2. Настройте `.env` файл для локальной базы данных

3. Выполните миграции:
```bash
php artisan migrate --seed
```

4. Соберите фронтенд:
```bash
npm run build
```

5. Запустите сервер разработки:
```bash
php artisan serve
npm run dev
```

## API Endpoints

- `GET /api/articles` - Список всех статей
- `GET /api/articles/{id}` - Получить статью с комментариями
- `POST /api/articles` - Создать новую статью
  ```json
  {
    "title": "Заголовок статьи",
    "content": "Содержание статьи"
  }
  ```
- `POST /api/articles/{id}/comments` - Добавить комментарий
  ```json
  {
    "author_name": "Имя автора",
    "content": "Текст комментария"
  }
  ```

## Структура проекта

```
blog/
├── app/
│   ├── Http/
│   │   └── Controllers/
│   │       └── Api/
│   │           ├── ArticleController.php
│   │           └── CommentController.php
│   └── Models/
│       ├── Article.php
│       └── Comment.php
├── database/
│   ├── migrations/
│   └── seeders/
│       └── ArticleSeeder.php
├── resources/
│   ├── js/
│   │   ├── app.jsx
│   │   └── components/
│   │       ├── ArticleList.jsx
│   │       ├── ArticleDetail.jsx
│   │       └── CreateArticle.jsx
│   └── views/
│       └── welcome.blade.php
├── routes/
│   └── api.php
├── docker/
│   ├── nginx/
│   └── php/
├── docker-compose.yml
└── Dockerfile
```

## Разработка

Для разработки с hot-reload:

```bash
# Терминал 1: Laravel сервер
php artisan serve

# Терминал 2: Vite dev server
npm run dev
```

## Лицензия

MIT
