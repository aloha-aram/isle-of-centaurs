FROM node:24-alpine
WORKDIR /app
COPY index.html server.js ./
RUN mkdir /data && chown node:node /data
USER node
ENV HOST=0.0.0.0 DATA_DIR=/data
EXPOSE 8080
CMD ["node","server.js"]
