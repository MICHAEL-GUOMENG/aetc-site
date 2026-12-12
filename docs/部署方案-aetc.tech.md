# aetc.tech 上线部署方案（待 Michael 确认后执行）

域名：aetc.tech（已注册，12/12）。站点是纯静态文件，任何静态托管都能跑，零服务器成本。

## 推荐：GitHub Pages（我可以直接代操作）
1. 建一个 GitHub 仓库 `aetc-site`，推送 `官网/` 整个文件夹（Pages 需要仓库公开，或 GitHub Pro 账号才能从私有仓库发布）。
2. 仓库里加 `CNAME` 文件，内容一行：`aetc.tech`。
3. 在仓库 Settings → Pages 选择 `main` 分支根目录，填自定义域名 aetc.tech，勾选 Enforce HTTPS（证书自动签发）。
4. 在域名注册商的 DNS 面板加以下记录（GitHub 官方 IP）：

| 类型 | 主机 | 值 |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | michael-guomeng.github.io |

DNS 生效一般 10 分钟到几小时。

## 备选：Cloudflare Pages / Vercel / Netlify
同样免费，需要用 Michael 自己的账号登录连仓库或拖文件夹上传；自定义域名在各自面板里加 CNAME 指向平台给的地址。如果域名在 Cloudflare 注册，Cloudflare Pages 最省事（DNS 自动配）。

## 上线前要在站内改的三处（我来改）
1. 去掉每页顶部的「Demonstration preview」灰条和页脚「演示站」声明，隐私/条款改成正式版本（需律师文本；没有的话先保留「演示版」字样并写明）。
2. 删除 `<meta name="robots" content="noindex, nofollow">`，加 canonical（https://aetc.tech/…）、hreflang 11 语、sitemap.xml、分享图。
3. `js/config.js` 填入 WhatsApp 号码、公司邮箱、办公地址；项目状态仍为 coming_soon。

## 仍需 Michael 提供（可以带占位先上线，但建议至少有前三项）
- 缩写以 AETC 为准（域名已用 aetc，待口头确认）
- 运营主体法定名称与辖区（页脚 ©、披露页）
- WhatsApp 国际区号号码、公司邮箱
- 团队信息、持牌实体表、BTV 关系表述（没有就维持「上线前核实」）
- 8 种非核心语言母语审校（可上线后迭代）
