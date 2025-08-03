"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

export default function JobDetailsPage() {
  const params = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchJob() {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/jobs/${params?.id}`
        );
        if (!res.ok) throw new Error("Job not found");
        const data = await res.json();
        setJob(data);
      } catch (err) {
        console.error("Failed to fetch job", err);
        setJob(null);
      } finally {
        setLoading(false);
      }
    }

    if (params?.id) fetchJob();
  }, [params?.id]);

  if (loading)
    return <div className="text-center py-10 text-lg">Loading job...</div>;

  if (!job)
    return (
      <div className="text-center py-10 text-red-600 text-lg">
        Job not found.
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 text-gray-800">
      <h1 className="text-4xl font-bold mb-4 uppercase">{job.Title}</h1>

      <div className="space-y-2 text-lg">
        <p>
          <strong>🏢 Company:</strong> {job.Company}
        </p>
        <p>
          <strong>📍 City:</strong> {job.City}
        </p>
        <p>
          <strong>🕒 Job Type:</strong> {job["Job Type"]}
        </p>
        <p>
          <strong>💰 Salary:</strong> {job.Salary || "Not disclosed"}
        </p>
        {job.Experience && (
          <p>
            <strong>🧑‍💼 Experience:</strong> {job.Experience}
          </p>
        )}
        {job.Area && (
          <p>
            <strong>📌 Area:</strong> {job.Area}
          </p>
        )}
      </div>

      <div className="mt-6">
        <h2 className="text-2xl font-semibold mb-2">📝 Job Description</h2>
        <p className="whitespace-pre-line leading-relaxed text-gray-700">
          {job.Description}
        </p>
      </div>

      {job.Skills && (
        <div className="mt-6">
          <h3 className="text-xl font-semibold mb-1">Required Skills:</h3>
          <ul className="list-disc list-inside text-gray-700">
            {job.Skills.split(",").map((skill, i) => (
              <li key={i}>{skill.trim()}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8 flex gap-4">
        <button
          onClick={() => {
            const url = window.location.href;
            navigator.clipboard.writeText(url);
            alert("Job link copied to clipboard!");
          }}
          className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md text-lg font-medium hover:bg-gray-300 transition"
        >
          🔗 Share Job
        </button>

        <a
          href={job["Job URL"] || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-gray-900 text-white px-6 py-2 rounded-md text-lg font-medium hover:bg-gray-800 transition"
        >
          Apply Now
        </a>
      </div>
    </div>
  );
}
