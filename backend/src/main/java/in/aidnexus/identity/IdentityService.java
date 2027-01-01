package in.aidnexus.identity;

import java.util.UUID;
import in.aidnexus.notification.NotificationService;
import in.aidnexus.reporting.AuditLog;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.time.Instant;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.context.annotation.Bean;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationRunner;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
@RestController
@RequestMapping("/api")
@Transactional
public class IdentityService {
    @org.springframework.beans.factory.annotation.Autowired
    private in.aidnexus.config.AdminFactor factor;
    @org.springframework.beans.factory.annotation.Autowired
    private in.aidnexus.config.LoginHistory history;
    private final AuditLog audit;
    private final IdentityRepository accounts;
    private final BCryptPasswordEncoder passwords;
    private final Sessions sessions;
    private final ApplicationEventPublisher events;
    private final Actor actor;
    private final NotificationService notifications;

    public IdentityService(AuditLog audit, IdentityRepository accounts, BCryptPasswordEncoder passwords,
                           Sessions sessions, Actor actor, ApplicationEventPublisher events, NotificationService notifications) {
        this.notifications = notifications;
        this.audit = audit;
        this.accounts = accounts;
        this.passwords = passwords;
        this.sessions = sessions;
        this.events = events;
        this.actor = actor;
    }

    public record Credentials(@Email @NotBlank @Size(max=254) String email,
                              @NotBlank @Size(min=8,max=72) String password) {
        public Credentials {
            if (email != null) email = email.trim().toLowerCase(java.util.Locale.ROOT);
            if (password != null && password.getBytes(java.nio.charset.StandardCharsets.UTF_8).length > 72)
                throw new IllegalArgumentException();
        }
    }

    @Bean
    static ApplicationRunner bootstrap(IdentityRepository accounts, BCryptPasswordEncoder passwords,
            @Value("${aid.admin-email}") String email, @Value("${aid.admin-password}") String password) {
        return args -> {
            if (email.isBlank() && password.isBlank()) return;
            var c = new Credentials(email,password);
            if (email.isBlank() || password.isBlank() || password.length()<12)
                throw new IllegalStateException("Set both admin credentials and use 12+ characters");
            var existing = accounts.byEmail(c.email());
            if (existing.isEmpty()) accounts.create(c.email(), passwords.encode(password), Role.ADMIN, null);
            else if (!"ADMIN".equals(existing.getFirst().get("user_role")))
                throw new IllegalStateException("Admin email already registered by another user");
        };
    }

    public record Registration(@NotBlank @Size(max=120) String fullName,
                               @Email @NotBlank @Size(max=254) String email,
                               @NotBlank @Size(min=8,max=16) String password, Role requestedRole) {}

    @PostMapping("/auth/register")
    public Map<String,String> register(@Valid @RequestBody Registration input) {
        var credentials = new Credentials(input.email(), input.password());
        if (input.requestedRole() == Role.ADMIN) throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        UUID id = accounts.create(credentials.email(), passwords.encode(credentials.password()), Role.CITIZEN, input.fullName().strip());
        if (input.requestedRole() != null && input.requestedRole() != Role.CITIZEN) {
            submitApplication(id, input.requestedRole());
            return Map.of("ticket", sessions.startApproval(id));
        }
        return Map.of();
    }

    public record Approval(@NotBlank @Size(max=128) String ticket) {}

    @PostMapping("/auth/approval")
    public Map<String,String> approval(@Valid @RequestBody Approval input) {
        return sessions.checkApproval(input.ticket());
    }

    private void submitApplication(UUID id, Role role) {
        accounts.apply(id, role);
        notifications.admins("New " + role + " application. Review it in Users and roles.");
    }

