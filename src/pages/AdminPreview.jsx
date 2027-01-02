import Icon from "../components/common/Icon";
import { useState } from "react";
import { Button, Chip, Input } from "@heroui/react";
import { image } from "../data/school";

const sections = [
  { id: "overview", icon: "dashboard", label: "Overview" },
  { id: "admissions", icon: "mail", label: "Admission enquiries" },
  { id: "students", icon: "users", label: "Students" },
  { id: "updates", icon: "news", label: "School updates" },
  { id: "settings", icon: "settings", label: "Settings" },
];
const examples = [
  {
    name: "Ayesha Khan",
    grade: "Class 6",
    city: "Gujranwala",
    date: "12 Jan 2027",
    status: "New",
  },
  {
    name: "Sara Ali",
    grade: "Class 3",
    city: "Lahore",
    date: "11 Jan 2027",
    status: "In review",
  },
  {
    name: "Noor Fatima",
    grade: "Class 8",
    city: "Sialkot",
    date: "10 Jan 2027",
    status: "New",
  },
];

function EnquiryList({ search = "", compact = false }) {
  const rows = examples.filter((item) =>
    `${item.name} ${item.grade} ${item.city} ${item.status}`
      .toLowerCase()
      .includes(search.toLowerCase().trim()),
  );
  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Class</th>
            <th>City</th>
            <th>Received</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.slice(0, compact ? 3 : undefined).map((item) => (
            <tr key={item.name}>
              <td>
                <span className="admin-avatar">{item.name[0]}</span>
                <strong>{item.name}</strong>
              </td>
              <td>{item.grade}</td>
              <td>{item.city}</td>
              <td>{item.date}</td>
              <td>
                <Chip
                  size="sm"
                  variant="flat"
                  color={item.status === "New" ? "success" : "warning"}
                >
                  {item.status}
                </Chip>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!rows.length && (
        <p className="admin-empty">No sample enquiries match your search.</p>
      )}
    </div>
  );
}

