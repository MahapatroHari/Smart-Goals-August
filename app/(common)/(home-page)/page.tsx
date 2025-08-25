import BasicForm from "../_components/BasicForm/BasicForm";
import styles from "./page.module.scss";

interface Candidate {
  id: number;
  title: { rendered: string };
  acf?: {
    first_name?: string;
    last_name?: string;
    email?: string;
    resume?: string;
  };
}

const fetchCandidates = async (): Promise<Candidate[]> => {
  const res = await fetch(
    "https://harishankarkp.free.nf/wp-json/wp/v2/candidates",
    { cache: "no-store" }
  );
  if (!res.ok) throw new Error("Failed to fetch candidates");
  return res.json();
};

const Page = async () => {
  let candidates: Candidate[] = [];
  let error = "";

  try {
    candidates = await fetchCandidates();
  } catch (e: unknown) {
    if (e instanceof Error) {
      error = e.message;
    } else {
      error = "Unable to fetch candidates";
    }
  }

  return (
    <div className="container">
      <BasicForm />
      <h2 style={{ marginTop: "2rem" }}>Candidates List</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {candidates.length > 0 ? (
        <div className={styles.tableWrapper}>
          <table border={1} cellPadding={10} style={{ marginTop: "1rem" }}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Full Name</th>
                <th>Email</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {candidates.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>
                    {c.acf?.first_name} {c.acf?.last_name}
                  </td>
                  <td>{c.acf?.email}</td>
                  {c.acf?.resume ? (
                    <td>
                      <a target="_blank" href={c.acf?.resume}>
                        Resume
                      </a>
                    </td>
                  ) : (
                    <td></td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No candidates yet.</p>
      )}
    </div>
  );
};

export default Page;
