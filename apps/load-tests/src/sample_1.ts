import http from 'k6/http';
import { sleep } from 'k6';

export const sample_1_options = {
  vus: 5,  // 同時接続数
  maxDuration: '1s'
};

// 各仮想ユーザーが繰り返し実行する
export default function sample_1() {
  http.get('https://test.k6.io');
  sleep(1); // 1秒待機（現実のユーザー操作に近づけるため）
}
