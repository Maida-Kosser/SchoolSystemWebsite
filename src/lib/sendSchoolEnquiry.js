// Web3Forms calls this a public form key; it identifies the receiving form.
const formKey = "9684e928-9eff-4a52-8cd5-f4a91a564b6f";

export async function sendSchoolEnquiry(details) {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ access_key: formKey, ...details }),
  });
  const result = await response.json();
  if (!response.ok || !result.success)
    throw new Error("Submission was not accepted.");
}
