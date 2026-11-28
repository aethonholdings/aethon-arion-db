import { MigrationInterface, QueryRunner } from "typeorm";

/** Remote commands for node processes and their acknowledgements (node plan step 3.1). */
export class NodeCommands1796000000000 implements MigrationInterface {
    name = "NodeCommands1796000000000";

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            "CREATE TABLE `node_command` (" +
                "`id` int NOT NULL AUTO_INCREMENT, `type` varchar(32) NOT NULL, `scope` varchar(16) NOT NULL, " +
                "`target` varchar(255) NULL, `args` json NULL, `createdAt` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP, " +
                "`expiresAt` timestamp NOT NULL, INDEX `EXPIRES` (`expiresAt`), PRIMARY KEY (`id`)) ENGINE=InnoDB"
        );
        await queryRunner.query(
            "CREATE TABLE `node_command_delivery` (" +
                "`commandId` int NOT NULL, `processId` varchar(255) NOT NULL, `deliveredAt` timestamp NOT NULL, " +
                "`acknowledgedAt` timestamp NULL, `ok` tinyint NULL, `message` varchar(500) NULL, " +
                "PRIMARY KEY (`commandId`, `processId`)) ENGINE=InnoDB"
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query("DROP TABLE `node_command_delivery`");
        await queryRunner.query("DROP TABLE `node_command`");
    }
}
