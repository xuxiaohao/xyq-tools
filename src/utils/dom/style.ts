import { isNumber } from 'lodash';

export function getCSSValue(val) {
  if (isNumber(val)) {
    return val + 'px';
  } else {
    return val;
  }
}
