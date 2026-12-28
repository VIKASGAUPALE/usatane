import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <section style={{ maxWidth: "900px", margin: "40px auto", textAlign: "center" }}>
    <h1>पृष्ठ सापडले नाही</h1>
    <p>विनंती केलेले पृष्ठ उपलब्ध नाही. मुख्य पृष्ठावर परत जा.</p>
    <Link to="/">मुख्य पृष्ठ</Link>
  </section>
);

export default NotFound;