    @PreAuthorize("hasRole('CITIZEN')")
    @PostMapping("/me/application")
    public void apply(@RequestParam Role role) {
        submitApplication(actor.id(), role);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/users/{id}/application")
    public void review(@PathVariable UUID id, @RequestParam boolean approve) {
        Role role = accounts.review(id, approve);
        if (approve) sessions.revoke(id);
        audit.record(id, (approve ? "APPROVED_" : "REJECTED_") + role);
        notifications.send(id, "Your " + role + " application was " +
                (approve ? "approved. Your workspace is ready." : "rejected. You still have citizen access."));
    }

    public record NameUpdate(@NotBlank @Size(max=120) String fullName) {}

    @PutMapping("/me/name")
    public Map<String,Object> updateName(@Valid @RequestBody NameUpdate input) {
        UUID id = actor.id();
        accounts.updateName(id, input.fullName().strip());
        return accounts.profile(id);
    }

    @PostMapping("/auth/login")
    public Map<String,String> login(@Valid @RequestBody Credentials input, jakarta.servlet.http.HttpServletRequest request) {
        var rows = accounts.byEmail(input.email());
        if (rows.isEmpty() || !passwords.matches(input.password(), (String)rows.getFirst().get("password_hash")))
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        if ("ADMIN".equals(rows.getFirst().get("user_role")) && factor.required()) {
            UUID id = (UUID) rows.getFirst().get("id");
            var next = factor.check(id, request);
            if (next != null) return next;
            sessions.revoke(id);
        }
        history.record((UUID)rows.getFirst().get("id"));
        return sessions.issue(rows.getFirst());
    }

    public record Refresh(@NotBlank @Size(max=128) String refreshToken) {}
    public record Forgot(@NotBlank @Email @Size(max=254) String email) {}
    public record Reset(@NotBlank @Size(max=128) String token, @NotBlank @Size(min=8,max=16) String password) {}
    public record RecoveryMail(String email, String token) {}

    @PostMapping("/auth/refresh")
    public Map<String,String> refresh(@Valid @RequestBody Refresh input) {
        return sessions.rotate(input.refreshToken());
    }

    @PostMapping("/auth/logout")
    public void logout(@AuthenticationPrincipal Jwt jwt) {
        sessions.logout(jwt.getClaimAsString("sid"));
    }

    @PostMapping("/auth/forgot-password")
    @ResponseStatus(HttpStatus.ACCEPTED)
    public void forgot(@Valid @RequestBody Forgot input) {
        var email = input.email().trim().toLowerCase(java.util.Locale.ROOT);
        accounts.byEmail(email).stream().findFirst().ifPresent(row ->
                events.publishEvent(new RecoveryMail(email,sessions.resetToken((UUID)row.get("id")))));
    }

    @PostMapping("/auth/reset-password")
    public void reset(@Valid @RequestBody Reset input) {
        if (input.password().getBytes(java.nio.charset.StandardCharsets.UTF_8).length>72)
            throw new IllegalArgumentException();
        sessions.changePassword(input.token(),passwords.encode(input.password()));
    }

    @GetMapping("/auth/history")
    public List<Long> history() { return history.list(actor.id()); }

    @PostMapping("/auth/logout-all")
    public void revokeAll() { sessions.revoke(actor.id()); }

    @GetMapping("/me")
    public Map<String,Object> me() { return accounts.profile(actor.id()); }

    public record Preferences(boolean email, @Pattern(regexp="[+][1-9][0-9]{7,14}") String verifiedPhone) {}

    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/users/{id}/alerts")
    public void preferences(@PathVariable UUID id,@Valid @RequestBody Preferences preferences) {
        accounts.preferences(id,preferences.email(),preferences.verifiedPhone());
        audit.record(id,"ALERT_PREFERENCES");
    }

    @DeleteMapping("/me/alerts")
    public void unsubscribe() {
        accounts.preferences(actor.id(),false,null);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/users")
    public List<Map<String,Object>> users() { return accounts.users(); }

    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/users/{id}/role")
    public void grant(@PathVariable UUID id, @RequestParam Role role) {
        accounts.promote(id,role);
        sessions.revoke(id);
        audit.record(id,"ROLE_"+role);
    }
}
