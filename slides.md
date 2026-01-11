---
# Slidev 配置项
theme: seriph
title: 通往前端高阶之路 - AST 抽象语法树
info: |
  ## 通往前端高阶之路
  深入理解 AST 抽象语法树
background: https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1920
class: text-center
highlighter: shiki
lineNumbers: true
drawings:
  persist: false
transition: fade
mdc: true
# 导航配置
nav: true
hideInToc: true
---

# 通往前端高阶之路

## AST 抽象语法树

<div class="pt-12">
  <span class="px-4 py-2 rounded-full bg-white/10 backdrop-blur">
    深入理解前端工程化的核心基石
  </span>
</div>

<div class="abs-bl m-6 text-left text-sm opacity-50">
  按空格键继续
</div>

<!--
欢迎大家来到今天的分享，我们将一起深入探索 AST 抽象语法树
-->

---
layout: default
class: text-left
---

# 目录

<div class="mt-6 space-y-2 text-lg">

1. **AST 是什么** - 概念与定义
2. **AST 的发展历史** - 从编译原理到前端工程化
3. **AST 有什么用** - 应用场景一览
4. **AST 的转换流程** - Parse → Transform → Generate
5. **AST 节点结构** - 字段含义详解
6. **常用 AST 工具库** - JS / HTML
7. **总结**

</div>

<!--
今天的分享将围绕以下几个主题展开
-->

---
layout: default
class: text-left
---

# AST 是什么？

<div class="mt-8">

### 代码的树形结构表示

AST 是编译器和各种工具理解代码的基础

</div>

<!--
首先让我们了解什么是 AST
-->

---
layout: two-cols
layoutClass: gap-8
class: text-left
---

# 什么是 AST？

<div class="mt-4">

**AST** = **A**bstract **S**yntax **T**ree（抽象语法树）

</div>

<div class="mt-6 space-y-3">

- 代码的**树形结构**表示
- 省略非必要的语法细节（括号、分号等）
- 只保留**语义**和**结构**信息
- 是编译器/解释器处理代码的**中间表示**

</div>

::right::

```js
// 源代码
const sum = 1 + 2;
```

转换为 AST 结构 ↓

```txt
Program                      // 程序根节点
└── VariableDeclaration      // 变量声明
    └── VariableDeclarator   // 变量声明器
        ├── Identifier: sum  // 标识符
        └── BinaryExpression // 二元表达式
            ├── Literal: 1   // 字面量 1
            └── Literal: 2   // 字面量 2
```

<!--
AST 是代码的树形结构表示，就像我们把代码"拆解"成一棵树
-->

---
layout: default
class: text-left
---

# 为什么需要 AST？

代码从编写到执行，经历了这样的转换过程：

```
源代码（文本）  →  AST（结构化数据）  →  字节码/机器码（可执行）
   ↑                    ↑                      ↑
 人类可读            程序可理解              机器可执行
```

<br/>

**AST 是连接「人类代码」和「机器理解」的桥梁**

- 人类写的是文本，但程序需要理解代码的结构和语义
- AST 将线性的代码文本转换为层次化的树结构
- 有了 AST，程序就能「读懂」代码，进而分析、转换、优化

<!--
AST 是人类代码和机器理解之间的桥梁
-->

---
layout: default
class: text-left
---

# AST 的发展历史

<div class="mt-8">

### 从 1950s 到现代

编译原理的理论基础到前端工程化实践

</div>

<!--
接下来让我们回顾 AST 的发展历程
-->

---
layout: default
class: text-left
---

# AST 发展历史

<div class="timeline mt-8">

```mermaid
timeline
    title AST 发展历程
    1950s-60s : 编译器理论建立
              : Chomsky 提出形式语言理论
    2005 : SpiderMonkey 暴露 Parser API
         : 首次通过 JS API 访问解析器
    2012 : Esprima 诞生
         : 第一个独立的 JS 解析器
    2013 : ESTree 规范建立
         : 统一 JavaScript AST 格式
    2015 : Babel 6 发布
         : AST 工程化时代来临
    2020+ : SWC/esbuild 兴起
          : Rust/Go 高性能工具时代
```

</div>

<!--
从 1950 年代的编译器理论到今天的高性能工具，AST 经历了漫长的发展
-->

