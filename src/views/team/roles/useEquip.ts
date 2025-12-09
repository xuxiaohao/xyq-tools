import { useImmer } from '@/utils/useImmer';
import { parse_style_info } from '@/utils/template';
import {
  getAttrLabelByKey,
  getCreateMode,
  getEquipDetail,
  getEquipImage,
  getFushi,
  getFushiComboDesc,
  getFushiHole,
  getStoneName,
  getSuitEffectName,
  getXHSAttr,
} from '@/config/dictionary';
import { Ref, ref, watch } from 'vue';
import { cloneDeep, isEmpty, isEqual, template } from 'lodash';
import * as api from '@/api/team/equips';
import { useRoleInfoStore } from '@/store/modules/roles/info';

export enum EQUIP_TYPE_ENUM {
  role, // 人物
  pet, // 宝宝
}

export function useEquip() {
  const { roleInfo } = useRoleInfoStore();

  const [wearEquips, updateWearEquips] = useImmer<WearEquips>({});

  watch(
    () => roleInfo.wearEquips,
    (val, oldVal) => {
      if (isEqual(val, oldVal)) {
        return;
      }

      updateWearEquips(() => {
        return cloneDeep(val);
      });
    },
    {
      immediate: true,
    }
  );

  return {
    wearEquips,
    updateWearEquips,
  };
}

export function useEquipItem(equipId: Ref<string>) {
  const [equipDetail, update] = useImmer<EquipDetail | null>(null);
  watch(
    () => equipId.value,
    async (val) => {
      if (!val) {
        update(() => {
          return null;
        });
      } else {
        const item = await api.getEquip(val);
        if (item) {
          update(() => {
            return getEquip(item);
          });
        }
      }
    },
    {
      immediate: true,
    }
  );

  return { equipDetail };
}

export function getEquip(equip: Equip): EquipDetail {
  let equipDetail: Partial<EquipDetail> = cloneDeep(equip);
  const d = getEquipDetail(equip.type);

  equipDetail.src = getEquipImage(equip.type);
  equipDetail.name = d.name;
  equipDetail.desc = parse_style_info(d.desc + getDescTemplate(equip.part, equip.attrs));

  return equipDetail as EquipDetail;
}

const attrMap: [attrType, string][] = [
  ['def', '防御'],
  ['mp', '魔法'],
  ['lingli', '灵力'],
  ['att', '命中'],
  ['damage', '伤害'],
  ['minjie', '敏捷'],
];

const addAttrMap: [string, string][] = [
  ['dex', '速度'],
  ['avoid', '躲避'],
  ['tizhi', '体质'],
  ['lingli', '灵力'],
  ['moli', '魔力'],
  ['liliang', '力量'],
  ['naili', '耐力'],
  ['minjie', '敏捷'],
];

