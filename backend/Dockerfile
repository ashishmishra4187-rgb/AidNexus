ARG ARTIFACT=build
FROM maven:3.10.2-eclipse-temurin-27 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN --mount=type=cache,target=/root/.m2 mvn -B -ntp package

FROM scratch AS verified
COPY target/*.jar /app/target/

FROM ${ARTIFACT} AS artifact

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=artifact /app/target/*.jar app.jar
USER 10001:10001
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