---
layout: default
class: text-left
---

# 关键里程碑

<div class="mt-4">

| 时期 | 事件 | 意义 |
|------|------|------|
| **1950-60s** | Chomsky 形式语言理论 | 奠定了语法分析的理论基础 |
| **2005** | Mozilla SpiderMonkey | 首次通过 JS API 暴露解析器能力 |
| **2012** | Esprima 发布 | 第一个独立、可复用的 JS 解析器 |
| **2013** | ESTree 规范 | 统一了 JavaScript AST 节点格式 |
| **2014** | Babel (6to5) 诞生 | 让 AST 走进每个前端项目 |
| **2017** | TypeScript 3.0 | 类型系统 + AST 结合 |
| **2020+** | SWC / esbuild | Rust/Go 带来 10-100x 性能提升 |

</div>

<!--
每一个里程碑都推动了前端工程化的发展
-->

---
layout: default
class: text-left
---

# AST 有什么用？

<div class="mt-8">

### 应用场景无处不在

从编译、格式化到打包压缩

</div>

<!--
了解了 AST 的历史，让我们看看它能做什么
-->

---
layout: default
class: text-left
---

# AST 的应用场景

<div class="grid grid-cols-2 gap-6 mt-4">

<div class="p-4 bg-white/5 rounded-lg">

### 代码编译 / 转换
- **Babel** - ES6+ → ES5
- **TypeScript** - TS → JS
- **JSX** - JSX → JavaScript

</div>

<div class="p-4 bg-white/5 rounded-lg">

### 代码格式化
- **Prettier** - 统一代码风格
- **ESLint --fix** - 自动修复问题

</div>

<div class="p-4 bg-white/5 rounded-lg">

### 静态代码分析
- **ESLint** - 代码规范检查
- **TypeScript** - 类型检查
- **SonarQube** - 代码质量分析

</div>

<div class="p-4 bg-white/5 rounded-lg">

### 代码压缩 / 混淆
- **Terser** - JS 压缩
- **UglifyJS** - 代码混淆

</div>

<div class="p-4 bg-white/5 rounded-lg col-span-2">

### 模块打包
- **Webpack** - 依赖分析 | **Rollup** - Tree Shaking | **Vite** - 按需编译

</div>

</div>

<!--
AST 的应用场景非常广泛，几乎涵盖了前端工程化的方方面面
-->

---
layout: default
class: text-left
---

# 你每天都在用 AST

<div class="mt-8 space-y-4">

```bash
# 当你运行这些命令时...
npm run build          # Webpack/Vite 使用 AST 分析依赖
npm run lint           # ESLint 使用 AST 检查代码
npm run format         # Prettier 使用 AST 格式化代码
```

```bash
# 当你使用这些语法时...
const fn = () => {}    # Babel 将箭头函数转换为普通函数
import x from 'y'      # 打包工具分析模块依赖图
<Component />          # JSX 转换为 React.createElement()
```

```bash
# 当你使用 IDE 时...
Ctrl + Click           # 跳转定义（基于 AST 分析）
自动补全               # 符号分析（基于 AST 解析）
重命名变量             # 引用查找（基于 AST 遍历）
```

</div>

<!--
其实你每天都在使用 AST，只是你可能没有意识到
-->

---
layout: default
class: text-left
---

# AST 的转换流程

<div class="mt-8">

### Parse → Transform → Generate

三步完成代码转换

</div>

<!--
接下来让我们深入了解 AST 的转换流程
-->

---
layout: default
class: text-left
---

# AST 转换三部曲

<div class="mt-8 text-center">

```
源代码  ─────────>  AST  ─────────>  新 AST  ─────────>  新代码
         Parse              Transform             Generate
        (解析)                (转换)                (生成)
```

</div>

<br/>

<div class="mt-4">

| 步骤 | 英文 | 说明 |
|------|------|------|
| 1 | **Parse** | 将源代码字符串解析为 AST |
| 2 | **Transform** | 遍历并修改 AST 节点 |
| 3 | **Generate** | 将修改后的 AST 转换回代码字符串 |

</div>

<br/>

<div class="text-center text-lg opacity-80">

这就是 Babel、TypeScript、Prettier 等工具的核心工作流程。

