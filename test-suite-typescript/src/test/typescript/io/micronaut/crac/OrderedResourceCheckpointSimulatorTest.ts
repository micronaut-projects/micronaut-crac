import { BeanContext } from "java:io.micronaut.context";
import { Property } from "java:io.micronaut.context.annotation";
import { CheckpointSimulator } from "java:io.micronaut.crac.test";
import { MicronautTest } from "java:io.micronaut.test.extensions.junit5.annotation";
import { Inject } from "java:jakarta.inject";
import { Assertions, Test } from "java:org.junit.jupiter.api";
import { ResourceBean } from "./ResourceBean";

@MicronautTest
@Property({ name: "spec.name", value: "OrderedResourceCheckpointSimulatorTest" })
export class OrderedResourceCheckpointSimulatorTest {

    //tag::test[]
    @Inject private readonly ctx!: BeanContext;

    @Test
    testCustomOrderedResourceUsingCheckpointSimulator(): void {
        const myBean = this.ctx.getBean(ResourceBean);
        const checkpointSimulator = this.ctx.getBean(CheckpointSimulator); // <1>
        Assertions.assertTrue(myBean.isRunning());

        checkpointSimulator.runBeforeCheckpoint(); // <2>
        Assertions.assertFalse(myBean.isRunning());

        checkpointSimulator.runAfterRestore(); // <3>
        Assertions.assertTrue(myBean.isRunning());
    }
    //end::test[]
}
