import { ScenarioData } from '../utils/testDataReader';

export interface SharedValues {
  notedProducts: string[];
  cardName: string;
  cardPrice: string;
  lastAlert: string;
}

export class ScenarioContext {
  private readonly values: Partial<SharedValues> = {};

  constructor(
    readonly scenarioName: string,
    readonly scenarioData: ScenarioData,
  ) {}

  set<K extends keyof SharedValues>(key: K, value: SharedValues[K]): void {
    this.values[key] = value;
  }

  get<K extends keyof SharedValues>(key: K): SharedValues[K] {
    const value = this.values[key];
    if (value === undefined) {
      throw new Error(`No "${key}" stored in scenario "${this.scenarioName}".`);
    }
    return value as SharedValues[K];
  }

  find<K extends keyof SharedValues>(key: K): SharedValues[K] | undefined {
    return this.values[key] as SharedValues[K] | undefined;
  }

  /** Returns a list of strings from this scenario's test data. */
  dataList(key: string): string[] {
    const value = this.scenarioData[key];
    if (!Array.isArray(value)) {
      throw new Error(`Test data list "${key}" is missing for scenario "${this.scenarioName}".`);
    }
    return value;
  }

  /** Returns a number from this scenario's test data. */
  dataNumber(key: string): number {
    const value = this.scenarioData[key];
    if (typeof value !== 'number') {
      throw new Error(`Test data number "${key}" is missing for scenario "${this.scenarioName}".`);
    }
    return value;
  }

  /** Returns a text value from this scenario's test data. */
  dataText(key: string): string {
    const value = this.scenarioData[key];
    if (typeof value !== 'string') {
      throw new Error(`Test data text "${key}" is missing for scenario "${this.scenarioName}".`);
    }
    return value;
  }
}
