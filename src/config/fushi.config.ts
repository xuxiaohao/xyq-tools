/**
 * 符石配置
 */

export const FUSHI_CONFIG: Fushi.Config = {
  mapping: {
    // 红色
    ...{
      101: {
        name: '冰符石',
        color: 'red',
        level: 1,
        attrs: {
          tizhi: 1,
        },
      },
      102: {
        name: '土符石',
        color: 'red',
        level: 1,
        attrs: {
          naili: 1,
        },
      },
      103: {
        name: '雷符石',
        color: 'red',
        level: 1,
        attrs: {
          minjie: 1,
        },
      },
      104: {
        name: '电符石',
        color: 'red',
        level: 1,
        attrs: {
          magDef: 1,
        },
      },
      105: {
        name: '红云符石',
        color: 'red',
        level: 2,
        attrs: {
          hp: 10,
        },
      },
      106: {
        name: '碧玉符石',
        color: 'red',
        level: 2,
        attrs: {
          def: 3,
        },
      },
      107: {
        name: '太阳符石',
        color: 'red',
        level: 1,
        attrs: {
          hp: 15,
          dex: 1.5,
        },
      },
    },
    // 黄色
    ...{
      201: {
        name: '风符石',
        color: 'yellow',
        level: 1,
        attrs: {
          moli: 1,
        },
      },
      202: {
        name: '炎符石',
        color: 'yellow',
        level: 1,
        attrs: {
          liliang: 1,
        },
      },
      203: {
        name: '火符石',
        color: 'yellow',
        level: 2,
        attrs: {
          magDam: 1,
        },
      },
      204: {
        name: '少阳符石',
        color: 'yellow',
        level: 3,
        attrs: {
          hp: 15,
          dex: 1.5,
        },
      },
    },
    // 蓝色
    ...{
      301: {
        name: '金光符石',
        color: 'blue',
        level: 2,
        attrs: {
          att: 4,
        },
      },
      302: {
        name: '天神符石',
        color: 'blue',
        level: 2,
        attrs: {
          damage: 1.5,
        },
      },
      303: {
        name: '少阴符石',
        color: 'blue',
        level: 3,
        attrs: {
          hp: 15,
          dex: 1.5,
        },
      },
    },
    // 绿色
    ...{
      401: {
        name: '缥缈符石',
        color: 'green',
        level: 2,
        attrs: {
          liliang: 1.5,
        },
      },
      402: {
        name: '天仙符石',
        color: 'green',
        level: 2,
        attrs: {
          mp: 6,
        },
      },
      403: {
        name: '霞光符石',
        color: 'green',
        level: 2,
        attrs: {
          dex: 1.5,
        },
      },
      404: {
        name: '逍遥符石',
        color: 'green',
        level: 2,
        attrs: {
          avoid: 3,
        },
      },
      405: {
        name: '太阴符石',
        color: 'green',
        level: 3,
        attrs: {
          hp: 15,
          dex: 1.5,
        },
      },
    },
    // 白
    ...{
      501: {
        name: '醉魂符石',
        color: 'white',
        level: 3,
        attrs: {
          moli: 1,
          hp: 10,
        },
      },
      502: {
        name: '玄羽符石',
        color: 'white',
        level: 3,
        attrs: {
          moli: 1,
          att: 4,
        },
      },
      503: {
        name: '霸风符石',
        color: 'white',
        level: 3,
        attrs: {
          moli: 1,
          damage: 1.5,
        },
      },
      504: {
        name: '无相符石',
        color: 'white',
        level: 3,
        attrs: {
          moli: 1,
          def: 3,
        },
      },
      505: {
        name: '无极符石',
        color: 'white',
        level: 3,
        attrs: {
          moli: 1,
          dex: 1.5,
        },
      },
      506: {
        name: '紫晶符石',
        color: 'white',
        level: 3,
        attrs: {
          moli: 1,
          avoid: 3,
        },
      },
      507: {
        name: '圣火符石',
        color: 'white',
        level: 3,
        attrs: {
          moli: 1,
          gudingshanghai: 2,
        },
      },
      508: {
        name: '昔光符石',
        color: 'white',
        level: 3,
        attrs: {
          moli: 1,
          mp: 6,
        },
      },
      509: {
        name: '子蚀符石',
        color: 'white',
        level: 3,
        attrs: {
          moli: 1,
          magDef: 2,
        },
      },
      510: {
        name: '流风符石',
        color: 'white',
        level: 3,
        attrs: {
          moli: 1,
          magDam: 2,
        },
      },
      511: {
        name: '阳仪符石',
        color: 'white',
        level: 3,
        attrs: {
          hp: 15,
          dex: 1.5,
        },
      },
    },
    // 黑
    ...{
      601: {
        name: '地炎符石',
        color: 'black',
        level: 3,
        attrs: {
          liliang: 1,
          hp: 10,
        },
      },
      602: {
        name: '素影符石',
        color: 'black',
        level: 3,
        attrs: {
          liliang: 1,
          mp: 6,
        },
      },
      603: {
        name: '燕灵符石',
        color: 'black',
        level: 3,
        attrs: {
          liliang: 1,
          def: 3,
        },
      },
      604: {
        name: '降龙符石',
        color: 'black',
        level: 3,
        attrs: {
          liliang: 1,
          dex: 1.5,
        },
      },
      605: {
        name: '苍玉符石',
        color: 'black',
        level: 3,
        attrs: {
          liliang: 1,
          avoid: 3,
        },
      },
      606: {
        name: '流魂符石',
        color: 'black',
        level: 3,
        attrs: {
          liliang: 1,
          lingli: 1.5,
        },
      },
      607: {
        name: '九凤符石',
        color: 'black',
        level: 3,
        attrs: {
          liliang: 1,
          magDef: 2,
        },
      },
      608: {
        name: '墨陀符石',
        color: 'black',
        level: 3,
        attrs: {
          liliang: 1,
          magDam: 2,
        },
      },
      609: {
        name: '南夕符石',
        color: 'black',
        level: 3,
        attrs: {
          liliang: 1,
          gudingshanghai: 2,
        },
      },
      610: {
        name: '阴仪符石',
        color: 'black',
        level: 3,
        attrs: {
          dex: 1.5,
          hp: 15,
        },
      },
    },
    // 紫
    ...{
      701: {
        name: '引幽符石',
        color: 'purple',
        level: 3,
        attrs: {
          minjie: 1,
          hp: 10,
        },
      },
      702: {
        name: '波涛符石',
        color: 'purple',
        level: 3,
        attrs: {
          minjie: 1,
          mp: 6,
        },
      },
      703: {
        name: '铃星符石',
        color: 'purple',
        level: 3,
        attrs: {
          minjie: 1,
          att: 4,
        },
      },
      704: {
        name: '狂念符石',
        color: 'purple',
        level: 3,
        attrs: {
          minjie: 1,
          damage: 1.5,
        },
      },
      705: {
        name: '乱花符石',
        color: 'purple',
        level: 3,
        attrs: {
          minjie: 1,
          lingli: 1.5,
        },
      },
      706: {
        name: '幽月符石',
        color: 'purple',
        level: 3,
        attrs: {
          minjie: 1,
          magDam: 2,
        },
      },
      707: {
        name: '两仪符石',
        color: 'purple',
        level: 3,
        attrs: {
          minjie: 1,
          magDef: 2,
        },
      },
      708: {
        name: '七情符石',
        color: 'purple',
        level: 3,
        attrs: {
          minjie: 1,
          gudingshanghai: 2,
        },
      },
      709: {
        name: '召影符石',
        color: 'purple',
        level: 3,
        attrs: {
          minjie: 1,
          def: 3,
        },
      },
      710: {
        name: '太极符石',
        color: 'purple',
        level: 3,
        attrs: {
          dex: 1.5,
          hp: 15,
        },
      },
    },
  },
  combos: [
    {
      name: '隔山打牛',
      effect: '法术攻击时有${a}%的几率临时提升自身${b}点灵力',
      colors: ['white', 'red', 'purple', 'blue', 'yellow'],
      attrs: [
        null,
        {
          a: 20,
          b: 20,
        },
        {
          a: 20,
          b: 30,
        },
        {
          a: 25,
          b: 50,
        },
        {
          a: 25,
          b: 70,
        },
      ],
    },
  ],
};