export default function AdminPreview() {
  const [active, setActive] = useState("overview");
  const [search, setSearch] = useState("");
  const current = sections.find((section) => section.id === active);
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <a className="admin-brand" href="./">
          <img src={image("light-logo.png")} alt="" />
          <span>
            GSG <small>ADMIN PORTAL</small>
          </span>
        </a>
        <p className="admin-nav-label">WORKSPACE</p>
        <nav aria-label="Admin navigation">
          {sections.map((item) => (
            <button
              type="button"
              key={item.id}
              className={
                active === item.id
                  ? "admin-nav-item selected"
                  : "admin-nav-item"
              }
              aria-current={active === item.id ? "page" : undefined}
              onClick={() => {
                setActive(item.id);
                setSearch("");
              }}
            >
              <span aria-hidden="true"><Icon name={item.icon} /></span>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="admin-side-bottom">
          <p>School management</p>
          <span>Designed for a more organised school day.</span>
          <a href="./"><Icon name="arrowLeft" /> Back to website</a>
        </div>
      </aside>
      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <p className="admin-breadcrumb">
              School management <span>/</span> {current.label}
            </p>
            <h1>{current.label}</h1>
          </div>
          <div className="admin-profile">
            <span className="admin-profile-avatar">A</span>
            <div>
              <strong>School Admin</strong>
              <small>Administrator</small>
            </div>
          </div>
        </header>
        <div className="admin-content">
          <div className="admin-preview-note" role="note">
            <strong>Frontend preview</strong>
            <span>
              Sample information only. Login, database and live records will be
              connected later.
            </span>
          </div>
          {active === "overview" && (
            <>
              <section className="admin-welcome">
                <div>
                  <p className="admin-eyebrow">WELCOME TO YOUR WORKSPACE</p>
                  <h2>
                    A little more organised,
                    <br />
                    every school day.
                  </h2>
                  <p>
                    Keep an eye on admissions and school activity in one place.
                  </p>
                  <Button
                    className="admin-welcome-button"
                    onPress={() => setActive("admissions")}
                  >
                    Explore enquiries <Icon name="arrowRight" />
                  </Button>
                </div>
                <div className="admin-welcome-mark" aria-hidden="true">
                  <Icon name="sparkle" />
                </div>
              </section>
              <div className="admin-section-heading">
                <div>
                  <p className="admin-eyebrow">AT A GLANCE</p>
                  <h2>School overview</h2>
                </div>
                <span>Sample figures</span>
              </div>
              <div className="admin-stats">
                {[
                  {
                    icon: "users",
                    label: "Total students",
                    value: "248",
                    note: "Across all classes",
                  },
                  {
                    icon: "mail",
                    label: "New enquiries",
                    value: "12",
                    note: "Awaiting a response",
                  },
                  {
                    icon: "news",
                    label: "School updates",
                    value: "8",
                    note: "Shared with families",
                  },
                  {
                    icon: "clock",
                    label: "In review",
                    value: "4",
                    note: "Admission enquiries",
                  },
                ].map((stat) => (
                  <article className="admin-stat" key={stat.label}>
                    <span className="admin-stat-icon"><Icon name={stat.icon} /></span>
                    <p>{stat.label}</p>
                    <strong>{stat.value}</strong>
                    <small>{stat.note}</small>
                  </article>
                ))}
              </div>
              <div className="admin-grid">
                <section className="admin-card">
                  <div className="admin-card-heading">
                    <div>
                      <h2>Recent enquiries</h2>
                      <p>A quick look at recent admission interest.</p>
                    </div>
                    <button onClick={() => setActive("admissions")}>
                      View all <Icon name="arrowRight" />
                    </button>
                  </div>
                  <EnquiryList compact />
                </section>
                <section className="admin-card admin-reminders">
                  <p className="admin-eyebrow">YOUR WORKSPACE</p>
                  <h2>Everything in its place.</h2>
                  <p>
                    Review admission enquiries, organise student records and
                    prepare school updates from one dashboard.
                  </p>
                  <div>
                    <span>01</span> Follow up on enquiries
                  </div>
                  <div>
                    <span>02</span> Keep records up to date
                  </div>
                  <div>
                    <span>03</span> Share school news
                  </div>
                </section>
              </div>
            </>
          )}
          {active === "admissions" && (
            <section className="admin-card admin-full">
              <div className="admin-card-heading">
                <div>
                  <p className="admin-eyebrow">ADMISSIONS</p>
                  <h2>Admission enquiries</h2>
                  <p>Review incoming requests from families.</p>
                </div>
                <Chip variant="flat">Sample data</Chip>
              </div>
              <Input
                aria-label="Search sample enquiries"
                placeholder="Search by name, class or city"
                value={search}
                onValueChange={setSearch}
                isClearable
                onClear={() => setSearch("")}
                className="admin-search"
                variant="bordered"
              />
              <EnquiryList search={search} />
            </section>
          )}
          {active === "students" && (
            <section className="admin-card admin-placeholder">
              <span className="admin-placeholder-icon"><Icon name="users" /></span>
              <p className="admin-eyebrow">STUDENT RECORDS</p>
              <h2>A place for every student.</h2>
              <p>
                Student profiles and records will appear here when the database
                is connected.
              </p>
              <Chip variant="flat">Coming with backend</Chip>
            </section>
          )}
          {active === "updates" && (
            <section className="admin-card admin-placeholder">
              <span className="admin-placeholder-icon"><Icon name="news" /></span>
              <p className="admin-eyebrow">SCHOOL UPDATES</p>
              <h2>Share what matters.</h2>
              <p>
                Prepare and manage announcements here once publishing is
                connected.
              </p>
              <Chip variant="flat">Coming with backend</Chip>
            </section>
          )}
          {active === "settings" && (
            <section className="admin-card admin-placeholder">
              <span className="admin-placeholder-icon"><Icon name="settings" /></span>
              <p className="admin-eyebrow">PORTAL SETTINGS</p>
              <h2>Make it yours.</h2>
              <p>
                Admin account and school settings will be available after secure
                login is added.
              </p>
              <Chip variant="flat">Coming with backend</Chip>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
