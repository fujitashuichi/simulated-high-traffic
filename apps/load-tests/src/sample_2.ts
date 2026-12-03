import { sleep } from 'k6';
import http from 'k6/http';

export const sample_2_options = {
  vus: 100,
  maxDuration: '10s'
}

export default function sample_2() {
  http.get("https://test.k6.io");
  sleep(1);
}