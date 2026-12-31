# AidNexus local validation

## Expanded services after migration V4

Two temporary API nodes exercised the production profile with PostgreSQL/PostGIS and Redis.
The workflow tested a local OSRM route on a synthetic graph, GPS updates and removal,
refresh rotation, logout, search scope and a forecast cache entry. The extended validation
checked password reset and replay rejection, expired holds, Mailpit, simulated SMS,
Kafka offsets, Redis subscriber recovery, a database restore and HTTP 429 responses.
No real recipients were contacted. Local OSRM separately returned a 4,371 m route on the New Delhi extract.

| Local read burst | Worker limit | p95 |
| --- | ---: | ---: |
| 100 dashboard requests | 10 | 73.8 ms |
| 120 mixed requests | 20 | 116.7 ms |
| 120 mixed requests | 50 | 193.9 ms |
| 120 mixed requests | 100 | 146.2 ms |

Mixed requests rotated across dashboard, shortages, paginated requests, nearby shelters and
notifications on the two nodes with three relief requests stored. Worker limits are pool
sizes. These short runs include client and connection overhead. They are not a sustained
capacity test, a guarantee at 100 active clients, or evidence that additional workers improve latency.

## Earlier baseline

Run on 26 December 2026 using Docker Desktop, PostgreSQL 16, PostGIS 3.4.3,
Redis 7 and the Java 21 application image. The host Maven tests used JDK 24.

## Evidence

- All three Flyway migrations succeeded. The shelter_location spatial index exists.
  A 2 km query found one shelter and a 7 km query found both.
- Six standard Maven tests passed. A separate ComposeIT passed against two API nodes.
  The socket connected to the second node received an inbox signal after a request on
  the first. Redis reported two subscribers. The production OpenAPI endpoint returned 404.
- The isolated workflow checked role and owner restrictions, split reservations,
  competing claims on 100 units, blocked routes, delivery confirmation and retries.
- A PostgreSQL custom-format dump restored to a second database. The request count,
  reserved sum, audit count and non-null shelter geography count matched. This is a
  restore drill on synthetic records, not an ongoing backup or disaster recovery service.
- The inbox remained readable while test Redis was stopped. Both subscriptions
  returned after restart. Publishing during an outage was not measured.
- All 100 dashboard reads returned the expected result with 10 concurrent workers.
  Local end-to-end p95 was 92.3 ms and maximum was 97.6 ms with three requests in
  the database. This short read test does not establish a production throughput limit.

## Allocation experiment

PlannerComparisonTest uses seeds 1 through 10. Per seed there are 100 requests
for 50 units each, four equal-sized urgency groups and 10 warehouses holding 300
units each. Each warehouse-request pair has a 15% chance of being unavailable.
Both algorithms receive the same urgency order and eligible edges.

| Aggregate across ten scenarios | Nearest first | OR-Tools batch |
| --- | ---: | ---: |
| Units allocated out of 50,000 | 30,000 | 30,000 |
| Critical units allocated out of 12,500 | 12,500 | 12,500 |
| Allocation lines | 600 | 600 |
| Sum of units times straight-line kilometres | 323,768.7 | 254,287.0 |

The batch result reduced quantity-weighted distance by 21.5% in this dataset.
The experiment did not measure driving distance, fuel cost, arrival time or actual deliveries.

## Before public deployment

Review database privileges, secret storage, HTTPS, request limits, personal data handling,
monitoring and backup schedules. Validate sustained mixed workloads, failover and
recovery against deployment-specific objectives. The local API is bound to loopback.
