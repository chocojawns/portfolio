// CIS 310 portfolio configuration. Edit this file to update your profile and projects.
window.PORTFOLIO_DATA = {
  "name": "Andy Johnson",
  "tagline": "I like figuring out how things work — and making them work better.",
  "about": "I’m Andy, an Anderson University student studying data and computer analytics. What draws me to technology is the challenge of figuring out why something works, where it breaks, and how to improve it. I enjoy taking complicated problems apart and building practical solutions. This portfolio is a collection of what I’m learning along the way.",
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
      "tagline": "From a paper DMV form to a working PostgreSQL database.",
      "summary": "How do you turn a four-section vehicle title and registration form into a database without repeating information or losing important business rules? Our CIS 310 team built a relational model, normalized the tables to 3NF, and used fictional data to test the design. Five SQL queries demonstrate how the database can answer practical business questions.",
      "tools": [
        "PostgreSQL",
        "SQL",
        "pgAdmin 4",
        "Draw.io",
        "PowerPoint"
      ],
      "team": "Three-person CIS 310 group project",
      "myContribution": "I designed and implemented Section 1, including applications, vehicles, owners, addresses, and transaction selections. I also helped integrate the four sections and verify the database. One design decision was replacing four separate address relationships with a bridge table to make the model easier to read and reuse. AI assisted with diagrams, SQL drafting, and fictional data; the team reviewed and tested the work.",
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
