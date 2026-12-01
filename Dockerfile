FROM node:22-alpine
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev
COPY public public
COPY server.js schema.sql ./
USER node
CMD ["node","server.js"]
