# 推送代码到 GitHub 步骤

## 方法一：使用 GitHub Desktop（最简单）

1. 下载安装 GitHub Desktop：https://desktop.github.com
2. 用账号 soduicey 登录
3. 点击 File → Add Local Repository
4. 选择文件夹：`/Users/wuxiaofeng/.qclaw/workspace/fengjie-tea`
5. 点击 Publish repository
6. Repository name 填：`fengjie-tea`
7. 点击 Publish repository

---

## 方法二：命令行推送

### 第1步：创建 Personal Access Token

1. 打开 https://github.com/settings/tokens
2. 点击 "Generate new token (classic)"
3. Note 填：fengjie-tea-deploy
4. Expiration 选：No expiration
5. 勾选：repo（全部）
6. 点击 "Generate token"
7. **⚠️ 复制 token（只显示一次）**

### 第2步：推送代码

打开终端，运行以下命令：

```bash
cd /Users/wuxiaofeng/.qclaw/workspace/fengjie-tea

# 推送代码（会提示输入用户名和密码）
git push -u origin main

# 用户名填：soduicey
# 密码填：你刚才生成的 token（不是GitHub密码）
```

---

## 方法三：手动复制

如果上面方法都不行，你可以：

1. 在 GitHub 创建仓库 fengjie-tea
2. 把本地文件全部上传到 GitHub

---

## 完成后

推送成功后，你的代码就在：
https://github.com/soduicey/fengjie-tea

然后就可以部署到 Render 和 Vercel 了！
