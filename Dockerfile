FROM node:20-alpine

WORKDIR /app


COPY ./package-lock.json ./package-lock.json
COPY ./package.json ./package.json
RUN npm install


COPY . .
ENV  DATABASE_URL=postgresql://postgres:dawood@localhost:5432/postgres
RUN npm install -g typescript
RUN npx prisma generate
RUN npm run build

CMD ["npm","start"]