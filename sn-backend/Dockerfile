FROM node:20-alpine

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm ci

COPY ./dist ./dist

EXPOSE 5001

CMD ["node", "dist/main.js"]