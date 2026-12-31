package in.aidnexus.common.exception;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.*;
import org.springframework.dao.DataIntegrityViolationException;

@RestControllerAdvice
public class ApiErrors {
    @ExceptionHandler({IllegalArgumentException.class, DomainException.class})
    ProblemDetail invalid(RuntimeException e) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.BAD_REQUEST, "Invalid request data");
    }

    @ExceptionHandler(org.springframework.web.server.ResponseStatusException.class)
    ProblemDetail assignmentConflict(org.springframework.web.server.ResponseStatusException e) {
        if (e.getStatusCode().value() != 409 || e.getReason() == null || !java.util.Set.of(
                "Already assigned", "Volunteer busy", "Vehicle busy", "Vehicle capacity exceeded",
                "Blocked route", "Provider must accept").contains(e.getReason())) throw e;
        return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, e.getReason());
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    ProblemDetail conflict() {
        return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT, "Duplicate or inconsistent data");
    }
}
