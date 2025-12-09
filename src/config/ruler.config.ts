import { StageEnum } from './enums';

export const RULER_CONFIG = {
  qiannengguo: {
    limit(level: number, stage: number) {
      let count = 0;
      // 60-89
      if (level >= 60 && level < 90) {
        count = 50;
      }
      // 90-155(未渡劫)
      else if (level >= 90 && level <= 155 && stage !== StageEnum.已渡劫) {
        count = 100;
      }
      // 155-169
      else if (stage === StageEnum.已渡劫 && level >= 155 && level < 170) {
        count = 150;
      }
      //170-175
      else if (level >= 170) {
        count = 200;
      }

      return count;
    },
  },
};
