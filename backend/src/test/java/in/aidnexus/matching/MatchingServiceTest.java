package in.aidnexus.matching;

import in.aidnexus.common.exception.DomainException;
import in.aidnexus.geography.Coordinates;
import in.aidnexus.inventory.Stock;
import java.util.List;
import java.util.UUID;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class MatchingServiceTest {
    private final MatchingService service = new MatchingService();
    private final UUID water = UUID.randomUUID();
    private final Coordinates camp = new Coordinates(28, 77);
    private final Stock nearby = new Stock(UUID.randomUUID(), water, 50, 20);
    private final MatchingService.Candidate first = new MatchingService.Candidate(nearby, camp);

    @Test
    void splitsWithoutChangingStock() {
        var far = new MatchingService.Candidate(new Stock(UUID.randomUUID(), water, 100, 0),
                new Coordinates(28.1, 77));
        var plan = service.preview(water, 100, camp, List.of(far, first));
        assertEquals(List.of(30, 70), plan.suggestions().stream()
                .map(MatchingService.Suggestion::quantity).toList());
        assertEquals(0, plan.shortage());
        assertEquals(30, nearby.available());
    }

    @Test
    void reportsShortageAndIgnoresOtherResources() {
        var food = new MatchingService.Candidate(new Stock(UUID.randomUUID(), UUID.randomUUID(), 100, 0), camp);
        assertEquals(70, service.preview(water, 100, camp, List.of(first, food)).shortage());
    }

    @Test
    void rejectsDoubleCounting() {
        assertThrows(DomainException.class, () -> service.preview(water, 100, camp, List.of(first, first)));
        assertThrows(IllegalArgumentException.class, () -> nearby.reserve(31));
    }
}
