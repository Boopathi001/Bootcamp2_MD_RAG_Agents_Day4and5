import * as fs from 'fs';
import * as path from 'path';

export type ScenarioData = Record<string, string | number | string[]>;

export function getScenarioData(moduleName: string, scenarioName: string): ScenarioData {
  const file = path.resolve('testdata', `${moduleName}.json`);
  if (!fs.existsSync(file)) {
    return {};
  }
  const all = JSON.parse(fs.readFileSync(file, 'utf-8')) as Record<string, ScenarioData>;
  return all[scenarioName] ?? {};
}
