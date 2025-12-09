import {
  getAddPointsLimit,
  getExtraPoints,
  getNewPoints,
  getQiannengguoLimit,
  getRace,
  getRaceGroup,
  getSchool,
  getStage,
} from '@/config/dictionary';
import { useRoleInfoStore } from '@/store/modules/roles/info';
import { computed, h, ref, resolveComponent } from 'vue';
import { NSelect } from 'naive-ui';
import { isString } from 'lodash';

export function useBasic() {
  const roleInfoStore = useRoleInfoStore();
  const { update } = roleInfoStore;
  const basic = computed(() => roleInfoStore.roleInfo.basic);
  const attributes = computed(() => roleInfoStore.roleInfo.attributes);

  const basicFactors: Game.Factors = {
    level: {
      label: '级别',
      value: computed(() => basic.value.level),
      editOptions: {
        component: 'n-input-number',
        props: {
          min: 0,
          max: 175,
          step: 1,
          ['on-update:value'](val) {
            update((roleInfo) => {
              roleInfo.basic.level = val;
              // 重置属性点
              const { initial } = getRaceGroup(roleInfo.basic.race);
              roleInfo.attributes.tizhi = initial.tizhi + val;
              roleInfo.attributes.moli = initial.moli + val;
              roleInfo.attributes.liliang = initial.liliang + val;
              roleInfo.attributes.naili = initial.naili + val;
              roleInfo.attributes.minjie = initial.minjie + val;
              roleInfo.basic.qiannengguo = getQiannengguoLimit(
                roleInfo.basic.level,
                roleInfo.basic.zhuansheng
              );
              roleInfo.basic.point = (val + 1) * 5 + getExtraPoints(roleInfo);
            });
          },
        },
      },
    },
    race: {
      label: '角色',
      value: computed(() => '' + basic.value.race),
      editOptions: {
        component: h(NSelect, {
          value: basic.value.race,
          options: getRace(),
          size: 'small',
          style: {
            width: '100%',
          },
          ['on-update:value'](val) {
            if (val) {
              update((roleInfo) => {
                roleInfo.basic.race = +val;
              });
            }
          },
        }),
      },
    },
    school: {
      label: '门派',
      value: computed(() => '' + basic.value.school),
      editOptions: {
        component: h(NSelect, {
          value: basic.value.race,
          size: 'small',
          style: {
            width: '100%',
          },
          ['on-update:value'](val) {
            if (val) {
              // 转为数字
              update((roleInfo) => {
                roleInfo.basic.school = +val as any;
              });
            }
          },
        }),
        props: {
          options: computed(() => {
            const options: any = getSchool()
              .map((v) => {
                if (isString(v.label)) {
                  return v;
                } else {
                  return {
                    label: v.label.label,
                    value: v.value,
                    disabled: !v.label.raceLimit.includes('' + basic.value.race),
                  };
                }
              })
              .filter((v) => !!v);

            return options;
          }),
        },
      },
    },
    hp: {
      label: '气血',
      value: computed(() => attributes.value.hp),
    },
    mp: {
      label: '魔法',
      value: computed(() => attributes.value.mp),
    },
    att: {
      label: '命中',
      value: computed(() => attributes.value.att),
    },
    damage: {
      label: '伤害',
      value: computed(() => attributes.value.damage),
    },
    def: {
      label: '防御',
      value: computed(() => attributes.value.def),
    },
    dex: {
      label: '速度',
      value: computed(() => attributes.value.dex),
    },
    magDam: {
      label: '法伤',
      value: computed(() => attributes.value.magDam),
    },
    magDef: {
      label: '法防',
      value: computed(() => attributes.value.magDef),
    },
    upExp: {
      label: '获得经验',
      value: computed(() => basic.value.upExp),
      editOptions: {
        component: 'n-input-number',
        props: {
          min: 0,
          step: 1,
          ['on-update:value'](val) {
            update((roleInfo) => {
              roleInfo.basic.upExp = val;
            });
          },
        },
      },
    },
    newPoint: {
      label: '乾元丹',
      value: computed(() => basic.value.newPoint),
      editOptions: {
        component: 'n-input-number',
        props: {
          min: 0,
          max: computed(() => {
            const points = getNewPoints(basic.value.level);

            return points;
          }),
          step: 1,
          ['on-update:value'](val) {
            update((roleInfo) => {
              roleInfo.basic.newPoint = val;
            });
          },
        },
      },
    },
    name: {
      label: '名称',
      value: computed(() => basic.value.name),
      editOptions: {
        component: 'n-input',
        props: {
          ['on-update:value'](val) {
            update((roleInfo) => {
              roleInfo.basic.name = val;
            });
          },
        },
      },
    },
    tizhi: {
      label: '体质',
      value: computed(() => attributes.value.tizhi),
      editOptions: {
        component: 'n-input-number',
        props: {
          min: computed(() => basic.value.level + 10),
          max: computed(() => {
            return attributes.value.tizhi + basic.value.point;
          }),
          step: 1,
          ['on-update:value'](val) {
            const offset = attributes.value.tizhi - val;
            update((roleInfo) => {
              roleInfo.basic.point = basic.value.point + offset;
              roleInfo.attributes.tizhi = val;
            });
          },
        },
      },
    },
    moli: {
      label: '魔力',
      value: computed(() => attributes.value.moli),
      editOptions: {
        component: 'n-input-number',
        props: {
          min: computed(() => basic.value.level + 10),
          max: computed(() => {
            return attributes.value.moli + basic.value.point;
          }),
          step: 1,
          ['on-update:value'](val) {
            const offset = attributes.value.moli - val;

            update((roleInfo) => {
              roleInfo.basic.point = basic.value.point + offset;
              roleInfo.attributes.moli = val;
            });
          },
        },
      },
    },
    liliang: {
      label: '力量',
      value: computed(() => attributes.value.liliang),
      editOptions: {
        component: 'n-input-number',
        props: {
          min: computed(() => basic.value.level + 10),
          max: computed(() => {
            return attributes.value.liliang + basic.value.point;
          }),
          step: 1,
          ['on-update:value'](val) {
            const offset = attributes.value.liliang - val;
            update((roleInfo) => {
              roleInfo.basic.point = basic.value.point + offset;
              roleInfo.attributes.liliang = val;
            });
          },
        },
      },
    },
    naili: {
      label: '耐力',
      value: computed(() => attributes.value.naili),
      editOptions: {
        component: 'n-input-number',
        props: {
          min: computed(() => basic.value.level + 10),
          max: computed(() => {
            return attributes.value.naili + basic.value.point;
          }),
          step: 1,
          ['on-update:value'](val) {
            const offset = attributes.value.naili - val;
            update((roleInfo) => {
              roleInfo.basic.point = basic.value.point + offset;
              roleInfo.attributes.naili = val;
            });
          },
        },
      },
    },
    minjie: {
      label: '敏捷',
      value: computed(() => attributes.value.minjie),
      editOptions: {
        component: 'n-input-number',
        props: {
          min: computed(() => basic.value.level + 10),
          max: computed(() => {
            return attributes.value.minjie + basic.value.point;
          }),
          step: 1,
          ['on-update:value'](val) {
            const offset = attributes.value.minjie - val;
            update((roleInfo) => {
              roleInfo.basic.point = basic.value.point + offset;
              roleInfo.attributes.minjie = val;
            });
          },
        },
      },
    },
    point: {
      label: '潜力点',
      value: computed(() => basic.value.point),
    },
    qiannengguo: {
      label: '潜能果',
      value: computed(() => basic.value.qiannengguo),
      editOptions: {
        component: 'n-input-number',
        props: {
          min: 0,
          max: computed(() => {
            return getQiannengguoLimit(basic.value.level, basic.value.zhuansheng);
          }),
          step: 1,
          ['on-update:value'](val) {
            const point = basic.value.point - (basic.value.qiannengguo - val);
            if (point < 0) {
              return;
            }
            update((roleInfo) => {
              roleInfo.basic.point = point;
              roleInfo.basic.qiannengguo = val;
            });
          },
        },
        slots: {
          suffix: () => '/' + getQiannengguoLimit(basic.value.level, basic.value.zhuansheng),
        },
      },
    },
    addPoint: {
      label: '月饼粽子',
      value: computed(() => basic.value.addPoint),
      editOptions: {
        component: 'n-input-number',
        props: {
          min: 0,
          max: computed(() => getAddPointsLimit() - basic.value.jiyuan),
          step: 1,
          ['on-update:value'](val) {
            const point = basic.value.point - (basic.value.addPoint - val);
            if (point < 0) {
              return;
            }
            update((roleInfo) => {
              roleInfo.basic.point = point;
              roleInfo.basic.addPoint = val;
            });
          },
        },
        slots: {
          suffix: () => '/' + (getAddPointsLimit() - basic.value.jiyuan),
        },
      },
    },
    jiyuan: {
      label: '机缘',
      value: computed(() => basic.value.jiyuan),
      editOptions: {
        component: 'n-input-number',
        props: {
          min: 0,
          max: computed(() => getAddPointsLimit() - basic.value.addPoint),
          step: 1,
          ['on-update:value'](val) {
            const point = basic.value.point - (basic.value.jiyuan - val);
            if (point < 0) {
              return;
            }
            update((roleInfo) => {
              roleInfo.basic.point = point;
              roleInfo.basic.jiyuan = val;
            });
          },
        },
        slots: {
          suffix: () => '/' + (getAddPointsLimit() - basic.value.addPoint),
        },
      },
    },
    zhuansheng: {
      label: '飞升/渡劫/化圣',
      value: computed(() => '' + basic.value.zhuansheng),
      editOptions: {
        component: 'n-select',
        props: {
          options: computed(() => {
            const level = basic.value.level;
            const options = getStage()
              .map((v) => {
                const {
                  label: [label, limit],
                  value,
                } = v;
                return {
                  label,
                  value,
                  disabled: !(level >= limit[0] && level <= limit[1]),
                };
              })
              .filter((v) => !!v);

            return options;
          }),
          size: 'small',
          style: {
            width: '100%',
          },
          ['on-update:value'](val) {
            if (val) {
              // 转为数字
              update((roleInfo) => {
                roleInfo.basic.zhuansheng = +val;
              });
            }
          },
        },
      },
    },
  };

  return {
    basicFactors,
  };
}
