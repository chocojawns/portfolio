// CIS 310 portfolio configuration. Edit this file to update your profile and projects.
window.PORTFOLIO_DATA = {
  "name": "Andy Johnson",
  "tagline": "Turning paper forms into normalized relational databases and practical SQL queries.",
  "about": "I am an Anderson University student interested in data analytics, relational database design, and solving practical problems with technology. This portfolio highlights my coursework in data modeling, PostgreSQL, normalization, and SQL.",
  "contact": [
    {
      "label": "github",
      "value": "github.com/chocojawns",
      "href": "https://github.com/chocojawns"
    }
  ],
  "projects": [
    {
      "title": "SCDMV Form 400 — Relational Database",
      "tagline": "Digitizing South Carolina vehicle title and registration applications in PostgreSQL.",
      "summary": "Our CIS 310 team modeled the four sections of SCDMV Form 400 as an integrated relational database. The project includes a Crow’s Foot ERD, 3NF dependency analysis, database constraints, fictional test data, and five business queries covering submission methods, estimated title fees, plate inventory, donations, and estimated amounts due.",
      "tools": [
        "PostgreSQL",
        "SQL",
        "pgAdmin 4",
        "Draw.io",
        "PowerPoint"
      ],
      "team": "Three-person CIS 310 group project",
      "myContribution": "I designed and implemented Section 1, covering applications, vehicles, owners, addresses, and transaction selections. I also helped combine the four sections, verify the database, and document the design. AI assisted with diagram generation, SQL drafting, and fictional data; the team reviewed and tested the work.",
      "links": [
        {
          "label": "ERD (image)",
          "href": "assets/project1/erd.png"
        },
        {
          "label": "create.sql",
          "href": "assets/project1/create.sql"
        },
        {
          "label": "queries.sql",
          "href": "assets/project1/queries.sql"
        },
        {
          "label": "presentation.pdf",
          "href": "assets/project1/presentation.pdf"
        }
      ]
    }
  ]
};
