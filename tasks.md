# レポート作業

レポート「基本的なデータ表示のWebアプリ開発」で行う作業を整理したタスクリストである．
京葉線システム以外に，次の3つのシステムを開発する．

- 映画鑑賞記録システム
- TRPGシナリオ管理システム
- 課題管理システム

設計案は[report_plan.md](report_plan.md)に，開発者向け仕様書の仮版は[spec.md](spec.md)にまとめている．

完成した仕様書は次の5つである．

- 開発者向け: [映画鑑賞記録システム](docs/spec_movie.md)，[TRPGシナリオ管理システム](docs/spec_scenario.md)，[課題管理システム](docs/spec_task.md)
- 管理者向け: [3つのシステム共通](docs/admin.md)
- 利用者向け: [映画鑑賞記録システム](docs/user.md)

※絵文字はGithub拡張なので，Github上で確認すること

### タスクリスト

- [x] 開発者向けドキュメントの作業(システムごとに1つ，計3つ)
  - [x] 対象とするシステムの決定 :thinking:
  - [x] データ構造の検討 :thinking:
  - [x] ページ遷移の検討 :thinking:
  - [x] ページ遷移図の下書き :writing_hand:
  - [x] HTTPメソッドとリソース名の決定
  - [x] データ構造の決定
  - [x] ページ構造の決定
  - [x] ドキュメントの構成の検討 :thinking:
  - [x] 概要 :writing_hand:
  - [x] HTTPメソッドとリソース名一覧 :writing_hand:
  - [x] データ構造 :writing_hand:
  - [x] ページ遷移図の清書 :writing_hand:
  - [x] リソース名ごとの機能の詳細 :writing_hand:
- [x] プログラムの作業
  - [x] プログラムを置くファイルの決定 :thinking:
  - [x] JSファイルの先頭に`"use strict";`を付ける
  - [x] 映画鑑賞記録システムの作成 :computer:
    - [x] 一覧表示と詳細表示
    - [x] データ追加
    - [x] データ編集
    - [x] データ削除
  - [x] TRPGシナリオ管理システムの作成 :computer:
    - [x] 一覧表示と詳細表示
    - [x] データ追加
    - [x] データ編集
    - [x] データ削除
  - [x] 課題管理システムの作成 :computer:
    - [x] 一覧表示と詳細表示
    - [x] データ追加
    - [x] データ編集
    - [x] データ削除
  - [x] 3つのシステムの動作確認 :computer:
  - [x] リソース名とページ遷移が3つのシステムで統一されているかの確認
  - [x] 授業で説明していない技術の洗い出し(概要と採用理由を書くため)
- [x] 管理者向けドキュメントの作業(全体で1つ)
  - [x] インストールから起動までの手順確認 :computer:
  - [x] インストール方法 :writing_hand:
  - [x] 起動方法 :writing_hand:
  - [x] 起動できない場合 :writing_hand:
  - [x] 終了方法 :writing_hand:
  - [x] 分かっている不具合 :writing_hand:
- [x] 利用者向けドキュメントの作業(代表的なシステムについて1つ)
  - [x] 代表とするシステムの決定 :thinking:
  - [x] 構成の検討 :thinking:
  - [x] スクリーンショットの保存と整理 :computer:
  - [x] 概要 :writing_hand:
  - [x] 使用できる機能 :writing_hand:
  - [x] 起動画面 :writing_hand:
  - [x] 一覧表示 :writing_hand:
  - [x] 詳細表示 :writing_hand:
  - [x] データ追加 :writing_hand:
  - [x] データ削除 :writing_hand:
  - [x] データ編集 :writing_hand:
- [ ] 提出の作業
  - [ ] レポートにGithubのURLを記載 :writing_hand:
  - [ ] 提出 :tada:
