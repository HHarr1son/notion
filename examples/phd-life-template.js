require('dotenv').config({ path: '../.env' });
const { Client } = require('@notionhq/client');

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

// 创建博士生涯完整模板
async function createPhDLifeTemplate(parentPageId) {
  try {
    console.log('🎓 开始创建【我的博士生涯 2026-2030】超级模板...\n');
    console.log('这可能需要几分钟时间，请耐心等待...\n');

    // ========== 1. 创建主页面 ==========
    console.log('📄 正在创建主页面...');
    const mainPage = await notion.pages.create({
      parent: { page_id: parentPageId },
      icon: {
        type: 'emoji',
        emoji: '🎓'
      },
      cover: {
        type: 'external',
        external: {
          url: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1500'
        }
      },
      properties: {
        title: {
          title: [{
            text: {
              content: '🎓 我的博士生涯 2026-2030'
            },
            annotations: {
              bold: true,
              color: 'blue'
            }
          }]
        }
      },
      children: [
        {
          object: 'block',
          type: 'heading_1',
          heading_1: {
            rich_text: [{
              text: { content: '🌟 Welcome to My PhD Journey' },
              annotations: { bold: true, color: 'purple' }
            }],
            color: 'purple_background'
          }
        },
        {
          object: 'block',
          type: 'quote',
          quote: {
            rich_text: [{
              text: { content: '"The expert in anything was once a beginner." - Helen Hayes' },
              annotations: { italic: true }
            }],
            color: 'gray_background'
          }
        },
        {
          object: 'block',
          type: 'divider',
          divider: {}
        },
        {
          object: 'block',
          type: 'callout',
          callout: {
            rich_text: [{
              text: { content: '🚀 这是我2026-2030年博士生涯的完整记录系统，包含学术研究、生活记录、目标追踪等所有方面！' }
            }],
            icon: { emoji: '💡' },
            color: 'blue_background'
          }
        }
      ]
    });

    console.log('✅ 主页面创建成功:', mainPage.url);
    await delay(350);

    // ========== 2. 创建学术研究数据库 ==========
    console.log('\n📚 正在创建【学术研究】数据库...');
    const researchDB = await notion.databases.create({
      parent: { type: 'page_id', page_id: mainPage.id },
      icon: { emoji: '📚' },
      cover: {
        type: 'external',
        external: { url: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1500' }
      },
      title: [{ text: { content: '📚 学术研究追踪' } }],
      properties: {
        '研究项目': { title: {} },
        '类型': {
          select: {
            options: [
              { name: '📄 论文', color: 'blue' },
              { name: '🔬 实验', color: 'purple' },
              { name: '📊 数据分析', color: 'green' },
              { name: '📖 文献阅读', color: 'yellow' },
              { name: '💡 创新想法', color: 'pink' },
              { name: '🎤 会议展示', color: 'red' }
            ]
          }
        },
        '状态': {
          status: {
            options: [
              { name: '📋 计划中', color: 'gray' },
              { name: '🔄 进行中', color: 'blue' },
              { name: '⏸️ 暂停', color: 'yellow' },
              { name: '✅ 已完成', color: 'green' },
              { name: '📝 待修改', color: 'orange' },
              { name: '🎉 已发表', color: 'purple' }
            ],
            groups: [
              { name: '进行中', color: 'blue', option_ids: [] },
              { name: '已完成', color: 'green', option_ids: [] }
            ]
          }
        },
        '优先级': {
          select: {
            options: [
              { name: '🔴 紧急重要', color: 'red' },
              { name: '🟡 重要不紧急', color: 'yellow' },
              { name: '🟢 紧急不重要', color: 'orange' },
              { name: '⚪ 不紧急不重要', color: 'gray' }
            ]
          }
        },
        '开始日期': { date: {} },
        '截止日期': { date: {} },
        '导师': { people: {} },
        '合作者': { people: {} },
        '进度': { number: { format: 'percent' } },
        '标签': {
          multi_select: {
            options: [
              { name: 'Machine Learning', color: 'blue' },
              { name: 'Deep Learning', color: 'purple' },
              { name: 'NLP', color: 'green' },
              { name: 'Computer Vision', color: 'pink' },
              { name: 'Optimization', color: 'orange' },
              { name: 'Theory', color: 'yellow' }
            ]
          }
        },
        '相关链接': { url: {} },
        '备注': { rich_text: {} }
      }
    });
    console.log('✅ 学术研究数据库创建成功');
    await delay(350);

    // ========== 3. 创建课程学习数据库 ==========
    console.log('\n📖 正在创建【课程学习】数据库...');
    const courseDB = await notion.databases.create({
      parent: { type: 'page_id', page_id: mainPage.id },
      icon: { emoji: '📖' },
      title: [{ text: { content: '📖 课程与学习' } }],
      properties: {
        '课程名称': { title: {} },
        '学期': {
          select: {
            options: [
              { name: '2026春', color: 'green' },
              { name: '2026秋', color: 'orange' },
              { name: '2027春', color: 'green' },
              { name: '2027秋', color: 'orange' },
              { name: '2028春', color: 'green' },
              { name: '2028秋', color: 'orange' },
              { name: '2029春', color: 'green' },
              { name: '2029秋', color: 'orange' }
            ]
          }
        },
        '类型': {
          select: {
            options: [
              { name: '必修课', color: 'red' },
              { name: '选修课', color: 'blue' },
              { name: '研讨会', color: 'purple' },
              { name: '线上课程', color: 'green' },
              { name: '工作坊', color: 'yellow' }
            ]
          }
        },
        '学分': { number: { format: 'number' } },
        '教授': { rich_text: {} },
        '成绩': {
          select: {
            options: [
              { name: 'A+', color: 'purple' },
              { name: 'A', color: 'blue' },
              { name: 'A-', color: 'green' },
              { name: 'B+', color: 'yellow' },
              { name: 'Pass', color: 'gray' }
            ]
          }
        },
        '上课时间': { rich_text: {} },
        '作业截止': { date: {} },
        '考试日期': { date: {} },
        '课程网站': { url: {} },
        '笔记': { rich_text: {} }
      }
    });
    console.log('✅ 课程学习数据库创建成功');
    await delay(350);

    // ========== 4. 创建日程管理数据库 ==========
    console.log('\n📅 正在创建【日程管理】数据库...');
    const scheduleDB = await notion.databases.create({
      parent: { type: 'page_id', page_id: mainPage.id },
      icon: { emoji: '📅' },
      title: [{ text: { content: '📅 日程与活动' } }],
      properties: {
        '活动名称': { title: {} },
        '类型': {
          select: {
            options: [
              { name: '📚 学术会议', color: 'blue' },
              { name: '🎤 演讲报告', color: 'purple' },
              { name: '👥 导师会面', color: 'green' },
              { name: '🎓 组会', color: 'yellow' },
              { name: '✈️ 差旅', color: 'orange' },
              { name: '🎉 社交活动', color: 'pink' },
              { name: '🏃 个人时间', color: 'gray' },
              { name: '⏰ Deadline', color: 'red' }
            ]
          }
        },
        '日期': { date: {} },
        '地点': { rich_text: {} },
        '参与者': { people: {} },
        '状态': {
          select: {
            options: [
              { name: '✅ 已完成', color: 'green' },
              { name: '🔜 即将开始', color: 'yellow' },
              { name: '❌ 已取消', color: 'red' }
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
        '相关链接': { url: {} },
        '备注': { rich_text: {} }
      }
    });
    console.log('✅ 日程管理数据库创建成功');
    await delay(350);

    // ========== 5. 创建目标追踪数据库 ==========
    console.log('\n🎯 正在创建【目标追踪】数据库...');
    const goalsDB = await notion.databases.create({
      parent: { type: 'page_id', page_id: mainPage.id },
      icon: { emoji: '🎯' },
      title: [{ text: { content: '🎯 目标与里程碑' } }],
      properties: {
        '目标': { title: {} },
        '类型': {
          select: {
            options: [
              { name: '🎓 学术目标', color: 'blue' },
              { name: '📄 发表目标', color: 'purple' },
              { name: '💪 个人成长', color: 'green' },
              { name: '🏃 健康目标', color: 'orange' },
              { name: '💰 财务目标', color: 'yellow' },
              { name: '🌟 技能提升', color: 'pink' }
            ]
          }
        },
        '时间范围': {
          select: {
            options: [
              { name: '2026年', color: 'blue' },
              { name: '2027年', color: 'purple' },
              { name: '2028年', color: 'green' },
              { name: '2029年', color: 'yellow' },
              { name: '2030年', color: 'orange' },
              { name: '整个博士期间', color: 'red' }
            ]
          }
        },
        '状态': {
          select: {
            options: [
              { name: '🎯 进行中', color: 'blue' },
              { name: '✅ 已完成', color: 'green' },
              { name: '⏸️ 暂停', color: 'yellow' },
              { name: '❌ 放弃', color: 'red' }
            ]
          }
        },
        '进度': { number: { format: 'percent' } },
        '开始日期': { date: {} },
        '目标日期': { date: {} },
        '完成日期': { date: {} },
        '描述': { rich_text: {} }
      }
    });
    console.log('✅ 目标追踪数据库创建成功');
    await delay(350);

    // ========== 6. 创建成就记录数据库 ==========
    console.log('\n🌟 正在创建【成就记录】数据库...');
    const achievementsDB = await notion.databases.create({
      parent: { type: 'page_id', page_id: mainPage.id },
      icon: { emoji: '🏆' },
      title: [{ text: { content: '🌟 成就与荣誉' } }],
      properties: {
        '成就': { title: {} },
        '类型': {
          select: {
            options: [
              { name: '🏆 获奖', color: 'yellow' },
              { name: '📄 论文发表', color: 'blue' },
              { name: '🎤 会议演讲', color: 'purple' },
              { name: '💰 获得资助', color: 'green' },
              { name: '🎓 学术认证', color: 'orange' },
              { name: '🌟 个人里程碑', color: 'pink' }
            ]
          }
        },
        '日期': { date: {} },
        '重要程度': {
          select: {
            options: [
              { name: '⭐⭐⭐', color: 'red' },
              { name: '⭐⭐', color: 'yellow' },
              { name: '⭐', color: 'gray' }
            ]
          }
        },
        '详情': { rich_text: {} },
        '证明材料': { url: {} }
      }
    });
    console.log('✅ 成就记录数据库创建成功');
    await delay(350);

    // ========== 7. 创建财务记录数据库 ==========
    console.log('\n💰 正在创建【财务记录】数据库...');
    const financeDB = await notion.databases.create({
      parent: { type: 'page_id', page_id: mainPage.id },
      icon: { emoji: '💰' },
      title: [{ text: { content: '💰 财务管理' } }],
      properties: {
        '项目': { title: {} },
        '类型': {
          select: {
            options: [
              { name: '💵 收入', color: 'green' },
              { name: '💸 支出', color: 'red' }
            ]
          }
        },
        '分类': {
          select: {
            options: [
              { name: '🎓 奖学金', color: 'blue' },
              { name: '💼 助教收入', color: 'purple' },
              { name: '📚 书籍资料', color: 'orange' },
              { name: '🍔 生活费用', color: 'yellow' },
              { name: '✈️ 会议差旅', color: 'pink' },
              { name: '💻 设备软件', color: 'green' },
              { name: '🏠 房租水电', color: 'gray' }
            ]
          }
        },
        '金额': { number: { format: 'dollar' } },
        '日期': { date: {} },
        '备注': { rich_text: {} }
      }
    });
    console.log('✅ 财务记录数据库创建成功');
    await delay(350);

    // ========== 8. 创建健康生活数据库 ==========
    console.log('\n🏃 正在创建【健康生活】数据库...');
    const healthDB = await notion.databases.create({
      parent: { type: 'page_id', page_id: mainPage.id },
      icon: { emoji: '🏃' },
      title: [{ text: { content: '🏃 健康与生活' } }],
      properties: {
        '日期': {
          title: {},
          date: {}
        },
        '运动': {
          multi_select: {
            options: [
              { name: '🏃 跑步', color: 'blue' },
              { name: '🏋️ 健身', color: 'purple' },
              { name: '🧘 瑜伽', color: 'green' },
              { name: '🚴 骑行', color: 'orange' },
              { name: '🏊 游泳', color: 'pink' }
            ]
          }
        },
        '运动时长(分钟)': { number: { format: 'number' } },
        '睡眠时长(小时)': { number: { format: 'number' } },
        '心情': {
          select: {
            options: [
              { name: '😄 很好', color: 'green' },
              { name: '🙂 不错', color: 'blue' },
              { name: '😐 一般', color: 'yellow' },
              { name: '😔 不太好', color: 'orange' },
              { name: '😢 糟糕', color: 'red' }
            ]
          }
        },
        '体重(kg)': { number: { format: 'number' } },
        '备注': { rich_text: {} }
      }
    });
    console.log('✅ 健康生活数据库创建成功');
    await delay(350);

    // ========== 9. 创建灵感笔记数据库 ==========
    console.log('\n💡 正在创建【灵感笔记】数据库...');
    const ideasDB = await notion.databases.create({
      parent: { type: 'page_id', page_id: mainPage.id },
      icon: { emoji: '💡' },
      title: [{ text: { content: '💡 灵感与想法' } }],
      properties: {
        '标题': { title: {} },
        '类型': {
          select: {
            options: [
              { name: '🔬 研究想法', color: 'blue' },
              { name: '💭 随机想法', color: 'purple' },
              { name: '📝 写作灵感', color: 'green' },
              { name: '🎨 创意项目', color: 'pink' },
              { name: '🛠️ 工具优化', color: 'orange' }
            ]
          }
        },
        '创建日期': { date: {} },
        '标签': {
          multi_select: {
            options: [
              { name: 'AI', color: 'blue' },
              { name: 'Research', color: 'purple' },
              { name: 'Tool', color: 'green' },
              { name: 'Writing', color: 'yellow' },
              { name: 'Random', color: 'gray' }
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
        '状态': {
          select: {
            options: [
              { name: '💡 新想法', color: 'yellow' },
              { name: '🔄 探索中', color: 'blue' },
              { name: '✅ 已实现', color: 'green' },
              { name: '❌ 放弃', color: 'red' }
            ]
          }
        }
      }
    });
    console.log('✅ 灵感笔记数据库创建成功');
    await delay(350);

    // ========== 10. 创建人际关系数据库 ==========
    console.log('\n🤝 正在创建【人际网络】数据库...');
    const networkDB = await notion.databases.create({
      parent: { type: 'page_id', page_id: mainPage.id },
      icon: { emoji: '🤝' },
      title: [{ text: { content: '🤝 学术人际网络' } }],
      properties: {
        '姓名': { title: {} },
        '关系': {
          select: {
            options: [
              { name: '👨‍🏫 导师', color: 'purple' },
              { name: '👥 同学', color: 'blue' },
              { name: '🤝 合作者', color: 'green' },
              { name: '🎓 学者', color: 'yellow' },
              { name: '💼 业界联系', color: 'orange' }
            ]
          }
        },
        '机构': { rich_text: {} },
        '研究方向': { multi_select: { options: [] } },
        '联系方式': { email: {} },
        '网站': { url: {} },
        '认识时间': { date: {} },
        '最后联系': { date: {} },
        '备注': { rich_text: {} }
      }
    });
    console.log('✅ 人际网络数据库创建成功');
    await delay(350);

    // ========== 11. 创建每日日记数据库 ==========
    console.log('\n📔 正在创建【每日日记】数据库...');
    const diaryDB = await notion.databases.create({
      parent: { type: 'page_id', page_id: mainPage.id },
      icon: { emoji: '📔' },
      title: [{ text: { content: '📔 每日记录' } }],
      properties: {
        '日期': {
          title: {},
          date: {}
        },
        '心情指数': {
          select: {
            options: [
              { name: '😄 10分', color: 'green' },
              { name: '🙂 8分', color: 'blue' },
              { name: '😐 6分', color: 'yellow' },
              { name: '😕 4分', color: 'orange' },
              { name: '😢 2分', color: 'red' }
            ]
          }
        },
        '效率指数': {
          select: {
            options: [
              { name: '🔥 极高', color: 'red' },
              { name: '⭐ 高', color: 'yellow' },
              { name: '✅ 中等', color: 'blue' },
              { name: '😴 较低', color: 'gray' }
            ]
          }
        },
        '今日成就': { rich_text: {} },
        '明日计划': { rich_text: {} },
        '感悟': { rich_text: {} }
      }
    });
    console.log('✅ 每日日记数据库创建成功');
    await delay(350);

    // ========== 12. 添加年度总结子页面 ==========
    console.log('\n📅 正在创建年度总结页面...');

    const years = [2026, 2027, 2028, 2029, 2030];
    const yearPages = [];

    for (const year of years) {
      const yearPage = await notion.pages.create({
        parent: { type: 'page_id', page_id: mainPage.id },
        icon: { emoji: '📅' },
        properties: {
          title: {
            title: [{ text: { content: `${year}年度总结` } }]
          }
        },
        children: [
          {
            object: 'block',
            type: 'heading_1',
            heading_1: {
              rich_text: [{ text: { content: `${year} 年度回顾` } }],
              color: 'blue_background'
            }
          },
          {
            object: 'block',
            type: 'table_of_contents',
            table_of_contents: { color: 'default' }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: { rich_text: [{ text: { content: '📚 学术成果' } }] }
          },
          {
            object: 'block',
            type: 'paragraph',
            paragraph: { rich_text: [{ text: { content: '' } }] }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: { rich_text: [{ text: { content: '🎯 目标达成' } }] }
          },
          {
            object: 'block',
            type: 'paragraph',
            paragraph: { rich_text: [{ text: { content: '' } }] }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: { rich_text: [{ text: { content: '🌟 重要时刻' } }] }
          },
          {
            object: 'block',
            type: 'paragraph',
            paragraph: { rich_text: [{ text: { content: '' } }] }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: { rich_text: [{ text: { content: '💭 反思与展望' } }] }
          },
          {
            object: 'block',
            type: 'paragraph',
            paragraph: { rich_text: [{ text: { content: '' } }] }
          }
        ]
      });
      yearPages.push(yearPage);
      console.log(`✅ ${year}年度总结页面创建成功`);
      await delay(350);
    }

    // ========== 13. 创建资源中心页面 ==========
    console.log('\n📚 正在创建资源中心页面...');
    const resourcePage = await notion.pages.create({
      parent: { type: 'page_id', page_id: mainPage.id },
      icon: { emoji: '📚' },
      properties: {
        title: {
          title: [{ text: { content: '📚 学术资源中心' } }]
        }
      },
      children: [
        {
          object: 'block',
          type: 'heading_1',
          heading_1: {
            rich_text: [{ text: { content: '学术资源导航' } }],
            color: 'purple_background'
          }
        },
        {
          object: 'block',
          type: 'heading_2',
          heading_2: {
            rich_text: [{ text: { content: '📖 学术数据库' } }]
          }
        },
        {
          object: 'block',
          type: 'bulleted_list_item',
          bulleted_list_item: {
            rich_text: [{
              text: { content: 'Google Scholar' },
              annotations: { bold: true }
            }]
          }
        },
        {
          object: 'block',
          type: 'bulleted_list_item',
          bulleted_list_item: {
            rich_text: [{
              text: { content: 'arXiv.org - 预印本论文库' }
            }]
          }
        },
        {
          object: 'block',
          type: 'bulleted_list_item',
          bulleted_list_item: {
            rich_text: [{
              text: { content: 'IEEE Xplore' }
            }]
          }
        },
        {
          object: 'block',
          type: 'heading_2',
          heading_2: {
            rich_text: [{ text: { content: '💻 编程资源' } }]
          }
        },
        {
          object: 'block',
          type: 'bulleted_list_item',
          bulleted_list_item: {
            rich_text: [{
              text: { content: 'GitHub - 代码托管' }
            }]
          }
        },
        {
          object: 'block',
          type: 'bulleted_list_item',
          bulleted_list_item: {
            rich_text: [{
              text: { content: 'Stack Overflow - 编程问答' }
            }]
          }
        },
        {
          object: 'block',
          type: 'heading_2',
          heading_2: {
            rich_text: [{ text: { content: '🎓 在线课程' } }]
          }
        },
        {
          object: 'block',
          type: 'bulleted_list_item',
          bulleted_list_item: {
            rich_text: [{
              text: { content: 'Coursera' }
            }]
          }
        },
        {
          object: 'block',
          type: 'bulleted_list_item',
          bulleted_list_item: {
            rich_text: [{
              text: { content: 'edX' }
            }]
          }
        },
        {
          object: 'block',
          type: 'heading_2',
          heading_2: {
            rich_text: [{ text: { content: '🛠️ 实用工具' } }]
          }
        },
        {
          object: 'block',
          type: 'bulleted_list_item',
          bulleted_list_item: {
            rich_text: [{
              text: { content: 'Overleaf - LaTeX在线编辑器' }
            }]
          }
        },
        {
          object: 'block',
          type: 'bulleted_list_item',
          bulleted_list_item: {
            rich_text: [{
              text: { content: 'Zotero - 文献管理' }
            }]
          }
        }
      ]
    });
    console.log('✅ 资源中心页面创建成功');
    await delay(350);

    // ========== 14. 向主页面添加导航和链接 ==========
    console.log('\n🔗 正在添加导航链接到主页面...');
    await notion.blocks.children.append({
      block_id: mainPage.id,
      children: [
        {
          object: 'block',
          type: 'divider',
          divider: {}
        },
        {
          object: 'block',
          type: 'heading_1',
          heading_1: {
            rich_text: [{ text: { content: '📊 核心系统' } }],
            color: 'blue_background'
          }
        },
        {
          object: 'block',
          type: 'paragraph',
          paragraph: {
            rich_text: [{
              text: { content: '以下是你博士生涯的所有核心管理系统，点击数据库图标可以快速访问 ⬆️' }
            }]
          }
        },
        {
          object: 'block',
          type: 'divider',
          divider: {}
        },
        {
          object: 'block',
          type: 'heading_1',
          heading_1: {
            rich_text: [{ text: { content: '📅 年度总结' } }],
            color: 'green_background'
          }
        },
        {
          object: 'block',
          type: 'paragraph',
          paragraph: {
            rich_text: [{ text: { content: '点击下方年份查看详细总结' } }]
          }
        },
        {
          object: 'block',
          type: 'divider',
          divider: {}
        },
        {
          object: 'block',
          type: 'callout',
          callout: {
            rich_text: [{
              text: { content: '💡 提示：所有数据库支持多种视图（表格、看板、日历、时间轴等），可以根据需要自定义！' }
            }],
            icon: { emoji: '💡' },
            color: 'yellow_background'
          }
        }
      ]
    });

    console.log('\n' + '='.repeat(60));
    console.log('🎉 博士生涯模板创建完成！');
    console.log('='.repeat(60));
    console.log('\n📍 主页面:', mainPage.url);
    console.log('\n📊 已创建的数据库:');
    console.log('  📚 学术研究追踪:', researchDB.url);
    console.log('  📖 课程与学习:', courseDB.url);
    console.log('  📅 日程与活动:', scheduleDB.url);
    console.log('  🎯 目标与里程碑:', goalsDB.url);
    console.log('  🌟 成就与荣誉:', achievementsDB.url);
    console.log('  💰 财务管理:', financeDB.url);
    console.log('  🏃 健康与生活:', healthDB.url);
    console.log('  💡 灵感与想法:', ideasDB.url);
    console.log('  🤝 学术人际网络:', networkDB.url);
    console.log('  📔 每日记录:', diaryDB.url);

    console.log('\n📄 年度总结页面:');
    yearPages.forEach((page, index) => {
      console.log(`  📅 ${years[index]}年度总结:`, page.url);
    });

    console.log('\n📚 资源中心:', resourcePage.url);

    console.log('\n💡 下一步建议:');
    console.log('  1. 在Notion中打开主页面，设置深色主题');
    console.log('  2. 自定义每个数据库的视图（看板、日历、时间轴等）');
    console.log('  3. 开始添加你的第一条记录！');
    console.log('  4. 使用批量操作工具添加示例数据');

    return {
      mainPage,
      databases: {
        research: researchDB,
        course: courseDB,
        schedule: scheduleDB,
        goals: goalsDB,
        achievements: achievementsDB,
        finance: financeDB,
        health: healthDB,
        ideas: ideasDB,
        network: networkDB,
        diary: diaryDB
      },
      yearPages,
      resourcePage
    };

  } catch (error) {
    console.error('\n❌ 创建失败:', error.message);
    console.error('错误详情:', error);
    throw error;
  }
}

// 延迟函数，避免触发速率限制
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// 主函数
if (require.main === module) {
  const parentPageId = process.argv[2];

  if (!parentPageId) {
    console.log('使用方法: node phd-life-template.js <父页面ID>');
    console.log('\n提示:');
    console.log('  1. 先运行 npm test 获取页面ID');
    console.log('  2. 然后运行此脚本创建完整模板');
    console.log('\n示例:');
    console.log('  node phd-life-template.js 2b9cd748-00b0-807a-9726-e6f2802e5c32');
    process.exit(1);
  }

  createPhDLifeTemplate(parentPageId)
    .then(() => {
      console.log('\n✅ 所有内容创建完成！享受你的博士之旅吧！🎓✨');
      process.exit(0);
    })
    .catch(error => {
      console.error('\n❌ 创建失败:', error.message);
      process.exit(1);
    });
}

module.exports = { createPhDLifeTemplate };
