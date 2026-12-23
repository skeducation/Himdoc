FROM node:22-bookworm-slim

WORKDIR /app

# HIMDOC's download pipeline invokes ffmpeg at /usr/bin/ffmpeg.
RUN apt-get update \
    && apt-get install -y --no-install-recommends ffmpeg ca-certificates \
    && rm -rf /var/lib/apt/lists/*

COPY package.json ./
RUN npm install

COPY . .
RUN npm run build

ENV NODE_ENV=production
EXPOSE 10000

CMD ["npm", "start"]
