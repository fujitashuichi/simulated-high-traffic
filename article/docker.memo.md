# docker

## 負荷テスト環境

`@types/k6`をインストールして、コーディング環境を整えます。

```sh
pnpm install -D @types/k6 typescript
pnpm tsc --init
```

サンプルコードを書いておきます。

```ts
// apps/load-tests/src/sample.ts

import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
  vus: 5,  // 同時接続数
  duration: '10s'
};

// 各仮想ユーザーが繰り返し実行する
export default function sample() {
  http.get('https://test.k6.io');
  sleep(1); // 1秒待機（現実のユーザー操作に近づけるため）
}
```

複数ファイルを1回のコマンドで実行したい場合は、1ファイルで呼び出すようにします。

```ts
import sample from "./sample.js";

export function runSample() {
  sample();
}

// ↓ テストを足していく
```

`grafana/k6`イメージを使用します。

## DB環境

`postgres:19`イメージを使用します。

```yaml
# compose.dev.yaml
name: dev
services:
  db:
    image: postgres:19
    environment:
      POSTGRES_DB: test_db
      POSTGRES_USER: test_user
      POSTGRES_PASSWORD: ${DB_PASSWORD:-changeme}
    ports:
      - 5432:5432
    volumes:
      - db-data:/var/lib/postgresql
    restart: unless-stopped

  adminer:
    image: adminer
    restart: unless-stopped
    ports:
      - 8080:8080

volumes:
  db-data:
```

`package.json`の方でスクリプトを作っておきます。

```json
"scripts": {
  "dev:db": "docker compose -f compose.dev.yaml up",
}
```

## compose.yaml

```yaml
# compose.test.yaml
name: test
services:
  loadtest:
    image: grafana/k6:latest
    volumes:
      - ./apps/load-tests/src:/home/k6/scripts
    environment:
      - K6_PROMETHEUS_RW_SERVER_URL=http://prometheus:9090/api/v1/write
```

## テストコードを動かす

```sh
> docker compose -f compose.test.yaml run --rm loadtest
[+] run 1/1
 ✔ Container simulated-high-traffic-loadtest-run-55b2b8a4098a Created                                                              0.1s

         /\      Grafana   /‾‾/  
    /\  /  \     |\  __   /  /   
   /  \/    \    | |/ /  /   ‾‾\ 
  /          \   |   (  |  (‾)  |
 / __________ \  |_|\_\  \_____/ 


     execution: local
        script: scripts/sample.ts
        output: -

     scenarios: (100.00%) 1 scenario, 5 max VUs, 40s max duration (incl. graceful stop):
              * default: 5 looping VUs for 10s (gracefulStop: 30s)



  █ TOTAL RESULTS 

    HTTP
    http_req_duration..............: avg=143.98ms min=29.59ms med=144.53ms max=263.56ms p(90)=251.28ms p(95)=257.52ms
      { expected_response:true }...: avg=143.98ms min=29.59ms med=144.53ms max=263.56ms p(90)=251.28ms p(95)=257.52ms
    http_req_failed................: 0.00%  0 out of 76
    http_reqs......................: 76     6.849788/s

    EXECUTION
    iteration_duration.............: avg=1.4s     min=1.26s   med=1.28s    max=2.35s    p(90)=2.04s    p(95)=2.1s    
    iterations.....................: 38     3.424894/s
    vus............................: 3      min=3       max=5
    vus_max........................: 5      min=5       max=5

    NETWORK
    data_received..................: 187 kB 17 kB/s
    data_sent......................: 21 kB  1.9 kB/s




running (11.1s), 0/5 VUs, 38 complete and 0 interrupted iterations
default ✓ [======================================] 5 VUs  10s
```

## main.tsで一括実行

今のところ一括実行の機能がないため、複数のシナリオをテストするためには、以下のように1ファイルにアルメル必要があります。

```ts
import type { Options } from "k6/options";
import sample_1, { sample_1_options } from "./sample_1.ts";
import sample_2, { sample_2_options } from "./sample_2.ts";

export const options: Options = {
  scenarios: {
    sample_1: {
      executor: "per-vu-iterations",
      exec: "runSample_1",
      ...sample_1_options
    },
    sample_2: {
      executor: "per-vu-iterations",
      exec: "runSample_2",
      ...sample_2_options
    }
  }
}

export function runSample_1() {
  sample_1();
}

export function runSample_2() {
  sample_2();
}
```

`package.json`にスクリプトを作っておきます。

```json
"scripts": {
  "test": "docker compose -f compose.test.yaml run --rm loadtest"
}
```

以下のように、それぞれ条件を分けることができています。

```sh
sample_1 ✓ [======================================] 5 VUs    1s         5/5 iters, 1 per VU
sample_2 ✓ [======================================] 100 VUs  03.9s/10s  100/100 iters, 1 per VU
```
