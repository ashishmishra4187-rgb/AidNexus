package in.aidnexus.reporting;

public record Dashboard(long totalRequests, long confirmedRequests, long openCriticalRequests,
                        long activeDeliveries, long activeVolunteers) {
    @com.fasterxml.jackson.annotation.JsonProperty("fulfilmentPercent")
    public double fulfilmentPercent() {
        return totalRequests==0 ? 0 : Math.round(10000.0*confirmedRequests/totalRequests)/100.0;
    }
}
