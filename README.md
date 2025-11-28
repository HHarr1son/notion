# Notion API 集成测试

这个项目提供了完整的 Notion API 集成解决方案，包括创建页面、数据库、批量操作和项目模板。

## 快速开始

```bash
# 1. 安装依赖（已完成）
npm install

# 2. 测试连接
npm test

# 3. 创建示例页面
node create-page.js page <父页面ID>

# 4. 创建完整项目模板
cd examples
node create-template.js <父页面ID>
```

## 设置步骤

### 1. 创建 Notion 集成

1. 访问 [Notion Integrations](https://www.notion.so/my-integrations)
2. 点击 "新集成" 创建一个内部集成
3. 复制 "Internal Integration Token" 并配置到 `.env` 文件

### 2. 连接集成到 Notion 页面

⚠️ **重要**: 集成创建后，需要将其添加到你想要操作的页面:

1. 在 Notion 中打开一个页面
2. 点击页面右上角的 "..." 菜单
3. 向下滚动找到 "连接"
4. 选择你创建的集成

## 使用说明

### 测试连接

```bash
node test.js
```

这个脚本会:
- 验证 API 密钥是否有效
- 显示当前用户信息
- 列出所有可访问的页面

### 创建示例页面

```bash
node create-page.js page <父页面ID>
```

示例:
```bash
node create-page.js page 12345678-1234-1234-1234-123456789abc
```

这会创建一个包含多种内容块的示例页面，包括:
- 标题
- 段落
- 列表
- 代码块

### 创建数据库

```bash
node create-page.js database <父页面ID>
```

这会创建一个任务管理数据库，包含以下属性:
- 任务名称 (标题)
- 状态 (选择)
- 优先级 (选择)
- 截止日期 (日期)
- 负责人 (人员)
- 标签 (多选)

### 向数据库添加条目

```bash
node create-page.js entry <数据库ID>
```

## 获取页面ID

有两种方法获取页面ID:

### 方法1: 通过脚本
运行 `node test.js` 查看所有可访问的页面及其ID

### 方法2: 通过URL
Notion页面的URL格式为:
```
https://www.notion.so/workspace-name/Page-Title-<PAGE_ID>
```

例如,从这个URL:
```
https://www.notion.so/myworkspace/My-Page-12345678123412341234123456789abc
```

页面ID是: `12345678-1234-1234-1234-123456789abc` (需要添加连字符)

或者直接使用32位字符串: `12345678123412341234123456789abc`

## Notion API 常用功能

### 页面操作
- ✅ 创建页面
- ✅ 读取页面内容
- ✅ 更新页面属性
- ✅ 添加内容块
- ✅ 删除页面

### 数据库操作
- ✅ 创建数据库
- ✅ 查询数据库
- ✅ 添加数据库条目
- ✅ 更新条目属性
- ✅ 筛选和排序

### 内容块类型
- 段落 (paragraph)
- 标题 (heading_1, heading_2, heading_3)
- 列表 (bulleted_list_item, numbered_list_item)
- 待办事项 (to_do)
- 代码块 (code)
- 引用 (quote)
- 分隔线 (divider)
- 等等...

## 项目结构

```
notion/
├── .env                          # API 密钥配置
├── .gitignore                    # Git 忽略文件
├── package.json                  # 项目配置
├── README.md                     # 项目文档
├── USAGE_GUIDE.md               # 详细使用指南
├── test.js                       # 测试连接脚本
├── debug.js                      # 调试工具
├── create-page.js                # 创建页面和数据库脚本
└── examples/
    ├── create-template.js        # 创建完整项目模板
    └── batch-operations.js       # 批量操作工具
```

## 可用命令

```bash
npm test                          # 测试 API 连接
node create-page.js page <ID>    # 创建示例页面
node create-page.js database <ID> # 创建数据库
node create-page.js entry <ID>   # 添加数据库条目
node debug.js                     # 运行调试工具

# 高级功能
cd examples
node create-template.js <ID>              # 创建项目模板
node batch-operations.js create <ID>      # 批量创建任务
node batch-operations.js export <ID>      # 导出数据
node batch-operations.js stats <ID>       # 查看统计
```

## 故障排除

### 错误: "未授权" (unauthorized)
- 检查 `.env` 文件中的 API 密钥是否正确
- 确保集成已添加到目标页面

### 错误: "找不到页面" (object not found)
- 确保页面ID正确
- 确保集成已连接到该页面

### 错误: "没有找到任何页面"
- 在 Notion 中至少创建一个页面
- 将集成添加到该页面

## 参考资源

- [Notion API 官方文档](https://developers.notion.com/)
- [Notion SDK for JavaScript](https://github.com/makenotion/notion-sdk-js)
- [API 参考](https://developers.notion.com/reference)
