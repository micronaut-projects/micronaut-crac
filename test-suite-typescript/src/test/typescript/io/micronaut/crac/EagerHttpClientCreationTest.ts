import { Property, Requires } from "java:io.micronaut.context.annotation";
import { Controller, Get } from "java:io.micronaut.http.annotation";
import { HttpClient } from "java:io.micronaut.http.client";
import { EmbeddedServer } from "java:io.micronaut.runtime.server";
import { MicronautTest } from "java:io.micronaut.test.extensions.junit5.annotation";
import { Inject } from "java:jakarta.inject";
import { Assertions, Test } from "java:org.junit.jupiter.api";

@MicronautTest
@Property({ name: "spec.name", value: "EagerHttpClientCreationTest" })
export class EagerHttpClientCreationTest {

    //tag::test[]
    @Inject private readonly server!: EmbeddedServer; // <1>

    private created?: HttpClient;

    private get client(): HttpClient { // <2>
        return this.created ??= this.server.getApplicationContext().createBean(HttpClient, this.server.getURL());
    }

    @Test
    async testClient(): Promise<void> {
        const client = this.client; // <3>
        try {
            Assertions.assertEquals("ok", await client.retrieve("/eager"));
        } finally {
            client.close();
        }
    }
    //end::test[]
}

@Requires({ property: "spec.name", value: "EagerHttpClientCreationTest" })
@Controller("/eager")
export class EagerController {

    @Get
    test(): string {
        return "ok";
    }
}
