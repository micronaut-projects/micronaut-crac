import { Requires } from "java:io.micronaut.context.annotation";
import { OrderedResource } from "java:io.micronaut.crac";
import { Singleton } from "java:jakarta.inject";
import { Context, Resource } from "java:org.crac";
import { ResourceBean } from "./ResourceBean";

@Requires({ property: "spec.name", value: "OrderedResourceCheckpointSimulatorTest" })
//tag::resource[]
@Singleton
export class ResourceBeanResource implements OrderedResource.Required { // <1>

    constructor(private readonly resourceBean: ResourceBean) {
    }

    beforeCheckpoint(context: Context<Resource>): void { // <2>
        this.resourceBean.stop();
    }

    afterRestore(context: Context<Resource>): void { // <3>
        this.resourceBean.start();
    }
}
//end::resource[]
