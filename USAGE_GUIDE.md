# Notion API 使用指南

完整的 Notion API 集成使用教程，包含详细的步骤和示例代码。

## 目录

1. [前期准备](#前期准备)
2. [基础操作](#基础操作)
3. [高级功能](#高级功能)
4. [示例项目](#示例项目)
5. [常见问题](#常见问题)

## 前期准备

### 1. 创建 Notion 集成

1. 访问 [Notion Integrations](https://www.notion.so/my-integrations)
2. 点击 "+ New integration"
3. 填写基本信息:
   - Name: 你的集成名称（例如："我的项目集成"）
   - Associated workspace: 选择你的工作区
   - Type: Internal Integration
4. 点击 "Submit" 创建
5. 复制 "Internal Integration Token"（格式: `secret_xxx` 或 `ntn_xxx`）

### 2. 配置环境

将你的集成密钥配置在 `.env` 文件中：
```env
NOTION_API_KEY=your_notion_api_key_here
```

将 `your_notion_api_key_here` 替换为你的实际 API 密钥。

### 3. 连接集成到 Notion 页面

⚠️ **这是最重要的步骤！**

集成创建后，必须将其连接到 Notion 页面才能访问：

1. 在 Notion 中打开任意页面（或创建新页面）
2. 点击页面右上角的 `•••` 菜单
3. 向下滚动找到 "Add connections"（添加连接）
4. 在列表中找到并选择你的集成名称
5. 点击 "Confirm"

现在这个页面及其子页面都可以通过 API 访问了！

## 基础操作

### 测试连接

```bash
# 运行基础测试
npm test

# 或
node test.js
```

这会显示：
- 用户信息
- 所有可访问的页面列表
- 页面ID（用于后续操作）

### 获取页面ID

有三种方法：

#### 方法1: 通过测试脚本
```bash
npm test
```
会列出所有可访问的页面及其ID

#### 方法2: 从页面URL获取
Notion URL 格式:
```
https://www.notion.so/workspace/Page-Title-xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

最后的32位字符串就是页面ID（需要添加连字符）：
```
原始: 12345678123412341234123456789abc
格式化: 12345678-1234-1234-1234-123456789abc
```

#### 方法3: 使用页面链接
1. 在 Notion 中右键点击页面
2. 选择 "Copy link"
3. 从链接中提取ID

### 创建简单页面

```bash
node create-page.js page <父页面ID>
```

示例:
```bash
node create-page.js page 12345678-1234-1234-1234-123456789abc
```

### 创建数据库

```bash
node create-page.js database <父页面ID>
```

### 向数据库添加条目

```bash
node create-page.js entry <数据库ID>
```

## 高级功能

### 创建完整项目模板

创建包含任务跟踪、项目列表、会议记录和知识库的完整模板：

```bash
cd examples
node create-template.js <父页面ID>
```

这会创建：
- 📝 任务跟踪数据库
- 🎯 项目列表数据库
- 📅 会议记录数据库
- 📚 知识库数据库

### 批量操作

#### 批量创建任务
```bash
cd examples
node batch-operations.js create <数据库ID>
```

#### 批量更新状态
```bash
node batch-operations.js update <数据库ID> "未开始" "进行中"
```

#### 导出数据库为JSON
```bash
node batch-operations.js export <数据库ID> output.json
```

#### 查看数据库统计
```bash
node batch-operations.js stats <数据库ID>
```

## 示例项目

### 项目管理系统

```javascript
const { Client } = require('@notionhq/client');

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

// 创建项目
async function createProject(parentId, projectData) {
  const page = await notion.pages.create({
    parent: { page_id: parentId },
    properties: {
      title: {
        title: [{ text: { content: projectData.name } }]
      }
    },
    children: [
      {
        object: 'block',
        type: 'heading_2',
        heading_2: {
          rich_text: [{ text: { content: '项目概述' } }]
        }
      },
      {
        object: 'block',
        type: 'paragraph',
        paragraph: {
          rich_text: [{ text: { content: projectData.description } }]
        }
      }
    ]
  });

  return page;
}
```

### 任务管理器

```javascript
// 创建任务
async function createTask(databaseId, task) {
  return await notion.pages.create({
    parent: { database_id: databaseId },
    properties: {
      '任务名称': {
        title: [{ text: { content: task.title } }]
      },
      '状态': {
        select: { name: task.status || '未开始' }
      },
      '优先级': {
        select: { name: task.priority || '🟢 普通' }
      },
      '截止日期': task.dueDate ? {
        date: { start: task.dueDate }
      } : undefined,
      '标签': task.tags ? {
        multi_select: task.tags.map(tag => ({ name: tag }))
      } : undefined
    }
  });
}

// 查询任务
async function queryTasks(databaseId, filters) {
  return await notion.databases.query({
    database_id: databaseId,
    filter: filters,
    sorts: [
      {
        property: '截止日期',
        direction: 'ascending'
      }
    ]
  });
}

// 更新任务
async function updateTask(pageId, updates) {
  return await notion.pages.update({
    page_id: pageId,
    properties: updates
  });
}
```

### 知识库系统

```javascript
// 创建文档
async function createDocument(databaseId, doc) {
  const page = await notion.pages.create({
    parent: { database_id: databaseId },
    properties: {
      '标题': {
        title: [{ text: { content: doc.title } }]
      },
      '分类': {
        select: { name: doc.category }
      },
      '标签': {
        multi_select: doc.tags.map(tag => ({ name: tag }))
      }
    }
  });

  // 添加内容
  if (doc.content) {
    await notion.blocks.children.append({
      block_id: page.id,
      children: doc.content
    });
  }

  return page;
}

// 搜索文档
async function searchDocuments(query) {
  return await notion.search({
    query: query,
    filter: {
      property: 'object',
      value: 'page'
    }
  });
}
```

## 常见问题

### Q1: 为什么我无法访问任何页面？

**A:** 确保你已经将集成连接到 Notion 页面：
1. 打开页面
2. 点击右上角 `•••` 菜单
3. 选择 "Add connections"
4. 选择你的集成

### Q2: 如何获取页面ID？

**A:** 三种方法：
1. 运行 `npm test` 查看所有页面
2. 从页面URL中提取（最后32位字符）
3. 右键页面 -> "Copy link" -> 从链接提取

### Q3: API密钥在哪里？

**A:**
1. 访问 [Notion Integrations](https://www.notion.so/my-integrations)
2. 选择你的集成
3. 在 "Internal Integration Token" 部分复制密钥

### Q4: 支持哪些内容块类型？

**A:** Notion API 支持多种块类型：
- paragraph (段落)
- heading_1, heading_2, heading_3 (标题)
- bulleted_list_item (无序列表)
- numbered_list_item (有序列表)
- to_do (待办事项)
- toggle (折叠块)
- code (代码块)
- quote (引用)
- callout (高亮块)
- divider (分隔线)
- table_of_contents (目录)
- image, video, file (媒体)
- 等等...

### Q5: 如何处理大量数据？

**A:** 使用分页查询：
```javascript
let hasMore = true;
let startCursor = undefined;
let allResults = [];

while (hasMore) {
  const response = await notion.databases.query({
    database_id: databaseId,
    start_cursor: startCursor,
    page_size: 100
  });

  allResults = allResults.concat(response.results);
  hasMore = response.has_more;
  startCursor = response.next_cursor;
}
```

### Q6: 如何处理速率限制？

**A:** Notion API 有速率限制（每秒3个请求）。使用延迟函数：
```javascript
async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// 在批量操作中使用
for (const item of items) {
  await processItem(item);
  await delay(350); // 每个请求间隔350ms
}
```

### Q7: 如何备份数据？

**A:** 使用导出功能：
```bash
cd examples
node batch-operations.js export <数据库ID> backup.json
```

### Q8: 支持附件上传吗？

**A:** 目前 Notion API 不直接支持文件上传。可以：
1. 将文件上传到外部存储（S3, Cloudinary等）
2. 在 Notion 中使用外部链接

### Q9: 如何实现自动化？

**A:** 可以使用 cron 或类似工具定时运行脚本：
```javascript
// 示例：每天备份数据
const cron = require('node-cron');

cron.schedule('0 0 * * *', async () => {
  console.log('开始每日备份...');
  await exportDatabaseToJSON(databaseId, `backup-${Date.now()}.json`);
});
```

### Q10: API 调用失败怎么办？

**A:** 检查错误类型：
- `unauthorized`: 检查 API 密钥
- `object_not_found`: 确保页面已连接集成
- `validation_error`: 检查数据格式
- `rate_limited`: 等待后重试

## 更多资源

- [Notion API 官方文档](https://developers.notion.com/)
- [Notion SDK GitHub](https://github.com/makenotion/notion-sdk-js)
- [API 参考](https://developers.notion.com/reference/intro)
- [社区示例](https://developers.notion.com/docs/examples)

## 下一步

1. ✅ 创建你的第一个页面
2. ✅ 设置项目管理模板
3. ✅ 开发自定义集成
4. ✅ 自动化工作流程
5. ✅ 与其他工具集成

祝你使用愉快！🚀
