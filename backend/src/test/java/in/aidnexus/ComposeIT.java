package in.aidnexus;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.condition.EnabledIfEnvironmentVariable;

/** Run explicitly only against a fresh, isolated Compose validation project. */
@EnabledIfEnvironmentVariable(named="AID_VALIDATION_PORT",matches="[0-9]+")
class ComposeIT {
    @Test
    void productionProfileAcrossTwoNodes() throws Exception {
        var workflow = new WorkflowTest();
        workflow.port = Integer.parseInt(System.getenv("AID_VALIDATION_PORT"));
        workflow.socketPort = Integer.parseInt(System.getenv("AID_SOCKET_PORT"));
        workflow.reliefLifecycle();
    }
}
