require('dotenv').config();
const { Client } = require('@notionhq/client');

async function debugNotionConnection() {
  console.log('🔧 Notion API 调试信息\n');
  console.log('='.repeat(50));

  // 检查环境变量
  console.log('\n1. 环境变量检查:');
  console.log('   API Key:', process.env.NOTION_API_KEY ? '✅ 已设置' : '❌ 未设置');
  if (process.env.NOTION_API_KEY) {
    console.log('   Key 前缀:', process.env.NOTION_API_KEY.substring(0, 10) + '...');
    console.log('   Key 长度:', process.env.NOTION_API_KEY.length, '字符');
  }

  // 初始化客户端
  console.log('\n2. 初始化 Notion 客户端:');
  let notion;
  try {
    notion = new Client({
      auth: process.env.NOTION_API_KEY,
    });
    console.log('   ✅ 客户端初始化成功');
  } catch (error) {
    console.log('   ❌ 客户端初始化失败:', error.message);
    return;
  }

  // 测试 API 调用
  console.log('\n3. 测试 API 调用:');
  try {
    const response = await notion.users.me({});
    console.log('   ✅ API 调用成功');
    console.log('   用户类型:', response.type);
    console.log('   机器人信息:', response.bot ? response.bot.owner.type : 'N/A');
  } catch (error) {
    console.log('   ❌ API 调用失败');
    console.log('   错误类型:', error.constructor.name);
    console.log('   错误消息:', error.message);
    console.log('   错误代码:', error.code || 'N/A');

    if (error.status) {
      console.log('   HTTP 状态:', error.status);
    }

    console.log('\n   完整错误对象:');
    console.log(JSON.stringify(error, null, 2));
  }

  console.log('\n' + '='.repeat(50));
  console.log('\n💡 下一步操作:');
  console.log('   1. 确保你的 API 密钥是正确的');
  console.log('   2. 在 Notion 中创建一个页面');
  console.log('   3. 点击页面右上角的 "..." -> "连接" -> 选择你的集成');
  console.log('   4. 然后再次运行: npm test');
}

debugNotionConnection();
