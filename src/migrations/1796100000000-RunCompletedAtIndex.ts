import { MigrationInterface, QueryRunner } from "typeorm";

/** Index on run.completedAt: the Monitor's throughput figures and the fleet's no-results auto-stop read recent results. */
export class RunCompletedAtIndex1796100000000 implements MigrationInterface {
    name = "RunCompletedAtIndex1796100000000";

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query("CREATE INDEX `RUN_COMPLETED_AT` ON `run` (`completedAt`)");
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query("DROP INDEX `RUN_COMPLETED_AT` ON `run`");
    }
}