</div>

<!--
AST 转换分为三个步骤：解析、转换、生成
-->

---
layout: default
class: text-left
---

# 第一步：Parse（解析）

将源代码转换为 AST，分为两个子阶段：

<div class="grid grid-cols-2 gap-8 mt-8">

<div>

### 词法分析 (Lexical Analysis)

将代码字符串拆分为 **Token（词法单元）**

```js
// 源代码
const answer = 42;
```

```js
// Tokens
[
  { type: 'Keyword',    value: 'const'  },
  { type: 'Identifier', value: 'answer' },
  { type: 'Punctuator', value: '='      },
  { type: 'Numeric',    value: '42'     },
  { type: 'Punctuator', value: ';'      }
]
```

</div>

<div>

### 语法分析 (Syntactic Analysis)

将 Token 序列组织成 **AST 树形结构**

```txt
Program
└── VariableDeclaration (kind: "const")
    └── VariableDeclarator
        ├── Identifier (name: "answer")
        └── NumericLiteral (value: 42)
```

语法分析会验证代码是否符合语法规则

</div>

</div>

<!--
解析阶段将代码文本转换为结构化的 AST
-->

---
layout: default
class: text-left
---

# 第二步：Transform（转换）

遍历 AST 并进行节点的增、删、改操作

<div class="mt-6">

```js
// Babel 插件示例：将 var 转换为 const
const visitor = {
  // 访问 VariableDeclaration 节点
  VariableDeclaration(path) {
    // 如果是 var 声明
    if (path.node.kind === 'var') {
      // 将其修改为 const
      path.node.kind = 'const';
    }
  }
};
```

</div>

<!--
转换阶段是 AST 操作的核心
-->

---
layout: default
class: text-left
---

# 第三步：Generate（生成）

将修改后的 AST 转换回代码字符串

<div class="grid grid-cols-2 gap-8 mt-8">

<div>

### 输入：修改后的 AST

```json
{
  "type": "VariableDeclaration",
  "kind": "const",  // 原本是 "var"
  "declarations": [{
    "type": "VariableDeclarator",
    "id": { "type": "Identifier", "name": "x" },
    "init": { "type": "NumericLiteral", "value": 1 }
  }]
}
```

</div>

<div>

### 输出：新的代码

```js
// 转换前
var x = 1;

// 转换后
const x = 1;
```

生成阶段还会处理 Source Map，保留调试信息

</div>

</div>

<!--
生成阶段将 AST 转换回代码文本
-->

---
layout: default
class: text-left
---

# AST 节点结构

<div class="mt-8">

### type / start / end / loc

每个节点都是一个 JavaScript 对象

</div>

<!--
让我们深入了解 AST 节点的结构
-->

---
layout: default
class: text-left
---

# 常见节点类型

<div class="grid grid-cols-2 gap-8 mt-4">

<div>

### 表达式 (Expressions)

| 类型 | 中文 | 示例 |
|------|------|------|
| `Identifier` | 标识符 | `foo`, `bar` |
| `Literal` | 字面量 | `42`, `"hello"` |
| `BinaryExpression` | 二元表达式 | `a + b` |
| `CallExpression` | 调用表达式 | `fn()` |
| `MemberExpression` | 成员表达式 | `obj.prop` |
| `ArrowFunctionExpression` | 箭头函数 | `() => {}` |

</div>

<div>

### 语句 (Statements)

| 类型 | 中文 | 示例 |
|------|------|------|
| `VariableDeclaration` | 变量声明 | `const x = 1` |
| `FunctionDeclaration` | 函数声明 | `function fn() {}` |
| `IfStatement` | 条件语句 | `if (x) {}` |
| `ForStatement` | 循环语句 | `for (;;) {}` |
| `ReturnStatement` | 返回语句 | `return x` |
| `ImportDeclaration` | 导入声明 | `import x from 'y'` |

</div>

</div>

<!--
了解常见的节点类型有助于我们更好地理解和操作 AST
-->

---
layout: two-cols
layoutClass: gap-8
class: text-left
---

# AST 节点结构

每个 AST 节点都是一个 JavaScript 对象，包含以下关键字段：

