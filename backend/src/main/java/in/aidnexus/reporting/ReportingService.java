package in.aidnexus.reporting;

import java.util.List;
import java.util.Map;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.constraints.*;

@RestController
@RequestMapping("/api")
@Transactional
public class ReportingService {
    private final ReportingRepository reports;

    public ReportingService(ReportingRepository reports) {
        this.reports = reports;
    }

    @GetMapping("/dashboard")
    @PreAuthorize("hasRole('ADMIN')")
    public Dashboard overview() { return reports.aggregate(); }

    @GetMapping("/shortages")
    @PreAuthorize("hasRole('ADMIN')")
    public List<Map<String,Object>> shortages() { return reports.shortages(); }
}
