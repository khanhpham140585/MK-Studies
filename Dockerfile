FROM node:20-bookworm-slim

WORKDIR /app

# Cài đặt dependencies (bao gồm devDependencies cho ts-node/typescript)
COPY package*.json tsconfig.json ./
RUN npm install

# Copy source code và dữ liệu ứng dụng
COPY src ./src
COPY docs/worksheet-catalog.json ./docs/worksheet-catalog.json
# data/ không COPY vào image vì không nằm trong git (và pdfs rất nặng);
# dữ liệu được mount từ host vào /app/data. Tạo sẵn thư mục để app vẫn chạy nếu không mount.
RUN mkdir -p ./data/pdfs

ENV PORT=3001
ENV NODE_ENV=production
ENV SQLITE_DB_PATH=/app/data/agent.db

EXPOSE 3001

CMD ["npm", "start"]

