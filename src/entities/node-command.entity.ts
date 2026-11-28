import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

/**
 * A command for node processes, queued from the analyst's Monitor and delivered in heartbeat replies (node plan step
 * 3.1). Addressed to one process (`scope` "process", `target` its node id), one instance ("instance", the instance
 * id) or the whole fleet ("fleet", no target). Each addressed process acknowledges it (`node_command_delivery`).
 */
@Entity({ name: "node_command" })
@Index("EXPIRES", ["expiresAt"])
export class NodeCommand extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;

    // pause, resume, drain, restart, set-processes
    @Column({ type: "varchar", length: 32 })
    type: string;

    // process, instance, fleet
    @Column({ type: "varchar", length: 16 })
    scope: string;

    @Column({ type: "varchar", length: 255, nullable: true })
    target: string | null;

    // arguments, e.g. { processes: 2 } for set-processes
    @Column({ type: "json", nullable: true })
    args: any;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    createdAt: Date;

    // processes first heard from after this do not receive the command
    @Column({ type: "timestamp" })
    expiresAt: Date;
}
