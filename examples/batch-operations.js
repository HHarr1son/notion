require('dotenv').config({ path: '../.env' });
const { Client } = require('@notionhq/client');

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

// 批量创建任务
async function batchCreateTasks(databaseId, tasks) {
  console.log(`📝 批量创建 ${tasks.length} 个任务...\n`);

  const results = [];
  for (const task of tasks) {
    try {
      const response = await notion.pages.create({
        parent: { database_id: databaseId },
        properties: {
          '任务名称': {
            title: [{ text: { content: task.name } }]
          },
          '状态': task.status ? {
            select: { name: task.status }
          } : undefined,
          '优先级': task.priority ? {
            select: { name: task.priority }
          } : undefined,
          '截止日期': task.dueDate ? {
            date: { start: task.dueDate }
          } : undefined,
          '标签': task.tags ? {
            multi_select: task.tags.map(tag => ({ name: tag }))
          } : undefined
        }
      });

      console.log(`✅ 创建任务: ${task.name}`);
      results.push(response);
    } catch (error) {
      console.error(`❌ 创建任务失败: ${task.name}`, error.message);
    }
  }

  return results;
}

// 查询并更新任务
async function updateTasksByStatus(databaseId, oldStatus, newStatus) {
  console.log(`🔄 查询状态为 "${oldStatus}" 的任务并更新为 "${newStatus}"...\n`);

  try {
    // 查询数据库
    const response = await notion.databases.query({
      database_id: databaseId,
      filter: {
        property: '状态',
        select: {
          equals: oldStatus
        }
      }
    });

    console.log(`找到 ${response.results.length} 个任务\n`);

    // 更新每个任务
    for (const page of response.results) {
      const taskName = page.properties['任务名称']?.title?.[0]?.text?.content || '未命名';

      try {
        await notion.pages.update({
          page_id: page.id,
          properties: {
            '状态': {
              select: { name: newStatus }
            }
          }
        });

        console.log(`✅ 更新任务: ${taskName}`);
      } catch (error) {
        console.error(`❌ 更新任务失败: ${taskName}`, error.message);
      }
    }

    return response.results.length;
  } catch (error) {
    console.error('❌ 查询失败:', error.message);
    throw error;
  }
}

// 导出数据库内容为JSON
async function exportDatabaseToJSON(databaseId, outputFile = null) {
  console.log('📤 导出数据库内容...\n');

  try {
    let allResults = [];
    let hasMore = true;
    let startCursor = undefined;

    // 分页获取所有数据
    while (hasMore) {
      const response = await notion.databases.query({
        database_id: databaseId,
        start_cursor: startCursor,
        page_size: 100
      });

      allResults = allResults.concat(response.results);
      hasMore = response.has_more;
      startCursor = response.next_cursor;

      console.log(`已获取 ${allResults.length} 条记录...`);
    }

    // 简化数据结构
    const simplifiedData = allResults.map(page => {
      const properties = {};

      for (const [key, value] of Object.entries(page.properties)) {
        switch (value.type) {
          case 'title':
            properties[key] = value.title?.[0]?.text?.content || '';
            break;
          case 'rich_text':
            properties[key] = value.rich_text?.[0]?.text?.content || '';
            break;
          case 'select':
            properties[key] = value.select?.name || null;
            break;
          case 'multi_select':
            properties[key] = value.multi_select?.map(s => s.name) || [];
            break;
          case 'date':
            properties[key] = value.date?.start || null;
            break;
          case 'number':
            properties[key] = value.number;
            break;
          case 'people':
            properties[key] = value.people?.map(p => p.name || p.id) || [];
            break;
          default:
            properties[key] = value[value.type];
        }
      }

      return {
        id: page.id,
        url: page.url,
        created_time: page.created_time,
        last_edited_time: page.last_edited_time,
        properties
      };
    });

    console.log(`\n✅ 导出完成! 共 ${simplifiedData.length} 条记录\n`);

    if (outputFile) {
      const fs = require('fs');
      fs.writeFileSync(outputFile, JSON.stringify(simplifiedData, null, 2), 'utf-8');
      console.log(`💾 已保存到: ${outputFile}`);
    }

    return simplifiedData;
  } catch (error) {
    console.error('❌ 导出失败:', error.message);
    throw error;
  }
}

