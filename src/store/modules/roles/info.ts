import { ref, computed, watch, shallowRef, watchEffect } from 'vue';
import { defineStore } from 'pinia';
import { useImmer } from '@/utils/useImmer';
import { formulas } from '@/config/formula';

const _roleInfo: RoleInfo = {
  basic: {
    level: 175,
    name: 'lg',
    race: 10,
    school: 7, // 大唐官府
    upExp: 0,
    newPoint: 0,
    jiyuan: 0,
    addPoint: 40,
    zhuansheng: 11,
    point: 0,
    qiannengguo: 200,
  },
  attributes: {
    hp: 100,
    mp: 80,
    att: 30,
    damage: 40,
    def: 0,
    dex: 0,
    magDam: 0,
    magDef: 0,
    tizhi: 188,
    moli: 1311,
    liliang: 186,
    naili: 188,
    minjie: 186,
    avoid: 0,
    gudingshanghai: 0,
  },
  xiuliang: {
    atk: [25, 25],
    def: [25, 25],
    magAtk: [25, 25],
    magDef: [25, 25],
    beastAtk: [25, 25],
    beastDef: [25, 25],
    beastMagAtk: [25, 25],
    beastMagDef: [25, 25],
    lieshu: 20,
    yushoushu: 35,
  },
  wearEquips: {
    toukui: '1',
    xianglian: '2',
    wuqi: '3',
    yifu: '4',
    yaodai: '5',
    xuezi: '6',
    jiezhi: '7',
    ershi: '8',
    peishi: '9',
    shouzhuo: '10',
  },
  suits: {},
  skills: {
    schoolSkills: {
      '25': 180,
      '29': 180,
      '30': 180,
      '31': 180,
      '32': 180,
      '33': 180,
      '34': 180,
    },
    lifeSkills: {
      '201': 140,
      '202': 160,
      '203': 55,
      '204': 20,
      '205': 29,
      '206': 145,
      '207': 30,
      '208': 140,
      '209': 55,
      '210': 68,
      '211': 126,
      '212': 108,
      '216': 96,
      '217': 21,
      '218': 30,
      '230': 22,
      '231': 34,
      '237': 40,
      '239': 20,
      '240': 20,
      '241': 20,
    },
  },
};

export const useRoleInfoStore = defineStore(
  'roleInfo',
  () => {
    const [roleInfo, update] = useImmer<RoleInfo>(_roleInfo);

    watchEffect(() => {
      update((value) => {
        // 等级发生了变化

        value.attributes.hp = formulas.hp.exec(value);
        value.attributes.mp = formulas.mp.exec(value);
        value.attributes.damage = formulas.damage.exec(value);
        value.attributes.att = formulas.att.exec(value);
        value.attributes.def = formulas.def.exec(value);
        value.attributes.dex = formulas.dex.exec(value);
        value.attributes.magDam = formulas.magDam.exec(value);
        value.attributes.magDef = formulas.magDef.exec(value);
      });
    });
    return {
      roleInfo,
      update,
    };
  },
  {
    persist: true,
  }
);
