# 小蜥蜴

给 Cindy Pet 准备的第三种宠物，有自己的造型、动作和装扮。这个目录可以单独构建成一个能安装的插件，方便先看效果，再接进猫和狗的源码。

![小猫、小蜥蜴、小狗并排，浅色和深色](preview/compare.png)

![正面和两侧，头后有一根小棘刺](preview/side.png)

![动作和任务状态](preview/actions.png)

## 先跑起来

在仓库根目录：

```sh
npm ci
node lizard/build.mjs
```

产物写进 `lizard/plugin/`。仓库里已经带了一份构建好的，这个目录可以直接打包安装。它的插件 id 是 `little-lizard`，不会覆盖 `cindy-pet`。两个插件都启用时只会显示一只宠物。

## 代码在哪

引擎是从已发布的 Cindy Pet 0.4.0 的 `pet.html` 整理出来的，所以保留了压缩后的短变量名。`cindy-pet` 的源码里有同样的函数，接入时请用源码里的那份，只搬下面的改动。

蜥蜴自己的部分：

| 文件 | 内容 |
| --- | --- |
| `src/70-lizard.js` | 头和头后的棘刺、尾、各个姿势、配色，以及 `lizard` 这份宠物定义 |
| `src/40-lizard-shader.js` | 皮肤花纹、眼睛、眼皮和嘴 |
| `src/65-lizard-clips.js` | 吐舌头、甩尾巴、舔眼睛、俯卧撑等动作 |
| `src/35-layout.js` | 眼球位置、身体粗细、尾巴关节数 |
| `src/15-profile.js` | 六种颜色、三种花纹、四种配饰 |
| `src/wardrobe.js` | 装扮页，含简中、英、日、韩文案 |

为蜥蜴改过的引擎文件：

| 文件 | 改动 |
| --- | --- |
| `src/75-mesh.js` | 尾巴能卷起和甩开（`coil`），头后的棘刺（`spike`），带脚趾的手脚，舌头 |
| `src/80-animator.js` | 新增动画通道 `flick`、`flickTo`（舌头）和 `stray`（两只眼各看各的），侧脸时眼睛的开口跟着转（`uFacing`） |
| `src/90-controller.js` | `trick()` 和 `nap()`，供右键菜单调用 |

`src/60-clips.js` 等其余文件基本沿用 Cindy Pet 的动作和行为。

## 接进 Cindy Pet 时要定的事

- **右键菜单**：这里的菜单有五项。Cindy Pet 的菜单由三种宠物共用，直接搬过去，猫和狗也会出现「吐舌头」。
- **点击区**：`plugin/ghost.json` 里的 `hitArea` 是按蜥蜴的轮廓定的。沿用猫的点击区时，蜥蜴的尾巴等部位可能点不到。
- **保存的字段**：这里用的是 `nickname`、`skin`、`pattern`、`collar`。其中 `nickname`、`pattern`、`collar` 和小猫重名，合并时需要像小狗那样加前缀，例如 `lizardName`、`lizardSkin`。
- **默认值**：猫仍然是默认宠物，老用户升级后不应看到变化。

许可和署名见 `plugin/NOTICE`。