// 统计数据库信息
async function getDatabaseStats(databaseId) {
  console.log('📊 获取数据库统计信息...\n');

  try {
    const response = await notion.databases.query({
      database_id: databaseId
    });

    const stats = {
      total: response.results.length,
      byStatus: {},
      byPriority: {},
      byTag: {}
    };

    response.results.forEach(page => {
      // 统计状态
      const status = page.properties['状态']?.select?.name;
      if (status) {
        stats.byStatus[status] = (stats.byStatus[status] || 0) + 1;
      }

      // 统计优先级
      const priority = page.properties['优先级']?.select?.name;
      if (priority) {
        stats.byPriority[priority] = (stats.byPriority[priority] || 0) + 1;
      }

      // 统计标签
      const tags = page.properties['标签']?.multi_select || [];
      tags.forEach(tag => {
        stats.byTag[tag.name] = (stats.byTag[tag.name] || 0) + 1;
      });
    });

    console.log('总计:', stats.total, '条记录\n');
    console.log('按状态分布:');
    Object.entries(stats.byStatus).forEach(([status, count]) => {
      console.log(`  ${status}: ${count}`);
    });
    console.log('\n按优先级分布:');
    Object.entries(stats.byPriority).forEach(([priority, count]) => {
      console.log(`  ${priority}: ${count}`);
    });
    console.log('\n按标签分布:');
    Object.entries(stats.byTag).forEach(([tag, count]) => {
      console.log(`  ${tag}: ${count}`);
    });

    return stats;
  } catch (error) {
    console.error('❌ 获取统计失败:', error.message);
    throw error;
  }
}

// 示例用法
if (require.main === module) {
  const command = process.argv[2];
  const databaseId = process.argv[3];

  if (!command || !databaseId) {
    console.log('使用方法:');
    console.log('  批量创建: node batch-operations.js create <数据库ID>');
    console.log('  批量更新: node batch-operations.js update <数据库ID> <旧状态> <新状态>');
    console.log('  导出数据: node batch-operations.js export <数据库ID> [输出文件]');
    console.log('  统计信息: node batch-operations.js stats <数据库ID>');
    process.exit(1);
  }

  (async () => {
    try {
      switch (command) {
        case 'create':
          // 示例任务数据
          const sampleTasks = [
            {
              name: '设计用户界面原型',
              status: '未开始',
              priority: '🟡 重要',
              dueDate: '2024-12-01',
              tags: ['设计', '前端']
            },
            {
              name: '开发用户认证模块',
              status: '进行中',
              priority: '🔴 紧急',
              dueDate: '2024-11-30',
              tags: ['开发', '后端']
            },
            {
              name: '编写API文档',
              status: '未开始',
              priority: '🟢 普通',
              tags: ['文档']
            }
          ];
          await batchCreateTasks(databaseId, sampleTasks);
          break;

        case 'update':
          const oldStatus = process.argv[4];
          const newStatus = process.argv[5];
          if (!oldStatus || !newStatus) {
            console.error('请提供旧状态和新状态');
            process.exit(1);
          }
          await updateTasksByStatus(databaseId, oldStatus, newStatus);
          break;

        case 'export':
          const outputFile = process.argv[4] || './export.json';
          await exportDatabaseToJSON(databaseId, outputFile);
          break;

        case 'stats':
          await getDatabaseStats(databaseId);
          break;

        default:
          console.error('未知命令:', command);
          process.exit(1);
      }

      console.log('\n✅ 操作完成!');
    } catch (error) {
      console.error('\n❌ 操作失败:', error.message);
      process.exit(1);
    }
  })();
}

module.exports = {
  batchCreateTasks,
  updateTasksByStatus,
  exportDatabaseToJSON,
  getDatabaseStats
};
