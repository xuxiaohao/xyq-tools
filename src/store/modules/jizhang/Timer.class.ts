import Emitter from '@/utils/Emitter.class';
import localforage from 'localforage';

/**
 * 将计时转换为时分秒的格式
 *
 * @param {number} timer
 */
function formatTimeHMS(timer: number): string {
  timer = Math.floor(timer / 1000); //转为秒数
  const hours = Math.floor(timer / (60 * 60));
  timer = timer % (60 * 60);
  const minutes = Math.floor(timer / 60);
  timer = timer % 60;
  const seconds = timer;

  return `${hours}小时${minutes}分${seconds}秒`;
}

export class Timer extends Emitter {
  public time: number; // 总时长
  private _countTime: number = 0; // 上轮时长
  private _webTimer: any; // 定时器
  public state: 'play' | 'pause'; // 计时器状态
  // todo 传入参数时，代表缓存
  constructor(time: number = 0) {
    super();
    this.time = time;
    this._countTime = this.time;
    this.state = 'pause';

    localforage.getItem('timer_instance').then((val: any) => {
      // todo 状态
      if (val) {
        this.time = val;
        this._countTime = this.time;
        this.state = 'pause';
        this.emit('change', this.time, this);
      }
    });
  }

  toString() {
    return formatTimeHMS(this.time);
  }

  getPoints(nums: number = 5) {
    const minutes = this.time / 1000 / 60;
    return Math.floor(minutes / 10) * nums;
  }

  play() {
    if (this.state === 'play') {
      return;
    }
    this.state = 'play';
    const _startTime = Date.now();

    // todo 使用worker计时
    this._webTimer = setInterval(() => {
      this.time = this._countTime + Date.now() - _startTime;
      // 缓存时间
      localforage.setItem('timer_instance', this.time);
      this.emit('change', this.time, this);
    }, 1000);
  }

  pause() {
    if (this.state === 'pause') {
      return;
    }
    this.state = 'pause';
    this._countTime = this.time;
    clearInterval(this._webTimer);
  }

  reset() {
    this.time = 0;
    this._countTime = this.time;
    // 清除缓存的时间
    this.pause();
    localforage.removeItem('timer_instance');
    this.emit('change', this.time, this);
  }
}
