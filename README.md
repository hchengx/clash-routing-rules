# Clash Verge Google 与 Steam 分流

GitHub 上编辑 rules/ 下的 YAML。Google 使用 google.yaml。Steam 的大陆下载及蒸汽平台域名使用 steam-direct.yaml，国际版域名使用 steam-proxy.yaml。每行只填写匹配类型和域名。

在 Clash Verge 中，把 clash-github-rules.js 填入当前订阅的「扩展脚本」。脚本已配置读取 hchengx/clash-routing-rules 的 master 分支。Google 默认使用 🔍 Google。Steam 优先选用名称含 Steam 的策略组，否则使用 🔍 Google。对应策略组缺失时，跳过该代理规则集。

保存并重新激活订阅后，在 Clash Verge 检查规则集是否成功下载。Mihomo 每小时检查一次更新。远程地址必须能从本机访问。若之前已经单独配置了这两项分流，可以移除重复的前置规则。

Steam 域名参考 https://github.com/v2fly/domain-list-community/blob/master/data/steam
