require('dotenv').config({ path: '../.env' });
const { Client } = require('@notionhq/client');

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

// 创建项目管理模板
async function createProjectTemplate(parentPageId) {
  try {
    console.log('📋 正在创建项目管理模板...\n');

    // 创建主页面
    const mainPage = await notion.pages.create({
      parent: { page_id: parentPageId },
      properties: {
        title: {
          title: [{ text: { content: '项目管理模板' } }]
        }
      },
      children: [
        {
          object: 'block',
          type: 'heading_1',
          heading_1: {
            rich_text: [{ text: { content: '项目管理中心' } }]
          }
        },
        {
          object: 'block',
          type: 'paragraph',
          paragraph: {
            rich_text: [
              { text: { content: '欢迎使用项目管理模板！这个模板包含了项目管理所需的所有基础结构。' } }
            ]
          }
        },
        {
          object: 'block',
          type: 'divider',
          divider: {}
        }
      ]
    });

    console.log('✅ 主页面创建成功:', mainPage.url);

    // 创建任务数据库
    const taskDatabase = await notion.databases.create({
      parent: { page_id: mainPage.id },
      title: [{ text: { content: '📝 任务跟踪' } }],
      properties: {
        '任务名称': { title: {} },
        '状态': {
          select: {
            options: [
              { name: '未开始', color: 'gray' },
              { name: '进行中', color: 'blue' },
              { name: '已完成', color: 'green' },
              { name: '已阻塞', color: 'red' }
            ]
          }
        },
        '优先级': {
          select: {
            options: [
              { name: '🔴 紧急', color: 'red' },
              { name: '🟡 重要', color: 'yellow' },
              { name: '🟢 普通', color: 'green' },
              { name: '⚪ 低优先级', color: 'gray' }
            ]
          }
        },
        '负责人': { people: {} },
        '截止日期': { date: {} },
        '预估时间': { number: { format: 'number' } },
        '标签': {
          multi_select: {
            options: [
              { name: '开发', color: 'blue' },
              { name: '设计', color: 'purple' },
              { name: '测试', color: 'orange' },
              { name: '文档', color: 'green' },
              { name: '会议', color: 'yellow' }
            ]
          }
        },
        '进度': { number: { format: 'percent' } }
      }
    });

    console.log('✅ 任务数据库创建成功:', taskDatabase.url);

    // 添加示例任务
    await notion.pages.create({
      parent: { database_id: taskDatabase.id },
      properties: {
        '任务名称': { title: [{ text: { content: '完成项目需求文档' } }] },
        '状态': { select: { name: '进行中' } },
        '优先级': { select: { name: '🟡 重要' } },
        '预估时间': { number: 8 },
        '标签': { multi_select: [{ name: '文档' }] },
        '进度': { number: 0.5 }
      }
    });

    console.log('✅ 示例任务已添加');

    // 创建项目数据库
    const projectDatabase = await notion.databases.create({
      parent: { page_id: mainPage.id },
      title: [{ text: { content: '🎯 项目列表' } }],
      properties: {
        '项目名称': { title: {} },
        '状态': {
          select: {
            options: [
              { name: '规划中', color: 'gray' },
              { name: '进行中', color: 'blue' },
              { name: '已完成', color: 'green' },
              { name: '已暂停', color: 'yellow' }
            ]
          }
        },
        '项目经理': { people: {} },
        '开始日期': { date: {} },
        '结束日期': { date: {} },
        '预算': { number: { format: 'dollar' } },
        '完成度': { number: { format: 'percent' } },
        '团队成员': { people: {} }
      }
    });

    console.log('✅ 项目数据库创建成功:', projectDatabase.url);

    // 创建会议记录数据库
    const meetingDatabase = await notion.databases.create({
      parent: { page_id: mainPage.id },
      title: [{ text: { content: '📅 会议记录' } }],
      properties: {
        '会议主题': { title: {} },
        '日期': { date: {} },
        '参与者': { people: {} },
        '会议类型': {
          select: {
            options: [
              { name: '周会', color: 'blue' },
              { name: '项目评审', color: 'purple' },
              { name: '头脑风暴', color: 'yellow' },
              { name: '一对一', color: 'green' }
            ]
          }
        },
        '状态': {
          select: {
            options: [
              { name: '待开', color: 'gray' },
              { name: '进行中', color: 'blue' },
              { name: '已完成', color: 'green' }
            ]
          }
        }
      }
    });

    console.log('✅ 会议记录数据库创建成功:', meetingDatabase.url);

    // 创建知识库数据库
    const knowledgeDatabase = await notion.databases.create({
      parent: { page_id: mainPage.id },
      title: [{ text: { content: '📚 知识库' } }],
      properties: {
        '标题': { title: {} },
        '分类': {
          select: {
            options: [
              { name: '技术文档', color: 'blue' },
              { name: '流程规范', color: 'purple' },
              { name: '最佳实践', color: 'green' },
              { name: '教程指南', color: 'yellow' },
              { name: '问题解决', color: 'red' }
            ]
          }
        },
        '标签': {
          multi_select: {
            options: [
              { name: 'JavaScript', color: 'yellow' },
              { name: 'Python', color: 'blue' },
              { name: 'DevOps', color: 'orange' },
              { name: 'Design', color: 'pink' },
              { name: 'API', color: 'purple' }
            ]
          }
        },
        '作者': { people: {} },
        '创建日期': { date: {} },
        '最后更新': { date: {} }
      }
    });

    console.log('✅ 知识库数据库创建成功:', knowledgeDatabase.url);

    console.log('\n' + '='.repeat(50));
    console.log('🎉 项目管理模板创建完成!');
    console.log('主页面:', mainPage.url);
    console.log('\n包含的数据库:');
    console.log('  📝 任务跟踪');
    console.log('  🎯 项目列表');
    console.log('  📅 会议记录');
    console.log('  📚 知识库');

    return {
      mainPage,
      taskDatabase,
      projectDatabase,
      meetingDatabase,
      knowledgeDatabase
    };
  } catch (error) {
    console.error('❌ 创建模板失败:', error.message);
    console.error('错误详情:', error);
    throw error;
  }
}

// 使用方法
if (require.main === module) {
  const parentPageId = process.argv[2];

  if (!parentPageId) {
    console.log('使用方法: node create-template.js <父页面ID>');
    console.log('\n提示:');
    console.log('  1. 在 Notion 中创建一个新页面');
    console.log('  2. 将你的集成添加到该页面');
    console.log('  3. 复制页面ID并运行此脚本');
    process.exit(1);
  }

  createProjectTemplate(parentPageId)
    .then(() => {
      console.log('\n✅ 完成!');
      process.exit(0);
    })
    .catch(error => {
      console.error('\n❌ 失败:', error.message);
      process.exit(1);
    });
}

module.exports = { createProjectTemplate };
