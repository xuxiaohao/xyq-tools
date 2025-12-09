interface FormulaOptions<T = any> {
  name: string;
  formula: T;
}
type FormulaFunction<Args extends any[] = any[], Return = number> = (...args: Args) => Return;

export default class Formula<T extends FormulaFunction = FormulaFunction> {
  private name: string = '';
  private formula: T;
  constructor(options: FormulaOptions<T>) {
    this.name = options.name;
    this.formula = options.formula;
  }

  exec(...args: any[]) {
    return Math.floor(this.formula(...args));
  }
}
