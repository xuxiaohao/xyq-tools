<template>
  <div class="equip-detail">
    <n-tabs v-model:value="tab" type="card" tab-class="x-tab">
      <n-tab-pane name="basic">
        <template #tab> 人物/修炼 </template>
        <TabContent>
          <n-grid x-gap="12" :cols="2">
            <n-gi>
              <div class="x-title"> 人物状态 </div>
              <n-grid x-gap="12" :cols="2">
                <n-gi>
                  <x-form-item label="级别" v-bind="basicFactors.level"> </x-form-item>
                  <x-form-item label="角色" v-bind="basicFactors.race"></x-form-item>
                  <x-form-item label="门派" v-bind="basicFactors.school"> </x-form-item>
                  <x-form-item label="气血" v-bind="basicFactors.hp"> </x-form-item>
                  <x-form-item label="魔法" v-bind="basicFactors.mp"> </x-form-item>
                  <x-form-item label="命中" v-bind="basicFactors.att"> </x-form-item>
                  <x-form-item label="伤害" v-bind="basicFactors.damage"> </x-form-item>
                  <x-form-item label="防御" v-bind="basicFactors.def"> </x-form-item>
                  <x-form-item label="速度" v-bind="basicFactors.dex"> </x-form-item>
                  <x-form-item label="法伤" v-bind="basicFactors.magDam"> </x-form-item>
                  <x-form-item label="法防" v-bind="basicFactors.magDef"> </x-form-item>
                  <x-form-item label="获得经验" v-bind="basicFactors.upExp"></x-form-item>
                  <x-form-item label="乾元丹" v-bind="basicFactors.newPoint"> </x-form-item>
                  <x-form-item label="月饼粽子" v-bind="basicFactors.addPoint"> </x-form-item>
                  <x-form-item label="机缘" v-bind="basicFactors.jiyuan"> </x-form-item>
                  <x-form-item label="飞升/渡劫/化圣" v-bind="basicFactors.zhuansheng">
                  </x-form-item>
                </n-gi>
                <n-gi>
                  <x-form-item label="名称" v-bind="basicFactors.name"> </x-form-item>
                  <div style="height: calc(34px * 2)"></div>
                  <x-form-item label="体质" v-bind="basicFactors.tizhi"> </x-form-item>
                  <x-form-item label="魔力" v-bind="basicFactors.moli"> </x-form-item>
                  <x-form-item label="力量" v-bind="basicFactors.liliang"> </x-form-item>
                  <x-form-item label="耐力" v-bind="basicFactors.naili"> </x-form-item>
                  <x-form-item label="敏捷" v-bind="basicFactors.minjie"> </x-form-item>
                  <x-form-item label="潜力点" v-bind="basicFactors.point"> </x-form-item>
                  <x-form-item label="潜能果数量" v-bind="basicFactors.qiannengguo"> </x-form-item>
                </n-gi>
              </n-grid>
            </n-gi>
            <n-gi>
              <div class="x-title"> 角色修炼及宠修 </div>
              <n-grid x-gap="12" :cols="2">
                <n-gi>
                  <x-form-item label="攻击修炼"> 25/25 </x-form-item>
                  <x-form-item label="防御修炼"> 25/25 </x-form-item>
                  <x-form-item label="法术修炼"> 25/25 </x-form-item>
                  <x-form-item label="抗法修炼"> 25/25 </x-form-item>
                  <x-form-item label="猎术修炼"> 20 </x-form-item>
                </n-gi>
                <n-gi>
                  <x-form-item label="攻击控制力"> 25/25 </x-form-item>
                  <x-form-item label="防御控制力"> 25/25 </x-form-item>
                  <x-form-item label="法术控制力"> 25/25 </x-form-item>
                  <x-form-item label="抗法控制力"> 25/25 </x-form-item>
                  <x-form-item label="育兽术" :label-width="86"> 35 </x-form-item>
                </n-gi>
              </n-grid>
            </n-gi>
          </n-grid>
        </TabContent>
      </n-tab-pane>
      <n-tab-pane display-directive="show:lazy" name="skills">
        <template #tab> 技能 </template>
        <TabContent>
          <n-grid x-gap="12" :cols="3">
            <n-gi :span="1">
              <div class="x-title"> 师门技能 </div>
              <div class="flex justify-center items-center" style="height: 340px">
                <div class="school-skills">
                  <skill-item
                    class="school-skill"
                    v-for="skill in schoolSkills"
                    :key="skill.id"
                    :type="SKILL_TYPE_ENUM.school"
                    :value="skill"
                  >
                  </skill-item>
                </div>
              </div>
            </n-gi>
            <n-gi :span="2">
              <div class="x-title"> 生活技能 </div>
              <div class="life-skills flex flex-wrap">
                <skill-item
                  v-for="skill in lifeSkills"
                  :key="skill.id"
                  :type="SKILL_TYPE_ENUM.life"
                  :value="skill"
                ></skill-item>
              </div>
            </n-gi>
          </n-grid>
        </TabContent>
      </n-tab-pane>
      <n-tab-pane display-directive="show:lazy" name="equip">
        <template #tab> 道具/法宝 </template>
        <TabContent>
          <n-grid x-gap="12" :cols="24">
            <n-gi :span="6">
              <div class="x-title"> 装备 </div>
              <div class="using-equips mt-2">
                <!-- 灵饰 -->
                <n-flex justify="center" style="gap: 0">
                  <equip-item :value="wearEquips.jiezhi"></equip-item>
                  <equip-item :value="wearEquips.ershi"></equip-item>
                  <equip-item :value="wearEquips.peishi"></equip-item>
                  <equip-item :value="wearEquips.shouzhuo"></equip-item>
                </n-flex>
                <!-- 佩戴中的装备 -->
                <n-flex justify="center">
                  <n-flex justify="space-between" style="width: 200px">
                    <n-flex style="gap: 0" vertical justify="center">
                      <equip-item :value="wearEquips.toukui"></equip-item>
                      <equip-item :value="wearEquips.wuqi"></equip-item>
                      <equip-item :value="wearEquips.yaodai"></equip-item>
                    </n-flex>
                    <n-flex style="gap: 0" vertical justify="center">
                      <equip-item :value="wearEquips.xianglian"></equip-item>
                      <equip-item :value="wearEquips.yifu"></equip-item>
                      <equip-item :value="wearEquips.xuezi"></equip-item>
                    </n-flex>
                  </n-flex>
                </n-flex>
              </div>
            </n-gi>
            <n-gi :span="8">
              <div class="x-title"> 道具 </div>

              <div class="store-equips mt-2">
                <!-- 背包中的装备 -->
                <n-flex style="gap: 0" justify="center">
                  <equip-item v-for="item in 40"></equip-item>
                </n-flex>
              </div>
            </n-gi>

            <n-gi :span="9">
              <n-grid x-gap="12" :cols="6">
                <n-gi :span="4">
                  <div class="x-title"> 法宝 </div>
                  <n-flex justify="center" class="mt-2" style="gap: 0">
                    <equip-item></equip-item>
                    <equip-item></equip-item>
                    <equip-item></equip-item>
                    <equip-item></equip-item>
                  </n-flex>
                </n-gi>
                <n-gi :span="2">
                  <div class="x-title"> 神器 </div>
                  <n-flex justify="center" class="mt-2" style="gap: 0">
                    <equip-item></equip-item>
                  </n-flex>
                </n-gi>
                <n-gi :span="6">
                  <div class="x-title mt-4"> 未装备的法宝 </div>
                  <n-flex justify="center" class="mt-2" style="gap: 0">
                    <equip-item v-for="item in 18"></equip-item>
                  </n-flex>
                </n-gi>
              </n-grid>
            </n-gi>
          </n-grid>
        </TabContent>
      </n-tab-pane>
      <n-tab-pane display-directive="show:lazy" name="riders">
        <template #tab> 坐骑 </template>
        <TabContent>
          <n-grid x-gap="12" :cols="2">
            <n-gi>
              <div class="x-title"> 坐骑 </div>
              <n-flex justify="center" class="mt-2" style="gap: 0">
                <equip-item></equip-item>
                <equip-item></equip-item>
                <equip-item></equip-item>
                <equip-item></equip-item>
                <equip-item></equip-item>
              </n-flex>
              <n-flex justify="center" class="mt-4">
                <n-grid x-gap="12" :cols="2" style="width: 250px">
                  <n-gi>
                    <x-form-item label="类型"> 欢喜羊羊 </x-form-item>
                  </n-gi>
                  <n-gi>
                    <x-form-item label="主属性"> 力量 </x-form-item>
                  </n-gi>
                  <n-gi :span="2">
                    <x-form-item label="等级"> 170 </x-form-item>
                  </n-gi>
                  <n-gi :span="2">
                    <x-form-item label="成长"> 2.3433 </x-form-item>
                  </n-gi>
                  <n-gi :span="2" class="mt-4">
                    <skill-item
                      :type="SKILL_TYPE_ENUM.rider"
                      :value="{
                        id: '201',
                        grade: 140,
                        name: '强身术',
                        desc: '强身健体是习武之人的根本，学习后可以提高气血上限。',
                      }"
                    ></skill-item>
                  </n-gi>
                </n-grid>
              </n-flex>
            </n-gi>
          </n-grid>
        </TabContent>
      </n-tab-pane>
      <n-tab-pane display-directive="show:lazy" name="pets">
        <template #tab> 召唤兽/孩子 </template>
      </n-tab-pane>
    </n-tabs>
  </div>
