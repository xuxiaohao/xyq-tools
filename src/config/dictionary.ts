import { GAME_CONFIG, SchoolSkillTypeEnums, keyAttrMapping } from '@/config/game.config';
import Dict from '@/utils/class/Dict.class';
import { RULER_CONFIG } from './ruler.config';
import { find, forEach, isArray, isNumber, isString, template } from 'lodash';
import equip_images from '@/assets/images/equips/equips.json';
import { FUSHI_CONFIG } from './fushi.config';

const raceDict = new Dict(GAME_CONFIG.race_info);
/**
 * 根据角色类型获取角色名
 *
 * @export
 * @param {number} raceType
 * @return {*}
 */
export function getRace(raceType?: number) {
  return raceDict.getItem(raceType ? '' + raceType : undefined);
}

const schoolDict = new Dict(GAME_CONFIG.school_info);
export function getSchool(schoolType?: number) {
  return schoolDict.getItem(schoolType ? '' + schoolType : undefined);
}

/**
 * 获取月饼粽子+机缘总数/上限
 *
 * @export
 * @param {number} addPoint
 * @param {number} jiyuan
 * @return {*}
 */
export function getAddPointsLimit() {
  const maxPoints = (new Date().getFullYear() - 2003) * 3; // 总数
  return maxPoints;
}

/**
 * 根据属性key获取名称
 *
 * @export
 * @param {string} key
 * @return {*}
 */
export function getAttrLabelByKey(key: attrType | SubAttrs) {
  return keyAttrMapping[key];
}
/**
 * 等级对应乾元丹数量
 * 129 159可突破一层
 *
 * @export
 * @param {number} level
 * @return {*}
 */
export function getNewPoints(level: number) {
  let points = 0;
  if (level < 69) {
    points = 0;
  } else if (level < 89) {
    points = 1;
  } else if (level < 109) {
    points = 2;
  } else if (level < 129) {
    points = 3;
  } else if (level < 159) {
    points = 5;
  } else if (level < 164) {
    points = 6;
  } else if (level < 168) {
    points = 7;
  } else if (level < 171) {
    points = 8;
  } else {
    points = 9;
  }
  return points;
}

const stageDict = new Dict(GAME_CONFIG.stage_info);
/**
 * 获取境界
 *
 * @export
 * @param {number} stageType
 * @return {*}
 */
export function getStage(stageType?: number) {
  if (stageType) {
    return stageDict.getItem('' + stageType)[0];
  }
  return stageDict.getItem();
}

export function getQiannengguoLimit(level: number, stage: number) {
  return RULER_CONFIG.qiannengguo.limit(level, stage);
}

/**
 * 根据人物造型获得人物初始属性与属性成长
 * 门派主要用来判断东海渊
 *
 * @export
 * @param {number} race 角色类型
 * @param {number} school 门派
 */
export function getRaceGroup(race: number, school?: number) {
  const race_group = GAME_CONFIG.race_group;
  return (
    find(race_group, (value) => {
      if (value.types.indexOf(race) > -1) {
        return true;
      }
      return false;
    }) || race_group['ren']
  );
}

export function getExtraPoints(roleInfo: RoleInfo) {
  let points = roleInfo.basic.qiannengguo + roleInfo.basic.addPoint + roleInfo.basic.jiyuan;

  // 境界
  const zhuangsheng = roleInfo.basic.zhuansheng;
  if (zhuangsheng >= 12) {
    points += 3;
  }
  if (zhuangsheng >= 14) {
    points += 3;
  }
  if (zhuangsheng >= 16) {
    points += 3;
  }
  if (zhuangsheng >= 17) {
    points += 3;
  }
  if (zhuangsheng >= 18) {
    points += 3;
  }

  // todo 是否融会贯通

  return points;
}

// 整合门派相关信息
const SchoolDictionary = (() => {
  const school_dict = new Map<string, SchoolInfo>();
  const SCHOOL_SKILL = GAME_CONFIG.school_skill;
  const SCHOOL_SKILL_DESC = GAME_CONFIG.school_skill_desc;
  forEach(GAME_CONFIG.school_info, (v, key: string) => {
    let info: SchoolInfo;

    if (isString(v)) {
      info = {
        label: v,
        skills: [],
        raceLimit: [],
      };
    } else {
      info = {
        label: v.label,
        raceLimit: v.raceLimit as any as School[],
        skills: v.skills.map((skillId) => {
          return {
            id: skillId,
            ...SCHOOL_SKILL[skillId],
            ...SCHOOL_SKILL_DESC[skillId],
          };
        }),
      };
    }

    school_dict.set(key, info);
  });

  // console.log(school_dict);

  return school_dict;
})();

/**
 * 根据门派获取门派信息
 *
 * @export
 * @param {SchoolType} schoolType
 * @return {*}  {(SchoolInfo | undefined)}
 */
export function getSchoolSkills(schoolType: SchoolType): SchoolInfo {
  return SchoolDictionary.get('' + schoolType) as SchoolInfo;
}

