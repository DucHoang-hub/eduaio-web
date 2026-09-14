FROM registry-git.fpt.net/hifpt/core-eduaio/services/eduaio-inside/eduaio-inside-base-image:eduaio-inside-web-latest AS build

WORKDIR /app

COPY . .

RUN npm run build

###########################################################################################
FROM registry-git.fpt.net/hifpt/core-eduaio/services/eduaio-inside/eduaio-inside-base-image:eduaio-inside-nginx-latest

COPY --chown=hifpt:hifpt --from=build /app/docker-config/default.conf /etc/nginx/conf.d/default.conf
COPY --chown=hifpt:hifpt --from=build /app/dist/ /usr/share/nginx/html/eduaio-inside/

COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

USER hifpt

ENTRYPOINT ["/entrypoint.sh"]