</template>
<script setup lang="ts">
  import { computed, provide, ref } from 'vue';
  import TabContent from './components/TabContent.vue';
  import XFormItem from './components/XFormItem';
  import { useSkillConfig, SKILL_TYPE_ENUM } from './useSkillConfig';
  import EquipItem from './components/EquipItem.vue';
  import SkillItem from './components/SkillItem.vue';
  import { useRoleInfoStore } from '@/store/modules/roles/info';
  import { useBasic } from './useBasic';
  import { useEquip } from './useEquip';

  const roleInfoStore = useRoleInfoStore();
  const { basicFactors } = useBasic();

  const tab = ref('equip');

  const roleInfo = computed(() => roleInfoStore.roleInfo);
  const { schoolSkills, lifeSkills } = useSkillConfig();

  const { wearEquips } = useEquip();

  // provide('labelWidth', 100);
</script>
<style lang="less">
  .equip-detail {
    font-size: 12px;
    .x-tab {
      width: 98px;
      height: 26px;
      line-height: 26px;
      background-color: #0e313f !important;
      color: #748da4 !important;
      border-radius: 5px 5px 0 0;
      overflow: hidden;
      justify-content: center !important;
      // margin-right: 3px;
      border-color: #000 !important;
      &.n-tabs-tab--active {
        background-color: #a51300 !important;
        color: #fff !important;
      }
    }
    .n-tab-pane {
      padding-top: 0 !important;
    }
    .x-title {
      background: url(@/assets/images/bar.webp) repeat-x;
      border: 1px solid #000;
      border-radius: 4px;
      font-size: 12px;
      height: 21px;
      line-height: 21px;
      text-align: center;
      margin-bottom: 3px;
      font-weight: bold;
    }
  }