/**
 * 根据门派技能信息，获取增加的属性值
 *
 * @export
 * @param {RoleInfo} roleInfo
 * @return {*}  {number}
 */
export function getSchoolSkillAddAttr(roleInfo: RoleInfo, type: SchoolSkillTypeEnums): number {
  const { skills } = getSchoolSkills(roleInfo.basic.school) as SchoolInfo;
  const skill = skills.find((v) => v.type === type) as Skill;

  return skill.formula(roleInfo.skills.schoolSkills[skill.id]);
}

// 整合生活技能相关信息
const LifeSkillDictionary = (() => {
  const life_dict = new Map<string, LifeSkillInfo>();
  const LIFE_SKILL = GAME_CONFIG.life_skill;
  const LIFE_SKILL_DESC = GAME_CONFIG.life_skill_desc;
  forEach(GAME_CONFIG.life_skill, (v, key: string) => {
    let info: LifeSkillInfo = {
      id: key,
      ...LIFE_SKILL_DESC[key],
    };

    life_dict.set(key, info);
  });

  return life_dict;
})();

/**
 * 获取生活技能描述
 *
 * @export
 * @param {string} skillId
 * @return {*}  {LifeSkillInfo}
 */
export function getLifeSkillInfo(skillId: string): LifeSkillInfo {
  return LifeSkillDictionary.get(skillId) as LifeSkillInfo;
}

/**
 * 获取装备图片
 *
 * @export
 * @param {string} type
 * @return {*}
 */
export function getEquipImage(type: string) {
  return equip_images[type] || '';
}

export function getEquipDetail(type: string) {
  const detail = GAME_CONFIG.equip_info[type];

  return detail;
}

export function getStoneName(stoneId: string | string[]) {
  if (isArray(stoneId)) {
    return stoneId.map((id) => getStoneName(id)).join(' ');
  }
  return GAME_CONFIG.stone_list[stoneId];
}

export function getSuitEffectName(id: string | number) {
  if (isNumber(id)) {
    id = '' + id;
  }

  return GAME_CONFIG.suit_effects_for_front[id];
}

/**
 * 根据符石ID获取符石信息
 *
 * @export
 * @param {string} id
 * @return {*}  {Fushi.Item}
 */
export function getFushi(id: string): Fushi.Item {
  const fushi = FUSHI_CONFIG.mapping[id];

  return fushi;
}

/**
 * 根据装备等级获取开孔数量
 *
 * @export
 * @param {*} level
 * @return {*}
 */
export function getFushiHole(level) {
  if (level >= 130) {
    return 5;
  } else if (level >= 100) {
    return 4;
  } else if (level >= 70) {
    return 3;
  } else if (level >= 40) {
    return 2;
  } else {
    return 1;
  }
}

const _combos = FUSHI_CONFIG.combos;
/**
 * 根据符石颜色获取符石组合
 *
 * @export
 * @param {Fushi.Color[]} colors
 * @return {*}  {string}
 */
export function getFushiComboDesc(colors: (Fushi.Color | null)[]): string {
  // '#r#cEE82EE符石组合: 九龙诀符石#r门派条件：龙宫 #r部位条件：头盔/发钗 #r增加门派技能九龙诀4级'
  let str = '';
  // 判断 0 1 是否有颜色
  if (colors[0] && colors[1]) {
    _combos.find((combo) => {
      const comboColors = combo.colors;
      let i = 0;
      for (; i < colors.length; i++) {
        if (comboColors[i] !== colors[i]) {
          if (i > 2 && combo.attrs[i - 1]) {
            break;
          }
          return;
        }
      }

      i--;

      str = `#r#cEE82EE符石组合: ${combo.name}#r门派条件：${
        combo.school ? getSchool(combo.school)?.label : '无'
      } #r部位条件：${getPartName(combo.part)} #r`;
      str += template(combo.effect)(combo.attrs[i]);

      return true;
    });
  }

  return str;
}

function getPartName(part?: EquipPart): string {
  if (!part) {
    return '无';
  }
  switch (part) {
    case 'toukui':
      return '头盔/发钗';
    case 'wuqi':
      return '武器';
    case 'xianglian':
      return '项链';
    case 'xuezi':
      return '靴';
    case 'yaodai':
      return '腰带';
    case 'yifu':
      return '铠甲/女衣';
  }
}

/**
 * 获取制造方式
 *
 * @export
 * @param {CreateMode} mode
 * @return {*}
 */
export function getCreateMode(mode: CreateMode) {
  switch (mode) {
    case 1:
      return '系统产出';
    case 2:
      return 'XXX打造';
    case 3:
      return 'XXX强化打造';
  }
}

export function getXHSAttr(key: attrType | SubAttr, level: number) {
  const effect = GAME_CONFIG.xinghuishi[key];
  if (effect) {
    return effect * level;
  }
  return '';
}
