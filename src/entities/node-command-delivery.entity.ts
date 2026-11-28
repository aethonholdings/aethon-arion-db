import { BaseEntity, Column, Entity, PrimaryColumn } from "typeorm";

/** The delivery of a node command to one process and its acknowledgement (node plan step 3.1). */
@Entity({ name: "node_command_delivery" })
export class NodeCommandDelivery extends BaseEntity {
    @PrimaryColumn({ type: "int" })
    commandId: number;

    @PrimaryColumn({ type: "varchar", length: 255 })
    processId: string;

    // last time the command was sent; resent until acknowledged
    @Column({ type: "timestamp" })
    deliveredAt: Date;

    @Column({ type: "timestamp", nullable: true })
    acknowledgedAt: Date | null;

    @Column({ type: "boolean", nullable: true })
    ok: boolean | null;

    @Column({ type: "varchar", length: 500, nullable: true })
    message: string | null;
}
