const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/incidents", async (req, res) => {
  const { title, service, severity } = req.body;

  if (!title || !service || !severity) {
    return res.status(400).json({
      error: "title, service and severity are required"
    });
  }

  const incident = await prisma.incident.create({
    data: req.body
  });

  res.json(incident);
});


app.get("/api/incidents", async (req, res) => {
  let { page = 1, limit = 10, search, severity, status, sortBy = "createdAt", order = "desc" } = req.query;

  page = Number(page);
  limit = Number(limit);

  const where = {
    AND: [
      severity ? { severity } : {},
      status ? { status } : {},
      search
        ? {
            OR: [
              { title: { contains: search, mode: "insensitive" } },
{ service: { contains: search, mode: "insensitive" } }

            ]
          }
        : {}
    ]
  };

  const incidents = await prisma.incident.findMany({
    where,
    orderBy: { [sortBy]: order },
    skip: (page - 1) * limit,
    take: limit
  });

  const total = await prisma.incident.count({ where });

  res.json({
    data: incidents,
    total,
    page,
    pages: Math.ceil(total / limit)
  });
});

app.get("/api/incidents/:id", async (req, res) => {
  const incident = await prisma.incident.findUnique({
    where: { id: req.params.id }
  });
  res.json(incident);
});

app.patch("/api/incidents/:id", async (req, res) => {
  const incident = await prisma.incident.update({
    where: { id: req.params.id },
    data: req.body
  });
  res.json(incident);
});

app.listen(5000, () => console.log("SERVER STARTED http://localhost:5000"));
