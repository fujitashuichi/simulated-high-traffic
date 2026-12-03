# .env

## dockerのDB設定

DB接続ができるようになったら、最初のダミー値を捨てて環境変数に移行します。

```yaml
db:
  image: postgres:19
  environment:
    POSTGRES_DB: ${DB_NAME}
    POSTGRES_USER: ${DB_USER}
    POSTGRES_PASSWORD: ${DB_PASSWORD}
  ports:
    - 5432:5432
  volumes:
    - db-data:/var/lib/postgresql
  restart: unless-stopped
```

## .env.example

```planetext
DB_NAME=test_db
DB_USER=test_user
DB_PASSWORD=changeme
DB_URL=postgresql://test_user:changeme@localhost:5432/test_db?schema=public
```

> [!NOTE]
> 接続文字列を変えると、前の情報が残っていて落ちることがあります。
> `docker compose rm -sv`などで、既存のDB情報をクリアすると直ることがあります。
>
> ```sh
> > docker ps -a
> CONTAINER ID   IMAGE         COMMAND                   CREATED         STATUS                     PORTS     NAMES
> 2e72d893f815   adminer       "entrypoint.sh docke…"   9 minutes ago   Exited (0) 9 seconds ago             dev-adminer-1
> dbc8ab0d5046   postgres:19   "docker-entrypoint.s…"   9 minutes ago   Exited (0) 8 seconds ago             dev-db-1
>
> > docker compose -f compose.dev.yaml rm -v 
> Going to remove dev-adminer-1, dev-db-1 [y/N]: y
> [+] remove 2/2
> ✔ Container dev-db-1      Removed                                                                                          0.0s
> ✔ Container dev-adminer-1 Removed                                                                                          0.0s
>
> > docker ps -a
> CONTAINER ID   IMAGE     COMMAND   CREATED   STATUS    PORTS     NAMES
> ```
