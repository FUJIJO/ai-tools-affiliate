---
title: "GitHub Copilotの料金と使い方｜無料枠とAIクレジットを解説"
description: "GitHub Copilotの料金と使い方を解説。無料プラン（クレカ不要・月2,000補完）からPro・Pro+・Maxまで比較し、GitHub AIクレジットの仕組み、学習オフ設定、副業活用、解約手順まで公式情報で整理しました。"
slug: "github-copilot-ryoukin-muryou-ai-credit-tsukaikata"
lang: "ja"
date: "2026-12-23"
keywords: ["GitHub Copilot 料金", "GitHub Copilot 無料", "GitHub Copilot 使い方", "GitHub Copilot AIクレジット", "GitHub Copilot Pro", "GitHub Copilot 副業", "GitHub Copilot 解約"]
---

※本記事にはアフィリエイト広告（PR）を含みます。

# GitHub Copilotの料金と使い方｜無料枠とAIクレジットを解説

こんにちは、たけるです。「AIでアプリやWebサイトを作って副業につなげたいけれど、月額が高いツールにいきなり課金するのはちょっと怖い……」という忙しいパパは多いはずです。

そんな人がまず試しやすい定番のAIコーディングツールが**GitHub Copilot（ギットハブ・コパイロット）**です。結論から言うと、**GitHub Copilotはクレジットカード登録なしの「Freeプラン（月額0円）」から始められます**。無料でも月2,000回までのコード補完に加えて、チャットやVS Code等のAgentモード、Copilot CLIまで体験可能です（2026年12月23日公式確認）。

本格的に使うなら有料の入口となる**Proプラン（月額10ドル・公式で確認）**がコスパに優れています。コード補完と次の編集提案（Next Edit Suggestions）が無制限になり、チャットやエージェントで使える**月間合計15ドル分のGitHub AI Credits**が付きます。なお、個人向けプランはデフォルトでAIモデルの学習に利用される場合があるため、使い始める前に設定画面からオプトアウト（学習オフ）を確認しておくのが安心です。

