import { BaseEntity, Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

/**
 * An experiment: a named, stored request that created a set of SimSets (sim_set.experimentId), of one experiment
 * type (ExperimentType.id in the pipeline or a model package). `params` is the type's input as submitted, so that the
 * experiment can be duplicated or extended; its state and progress are derived from its SimSets, not stored.
 */
@Entity({ name: "experiment" })
@Index("EXPERIMENT_TYPE", ["type"])
export class Experiment extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "varchar", length: 255 })
    name: string;

    @Column({ type: "text", nullable: true })
    description: string | null;

    @Column({ type: "varchar", length: 64 })
    type: string;

    @Column({ type: "varchar", length: 64 })
    modelName: string;

    @Column({ type: "json" })
    params: any;

    // the experiment this one duplicates or extends
    @Column({ type: "int", nullable: true })
    parentExperimentId: number | null;

    @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
    createdAt: Date;
}
