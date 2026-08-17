# Agent Note: 内置 Fallout 主题

Status: implemented

[English](2026-08-17-built-in-fallout-theme.md) | 中文

## 问题

Web GUI 只提供两种配色（浅色与深色）。Fallout 风格的 Pip-Boy 外观——近黑底上的磷光绿加终端字体——需要像其他偏好一样可选、跨刷新持久化、在插件激活前生效，并在每个界面都保持可读。主题注册表已经支持基于 id 的第三方主题，但那些主题停留在进程内、不跨越 settings schema，也不会出现在任何选择器中；此外主题插件自身的文档契约禁止它接触 DOM。

## 决策

**Fallout 以内置偏好而非注册的第三方主题形式发布。** `THEME_PREFERENCES` 变为 `['light', 'dark', 'system', 'fallout']`，因此该偏好跨越 Host settings schema、持久化到 `settings.yaml`，并作为外观行的第四个立方体出现。内置 `ThemeDefinition`（`id: 'fallout'`，`colorScheme: 'dark'`）携带一份完整的别名 token 覆盖表（`fallout-tokens.ts`）：`design-platform.css` 声明的每一个 `--dsw-alias-*` 与 `--dsw-specific-*` token 都有磷光绿取值，任何界面都不会回落到中性深色板。`fallout.client` 规格扫描平台样式表文本，token 缺失或过期时测试失败。

**呈现器把当前主题 id 发布为 body 属性。** `ThemePresenter` 依据 `active.id` 设置 `body[data-ds-theme]`（引导脚本在插件激活前设置同一属性），并在 dispose 时像其他呈现器自有写入一样收回。这为任何主题——不只是 Fallout——提供了非 token 质感的 CSS 挂钩；ui-theme 仍然绝不接触 DOM。

**一张主题作用域样式表补充 Pip-Boy 终端造型。** `fallout.css` 以 `body[data-ds-theme="fallout"]` 为作用域：把 `--dsw-font-family`／`--ds-font-family-code` 换成等宽字体栈（所有 `--dsw-font-*` token 都引用这一对，因此每个文本角色随之切换）、把所有圆角变直角、用 inset 阴影双线磷光边框框住框架、侧边栏、详情栏、输入区与对话框（用 inset 阴影而非边框，100% 高度的 content-box 容器不会溢出视口）、给侧边栏前置 PIP-BOY 标题条、给输入区加与输入卡片自身对齐的终端窗口头（相同的侧边留白、相同的最大宽度、相同的居中方式；按可读基础名定位哈希布局容器；侧边栏列变为 flex 堆叠，标题条独占一行、root 填满剩余空间、底部固定的设置座位始终可见——在 56px 图标栏下用 `:has(.collapsed)` 隐藏标题条）、把输入框原生文本光标染成磷光绿（提示文字末尾不再绘制合成方块光标：Chromium 的 `caret-shape: block` 在换行 textarea 内不可靠，而按 `ch` 单位定位的背景块在字形宽度不严格等于 `1ch` 时会漂移）、让输入框下方的统计行换行而非省略号截断，使缓存命中与 token 分组在任何宽度下都可读、在 body 伪元素上叠加 CRT 扫描线、暗角与辐射水印、把 `::selection` 染成绿色，并把全部动效放在 `prefers-reduced-motion: no-preference` 之内。该样式表刻意不设 body 级 `letter-spacing`：输入区把草稿渲染为两层堆叠文本（textarea 的光标叠在 backdrop 的字形上），两层必须共享完全相同的度量，而 Chromium 在 textarea 上把 `letter-spacing` 解析为 `normal`、backdrop 却保留继承值，长草稿下两层会按累积间距漂移——标题条与按钮改为各自显式设置字距。语法高亮在 `shiki.css` 中得到对应的配色块。调色板值留在 token 里；样式表只补充造型，符合样式职责归属规则。

## 曾考虑的替代方案

**把 Fallout 注册为独立 client 插件里的第三方主题。** 不采用：第三方 id 不跨越 settings schema，选择不会持久化，而且外观行不会为它们渲染选择器——用户将没有任何方式选中它。

**把 CRT 质感完全放进 token 覆盖。** 不采用：token 是颜色；字体、扫描线叠加层与选中态样式没有 token 归属，强行塞进 token 表会把呈现泄漏进主题服务契约。

**由 ui-theme 自己切换 body 属性。** 不采用：主题插件的文档契约是绝不接触 DOM；body 属性与收回本就归呈现器所有，id 属性应放在那里。

## 后果

外观行提供四个立方体；`fallout` 与 `dark` 一样经由 Host settings 路径持久化，引导脚本在外壳加载页渲染前就画出磷光板与主题 id，切换到或离开该主题都会收回呈现器写下的每个 token 与属性。主题对范围保持诚实：在 token 体系之外硬编码颜色或效果的组件不会被重绘。呈现器与引导行为、settings schema、外观行与样式表完整性都由单元规格固定，settings e2e 则在组装后的应用里驱动真实操作。

## 相关

- [Host settings 支撑的偏好决策](../bug-fix/2026-08-06-host-backed-web-preferences.md)——`fallout` 现在像其他内置偏好一样跨越的持久化边界。
- [Web 样式体系](../process/2026-07-19-web-styling-system.md)——本主题所扩展的 token 职责归属规则。
