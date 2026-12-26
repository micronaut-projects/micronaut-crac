import { Requires } from "java:io.micronaut.context.annotation";
import { OneObject } from "java:io.micronaut.context.typescript";
import { Singleton } from "java:jakarta.inject";

@Requires({ property: "spec.name", value: "OrderedResourceCheckpointSimulatorTest" })
//tag::bean[]
@OneObject
@Singleton
export class ResourceBean {

    private running = true; // <1>

    isRunning(): boolean {
        return this.running;
    }

    stop(): void {
        this.running = false;
    }

    start(): void {
        this.running = true;
    }
}
//end::bean[]
