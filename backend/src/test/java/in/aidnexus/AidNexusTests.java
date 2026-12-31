package in.aidnexus;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

@org.springframework.test.context.ActiveProfiles("test")
@SpringBootTest(properties="spring.datasource.url=${TEST_DB_URL:jdbc:h2:mem:aid;MODE=PostgreSQL;DATABASE_TO_LOWER=TRUE;DB_CLOSE_DELAY=-1}")
class AidNexusTests {

	@Test
	void contextLoads() {
	}

}
