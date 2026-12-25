FROM eclipse-temurin:21-jdk-jammy AS build

WORKDIR /workspace
COPY .mvn/ .mvn/
COPY mvnw pom.xml ./
COPY src/ src/
RUN chmod +x ./mvnw && ./mvnw --batch-mode clean package

FROM eclipse-temurin:21-jre-jammy

WORKDIR /app
COPY --chown=10001:10001 --from=build /workspace/target/portfolio-backend-1.0-SNAPSHOT.jar app.jar
USER 10001:10001
EXPOSE 7070
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
