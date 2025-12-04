# Этап сборки фронта
FROM node:20-alpine AS build

WORKDIR /app

# зависимости отдельно — для кеша
COPY package*.json ./
RUN npm ci

# копируем остальной код
COPY . .

# если нужен API URL через Vite, можно заранее положить .env.production
# или использовать переменные окружения при сборке

RUN npm run build

# Этап сервера статики
FROM nginx:1.27-alpine

# копируем собранный фронт (Vite по умолчанию кладёт в dist)
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