この記事では、2026年12月23日に[GitHub Copilot公式料金ページ](https://github.com/features/copilot/plans)および[GitHub公式日本語ドキュメント](https://docs.github.com/ja/copilot/get-started/plans)で確認した一次情報をもとに、Free・Pro・Pro+・Maxの最新料金、GitHub AIクレジットの仕組み、初心者向けの始め方、ReplitやClaude Codeとの違い、副業での活かし方、解約手順まで正直に整理します。なお、本記事は筆者が長期で使い込んだ体験レビューではなく、公式情報をもとにした解説です。

## GitHub Copilotの料金プラン一覧｜Free・Pro・Pro+・Max比較

2026年12月23日時点で、個人向けのGitHub Copilotは**Free・Pro・Pro+・Max**の4プラン構成です（[GitHub Copilot公式料金ページ](https://github.com/features/copilot/plans)確認）。価格はすべてドル建てで、日本円の請求額は決済日の為替レートとカード会社の海外事務手数料によって変動するため、契約前に必ず公式画面で確認してください。

| プラン | 月額料金（公式で確認） | コード補完・次の編集提案 | 月間GitHub AI Credits | 主な特徴・対応機能 |
| --- | --- | --- | --- | --- |
| **Free** | **$0**（クレカ不要） | 月2,000回まで | 限定枠（自動モデル選択） | Haiku 4.5 / GPT-5 mini等、Agentモード、Copilot CLI、MCP連携に対応 |
| **Pro** | **$10/月**（対象学生等は無料枠あり） | **無制限** | **合計$15分**（基本$10＋フレックス$5） | モデル選択、クラウド上のCopilot、コードレビュー、サードパーティエージェント（Claude Code / Codex）対応 |
| **Pro+** | **$39/月** | **無制限** | **合計$70分**（基本$39＋フレックス$31） | Opus等のプレミアムモデル、監査ログ、Copilot Fusion（Standard / High / Max）対応 |
| **Max** | **$100/月** | **無制限** | **合計$200分**（基本$100＋フレックス$100） | 新モデル・新機能への優先アクセス、高負荷なエージェント作業向け |

※料金・仕様は2026年12月23日に公式ページで確認。最新条件は[GitHub Copilot公式料金ページ](https://github.com/features/copilot/plans)で確認してください。なお、検証済みの学生・教師・人気オープンソースプロジェクトのメンテナーは、条件を満たす場合に無料アクセス対象となります。

法人・チーム向けには、管理機能や共有プールを備えた**Copilot Business（1ユーザー月額19ドル・月1,900クレジット）**や**Copilot Enterprise（1ユーザー月額39ドル・月3,900クレジット）**も用意されています（[GitHub公式ドキュメント「プラン」](https://docs.github.com/ja/copilot/get-started/plans)確認）。

### 「Microsoft Copilot」とは別サービスなので要注意

名前が似ているため混同されやすいのですが、WordやExcel向けの「Microsoft Copilot」と、プログラミング・開発向けの「GitHub Copilot」は**料金体系も契約先も完全に別物**です。Office作業の時短が目的なら[Microsoft Copilot個人向け料金（Personal・Premium）の解説](/ja/articles/copilot-ryoukin-kojin-personal-premium/)をあわせて確認しておくと迷いません。

## GitHub AIクレジットの仕組み｜上限に達したらどうなる？

GitHub Copilotで迷いやすいのが「どんな操作で枠が減るのか？」という点です。公式FAQで確認した**GitHub AI Credits**のルールは、次の3つだけ押さえればOKです。

1. **1 AIクレジット＝0.01ドル相当**: 例えばProプランは「基本枠10ドル（1,000クレジット）＋フレックス枠5ドル（500クレジット）＝合計15ドル分」が毎月付与されます。なお、フレックス枠（Flex allotment）は時期によって変動する可能性があると公式に明記されています。
2. **コード補完はクレジットを消費しない**: 有料プラン（Pro以上）のコード補完とNext Edit Suggestionsは無制限で、クレジットは減りません。クレジットを消費するのは、**チャット、Agentモード、コードレビュー、クラウド上のCopilot、Copilot CLIなど**を使ったときです。
3. **選ぶモデルと作業の重さで消費量が変わる**: 軽量モデルへの短い質問は1クレジット未満で済みますが、複数ファイルにまたがる長時間のエージェント処理を高精度モデルで回すと消費が大きくなります。

### 月間クレジットを使い切ったときの3つの選択肢

月間の付属クレジットを使い切っても、いきなり高額請求が自動発生するわけではありません。公式FAQでは次の3つの選択肢が案内されています。

- **次の請求サイクルまで待つ**: 付属クレジットは毎月リセットされます。
- **予算（ドル上限）を設定して追加利用を続ける**: 1クレジット＝0.01ドルで従量課金されます（例：10ドルの予算設定で1,000クレジット分）。設定した予算に対して**75%・90%・100%の到達アラート**を受け取れるため、使いすぎを防ぎやすい設計です。
- **軽量モデルに切り替える**: 残りが少なくなってきたら消費の軽いモデルを選ぶことで、手持ちの枠を長持ちさせられます。

## 初心者向け｜GitHub Copilotの始め方と使い方4ステップ

忙しいパパがスキマ時間で迷わず試すなら、無料で使える**VS Code＋GitHub Copilot Free**の組み合わせから始めるのが一番ハードルが低いです。

### ステップ1：GitHubアカウントを用意してFreeを有効化する

まだアカウントがない場合はGitHubで無料アカウントを作成し、[GitHub Copilot公式料金ページ](https://github.com/features/copilot/plans)からFreeプランを有効化します。クレジットカードの登録は不要です。

### ステップ2：VS Codeに拡張機能を入れる

お使いのパソコンにVisual Studio Code（VS Code）を入れ、GitHubアカウントでサインインしてGitHub Copilotの拡張機能を有効にします。なお、VS Code以外にもJetBrains製IDE、Visual Studio、Xcode、Neovim、Eclipse、Zed、ターミナルのCopilot CLI、GitHub Mobileなど幅広い環境に対応しています。

### ステップ3：「補完」「チャット」「Agentモード」を使い分ける

慣れるまでは、次の3つを用途別に使い分けると作業が一気にラクになります。

- **コード補完**: コードを打ち始めたときに続きをグレー表示で提案してくれます。Tabキーで確定するだけで入力の手間が激減します。
- **チャット**: 「このエラーの原因を日本語で教えて」「このHTMLをスマホ対応にして」と日本語で質問・修正依頼ができます。
- **Agentモード**: 「お問い合わせフォームを作ってバリデーションも入れて」といった大きめの指示を出すと、複数ファイルの編集やコマンド提案までまとめて進めてくれます。

### ステップ4：最初に「AI学習オフ」と「公開コード一致フィルター」を確認する

個人プラン（Free / Pro / Pro+ / Max）では、プロンプトや提案されたコードスニペットがAIモデルの学習・改善に利用される場合があります。**設定ページ（[GitHub Copilot設定](https://github.com/settings/copilot/features)）からいつでもオプトアウト（学習オフ）でき、オフにしてもCopilotの機能制限はありません**（2026年12月23日公式FAQ確認）。

また、公開リポジトリのコードと一致する候補をブロックするフィルター機能もFreeプランから利用できます。副業や仕事でコードを書く前に、この2つの設定を最初に確認しておくのがおすすめです。

## メリット・デメリットとReplit・Claude Codeとの違い

GitHub Copilotは万能ではないため、他の人気AI開発ツールとどう違うのかを整理しておきます。

| ツール | 特徴・強み | 個人向け料金の目安（公式確認） | 向いている人 |
| --- | --- | --- | --- |
| **GitHub Copilot** | VS Code等の普段のエディタ＋GitHub（Issue/PR）にそのまま統合。無料枠がクレカ不要で試しやすい | Free（$0）／Pro（$10/月〜） | 自分のPCやGitHub上でコスパよく開発・修正を効率化したい人 |
| **Replit** | ブラウザだけで開発からDB・公開（ホスティング）まで一気通貫。環境構築が不要 | Core（月払い$20／年払い$18〜・新規無料Starter終了） | PCの環境構築を省いて、まずはブラウザ上でアプリを形にしたい人 |
| **Claude Code（Claude Pro等）** | ターミナル中心の自律エージェント開発に強い。Anthropicのチャット枠とセットで使える | Claude Pro等に含む（公式で確認） | 大きめの改修や設計相談をAnthropic系モデル中心で回したい人 |

ブラウザ完結で環境構築を飛ばしたい人は[Replitの料金と使い方（Core・クレジットの仕組み）](/ja/articles/replit-ryoukin-muryou-trial-credit-tsukaikata/)、Anthropic系のエージェント作業が気になる人は[Claude CoworkとClaude Codeの違い・料金解説](/ja/articles/claude-cowork-tsukaikata-ryoukin-claude-code-chigai/)もあわせて見比べると、自分に合う道具がはっきりします。

### GitHub Copilotのメリット

- **無料（クレカ不要）から始められて、有料Proも月10ドルと手頃**: まずはFreeで相性を確かめ、足りなくなったらProへ上げる段階的な使い方ができます。
- **補完が無制限（Pro以上）**: 日常のコーディングで一番よく使う補完がクレジットを消費しないため、残量を気にしすぎず作業できます。
- **GitHubや主要エディタとシームレスに連携**: Issue・Pull Request・コードレビューまで同じ流れで完結でき、MCPサーバー連携にも対応しています。

### GitHub Copilotのデメリット・注意点

- **完全初心者は最初の環境構築でつまずきやすい**: ブラウザだけで公開までできるReplitと比べると、VS CodeやGitの基本操作を少し覚える必要があります。
- **個人プランにはIP補償（知的財産補償）が付かない**: 公式料金表上、エンタープライズ級のセキュリティ機能やIP補償（IP indemnity）は個人向けプラン（Free〜Max）の対象外です。
- **モデルやエージェントを多用するとクレジット消費が早くなる**: 重いエージェント処理を高精度モデルで回し続けると枠を消費しやすいため、普段の軽い相談は軽量モデルに分ける工夫が必要です。

## 忙しいパパの副業・時短での活かし方と注意点

「プログラミングの実務経験がガッツリあるわけではないけれど、副業や時短に活かせる？」というパパ向けに、現実的な使いどころと注意点をまとめます。

### 現実的な活用アイデア

- **Web制作・LP修正のスピードアップ**: HTML/CSS/JavaScriptのレイアウト調整やレスポンシブ対応、フォーム設置などの定型作業をAIに下書きしてもらい、動作確認と微調整に集中する。
- **業務自動化スクリプトの作成**: スプレッドシート整理やCSV変換、GAS（Google Apps Script）などの小さな時短ツールを日本語チャットで組み立てる。
- **スキル出品の相場リサーチと小案件対応**: 「どんな開発・修正ニーズに需要があるか」を知っておくと学習のムダが減ります。LP修正やGAS・簡易ツール作成の案件相場は、<a href="https://px.a8.net/svt/ejp?a8mat=4BILSW+3L731U+2PEO+NTJWY" data-affiliate="true" rel="nofollow sponsored noopener" target="_blank">ココナラ</a><img border="0" width="1" height="1" src="https://www15.a8.net/0.gif?a8mat=4BILSW+3L731U+2PEO+NTJWY" alt="">で実際の出品例を見ておくと具体的なゴールを描きやすくなります。

※AIツールを使っても収入が保証されるわけではありません。クライアント案件を受ける際は、生成されたコードの動作確認・セキュリティ確認を必ず自分で行うことが前提です。

### 副業・クライアントワークで守るべき3つの注意点

1. **AI学習オプトアウトを必ず確認する**: 顧客のコードや機密情報を扱う場合、個人設定で学習利用をオフにするだけでなく、クライアント側の「AIツール利用可否」のルールも事前に確認しましょう。
2. **公開コード一致フィルターを有効にする**: 既存の公開コードと酷似した出力を避けるため、公開コード一致ブロックの設定をオンにしておくと安心です。
3. **出品ルール・手数料を把握してから動く**: プラットフォームによってAI生成物の扱いルールや手数料が異なります。事前に[ココナラAI副業の出品禁止ルールと手数料](/ja/articles/coconala-ai-fukugyou-shuppin-kinshi-tesuryou/)もチェックしておくとトラブルを避けられます。

## 解約（キャンセル）とプラン変更の手順

「Proを試してみたけれど、今月は忙しくて使わないから無料に戻したい」というときも、GitHubの設定画面から数クリックでキャンセルできます（2026年12月23日[GitHub公式ドキュメント「プランの表示と変更」](https://docs.github.com/ja/copilot/managing-copilot/managing-copilot-as-an-individual-subscriber/managing-your-copilot-plan/canceling-your-copilot-plan)確認）。

### キャンセル手順（個人アカウント）

1. GitHub右上のプロフィール写真をクリックし、**「Settings」**を開く
2. 左サイドバーの「Access」から**「Billing & licensing」→「Licensing」**を開く（※旧画面では「課金とライセンス」→「プランと使用状況」）
3. 「GitHub Copilot」セクション右側の**「サブスクリプションの管理」**ドロップダウンから**「サブスクリプションのキャンセル」**を選択する
4. 確認画面でキャンセルを確定する

キャンセルしても**現在の請求サイクルが終わるまでは有料プランの機能をそのまま利用でき、期間終了後に自動でCopilot Freeへダウングレード**されます。なお、学生・教師・OSSメンテナーの無料枠や、会社（組織）から割り当てられたライセンスは個人側ではキャンセルできず、エディタ側で無効化する扱いになります。

## まとめ＆よくある質問（FAQ）

GitHub Copilotは、**クレジットカード不要のFreeプランから試せて、有料Proも月額10ドル（補完無制限＋月15ドル分のGitHub AI Credits）から始められる**コスパの高いAIコーディングツールです。まずは**「FreeでVS Code連携を試す → AI学習オフを設定する → 補完やエージェントが足りなくなったらProへ上げる」**という順番なら、ムダな出費を抑えながら導入できます。

### よくある質問（FAQ）

**Q1. GitHub Copilotは完全無料でずっと使えますか？**
A. はい。Copilot Freeは月額0円・クレジットカード登録不要で利用できます。月2,000回までのコード補完と限定枠のチャット・Agentモード・CLIに対応しています（2026年12月23日公式確認）。

**Q2. 日本円で支払えますか？**
A. 公式料金はドル建て（Proは月額10ドル、Pro+は月額39ドル、Maxは月額100ドル）です。日本のクレジットカード等で支払うと、決済日の為替レートとカード会社の海外事務手数料に応じた日本円で請求されます。

**Q3. クレジットを使い切ったら勝手に追加課金されますか？**
A. いいえ。月間クレジットを使い切った後は「次のサイクルまで待つ」「ドル建ての予算上限を設定して追加利用する（1クレジット＝0.01ドル）」「軽量モデルに切り替える」から選べます。予算を設定した場合も75%・90%・100%でアラート通知が届きます。

**Q4. 自分の書いたコードはAIの学習に使われますか？**
A. 個人向けプラン（Free / Pro / Pro+ / Max）では、設定が有効な場合にプロンプトや出力がモデル改善に利用されることがあります。学習に使われたくない場合は、[GitHub Copilot設定ページ](https://github.com/settings/copilot/features)からいつでもオプトアウトでき、機能制限もありません。

**Q5. 途中で解約したらすぐ使えなくなりますか？**
A. いいえ。キャンセル手続き後も現在の課金サイクル終了までは有料プランのまま利用でき、終了時に自動的にCopilot Freeへ切り替わります。

### まずはここから一歩だけ

- まずは[GitHub Copilot公式料金ページ](https://github.com/features/copilot/plans)で最新のFree・Proプラン条件を確認してみる
- LP修正やGAS・簡易ツール制作など、プログラミング×AIの副業ニーズを掴みたいなら、<a href="https://px.a8.net/svt/ejp?a8mat=4BILSW+3L731U+2PEO+NTJWY" data-affiliate="true" rel="nofollow sponsored noopener" target="_blank">ココナラ</a><img border="0" width="1" height="1" src="https://www15.a8.net/0.gif?a8mat=4BILSW+3L731U+2PEO+NTJWY" alt="">で実際の出品相場をチェックしてみる

### あわせて読みたい

- [Replitの料金と使い方｜無料で使える？Core・クレジットの仕組み](/ja/articles/replit-ryoukin-muryou-trial-credit-tsukaikata/)
- [Claude Coworkの使い方と料金｜Claude Codeとの違いを解説](/ja/articles/claude-cowork-tsukaikata-ryoukin-claude-code-chigai/)
- [Microsoft Copilotの個人向け料金｜PersonalとPremiumの違い](/ja/articles/copilot-ryoukin-kojin-personal-premium/)
- [ココナラAI副業の出品禁止ルールと手数料｜失敗しない始め方](/ja/articles/coconala-ai-fukugyou-shuppin-kinshi-tesuryou/)
