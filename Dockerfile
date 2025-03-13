FROM node:20-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci --frozen-lockfile

COPY . .

ARG VITE_CAT_API_KEY
ENV VITE_CAT_API_KEY=$VITE_CAT_API_KEY

ARG VITE_CAT_SUB_ID
ENV VITE_CAT_SUB_ID=$VITE_CAT_SUB_ID

RUN npm run build

# ==========================================

FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
