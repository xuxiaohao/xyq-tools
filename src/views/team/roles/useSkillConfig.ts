import schoolSkillImages from '@/assets/images/skills/role_skills.json';
import lifeSkillImages from '@/assets/images/skills/life_skills.json';
import { getLifeSkillInfo, getSchoolSkills } from '@/config/dictionary';
import { Ref, computed, ref, watch } from 'vue';
import { useRoleInfoStore } from '@/store/modules/roles/info';
import { isEqual, map } from 'lodash';

export enum SKILL_TYPE_ENUM {
  rider,
  school,
  life,
}

export interface SkillItem {
  id: string;
  icon?: string;
  grade: number;
  name: string;
  desc: string;
}

const imageMaps = {
  [SKILL_TYPE_ENUM.life]: lifeSkillImages,
  [SKILL_TYPE_ENUM.school]: schoolSkillImages,
  [SKILL_TYPE_ENUM.rider]: lifeSkillImages,
};

export function useSkillConfig() {
  const roleInfoStore = useRoleInfoStore();
  const roleInfo = computed(() => roleInfoStore.roleInfo);
  const schoolSkills = ref<SkillItem[]>([]);
  const lifeSkills = ref<SkillItem[]>([]);

  watch(
    () => {
      return {
        schoolType: roleInfo.value.basic.school,
        schoolSkills: roleInfo.value.skills.schoolSkills,
        lifeSkills: roleInfo.value.skills.lifeSkills,
      };
    },
    (val, oldVal) => {
      if (isEqual(val, oldVal)) {
        return;
      }
      const school_skills = getSchoolSkills(val.schoolType);
      schoolSkills.value = school_skills.skills
        .map((skill) => {
          return {
            id: skill.id,
            icon: schoolSkillImages[skill.id.padStart(4, '0')],
            grade: val.schoolSkills[skill.id],
            name: skill.name,
            desc: skill.desc,
            pos: skill.pos,
          };
        })
        .sort((a, b) => a.pos - b.pos);

      lifeSkills.value = map(val.lifeSkills, (level, key) => {
        const skill = getLifeSkillInfo(key);
        if (!skill) {
          return;
        }
        return {
          id: skill.id,
          icon: lifeSkillImages[skill.id.padStart(4, '0')],
          grade: level,
          name: skill.name,
          desc: skill.desc,
        };
      }).filter((v) => !!v) as SkillItem[];
    },
    {
      immediate: true,
    }
  );

  return {
    schoolSkills,
    lifeSkills,
  };
}

export function getSkillImage(type: SKILL_TYPE_ENUM, id: string) {
  id = id.padStart(4, '0');

  return imageMaps[type][id] || '';
}
