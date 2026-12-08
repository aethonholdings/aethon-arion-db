import { BaseEntity, Column, Entity, Index, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { ModelParamsDTO, OptimiserParameters, StateType } from "aethon-arion-pipeline";
import { OptimiserState } from "./optimiser-state.entity";
import { SimConfigParams } from "./sim-config-params.entity";

@Entity()
@Index("SIM_SET_EXPERIMENT", ["experimentId"])
export class SimSet extends BaseEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => SimConfigParams, (simConfigParams) => simConfigParams.simSets)
    @JoinColumn({ name: "simConfigParamsId", referencedColumnName: "id" })
    simConfigParams: SimConfigParams;

    @OneToMany(() => OptimiserState, (optimiserState) => optimiserState.simSet, {eager: true})
    optimiserStates: OptimiserState[];

    @Column({ type: "longtext", nullable: true })
    description: string;

    @Column()
    modelName: string;

    @Column()
    optimiserName: string;

    @Column()
    configuratorName: string;

    @Column({ type: "json" })
    optimiserParams: OptimiserParameters;

    @Column()
    state: StateType;

    @Column({ nullable: true })
    currentOptimiserStateId: number;

    // the experiment that created this SimSet (experiment.id); null for SimSets created on their own
    @Column({ type: "int", nullable: true })
    experimentId: number | null;

    // the grid cell (axis values) that produced this SimSet within its experiment; null outside grids
    @Column({ type: "json", nullable: true })
    cell: { [key: string]: any } | null;

}
