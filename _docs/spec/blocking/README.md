# ブロッキング学習の要件定義

## 前提

あえてブロッキングを起こすように作る必要がある。

ブロッキングを起こすには同期処理を重ねる形にする必要がある。
あるいは、非同期でも捌けない量をシミュレーションする。

検証には数が必要なため、k6を使う。

## 案

多人数が短時間に登録操作などをするように、同期処理を設計する。

「非同期でも捌けない」シミュレーションは、環境スペックやサーバー分割の問題になると考え、ここでは扱わない。

```ts
// /heavy ルートに実装する。
app.post('/register', async (req, res) => {
  const existingItems = await prisma.item.findMany();
  const payload = req.body.items;

  const matched = payload.map((input) => ({
    ...input,
    duplicates: existingItems.filter((item) => item.title.includes(input.keyword)),
  }));

  matched.sort((a, b) => b.duplicates.length - a.duplicates.length);

  res.json({ result: matched });
});
```

AIに良くないコードを書くように指示し、それを `/fast` ルート側にリファクタする実践を行う。
