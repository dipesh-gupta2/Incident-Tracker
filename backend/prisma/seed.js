const { PrismaClient } = require("@prisma/client");
const { faker } = require("@faker-js/faker");

const prisma = new PrismaClient();

async function main() {
  const services = ["Auth Service","Payment Gateway","Database","API Gateway","Notification Service"];
  const severities = ["SEV1","SEV2","SEV3","SEV4"];

  for (let i = 0; i < 200; i++) {
    await prisma.incident.create({
      data: {
        title: faker.hacker.phrase(),
        service: faker.helpers.arrayElement(services),
        severity: faker.helpers.arrayElement(severities),
        owner: faker.person.firstName(),
        summary: faker.lorem.sentence(),
      },
    });
  }

  console.log("200 incidents inserted");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
