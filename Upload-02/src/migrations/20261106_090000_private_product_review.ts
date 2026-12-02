import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres';

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "products" ADD COLUMN "catalogue_review" jsonb;
    ALTER TABLE "_products_v" ADD COLUMN "version_catalogue_review" jsonb;
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "products" DROP COLUMN "catalogue_review";
    ALTER TABLE "_products_v" DROP COLUMN "version_catalogue_review";
  `);
}
