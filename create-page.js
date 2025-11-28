require('dotenv').config();
const { Client } = require('@notionhq/client');

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

// 创建示例页面的函数
async function createExamplePage(parentPageId) {
  try {
    console.log('📝 正在创建示例页面...\n');

    const response = await notion.pages.create({
      parent: {
        type: 'page_id',
        page_id: parentPageId
      },
      properties: {
        title: {
          title: [
            {
              text: {
                content: '我的第一个Notion API页面'
              }
            }
          ]
        }
      },
      children: [
        {
          object: 'block',
          type: 'heading_2',
          heading_2: {
            rich_text: [
              {
                type: 'text',
                text: {
                  content: '欢迎使用Notion API! 🎉'
                }
              }
            ]
          }
        },
        {
          object: 'block',
          type: 'paragraph',
          paragraph: {
            rich_text: [
              {
                type: 'text',
                text: {
                  content: '这是通过Notion API创建的示例页面。'
                }
              }
            ]
          }
        },
        {
          object: 'block',
          type: 'bulleted_list_item',
          bulleted_list_item: {
            rich_text: [
              {
                type: 'text',
                text: {
                  content: '你可以添加各种类型的内容块'
                }
              }
            ]
          }
        },
        {
          object: 'block',
          type: 'bulleted_list_item',
          bulleted_list_item: {
            rich_text: [
              {
                type: 'text',
                text: {
                  content: '支持文本、标题、列表、代码等'
                }
              }
            ]
          }
        },
        {
          object: 'block',
          type: 'code',
          code: {
            rich_text: [
              {
                type: 'text',
                text: {
                  content: 'console.log("Hello from Notion API!");'
                }
              }
            ],
            language: 'javascript'
          }
        }
      ]
    });

    console.log('✅ 页面创建成功!');
    console.log('页面URL:', response.url);
    console.log('页面ID:', response.id);

    return response;
  } catch (error) {
    console.error('❌ 创建页面失败:', error.message);
    throw error;
  }
}

// 创建数据库的函数
async function createExampleDatabase(parentPageId) {
  try {
    console.log('🗂️  正在创建示例数据库...\n');

    const response = await notion.databases.create({
      parent: {
        type: 'page_id',
        page_id: parentPageId
      },
      title: [
        {
          type: 'text',
          text: {
            content: '任务管理数据库'
          }
        }
      ],
      properties: {
        '任务名称': {
          title: {}
        },
        '状态': {
          select: {
            options: [
              { name: '待办', color: 'red' },
              { name: '进行中', color: 'yellow' },
              { name: '已完成', color: 'green' }
            ]
          }
        },
        '优先级': {
          select: {
            options: [
              { name: '高', color: 'red' },
              { name: '中', color: 'yellow' },
              { name: '低', color: 'gray' }
            ]
          }
        },
        '截止日期': {
          date: {}
        },
        '负责人': {
          people: {}
        },
        '标签': {
          multi_select: {
            options: [
              { name: '工作', color: 'blue' },
              { name: '个人', color: 'green' },
              { name: '紧急', color: 'red' }
            ]
          }
        }
      }
    });

    console.log('✅ 数据库创建成功!');
    console.log('数据库URL:', response.url);
    console.log('数据库ID:', response.id);

    return response;
  } catch (error) {
    console.error('❌ 创建数据库失败:', error.message);
    throw error;
  }
}

// 向数据库添加条目
async function addDatabaseEntry(databaseId) {
  try {
    console.log('➕ 正在向数据库添加条目...\n');

    const response = await notion.pages.create({
      parent: {
        database_id: databaseId
      },
      properties: {
        '任务名称': {
          title: [
            {
              text: {
                content: '测试Notion API集成'
              }
            }
          ]
        },
        '状态': {
          select: {
            name: '已完成'
          }
        },
        '优先级': {
          select: {
            name: '高'
          }
        },
        '标签': {
          multi_select: [
            { name: '工作' },
            { name: '紧急' }
          ]
        }
      }
    });

    console.log('✅ 数据库条目添加成功!');
    console.log('条目URL:', response.url);

    return response;
  } catch (error) {
    console.error('❌ 添加数据库条目失败:', error.message);
    throw error;
  }
}

// 主函数
async function main() {
  const args = process.argv.slice(2);

  if (args.length === 0) {
    console.log('使用方法:');
    console.log('  创建页面: node create-page.js page <父页面ID>');
    console.log('  创建数据库: node create-page.js database <父页面ID>');
    console.log('  向数据库添加条目: node create-page.js entry <数据库ID>');
    console.log('\n提示: 你可以通过运行 node test.js 来查看所有可访问的页面ID');
    return;
  }

  const command = args[0];
  const id = args[1];

  if (!id) {
    console.error('❌ 请提供页面ID或数据库ID');
    return;
  }

  try {
    switch (command) {
      case 'page':
        await createExamplePage(id);
        break;
      case 'database':
        const db = await createExampleDatabase(id);
        console.log('\n💡 提示: 你现在可以向这个数据库添加条目:');
        console.log(`   node create-page.js entry ${db.id}`);
        break;
      case 'entry':
        await addDatabaseEntry(id);
        break;
      default:
        console.error('❌ 未知命令:', command);
        console.log('可用命令: page, database, entry');
    }
  } catch (error) {
    console.error('操作失败:', error.message);
  }
}

main();
