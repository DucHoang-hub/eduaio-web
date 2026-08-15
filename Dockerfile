FROM registry-git.fpt.net/hifpt/core-loyalty/services/loyalty-inside/loyalty-inside-base-image:loyalty-inside-web-latest AS build

WORKDIR /app

COPY . .

RUN npm run build

###########################################################################################
FROM registry-git.fpt.net/hifpt/core-loyalty/services/loyalty-inside/loyalty-inside-base-image:loyalty-inside-nginx-latest

COPY --chown=hifpt:hifpt --from=build /app/docker-config/default.conf /etc/nginx/conf.d/default.conf
COPY --chown=hifpt:hifpt --from=build /app/dist/ /usr/share/nginx/html/loyalty-inside/

COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

USER hifpt

ENTRYPOINT ["/entrypoint.sh"]
