import * as migration_20261106_090000_private_product_review from './20261106_090000_private_product_review';
import * as migration_20261103_074420_initial from './20261103_074420_initial';
import * as migration_20261104_041641_owner_workspace from './20261104_041641_owner_workspace';
import * as migration_20261104_042813_category_editor from './20261104_042813_category_editor';

export const migrations = [
  // Additive staff-only product provenance; existing migration order is preserved below.
  {
    up: migration_20261103_074420_initial.up,
    down: migration_20261103_074420_initial.down,
    name: '20261103_074420_initial',
  },
  {
    up: migration_20261104_041641_owner_workspace.up,
    down: migration_20261104_041641_owner_workspace.down,
    name: '20261104_041641_owner_workspace',
  },
  {
    up: migration_20261104_042813_category_editor.up,
    down: migration_20261104_042813_category_editor.down,
    name: '20261104_042813_category_editor'
  },
  {up:migration_20261106_090000_private_product_review.up,down:migration_20261106_090000_private_product_review.down,name:'20261106_090000_private_product_review'},
];
