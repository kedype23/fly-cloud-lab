FROM nginx:alpine

RUN apk upgrade --no-cache \
    && apk add --no-cache tzdata

ENV TZ=America/Detroit

RUN ln -snf /usr/share/zoneinfo/$TZ /etc/localtime \
    && echo "$TZ" > /etc/timezone

COPY default.conf /etc/nginx/conf.d/default.conf
COPY index.html styles.css app.js /usr/share/nginx/html/

RUN nginx -t

EXPOSE 80