function getDescTemplate(part: EquipPart, attrs: Equip['attrs']) {
  if (part === 'ershi' || part === 'jiezhi' || part === 'shouzhuo' || part === 'peishi') {
    // 灵饰
    return getLingshiDescTemplate(part, attrs);
  }
  return [
    () => {
      //等级
      return '#r等级 ' + attrs.level;
    },
    () => {
      // 五行
      if (attrs.fiveElem) {
        return '五行 ' + attrs.fiveElem;
      }
    },
    () => {
      // 基础属性
      let s = '#r';
      attrMap.forEach(([key, name]) => {
        if (attrs[key]) {
          // 项链 灵力作为基础属性
          // 鞋子
          if (
            (part !== 'xianglian' && key === 'lingli') ||
            (part !== 'xuezi' && key === 'minjie')
          ) {
            return;
          }
          s += name + ' ' + ((attrs[key] as number) > 0 ? '+' : '') + attrs[key] + ' ';
        }
      });

      return s;
    },
    () => {
      // 耐久度
      return '#r耐久度 ' + attrs.dur;
    },
    () => {
      // 宝石
      //#r锻炼等级 10  镶嵌宝石 月亮石
      if (attrs.stoneLevel) {
        return `#r锻炼等级 ${attrs.stoneLevel}  镶嵌宝石 ${getStoneName(attrs.stone as string[])}`;
      }
    },
    () => {
      // 附加属性
      let s = '#G#r';
      addAttrMap.forEach(([key, name]) => {
        if (attrs[key]) {
          // 处理项链的情况
          if (
            (part === 'xianglian' && key === 'lingli') ||
            (part === 'xuezi' && key === 'minjie')
          ) {
            return;
          }
          s += name + ' ' + (attrs[key] > 0 ? '+' : '') + attrs[key] + ' ';
        }
      });

      if (s !== '#G#r') {
        return s;
      }
    },
    () => {
      // 特技
    },
    () => {
      // 特效
    },
    () => {
      // 套装效果
      // #r#c4DBAF4套装效果：变身术之灵鹤
      if (attrs.suit_effect) {
        return `#r#c4DBAF4套装效果：${getSuitEffectName(attrs.suit_effect)}`;
      }
    },
    () => {
      // 符石
      // #r#G开运孔数：4孔/4孔#G#r符石: 魔力 +1 法术伤害 +2#n#G#r符石: 体质 +1#n#G#r符石: 法伤 +1#n#G#r符石: 耐力 +1 法术伤害 +2
      const fushi = attrs.fushi;
      if (fushi?.hole) {
        // 开孔了
        let str = `#r#G开运孔数：${fushi.hole}孔/${getFushiHole(attrs.level)}孔`;
        let colors: (Fushi.Item['color'] | null)[] = new Array(fushi.hole).fill(null);
        fushi.list.forEach((id, index: number) => {
          if (!id) {
            return;
          }
          const item = getFushi(id);
          if (!item) {
            return;
          }
          colors[index] = item.color;
          str += `#r符石: `;

          for (let key in item.attrs) {
            str += `${getAttrLabelByKey(key as attrType)} +${item.attrs[key]}`;
          }
        });

        // 根据颜色判断符石组合

        str += getFushiComboDesc(colors);

        return str;
      }
    },
    () => {
      // 制造方式
      return `#W#r制造者: ${getCreateMode(attrs.createMode)}`;
    },
    () => {
      let str = '';
      // 熔炼
      if (!isEmpty(attrs.smelt)) {
        str = '#Y#r 熔炼效果： #r';
        for (let key in attrs.smelt) {
          let value = attrs.smelt[key];
          if (value > 0) {
            value = '+' + value;
          } else {
            value = '' + value;
          }

          str += `${value}${getAttrLabelByKey(key as attrType)}`;
        }
      }
      return str;
    },
  ].reduce((str, handler: () => string | undefined) => {
    return str + (handler() || '');
  }, '');
}

function getLingshiDescTemplate(part: EquipPart, attrs: Equip['attrs']) {
  return [
    () => {
      //等级
      return '#r等级 ' + attrs.level;
    },
    () => {
      // 主属性
      let s = '#r';
      const baseAttrs: (attrType | 'fymzdj' | 'dkfydj')[] = [
        'damage',
        'def',
        'magDam',
        'magDef',
        'dex',
        'fymzdj',
        'dkfydj',
      ];
      baseAttrs.forEach((key) => {
        if (attrs[key]) {
          s +=
            getAttrLabelByKey(key) +
            ' ' +
            ((attrs[key] as number) > 0 ? '+' : '') +
            attrs[key] +
            ' ';
        }
      });

      return s;
    },
    () => {
      // 耐久度
      return '#r耐久度 ' + attrs.dur;
    },
    () => {
      // 宝石
      //#r锻炼等级 10  镶嵌宝石 月亮石
      if (attrs.stoneLevel) {
        return `#r精炼等级 ${attrs.stoneLevel}`;
      }
    },
    () => {
      // 附加属性
      let s = '#G';
      const subAttrs: (attrType | SubAttr)[] = [
        'damage',
        'magDam',
        'gudingshanghai',
        'dex',
        'wlbjdj',
        'fsbjdj',
        'fsshjg',
        'zlnl',
        'fymzdj',
        'kbdj',
        'ccdj',
        'hp',
        'def',
        'magDef',
        'gdz',
        'qxhfxg',
        'dkfydj',
        'kwlbjdj',
        'kfsbjdj',
      ];
      if (attrs.subAttrs) {
        subAttrs.forEach((key) => {
          if ((attrs.subAttrs as any)[key]) {
            s +=
              '#G#r' +
              getAttrLabelByKey(key) +
              ' +' +
              (attrs.subAttrs as any)[key] +
              (attrs.stoneLevel && ` #cEE82EE[+${getXHSAttr(key, attrs.stoneLevel)}]`);
          }
        });
      }

      if (s !== '#G') {
        return s;
      }
    },
    () => {
      // 套装效果
      if (attrs.lingshi_suit_effect) {
        return `#r#c4DBAF4特效：血气方刚（6级）#r#c4DBAF4气血 +42#r#c7D7E82【套装效果】#r气血上限提升一定比例（未生效）`;
        return `#r#c4DBAF4套装效果：${getSuitEffectName(attrs.lingshi_suit_effect)}`;
      }
    },
  ].reduce((str, handler: () => string | undefined) => {
    return str + (handler() || '');
  }, '');
}
