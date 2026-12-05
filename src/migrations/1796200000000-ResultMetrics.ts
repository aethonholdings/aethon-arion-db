import { MigrationInterface, QueryRunner } from "typeorm";

/** Per-run model metrics (result.metrics) and their running means per sim config (sim_config.avgMetrics). */
export class ResultMetrics1796200000000 implements MigrationInterface {
    name = "ResultMetrics1796200000000";

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query("ALTER TABLE `result` ADD `metrics` json NULL");
        await queryRunner.query("ALTER TABLE `sim_config` ADD `avgMetrics` json NULL");
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query("ALTER TABLE `sim_config` DROP COLUMN `avgMetrics`");
        await queryRunner.query("ALTER TABLE `result` DROP COLUMN `metrics`");
    }
}
