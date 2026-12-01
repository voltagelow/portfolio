import React from "react";

function Resume(props) {
  const {year, position, graduation, university, company, details,coursename} = props.resumeData;

  const renderDetails = () => String(details || "").split("\n").map((line, index) => {
    const text = line.replace(/<\/?strong>/g, "").trim();
    if (!text) return null;
    if (text === "Data Engineering" || text === "Machine Learning") {
      return <h6 className="mi-resume-subheading" key={index}>{text}</h6>;
    }
    return <p key={index}>{text.replace(/^•\s*/, "")}</p>;
  });

  return (
    <div className="mi-resume mt-30">
      <div className="mi-resume-summary">
        <h6 className="mi-resume-year">{year}</h6>
      </div>
      <div className="mi-resume-details">
        <h5>{position || graduation || coursename}</h5>
        <h6 className="mi-resume-company">{company || university}</h6>
        {renderDetails()}
      </div>
    </div>
  );
};

export default Resume;
