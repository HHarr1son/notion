# Notion API 高级示例

这个目录包含了 Notion API 的高级使用示例和实用工具。

## 文件说明

### create-template.js
创建完整的项目管理模板，包含多个相互关联的数据库。

**功能：**
- 📝 任务跟踪数据库（状态、优先级、截止日期）
- 🎯 项目列表数据库（项目状态、预算、完成度）
- 📅 会议记录数据库（会议类型、参与者）
- 📚 知识库数据库（分类、标签、作者）

**使用方法：**
```bash
node create-template.js <父页面ID>
```

**示例：**
```bash
node create-template.js 12345678-1234-1234-1234-123456789abc
```

**输出：**
- 主页面链接
- 四个数据库的链接
- 每个数据库都有完整的属性配置

---

### batch-operations.js
批量操作工具，用于高效管理大量数据。

**功能：**

#### 1. 批量创建任务
```bash
node batch-operations.js create <数据库ID>
```
创建多个预定义的示例任务。

#### 2. 批量更新状态
```bash
node batch-operations.js update <数据库ID> <旧状态> <新状态>
```
将所有符合条件的任务状态从旧状态更新为新状态。

示例：
```bash
node batch-operations.js update abc123... "未开始" "进行中"
```

#### 3. 导出数据库
```bash
node batch-operations.js export <数据库ID> [输出文件]
```
将数据库内容导出为 JSON 文件。

示例：
```bash
node batch-operations.js export abc123... backup.json
```

导出的数据格式：
```json
[
  {
    "id": "page-id",
    "url": "https://notion.so/...",
    "created_time": "2024-01-01T00:00:00.000Z",
    "last_edited_time": "2024-01-02T00:00:00.000Z",
    "properties": {
      "任务名称": "示例任务",
      "状态": "进行中",
      "优先级": "高",
      "标签": ["开发", "紧急"]
    }
  }
]
```

#### 4. 数据库统计
```bash
node batch-operations.js stats <数据库ID>
```
显示数据库的统计信息，包括：
- 总记录数
- 按状态分布
- 按优先级分布
- 按标签分布

示例输出：
```
总计: 25 条记录

按状态分布:
  未开始: 8
  进行中: 12
  已完成: 5

按优先级分布:
  🔴 紧急: 3
  🟡 重要: 10
  🟢 普通: 12

按标签分布:
  开发: 15
  设计: 8
  测试: 10
```

---

## 实际应用场景

### 场景1: 快速搭建项目管理系统

```bash
# 1. 在 Notion 中创建一个页面作为工作区
# 2. 将集成连接到该页面
# 3. 运行模板创建脚本
node create-template.js <页面ID>

# 4. 使用返回的数据库ID添加初始数据
node batch-operations.js create <任务数据库ID>
```

### 场景2: 数据迁移

```bash
# 1. 从旧数据库导出数据
node batch-operations.js export <旧数据库ID> old-data.json

# 2. 创建新数据库（通过 create-template.js 或其他方式）

# 3. 编写自定义脚本将数据导入新数据库
# （参考 batch-operations.js 中的 batchCreateTasks 函数）
```

### 场景3: 定期备份

创建一个简单的备份脚本：

```javascript
// backup.js
require('dotenv').config({ path: '../.env' });
const { exportDatabaseToJSON } = require('./batch-operations');

const databaseId = 'your-database-id';
const timestamp = new Date().toISOString().split('T')[0];
const filename = `backup-${timestamp}.json`;

exportDatabaseToJSON(databaseId, filename)
  .then(() => console.log('备份完成'))
  .catch(err => console.error('备份失败:', err));
```

然后使用 cron 或 Windows 任务计划程序定期运行。

### 场景4: 数据分析

```bash
# 1. 导出数据
node batch-operations.js export <数据库ID> data.json

# 2. 使用 jq 或其他工具分析
cat data.json | jq '.[] | select(.properties.优先级 == "🔴 紧急")'

# 3. 或查看统计
node batch-operations.js stats <数据库ID>
```

---

## 自定义开发

### 扩展 create-template.js

添加自己的数据库模板：

```javascript
// 在 create-template.js 中添加新函数
async function createCustomDatabase(parentPageId) {
  const response = await notion.databases.create({
    parent: { page_id: parentPageId },
    title: [{ text: { content: '我的自定义数据库' } }],
    properties: {
      '名称': { title: {} },
      '自定义字段': {
        select: {
          options: [
            { name: '选项1', color: 'blue' },
            { name: '选项2', color: 'green' }
          ]
        }
      }
      // 添加更多属性...
    }
  });

  return response;
}
```

### 扩展 batch-operations.js

添加自定义批量操作：

```javascript
// 示例: 批量删除过期任务
async function deleteExpiredTasks(databaseId) {
  const response = await notion.databases.query({
    database_id: databaseId,
    filter: {
      property: '截止日期',
      date: {
        before: new Date().toISOString()
      }
    }
  });

  for (const page of response.results) {
    await notion.pages.update({
      page_id: page.id,
      archived: true  // 归档而不是删除
    });
  }
}
```

---

## 性能优化建议

### 1. 批量操作时添加延迟

Notion API 有速率限制（每秒3个请求）：

```javascript
async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

for (const item of items) {
  await processItem(item);
  await delay(350); // 保持在速率限制内
}
```

### 2. 使用并发控制

处理大量数据时：

```javascript
const pLimit = require('p-limit');
const limit = pLimit(3); // 同时最多3个请求

const promises = items.map(item =>
  limit(() => processItem(item))
);

await Promise.all(promises);
```

### 3. 实现重试逻辑

```javascript
async function retryOperation(operation, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await operation();
    } catch (error) {
      if (i === maxRetries - 1) throw error;
      await delay(1000 * (i + 1)); // 指数退避
    }
  }
}
```

---

## 错误处理

所有脚本都包含基本的错误处理。常见错误：

### unauthorized
- 检查 API 密钥是否正确
- 确保在 .env 文件中正确配置

### object_not_found
- 页面或数据库不存在
- 集成未连接到页面

### validation_error
- 检查属性名称是否匹配
- 验证数据格式是否正确

### rate_limited
- 降低请求频率
- 添加延迟（见性能优化）

---

## 进一步学习

- 查看主目录的 `USAGE_GUIDE.md` 获取更多基础信息
- 阅读 [Notion API 文档](https://developers.notion.com/)
- 探索 [官方示例](https://developers.notion.com/docs/examples)

---

## 贡献

如果你有新的有用示例，欢迎添加到这个目录！

建议的新示例：
- 与其他 API 的集成（GitHub, Slack 等）
- 自动化工作流
- 数据同步工具
- 报表生成器
- 等等...
