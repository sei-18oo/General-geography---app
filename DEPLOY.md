# 📱 GitHub Pagesへのデプロイ手順

## 🚀 手順1：GitHubリポジトリ作成

1. GitHubにログイン
2. 「New repository」をクリック
3. リポジトリ名を入力（例：`geography-app`）
4. 「Public」を選択
5. 「Create repository」をクリック

## 📂 手順2：ファイルをアップロード

### 方法A：Web UIから（簡単）

1. リポジトリページで「Add file」→「Upload files」
2. 以下のファイルをドラッグ＆ドロップ：
   - index.html
   - app.jsx
   - manifest.json
   - sw.js
   - icon-192.png
   - icon-512.png
   - README.md
3. 「Commit changes」をクリック

### 方法B：Gitコマンドから

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/geography-app.git
git push -u origin main
```

## 🌐 手順3：GitHub Pages設定

1. リポジトリの「Settings」タブをクリック
2. 左メニューから「Pages」を選択
3. Source で「Deploy from a branch」を選択
4. Branch で「main」と「/ (root)」を選択
5. 「Save」をクリック

## ⏰ 手順4：公開待ち

- 数分待つと、URLが表示されます
- `https://YOUR_USERNAME.github.io/geography-app/`

## 📱 手順5：スマホでアクセス

### iPhone/iPad:
1. Safari で上記URLを開く
2. 共有ボタン（□に↑）をタップ
3. 「ホーム画面に追加」を選択
4. 「追加」をタップ

### Android:
1. Chrome で上記URLを開く
2. メニュー（⋮）を開く
3. 「ホーム画面に追加」を選択
4. 「追加」をタップ

## ✅ 完成！

これでスマホのホーム画面から、アプリのように起動できます！
オフラインでも使えるようになります！📚

## 🔧 更新方法

ファイルを変更したら：

1. GitHubのリポジトリページで該当ファイルを開く
2. 鉛筆アイコン（Edit）をクリック
3. 変更を加える
4. 「Commit changes」をクリック
5. 数分待つと更新が反映される

## 💡 トラブルシューティング

### アプリが更新されない
- ブラウザのキャッシュをクリア
- Service Workerを再登録（開発者ツールから）

### オフラインで動かない
- 一度オンラインで開いてから試す
- HTTPSで公開されているか確認（GitHub Pagesは自動的にHTTPS）

### アイコンが表示されない
- manifest.jsonのパスを確認
- アイコンファイルがアップロードされているか確認
