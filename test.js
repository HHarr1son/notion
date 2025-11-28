require('dotenv').config();
const { Client } = require('@notionhq/client');

// 初始化 Notion 客户端
const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

async function testNotionConnection() {
  try {
    console.log('🔍 正在测试 Notion API 连接...\n');

    // 测试1: 获取当前用户信息
    console.log('1️⃣ 获取用户信息:');
    const user = await notion.users.me({});
    console.log('✅ 连接成功!');
    console.log('用户信息:', JSON.stringify(user, null, 2));
    console.log('\n---\n');

    // 测试2: 搜索所有可访问的页面
    console.log('2️⃣ 搜索可访问的页面:');
    const response = await notion.search({
      filter: {
        property: 'object',
        value: 'page'
      },
      page_size: 10
    });

    console.log(`✅ 找到 ${response.results.length} 个页面`);

    if (response.results.length > 0) {
      console.log('\n页面列表:');
      response.results.forEach((page, index) => {
        const title = page.properties?.title?.title?.[0]?.plain_text ||
                     page.properties?.Name?.title?.[0]?.plain_text ||
                     '无标题';
        console.log(`  ${index + 1}. ${title} (ID: ${page.id})`);
      });
    } else {
      console.log('⚠️  没有找到任何页面。请确保:');
      console.log('   1. 已在 Notion 中创建至少一个页面');
      console.log('   2. 已将此集成添加到该页面(点击页面右上角的 "..." -> "连接" -> 选择你的集成)');
    }

    console.log('\n---\n');
    console.log('3️⃣ 提示: 要创建新页面，你需要:');
    console.log('   - 先在 Notion 中创建一个页面作为父页面');
    console.log('   - 将此集成添加到该父页面');
    console.log('   - 然后使用父页面的 ID 来创建子页面');

  } catch (error) {
    console.error('❌ 错误:', error.message);
    if (error.code === 'unauthorized') {
      console.error('请检查 API 密钥是否正确');
    }
  }
}

// 运行测试
testNotionConnection();
