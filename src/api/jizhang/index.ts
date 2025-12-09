import localforage from 'localforage';
import { cloneDeep } from 'lodash';

interface IRecordData {
  setting: any;
  itemsValue: any;
  consume: any;
  time: string;
}
export async function addRecord(data: IRecordData) {
  let recordList: IRecordData[] | null = await localforage.getItem('recordList');
  if (!recordList) {
    recordList = [];
  }
  recordList.push(cloneDeep(data));
  await localforage.setItem('recordList', recordList);
  return true;
}

export async function getRecord() {}
