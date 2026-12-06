# Repository

## Interface について

学習の都合上、早い処理・遅い処理の差し替えが頻繁に起こりえます。
RepositoryなどはDBに近く、特に変更の頻度が予測できません。

そのような事情があるため、Interfaceに依存する設計を採用します。
