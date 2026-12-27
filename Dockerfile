FROM node:20-bookworm-slim

WORKDIR /app

# Cài đặt dependencies (bao gồm devDependencies cho ts-node/typescript)
COPY package*.json tsconfig.json ./
RUN npm install

# Copy source code và dữ liệu ứng dụng
COPY src ./src
COPY docs/worksheet-catalog.json ./docs/worksheet-catalog.json
# data/ bị .gitignore (trừ data.zip) nên không COPY vào image;
# tạo sẵn thư mục để SQLite và static /data hoạt động cả khi không mount volume.
RUN mkdir -p ./data/pdfs

ENV PORT=3001
ENV NODE_ENV=production
ENV SQLITE_DB_PATH=/app/data/agent.db

EXPOSE 3001

CMD ["npm", "start"]

