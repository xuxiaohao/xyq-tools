import localforage from 'localforage';
import { cloneDeep } from 'lodash';
import equipData from './equip.data';

const equipList = new Map<string, Equip>();
let loaded = false;

export async function getEquips() {
  equipData.forEach((item) => {
    equipList.set(item.id, item as Equip);
  });
  loaded = true;
  return;
}

export async function getEquip(id: string): Promise<Equip> {
  if (!loaded) {
    await getEquips();
  }
  const equip = equipList.get(id);
  if (equip) {
    return equip;
  } else {
    return Promise.reject(null);
  }
}
