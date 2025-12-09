import type { ComputedRef, VNode } from 'vue';

declare global {
  namespace Game {
    interface Factor {
      label: string;
      value: ComputedRef;
      format?: (val: any) => string;
      editOptions?: {
        component: string | VNode;
        props?: any;
        rules?: any; //校验规则
        slots?: any;
      };
    }
    interface Factors {
      [key: string]: Factor;
    }

    interface Config {
      xinghuishi: Partial<
        {
          [key in SubAttr]: number;
        } & {
          [key in attrType]: number;
        }
      >;
      [key: string]: any;
    }
  }

  // 门派
  type School =
    | 1
    | 2
    | 3
    | 4
    | 5
    | 6
    | 7
    | 8
    | 9
    | 10
    | 11
    | 12
    | 13
    | 14
    | 15
    | 16
    | 17
    | 18
    | 19
    | 20;

  type SchoolType = School;

  type attrType =
    | 'hp'
    | 'mp'
    | 'att'
    | 'damage'
    | 'def'
    | 'dex'
    | 'magDam'
    | 'magDef'
    | 'tizhi'
    | 'moli'
    | 'liliang'
    | 'naili'
    | 'minjie'
    | 'avoid'
    | 'lingli'
    | 'gudingshanghai';

  type SubAttr =
    | 'wlbjdj'
    | 'ccdj'
    | 'kbdj'
    | 'fsbjdj'
    | 'fsshjg'
    | 'fymzdj'
    | 'zlnl'
    | 'gdsh'
    | 'gdz'
    | 'kwlbjdj'
    | 'kfsbjdj'
    | 'dkfydj'
    | 'qxhfxg'
    | 'db';

  interface RoleInfo {
    /** 人物状态 */
    basic: {
      level: number; // 级别
      name: string; // 名称
      race: number; // 角色造型
      /** 门派 */
      school: School;
      upExp: number; // 获得经验
      newPoint: number; // 乾元丹
      jiyuan: number; // 已获得机缘
      addPoint: number; // 月饼,粽子
      zhuansheng: number; // 飞升渡劫化圣境界

      point: number; // 潜力点
      qiannengguo: number; // 潜能果
    };
    // 人物属性
    attributes: Partial<{
      [key in attrType]: number;
    }>;

    wearEquips: WearEquips;
    suits: any;
    //  {
    //   hp: number;
    //   mp: number;
    //   att: number; // 命中
    //   damage: number; // 伤害
    //   def: number; // 防御
    //   dex: number; // 速度
    //   magDam: number; // 法伤
    //   magDef: number; //法防
    //   tizhi: number; // 体质
    //   moli: number; // 魔力
    //   liliang: number; // 力量
    //   naili: number; // 耐力
    //   minjie: number; // 敏捷
    //   // 输出
    //   gudingshanghai: number; // 固伤
    // };
    // 修炼
    xiuliang: {
      atk: [number, number];
      def: [number, number];
      magAtk: [number, number];
      magDef: [number, number];
      beastAtk: [number, number];
      beastDef: [number, number];
      beastMagAtk: [number, number];
      beastMagDef: [number, number];
      lieshu: number;
      yushoushu: number;
    };
    skills: {
      /** 门派技能 */
      schoolSkills: {
        [key: string]: number;
      };
      /** 生活技能 */
      lifeSkills: {
        [key: string]: number;
      };
    };
  }

  type Skill = {
    id: string;
    desc: string;
    name: string;
    pos: number;
    type?: number;
    formula?: any;
  };

  interface SchoolInfo {
    label: string;
    raceLimit: School[];
    skills: Skill[];
  }

  interface LifeSkillInfo {
    id: string;
    desc: string;
    name: string;
  }

  type Attrs = Partial<{
    [key in attrType]: number;
  }>;

  type CreateMode = 1 | 2 | 3; // 系统|普通人造|强化人造

  interface Equip<T = EquipType> {
    part: T; //部位
    type: string; // 类型
    state: 0 | 1; // 0 未佩戴；1 已佩戴
    name?: string;
    id: string;
    desc?: string;
    attrs: Attrs & {
      level: number;
      fushi?: any;
      dur?: number;
      stone?: string[];
      stoneLevel?: number;
      suit_effect?: number;
      zhonglingshi?: number;
      lingshi_suit_effect?: number;
      dkfydj?: number;
      fiveElem?: string;
      createMode: CreateMode;
      /* 熔炼属性*/
      smelt?: Partial<{
        [key in attrType]: number;
      }>;
      subAttrs?: Partial<
        {
          [key in SubAttr]: number;
        } & {
          [key in attrType]: number;
        }
      >;
    }; // 属性
  }
  interface EquipDetail extends Equip {
    src: string;
  }

  type EquipType =
    | 'toukui'
    | 'xianglian'
    | 'wuqi'
    | 'yifu'
    | 'yaodai'
    | 'xuezi'
    | 'jiezhi'
    | 'ershi'
    | 'shouzhuo'
    | 'peishi';
  type EquipPart = EquipType;

  type WearEquips = Partial<{
    [key in EquipPart]: string | undefined;
  }>;

  namespace Fushi {
    type Color = 'red' | 'yellow' | 'blue' | 'green' | 'white' | 'black' | 'purple';
    interface Item {
      name: string;
      color: Color;
      level: 1 | 2 | 3;
      attrs: Partial<{
        [key in attrType]: number;
      }>;
    }
    interface Combo {
      name: string;
      effect: string;
      school?: School;
      part?: EquipPart;
      colors: Color[];
      attrs: any[];
    }
    interface Config {
      mapping: {
        [key: string]: Item;
      };
      combos: Combo[];
    }
  }
}