| 字段 | 类型 | 含义 |
|------|------|------|
| `type` | string | 节点类型名称 |
| `start` | number | 起始字符索引 |
| `end` | number | 结束字符索引 |
| `loc` | object | 行列位置信息 |
| `range` | array | [start, end] |

不同节点类型还有各自特有的字段

::right::

```json
// const answer = 42;
{
  "type": "VariableDeclaration",
  "start": 0,
  "end": 19,
  "loc": {
    "start": { "line": 1, "column": 0 },
    "end": { "line": 1, "column": 19 }
  },
  "declarations": [
    {
      "type": "VariableDeclarator",
      "id": {
        "type": "Identifier",
        "name": "answer"
      },
      "init": {
        "type": "NumericLiteral",
        "value": 42
      }
    }
  ],
  "kind": "const"
}
```

<!--
AST 节点包含类型、位置等基本信息，以及特定于节点类型的字段
-->

---
layout: default
class: text-left
---

# 常用 AST 工具库

<div class="mt-8">

### Babel / Acorn / PostCSS

丰富的工具生态支撑前端工程化

</div>

<!--
接下来介绍一些常用的 AST 工具库
-->

---
layout: default
class: text-left
---

# JavaScript AST 库

| 库名 | 特点 | 使用场景 |
|------|------|------|
| **@babel/parser** | 支持最新 ES 语法、JSX、TypeScript | Babel 工具链 |
| **acorn** | 轻量、快速、符合 ESTree 规范 | Rollup、ESLint |
| **@swc/core** | Rust 编写，10-100x 性能 | 构建工具加速 |

```js
// 使用 @babel/parser 解析代码
import { parse } from '@babel/parser';

const ast = parse('const x = 1', {
  sourceType: 'module',
  plugins: ['jsx', 'typescript']
});
```

<!--
JavaScript 有丰富的 AST 解析库生态
-->

---
layout: default
class: text-left
---

# HTML AST 库

| 库名 | 特点 | 使用场景 |
|------|------|------|
| **htmlparser2** | 最快的 HTML 解析器 | 简单 HTML 解析 |
| **parse5** | 完全符合 HTML5 规范 | 严格解析 |
| **@vue/compiler-dom** | Vue 模板解析器 | Vue 工具链 |

```js
// 使用 htmlparser2 解析 HTML
import { parseDocument } from 'htmlparser2';

const doc = parseDocument('<div><p>Hello</p></div>');
console.log(doc.children[0].name);  // 'div'
```

<!--
HTML 也有丰富的 AST 解析库生态
-->

---
layout: default
class: text-left
---

# 总结

<div class="mt-8">

### 掌握 AST = 掌握前端工程化

AST 是连接人类代码和机器理解的桥梁

</div>

<!--
最后让我们总结一下今天的内容
-->

---
layout: default
class: text-left
---

# 核心要点

<div class="grid grid-cols-2 gap-6 mt-8">

<div class="p-4 bg-white/10 rounded-lg backdrop-blur-sm">

### AST 是什么

代码的树形结构表示，是编译器处理代码的中间形式

</div>

<div class="p-4 bg-white/10 rounded-lg backdrop-blur-sm">

### 转换流程

Parse（解析）→ Transform（转换）→ Generate（生成）

</div>

<div class="p-4 bg-white/10 rounded-lg backdrop-blur-sm">

### 应用场景

编译、格式化、静态分析、压缩、打包...

</div>

<div class="p-4 bg-white/10 rounded-lg backdrop-blur-sm">

### 工具生态

Babel、Acorn、PostCSS、ESLint、Prettier...

</div>

</div>

<div class="text-xl font-bold text-center mt-8 p-4 rounded-lg" style="background: linear-gradient(90deg, rgba(66, 184, 131, 0.15), rgba(66, 211, 146, 0.15));">

掌握 AST = 掌握前端工程化的核心能力

</div>

<!--
AST 是前端工程化的核心基石
-->

---
layout: center
class: text-center
---

# 感谢聆听

<div class="mt-12">

<div class="text-3xl font-bold mb-8" style="color: #42b883;">Q & A</div>

<div class="text-lg" style="color: #2c3e50; opacity: 0.7;">

欢迎提问交流

</div>

</div>

<!--
感谢大家的聆听，有问题欢迎提问！
-->
