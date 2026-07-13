import * as migration_20260713_070803_initial from './20260713_070803_initial';

export const migrations = [
  {
    up: migration_20260713_070803_initial.up,
    down: migration_20260713_070803_initial.down,
    name: '20260713_070803_initial'
  },
];
