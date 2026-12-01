import { BaseEntity, Column, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { SimConfig } from "./sim-config.entity";

/**
 * A dispatch ticket: one simulation run of a SimConfig handed to a calculation node. The ticket id is returned to
 * the node with the job and posted back with the result, which makes result posting idempotent; the runIndex
 * (1-based, per SimConfig) seeds the node's random streams so that every run is distinct and reproducible.
 */
@Entity()
@Index("SIMCONFIG_RUNINDEX", ["simConfigId", "runIndex"], { unique: true })
@Index("RUN_COMPLETED_AT", ["completedAt"])
@Index("RUN_DISPATCHED_AT", ["dispatchedAt"])
@Index("RUN_SIMCONFIG_COMPLETED_AT", ["simConfigId", "completedAt"])
export class Run extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => SimConfig, (simConfig) => simConfig.runs, { onDelete: "CASCADE" })
    @JoinColumn({ name: "simConfigId", referencedColumnName: "id" })
    simConfig: SimConfig;

    @Column()
    simConfigId: number;

    @Column()
    runIndex: number;

    @Column()
    nodeId: string;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    dispatchedAt: Date;

    @Column({ type: "timestamp", nullable: true })
    completedAt: Date;

    @Column({ nullable: true })
    resultId: number;

    // set when the node reports that the run failed (e.g. the simulation threw); a simConfig whose runs keep failing
    // is marked failed instead of being dispatched forever
    @Column({ type: "timestamp", nullable: true })
    failedAt: Date;

    @Column({ type: "text", nullable: true })
    error: string;

    // the run is the dispatched node's until then; its heartbeats renew it. An expired run without a result is
    // handed out again (same runIndex, so the same random streams) instead of a new run
    @Column({ type: "timestamp", nullable: true })
    leaseExpiresAt: Date | null;

    // times the run was handed out again after its lease expired
    @Column({ type: "int", default: 0 })
    reissueCount: number;
}
