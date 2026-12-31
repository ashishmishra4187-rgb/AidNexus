package in.aidnexus.reporting;

import java.time.LocalDate;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class ForecastTest {
    @Test
    void sparseAndSeasonalDemand() {
        UUID id=UUID.randomUUID();
        var day=LocalDate.of(2026,12,26);
        double[] demand=new double[84];
        assertEquals(0,ForecastApi.estimate(id,day,demand).quantity());
        demand[83]=70;
        assertEquals(10,ForecastApi.estimate(id,day,demand).quantity());
        for (int i=0;i<84;i++) demand[i]=i%7==0?100:20;
        var prediction=ForecastApi.estimate(id,day,demand);
        assertEquals("WEEKLY_RIDGE",prediction.model());
        assertEquals(100,prediction.quantity());
    }
}
