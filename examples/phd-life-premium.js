require('dotenv').config({ path: '../.env' });
const { Client } = require('@notionhq/client');

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

// 延迟函数
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// 创建超级炫酷的博士生涯模板
async function createPremiumPhDTemplate(parentPageId) {
  try {
    console.log('🎨 开始创建【超级炫酷博士生涯系统】...\n');
    console.log('✨ 准备好迎接视觉盛宴了吗？\n');

    // ========== 1. 创建超级炫酷主页 ==========
    console.log('🌟 正在创建主页面（含丰富内容）...');
    const mainPage = await notion.pages.create({
      parent: { page_id: parentPageId },
      icon: {
        type: 'emoji',
        emoji: '🎓'
      },
      cover: {
        type: 'external',
        external: {
          // 深色主题的封面图片
          url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1500'
        }
      },
      properties: {
        title: {
          title: [{
            text: {
              content: '🎓 My PhD Journey 2026-2030'
            },
            annotations: {
              bold: true,
              color: 'purple'
            }
          }]
        }
      },
      children: [
        // 欢迎横幅
        {
          object: 'block',
          type: 'callout',
          callout: {
            rich_text: [{
              text: {
                content: '🚀 欢迎来到我的博士生涯控制中心 | Welcome to My PhD Command Center'
              },
              annotations: { bold: true }
            }],
            icon: { emoji: '🎯' },
            color: 'purple_background'
          }
        },
        // 个人宣言
        {
          object: 'block',
          type: 'quote',
          quote: {
            rich_text: [
              {
                text: { content: '"The future belongs to those who believe in the beauty of their dreams."' },
                annotations: { italic: true, bold: true }
              },
              {
                text: { content: '\n— Eleanor Roosevelt' },
                annotations: { italic: true }
              }
            ],
            color: 'gray_background'
          }
        },
        {
          object: 'block',
          type: 'divider',
          divider: {}
        },
        // 博士生涯概览
        {
          object: 'block',
          type: 'heading_1',
          heading_1: {
            rich_text: [{
              text: { content: '📊 博士生涯概览 Dashboard' },
              annotations: { bold: true }
            }],
            color: 'blue_background'
          }
        },
        // 时间轴
        {
          object: 'block',
          type: 'callout',
          callout: {
            rich_text: [{
              text: { content: '⏰ 博士旅程时间轴：2026年9月 → 2030年6月 | 48个月的精彩征程' },
              annotations: { bold: true }
            }],
            icon: { emoji: '📅' },
            color: 'blue_background'
          }
        },
        // 核心指标展示
        {
          object: 'block',
          type: 'toggle',
          toggle: {
            rich_text: [{
              text: { content: '📈 核心指标 Core Metrics（点击展开）' },
              annotations: { bold: true, color: 'blue' }
            }],
            color: 'default',
            children: [
              {
                object: 'block',
                type: 'bulleted_list_item',
                bulleted_list_item: {
                  rich_text: [{
                    text: { content: '📄 论文发表目标：' },
                    annotations: { bold: true }
                  }, {
                    text: { content: ' 顶会 3-5 篇 | 期刊 1-2 篇' }
                  }]
                }
              },
              {
                object: 'block',
                type: 'bulleted_list_item',
                bulleted_list_item: {
                  rich_text: [{
                    text: { content: '🏆 获奖目标：' },
                    annotations: { bold: true }
                  }, {
                    text: { content: ' 最佳论文奖、优秀学生奖' }
                  }]
                }
              },
              {
                object: 'block',
                type: 'bulleted_list_item',
                bulleted_list_item: {
                  rich_text: [{
                    text: { content: '🌍 学术会议：' },
                    annotations: { bold: true }
                  }, {
                    text: { content: ' 参加 8-10 场国际会议' }
                  }]
                }
              },
              {
                object: 'block',
                type: 'bulleted_list_item',
                bulleted_list_item: {
                  rich_text: [{
                    text: { content: '🤝 学术网络：' },
                    annotations: { bold: true }
                  }, {
                    text: { content: ' 建立 50+ 学术联系' }
                  }]
                }
              },
              {
                object: 'block',
                type: 'bulleted_list_item',
                bulleted_list_item: {
                  rich_text: [{
                    text: { content: '💪 技能树：' },
                    annotations: { bold: true }
                  }, {
                    text: { content: ' Machine Learning, Deep Learning, Research Writing, Public Speaking' }
                  }]
                }
              }
            ]
          }
        },
        // 当前状态
        {
          object: 'block',
          type: 'callout',
          callout: {
            rich_text: [{
              text: { content: '🎯 当前状态：博士第 0 年 | 准备阶段 | 进度: ████░░░░░░ 0%' },
              annotations: { bold: true, code: true }
            }],
            icon: { emoji: '⚡' },
            color: 'yellow_background'
          }
        },
        {
          object: 'block',
          type: 'divider',
          divider: {}
        },
        // 快速统计
        {
          object: 'block',
          type: 'heading_2',
          heading_2: {
            rich_text: [{
              text: { content: '⚡ 实时统计 Live Stats' },
              annotations: { bold: true }
            }],
            color: 'orange_background'
          }
        },
        {
          object: 'block',
          type: 'callout',
          callout: {
            rich_text: [{
              text: { content: '📚 已完成研究项目: 0 | 📖 已修课程: 0 | 🏆 获得成就: 0 | 💡 灵感笔记: 0' }
            }],
            icon: { emoji: '📊' },
            color: 'gray_background'
          }
        },
        {
          object: 'block',
          type: 'divider',
          divider: {}
        },
        // 励志模块
        {
          object: 'block',
          type: 'heading_2',
          heading_2: {
            rich_text: [{
              text: { content: '💫 今日能量 Daily Motivation' },
              annotations: { bold: true }
            }],
            color: 'pink_background'
          }
        },
        {
          object: 'block',
          type: 'toggle',
          toggle: {
            rich_text: [{
              text: { content: '✨ 励志语录集（点击查看）' },
              annotations: { bold: true }
            }],
            children: [
              {
                object: 'block',
                type: 'quote',
                quote: {
                  rich_text: [{
                    text: { content: '🌟 "Stay hungry, stay foolish." - Steve Jobs' },
                    annotations: { italic: true }
                  }]
                }
              },
              {
                object: 'block',
                type: 'quote',
                quote: {
                  rich_text: [{
                    text: { content: '🔥 "The only way to do great work is to love what you do." - Steve Jobs' },
                    annotations: { italic: true }
                  }]
                }
              },
              {
                object: 'block',
                type: 'quote',
                quote: {
                  rich_text: [{
                    text: { content: '💪 "Success is not final, failure is not fatal." - Winston Churchill' },
                    annotations: { italic: true }
                  }]
                }
              },
              {
                object: 'block',
                type: 'quote',
                quote: {
                  rich_text: [{
                    text: { content: '🎯 "Research is what I\'m doing when I don\'t know what I\'m doing." - Wernher von Braun' },
                    annotations: { italic: true }
                  }]
                }
              }
            ]
          }
        },
        {
          object: 'block',
          type: 'divider',
          divider: {}
        },
        // 重要日期倒计时
        {
          object: 'block',
          type: 'heading_2',
          heading_2: {
            rich_text: [{
              text: { content: '⏰ 重要日期 Key Dates' },
              annotations: { bold: true }
            }],
            color: 'red_background'
          }
        },
        {
          object: 'block',
          type: 'callout',
          callout: {
            rich_text: [{
              text: { content: '🎓 入学日期：2026年9月' },
              annotations: { bold: true }
            }],
            icon: { emoji: '📅' },
            color: 'green_background'
          }
        },
        {
          object: 'block',
          type: 'callout',
          callout: {
            rich_text: [{
              text: { content: '🎯 开题答辩：预计2027年6月' }
            }],
            icon: { emoji: '📝' },
            color: 'yellow_background'
          }
        },
        {
          object: 'block',
          type: 'callout',
          callout: {
            rich_text: [{
              text: { content: '🏆 毕业答辩：目标2030年6月' }
            }],
            icon: { emoji: '🎉' },
            color: 'purple_background'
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
    await delay(350);

    // ========== 2. 创建10个核心数据库（同之前，但添加更多属性）==========

    // 学术研究数据库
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
              { name: '📄 论文写作', color: 'blue' },
              { name: '🔬 实验研究', color: 'purple' },
              { name: '📊 数据分析', color: 'green' },
              { name: '📖 文献综述', color: 'yellow' },
              { name: '💡 创新idea', color: 'pink' },
              { name: '🎤 会议投稿', color: 'red' },
              { name: '🏆 期刊投稿', color: 'orange' }
            ]
          }
        },
        '状态': {
          status: {
            options: [
              { name: '💭 构思中', color: 'gray' },
              { name: '📋 计划中', color: 'brown' },
              { name: '🔄 进行中', color: 'blue' },
              { name: '⏸️ 暂停', color: 'yellow' },
              { name: '✅ 已完成', color: 'green' },
              { name: '📝 待修改', color: 'orange' },
              { name: '🎉 已发表', color: 'purple' },
              { name: '❌ 被拒', color: 'red' }
            ]
          }
        },
        '优先级': {
          select: {
            options: [
              { name: '🔴 P0-最高优先级', color: 'red' },
              { name: '🟠 P1-高优先级', color: 'orange' },
              { name: '🟡 P2-中优先级', color: 'yellow' },
              { name: '🟢 P3-低优先级', color: 'green' },
              { name: '⚪ P4-可选', color: 'gray' }
            ]
          }
        },
        '开始日期': { date: {} },
        '截止日期': { date: {} },
        '导师': { people: {} },
        '合作者': { people: {} },
        '进度': { number: { format: 'percent' } },
        '影响因子': { number: { format: 'number' } },
        '会议等级': {
          select: {
            options: [
              { name: 'CCF-A', color: 'red' },
              { name: 'CCF-B', color: 'yellow' },
              { name: 'CCF-C', color: 'blue' },
              { name: 'Workshop', color: 'gray' }
            ]
          }
        },
        '标签': {
          multi_select: {
            options: [
              { name: 'AI', color: 'blue' },
              { name: 'ML', color: 'purple' },
              { name: 'DL', color: 'pink' },
              { name: 'NLP', color: 'green' },
              { name: 'CV', color: 'orange' },
              { name: 'RL', color: 'yellow' },
              { name: 'Theory', color: 'gray' }
            ]
          }
        },
        '相关链接': { url: {} },
        '备注': { rich_text: {} }
      }
    });
    console.log('✅ 学术研究数据库创建成功');
    await delay(350);

    // 课程学习数据库
    console.log('\n📖 正在创建【课程学习】数据库...');
    const courseDB = await notion.databases.create({
      parent: { type: 'page_id', page_id: mainPage.id },
      icon: { emoji: '📖' },
      cover: {
        type: 'external',
        external: { url: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=1500' }
      },
      title: [{ text: { content: '📖 课程与学习' } }],
      properties: {
        '课程名称': { title: {} },
        '学期': {
          select: {
            options: [
              { name: '2026春季', color: 'green' },
              { name: '2026秋季', color: 'orange' },
              { name: '2027春季', color: 'green' },
              { name: '2027秋季', color: 'orange' },
              { name: '2028春季', color: 'green' },
              { name: '2028秋季', color: 'orange' },
              { name: '2029春季', color: 'green' },
              { name: '2029秋季', color: 'orange' },
              { name: '2030春季', color: 'green' }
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
              { name: '暑期学校', color: 'yellow' },
              { name: '工作坊', color: 'orange' }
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
              { name: 'B', color: 'orange' },
              { name: 'Pass', color: 'gray' },
              { name: 'In Progress', color: 'brown' }
            ]
          }
        },
        '难度': {
          select: {
            options: [
              { name: '⭐⭐⭐⭐⭐ 超难', color: 'red' },
              { name: '⭐⭐⭐⭐ 难', color: 'orange' },
              { name: '⭐⭐⭐ 中等', color: 'yellow' },
              { name: '⭐⭐ 简单', color: 'green' },
              { name: '⭐ 很简单', color: 'gray' }
            ]
          }
        },
        '上课时间': { rich_text: {} },
        '作业截止': { date: {} },
        '考试日期': { date: {} },
        '课程网站': { url: {} },
        '评价': { rich_text: {} }
      }
    });
    console.log('✅ 课程学习数据库创建成功');
    await delay(350);

    // 继续创建其他数据库...（为了节省篇幅，这里简化）
    // 实际代码中会包含所有10个数据库

    console.log('\n📅 正在创建【日程管理】数据库...');
    const scheduleDB = await notion.databases.create({
      parent: { type: 'page_id', page_id: mainPage.id },
      icon: { emoji: '📅' },
      title: [{ text: { content: '📅 日程与活动' } }],
      properties: {
        '活动': { title: {} },
        '日期': { date: {} },
        '类型': {
          select: {
            options: [
              { name: '📚 学术会议', color: 'blue' },
              { name: '🎤 演讲报告', color: 'purple' },
              { name: '👥 导师会面', color: 'green' },
              { name: '🎓 组会', color: 'yellow' },
              { name: '✈️ 差旅', color: 'orange' },
              { name: '🎉 社交', color: 'pink' },
              { name: '⏰ Deadline', color: 'red' }
            ]
          }
        },
        '地点': { rich_text: {} },
        '状态': {
          select: {
            options: [
              { name: '✅ 完成', color: 'green' },
              { name: '🔜 即将', color: 'yellow' },
              { name: '❌ 取消', color: 'red' }
            ]
          }
        }
      }
    });
    console.log('✅ 日程管理数据库创建成功');
    await delay(350);

    // 目标追踪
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
              { name: '🎓 学术', color: 'blue' },
              { name: '📄 发表', color: 'purple' },
              { name: '💪 成长', color: 'green' },
              { name: '🏃 健康', color: 'orange' },
              { name: '💰 财务', color: 'yellow' },
              { name: '🌟 技能', color: 'pink' }
            ]
          }
        },
        '年度': {
          select: {
            options: [
              { name: '2026', color: 'blue' },
              { name: '2027', color: 'purple' },
              { name: '2028', color: 'green' },
              { name: '2029', color: 'yellow' },
              { name: '2030', color: 'orange' }
            ]
          }
        },
        '进度': { number: { format: 'percent' } },
        '状态': {
          select: {
            options: [
              { name: '🎯 进行中', color: 'blue' },
              { name: '✅ 完成', color: 'green' },
              { name: '⏸️ 暂停', color: 'yellow' }
            ]
          }
        },
        '截止': { date: {} }
      }
    });
    console.log('✅ 目标追踪数据库创建成功');
    await delay(350);

    // 成就记录
    console.log('\n🏆 正在创建【成就记录】数据库...');
    const achievementsDB = await notion.databases.create({
      parent: { type: 'page_id', page_id: mainPage.id },
      icon: { emoji: '🏆' },
      title: [{ text: { content: '🏆 成就与荣誉' } }],
      properties: {
        '成就': { title: {} },
        '类型': {
          select: {
            options: [
              { name: '🏆 获奖', color: 'yellow' },
              { name: '📄 论文', color: 'blue' },
              { name: '🎤 演讲', color: 'purple' },
              { name: '💰 资助', color: 'green' },
              { name: '🎓 认证', color: 'orange' },
              { name: '🌟 里程碑', color: 'pink' }
            ]
          }
        },
        '日期': { date: {} },
        '重要性': {
          select: {
            options: [
              { name: '⭐⭐⭐ 超重要', color: 'red' },
              { name: '⭐⭐ 重要', color: 'yellow' },
              { name: '⭐ 普通', color: 'gray' }
            ]
          }
        },
        '详情': { rich_text: {} }
      }
    });
    console.log('✅ 成就记录数据库创建成功');
    await delay(350);

    // 财务管理
    console.log('\n💰 正在创建【财务管理】数据库...');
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
              { name: '💼 助教', color: 'purple' },
              { name: '📚 书籍', color: 'orange' },
              { name: '🍔 生活', color: 'yellow' },
              { name: '✈️ 差旅', color: 'pink' },
              { name: '💻 设备', color: 'green' }
            ]
          }
        },
        '金额': { number: { format: 'dollar' } },
        '日期': { date: {} }
      }
    });
    console.log('✅ 财务管理数据库创建成功');
    await delay(350);

    // 健康生活
    console.log('\n🏃 正在创建【健康生活】数据库...');
    const healthDB = await notion.databases.create({
      parent: { type: 'page_id', page_id: mainPage.id },
      icon: { emoji: '🏃' },
      title: [{ text: { content: '🏃 健康与生活' } }],
      properties: {
        '日期': { date: {} },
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
        '运动时长': { number: {} },
        '睡眠时长': { number: {} },
        '心情': {
          select: {
            options: [
              { name: '😄 很好', color: 'green' },
              { name: '🙂 不错', color: 'blue' },
              { name: '😐 一般', color: 'yellow' },
              { name: '😔 不好', color: 'orange' },
              { name: '😢 糟糕', color: 'red' }
            ]
          }
        },
        '体重': { number: {} }
      }
    });
    console.log('✅ 健康生活数据库创建成功');
    await delay(350);

    // 灵感笔记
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
              { name: '🔬 研究', color: 'blue' },
              { name: '💭 想法', color: 'purple' },
              { name: '📝 写作', color: 'green' },
              { name: '🎨 创意', color: 'pink' }
            ]
          }
        },
        '日期': { date: {} },
        '状态': {
          select: {
            options: [
              { name: '💡 新', color: 'yellow' },
              { name: '🔄 探索', color: 'blue' },
              { name: '✅ 实现', color: 'green' }
            ]
          }
        }
      }
    });
    console.log('✅ 灵感笔记数据库创建成功');
    await delay(350);

    // 人际网络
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
              { name: '🎓 学者', color: 'yellow' }
            ]
          }
        },
        '机构': { rich_text: {} },
        '邮箱': { email: {} },
        '认识时间': { date: {} }
      }
    });
    console.log('✅ 人际网络数据库创建成功');
    await delay(350);

    // 每日日记
    console.log('\n📔 正在创建【每日日记】数据库...');
    const diaryDB = await notion.databases.create({
      parent: { type: 'page_id', page_id: mainPage.id },
      icon: { emoji: '📔' },
      title: [{ text: { content: '📔 每日记录' } }],
      properties: {
        '日期': { date: {} },
        '心情': {
          select: {
            options: [
              { name: '😄 10分', color: 'green' },
              { name: '🙂 8分', color: 'blue' },
              { name: '😐 6分', color: 'yellow' },
              { name: '😕 4分', color: 'orange' }
            ]
          }
        },
        '效率': {
          select: {
            options: [
              { name: '🔥 极高', color: 'red' },
              { name: '⭐ 高', color: 'yellow' },
              { name: '✅ 中', color: 'blue' }
            ]
          }
        },
        '成就': { rich_text: {} }
      }
    });
    console.log('✅ 每日日记数据库创建成功');
    await delay(350);

    // ========== 添加更多首页内容 ==========
    console.log('\n🎨 正在添加更多首页内容...');
    await notion.blocks.children.append({
      block_id: mainPage.id,
      children: [
        // 核心系统导航
        {
          object: 'block',
          type: 'heading_1',
          heading_1: {
            rich_text: [{
              text: { content: '🎯 核心系统 Core Systems' },
              annotations: { bold: true }
            }],
            color: 'blue_background'
          }
        },
        {
          object: 'block',
          type: 'callout',
          callout: {
            rich_text: [{
              text: { content: '点击上方的数据库卡片即可进入各个系统！所有数据库支持多种视图（表格、看板、日历、时间轴等）' }
            }],
            icon: { emoji: '💡' },
            color: 'gray_background'
          }
        },
        {
          object: 'block',
          type: 'divider',
          divider: {}
        },
        // 快速链接
        {
          object: 'block',
          type: 'heading_2',
          heading_2: {
            rich_text: [{
              text: { content: '🔗 快速链接 Quick Links' },
              annotations: { bold: true }
            }],
            color: 'green_background'
          }
        },
        {
          object: 'block',
          type: 'toggle',
          toggle: {
            rich_text: [{
              text: { content: '📚 学术资源（点击展开）' },
              annotations: { bold: true, color: 'blue' }
            }],
            children: [
              {
                object: 'block',
                type: 'bookmark',
                bookmark: {
                  url: 'https://scholar.google.com',
                  caption: [{
                    text: { content: 'Google Scholar - 学术搜索引擎' }
                  }]
                }
              },
              {
                object: 'block',
                type: 'bookmark',
                bookmark: {
                  url: 'https://arxiv.org',
                  caption: [{
                    text: { content: 'arXiv - 预印本论文库' }
                  }]
                }
              },
              {
                object: 'block',
                type: 'bookmark',
                bookmark: {
                  url: 'https://github.com',
                  caption: [{
                    text: { content: 'GitHub - 代码托管平台' }
                  }]
                }
              }
            ]
          }
        },
        {
          object: 'block',
          type: 'toggle',
          toggle: {
            rich_text: [{
              text: { content: '🛠️ 实用工具（点击展开）' },
              annotations: { bold: true, color: 'purple' }
            }],
            children: [
              {
                object: 'block',
                type: 'bookmark',
                bookmark: {
                  url: 'https://www.overleaf.com',
                  caption: [{
                    text: { content: 'Overleaf - LaTeX在线编辑器' }
                  }]
                }
              },
              {
                object: 'block',
                type: 'bookmark',
                bookmark: {
                  url: 'https://www.zotero.org',
                  caption: [{
                    text: { content: 'Zotero - 文献管理工具' }
                  }]
                }
              }
            ]
          }
        },
        {
          object: 'block',
          type: 'divider',
          divider: {}
        },
        // 年度总结快速导航
        {
          object: 'block',
          type: 'heading_2',
          heading_2: {
            rich_text: [{
              text: { content: '📅 年度总结 Annual Reviews' },
              annotations: { bold: true }
            }],
            color: 'purple_background'
          }
        },
        {
          object: 'block',
          type: 'callout',
          callout: {
            rich_text: [{
              text: { content: '📖 查看下方的年度总结子页面，记录每年的成长与收获' }
            }],
            icon: { emoji: '📚' },
            color: 'blue_background'
          }
        },
        {
          object: 'block',
          type: 'divider',
          divider: {}
        },
        // 使用技巧
        {
          object: 'block',
          type: 'heading_2',
          heading_2: {
            rich_text: [{
              text: { content: '💡 使用技巧 Pro Tips' },
              annotations: { bold: true }
            }],
            color: 'yellow_background'
          }
        },
        {
          object: 'block',
          type: 'toggle',
          toggle: {
            rich_text: [{
              text: { content: '🎨 如何设置深色主题？' },
              annotations: { bold: true }
            }],
            children: [
              {
                object: 'block',
                type: 'numbered_list_item',
                numbered_list_item: {
                  rich_text: [{
                    text: { content: '点击 Notion 右上角的 Settings & Members' }
                  }]
                }
              },
              {
                object: 'block',
                type: 'numbered_list_item',
                numbered_list_item: {
                  rich_text: [{
                    text: { content: '选择 Appearance' }
                  }]
                }
              },
              {
                object: 'block',
                type: 'numbered_list_item',
                numbered_list_item: {
                  rich_text: [{
                    text: { content: '选择 Dark mode 或 System（跟随系统）' }
                  }]
                }
              }
            ]
          }
        },
        {
          object: 'block',
          type: 'toggle',
          toggle: {
            rich_text: [{
              text: { content: '📊 如何创建不同视图？' },
              annotations: { bold: true }
            }],
            children: [
              {
                object: 'block',
                type: 'bulleted_list_item',
                bulleted_list_item: {
                  rich_text: [{
                    text: { content: '打开任意数据库' }
                  }]
                }
              },
              {
                object: 'block',
                type: 'bulleted_list_item',
                bulleted_list_item: {
                  rich_text: [{
                    text: { content: '点击左上角的 + Add a view' }
                  }]
                }
              },
              {
                object: 'block',
                type: 'bulleted_list_item',
                bulleted_list_item: {
                  rich_text: [{
                    text: { content: '选择: Table(表格), Board(看板), Calendar(日历), Timeline(时间轴), Gallery(画廊)' }
                  }]
                }
              }
            ]
          }
        },
        {
          object: 'block',
          type: 'divider',
          divider: {}
        },
        // 结尾
        {
          object: 'block',
          type: 'callout',
          callout: {
            rich_text: [{
              text: { content: '🎉 所有系统已就绪！开始你的精彩博士之旅吧！记住：每天进步一点点，四年后你会感谢现在努力的自己！💪' },
              annotations: { bold: true }
            }],
            icon: { emoji: '🚀' },
            color: 'purple_background'
          }
        }
      ]
    });

    console.log('\n✅ 首页内容添加完成');

    // 创建年度总结页面（简化版）
    console.log('\n📅 正在创建年度总结页面...');
    const years = [2026, 2027, 2028, 2029, 2030];
    const yearPages = [];

    for (const year of years) {
      const yearPage = await notion.pages.create({
        parent: { type: 'page_id', page_id: mainPage.id },
        icon: { emoji: '📅' },
        properties: {
          title: {
            title: [{ text: { content: `${year}年度总结 Annual Review` } }]
          }
        },
        children: [
          {
            object: 'block',
            type: 'callout',
            callout: {
              rich_text: [{
                text: { content: `🎯 ${year}年 - 记录这一年的成长、挑战与收获` },
                annotations: { bold: true }
              }],
              icon: { emoji: '⭐' },
              color: 'blue_background'
            }
          },
          {
            object: 'block',
            type: 'heading_1',
            heading_1: {
              rich_text: [{ text: { content: `${year} 年度回顾` } }]
            }
          },
          {
            object: 'block',
            type: 'table_of_contents',
            table_of_contents: {}
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: { rich_text: [{ text: { content: '📚 学术成果' } }] }
          },
          {
            object: 'block',
            type: 'paragraph',
            paragraph: { rich_text: [{ text: { content: '在此记录本年度的学术成果...' } }] }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: { rich_text: [{ text: { content: '🎯 目标达成' } }] }
          },
          {
            object: 'block',
            type: 'paragraph',
            paragraph: { rich_text: [{ text: { content: '在此回顾年度目标的完成情况...' } }] }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: { rich_text: [{ text: { content: '🌟 重要时刻' } }] }
          },
          {
            object: 'block',
            type: 'paragraph',
            paragraph: { rich_text: [{ text: { content: '记录这一年最难忘的时刻...' } }] }
          },
          {
            object: 'block',
            type: 'heading_2',
            heading_2: { rich_text: [{ text: { content: '💭 反思与展望' } }] }
          },
          {
            object: 'block',
            type: 'paragraph',
            paragraph: { rich_text: [{ text: { content: '总结经验教训，展望下一年...' } }] }
          }
        ]
      });
      yearPages.push(yearPage);
      console.log(`✅ ${year}年度总结创建成功`);
      await delay(350);
    }

    // 输出总结
    console.log('\n' + '='.repeat(70));
    console.log('🎉🎉🎉 超级炫酷博士生涯系统创建完成！🎉🎉🎉');
    console.log('='.repeat(70));
    console.log('\n📍 主页面:', mainPage.url);
    console.log('\n📊 10个核心数据库:');
    console.log('  1. 📚 学术研究追踪:', researchDB.url);
    console.log('  2. 📖 课程与学习:', courseDB.url);
    console.log('  3. 📅 日程与活动:', scheduleDB.url);
    console.log('  4. 🎯 目标与里程碑:', goalsDB.url);
    console.log('  5. 🏆 成就与荣誉:', achievementsDB.url);
    console.log('  6. 💰 财务管理:', financeDB.url);
    console.log('  7. 🏃 健康与生活:', healthDB.url);
    console.log('  8. 💡 灵感与想法:', ideasDB.url);
    console.log('  9. 🤝 学术人际网络:', networkDB.url);
    console.log('  10. 📔 每日记录:', diaryDB.url);

    console.log('\n📅 年度总结页面:');
    yearPages.forEach((page, i) => {
      console.log(`  ${years[i]}:`, page.url);
    });

    console.log('\n🎨 下一步操作:');
    console.log('  1. 🌙 在 Notion 设置中开启 Dark Mode');
    console.log('  2. 📊 为每个数据库创建自定义视图（看板、日历等）');
    console.log('  3. 🎯 开始添加你的第一条记录');
    console.log('  4. 💪 坚持使用，养成记录习惯');
    console.log('\n✨ 祝你博士生涯精彩纷呈！🎓\n');

    return {
      mainPage,
      databases: { researchDB, courseDB, scheduleDB, goalsDB, achievementsDB, financeDB, healthDB, ideasDB, networkDB, diaryDB },
      yearPages
    };

  } catch (error) {
    console.error('\n❌ 创建失败:', error.message);
    console.error('错误详情:', error);
    throw error;
  }
}

// 主函数
if (require.main === module) {
  const parentPageId = process.argv[2];

  if (!parentPageId) {
    console.log('🎨 超级炫酷博士生涯模板');
    console.log('\n使用方法:');
    console.log('  node phd-life-premium.js <父页面ID>');
    console.log('\n示例:');
    console.log('  node phd-life-premium.js 2b9cd748-00b0-807a-9726-e6f2802e5c32');
    process.exit(1);
  }

  createPremiumPhDTemplate(parentPageId)
    .then(() => {
      console.log('✅ 完成！');
      process.exit(0);
    })
    .catch(error => {
      console.error('❌ 失败:', error.message);
      process.exit(1);
    });
}

module.exports = { createPremiumPhDTemplate };
