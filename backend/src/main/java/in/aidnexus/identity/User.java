package in.aidnexus.identity;

import java.util.Set;
import java.util.UUID;

public record User(UUID id, String email, Set<Role> roles) {
    public User { roles = Set.copyOf(roles); }
}
