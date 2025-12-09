import Formula from '@/utils/class/Formula.class';
import { getRaceGroup, getSchoolSkillAddAttr } from './dictionary';
import { SchoolSkillTypeEnums } from './game.config';

const formulas = {
  hp: new Formula<(roleInfo: RoleInfo) => number>({
    name: '计算气血',
    formula(roleInfo) {
      const { growRate } = getRaceGroup(roleInfo.basic.race);
      // (初始血量100+体质*种族体质成长+强壮等级*15 + 装备附加气血)*(1+ （强身术等级+天宫门派技能*0.33%)/100)
      const hp =
        Math.floor(
          100 +
            roleInfo.attributes.tizhi * growRate.tizhi.hp +
            roleInfo.skills.lifeSkills['230'] * 15 +
            0
        ) *
        (1 + (roleInfo.skills.lifeSkills['201'] + 0) / 100);

      return hp;
    },
  }),
  mp: new Formula({
    name: '计算魔法',
    formula(roleInfo: RoleInfo) {
      const { growRate } = getRaceGroup(roleInfo.basic.race);
      return (
        Math.floor(80 + roleInfo.attributes.moli * growRate.moli.mp + 0) *
        (1 + (roleInfo.skills.lifeSkills['202'] + 0) / 100)
      );
    },
  }),
  att: new Formula({
    name: '计算命中',
    formula(roleInfo: RoleInfo) {
      const { growRate } = getRaceGroup(roleInfo.basic.race);
      return 30 + roleInfo.attributes.liliang * growRate.liliang.att + 0 + 0;
    },
  }),
  damage: new Formula({
    name: '计算伤害',
    formula(roleInfo: RoleInfo) {
      const { growRate } = getRaceGroup(roleInfo.basic.race);
      return (
        40 +
        roleInfo.attributes.liliang * growRate.liliang.damage +
        getSchoolSkillAddAttr(roleInfo, SchoolSkillTypeEnums.damage) +
        0
      );
    },
  }),
  def: new Formula({
    name: '计算防御',
    formula(roleInfo: RoleInfo) {
      const { growRate } = getRaceGroup(roleInfo.basic.race);
      return (
        roleInfo.attributes.naili * growRate.naili.def +
        getSchoolSkillAddAttr(roleInfo, SchoolSkillTypeEnums.def)
      );
    },
  }),
  dex: new Formula({
    name: '计算速度',
    formula(roleInfo: RoleInfo) {
      return (
        roleInfo.attributes.minjie * 0.7 +
        roleInfo.attributes.naili * 0.1 +
        roleInfo.attributes.liliang * 0.1 +
        roleInfo.attributes.tizhi * 0.1 +
        roleInfo.skills.lifeSkills['237'] * 1.5 +
        0
      );
    },
  }),
  magDam: new Formula({
    name: '计算法伤',
    formula(roleInfo: RoleInfo) {
      return (
        roleInfo.attributes.moli * 0.7 +
        roleInfo.attributes.tizhi * 0.3 +
        roleInfo.attributes.liliang * 0.4 +
        roleInfo.attributes.naili * 0.2 +
        getSchoolSkillAddAttr(roleInfo, SchoolSkillTypeEnums.lingli) +
        0
      );
    },
  }),
  magDef: new Formula({
    name: '计算法防',
    formula(roleInfo: RoleInfo) {
      return (
        roleInfo.attributes.moli * 0.7 +
        roleInfo.attributes.tizhi * 0.3 +
        roleInfo.attributes.liliang * 0.4 +
        roleInfo.attributes.naili * 0.2 +
        getSchoolSkillAddAttr(roleInfo, SchoolSkillTypeEnums.lingli) +
        0
      );
    },
  }),
};

export { formulas };
