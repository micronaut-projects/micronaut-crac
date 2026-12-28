plugins {
    `java-library`
    id("io.micronaut.build.internal.crac-test-suite")
    id("io.micronaut.build.internal.typescript")
}

dependencies {
    testImplementation("io.micronaut:micronaut-context-typescript")
    testImplementation(projects.micronautCrac)
    testImplementation(mnTest.micronaut.test.junit5)

    testRuntimeOnly("org.junit.jupiter:junit-jupiter-engine")
}
