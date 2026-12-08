import { MigrationInterface, QueryRunner } from "typeorm";

/** Experiments (stored requests that create sets of SimSets), and each SimSet's experiment and grid cell. */
export class Experiments1796300000000 implements MigrationInterface {
    name = "Experiments1796300000000";

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            "CREATE TABLE `experiment` (`id` int NOT NULL AUTO_INCREMENT, `name` varchar(255) NOT NULL, `description` text NULL, `type` varchar(64) NOT NULL, " +
                "`modelName` varchar(64) NOT NULL, `params` json NOT NULL, `parentExperimentId` int NULL, `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, " +
                "INDEX `EXPERIMENT_TYPE` (`type`), PRIMARY KEY (`id`)) ENGINE=InnoDB"
        );
        await queryRunner.query("ALTER TABLE `sim_set` ADD `experimentId` int NULL");
        await queryRunner.query("ALTER TABLE `sim_set` ADD `cell` json NULL");
        await queryRunner.query("CREATE INDEX `SIM_SET_EXPERIMENT` ON `sim_set` (`experimentId`)");
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query("DROP INDEX `SIM_SET_EXPERIMENT` ON `sim_set`");
        await queryRunner.query("ALTER TABLE `sim_set` DROP COLUMN `cell`");
        await queryRunner.query("ALTER TABLE `sim_set` DROP COLUMN `experimentId`");
        await queryRunner.query("DROP TABLE `experiment`");
    }
}
