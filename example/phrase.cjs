'use strict';

// 《一指言》V1.0 的一句话组合逻辑，摘自控件模块。
// 这里只处理图卡已选文字，省略界面、朗读和个人收藏。
const sentence = (p, l) => '我' + p + (l || '疼');

if (require.main === module) {
  const assert = require('node:assert/strict');
  const demo = [
    ['', '', '我疼'],
    ['肚子', '', '我肚子疼'],
    ['肚子', '有点疼', '我肚子有点疼'],
    ['', '有点疼', '我有点疼']
  ];
  for (const [part, level, expected] of demo) {
    const text = sentence(part, level);
    assert.equal(text, expected);
    console.log(text);
  }
}

module.exports = { sentence };