</style>
<style lang="less">
  .school-skills {
    position: relative;
    height: 300px;
    width: 200px;
    .school-skill {
      position: absolute;
      height: 96px;
      text-align: center;
      width: 80px;
      font-size: 12px;
      padding-bottom: 12px;
      img {
        vertical-align: middle;
        margin: 0 auto;
      }
      h5 {
        color: #fc0;
      }

      &:nth-of-type(1) {
        left: 60px;
        top: 94px;
      }
      &:nth-of-type(2) {
        left: 60px;
        top: 0px;
      }
      &:nth-of-type(3) {
        left: 0;
        top: 50px;
      }
      &:nth-of-type(4) {
        left: 120px;
        top: 50px;
      }
      &:nth-of-type(5) {
        left: 0;
        top: 140px;
      }
      &:nth-of-type(6) {
        left: 120px;
        top: 140px;
      }
      &:nth-of-type(7) {
        left: 60px;
        top: 200px;
      }
    }
  }

  .life-skills {
    margin-top: 20px;
    .life-skill {
      width: 65px;
      vertical-align: top;
      padding-bottom: 9px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      img {
        width: 40px;
        height: 40px;
        aspect-ratio: auto 40/40;
      }
      p {
        margin-top: 3px;
      }
      h5 {
        color: #fc0;
      }
    }
  }

  .popover-item {
    padding: 0 !important;
    background: transparent !important;
    border: 1px solid #cacdd6;
    border-radius: 0 !important;
  }

  .equip_desc_red {
    color: #f00;
  }

  .equip_desc_green {
    color: #0f0;
  }

  .equip_desc_blue {
    color: #c1c1ff;
  }

  .equip_desc_black {
    color: #000;
  }

  .equip_desc_yellow {
    color: #ff0;
  }

  .equip_desc_white {
    color: #fff;
  }

  .equip_desc_blink {
    text-decoration: blink;
  }

  .equip_desc_underline {
    text-decoration: underline;
  }
</style>
