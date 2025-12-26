import { analyzeResume } from "../services/mockAI.service"

const Resume = () => {
  const result = analyzeResume()

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Resume Analyzer</h1>

      <p className="text-2xl font-bold">Score: {result.score}%</p>

      <h3 className="mt-4 font-semibold">Matched Skills</h3>
      <ul className="list-disc ml-5">
        {result.matched.map(s => (
          <li key={s}>{s}</li>
        ))}
      </ul>

      <h3 className="mt-4 font-semibold">Missing Skills</h3>
      <ul className="list-disc ml-5">
        {result.missing.map(s => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </div>
  )
}

export default Resume
