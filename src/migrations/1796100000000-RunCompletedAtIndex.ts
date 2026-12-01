import { MigrationInterface, QueryRunner } from "typeorm";

/**
 * Indexes for the Monitor and the fleet checks, which read recent runs: run.completedAt and run.dispatchedAt (rates,
 * in-flight runs, the no-results auto-stop), and (simConfigId, completedAt), which finds a sim config's last result
 * without reading all its runs (the progress query asked that of every sim config).
 */
export class RunCompletedAtIndex1796100000000 implements MigrationInterface {
    name = "RunCompletedAtIndex1796100000000";

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query("CREATE INDEX `RUN_COMPLETED_AT` ON `run` (`completedAt`)");
        await queryRunner.query("CREATE INDEX `RUN_DISPATCHED_AT` ON `run` (`dispatchedAt`)");
        await queryRunner.query("CREATE INDEX `RUN_SIMCONFIG_COMPLETED_AT` ON `run` (`simConfigId`, `completedAt`)");
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query("DROP INDEX `RUN_SIMCONFIG_COMPLETED_AT` ON `run`");
        await queryRunner.query("DROP INDEX `RUN_DISPATCHED_AT` ON `run`");
        await queryRunner.query("DROP INDEX `RUN_COMPLETED_AT` ON `run`");
    }
}
