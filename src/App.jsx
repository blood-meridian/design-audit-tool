import { useState } from 'react';
import { rubric } from './rubric';
import './App.css';

function App() {
  const [scores, setScores] = useState({});
  const [report, setReport] = useState(null);

  // Initialize scores when component loads
  if (Object.keys(scores).length === 0) {
    const initialScores = {};
    rubric.criteria.forEach(criterion => {
      initialScores[criterion.id] = 0;
    });
    setScores(initialScores);
  }

  // Handle score change
  const handleScoreChange = (criterionId, value) => {
    setScores({
      ...scores,
      [criterionId]: parseInt(value)
    });
  };

  // Generate report
  const generateReport = () => {
    let totalScore = 0;
    let maxScore = 0;

    rubric.criteria.forEach(criterion => {
      const score = scores[criterion.id] || 0;
      totalScore += score * criterion.weight;
      maxScore += 10 * criterion.weight;
    });

    const percentage = Math.round((totalScore / maxScore) * 100);

    setReport({
      scores,
      totalScore: Math.round(totalScore),
      percentage,
      timestamp: new Date().toLocaleDateString()
    });
  };

  return (
    <div className="container">
      <h1>Design Output Audit Framework</h1>
      <p className="subtitle">Evaluate design quality systematically</p>

      {!report ? (
        <div className="form-section">
          <h2>Score Each Criterion</h2>
          <p className="instruction">Rate each area on a scale of 0–10</p>

          {rubric.criteria.map(criterion => (
            <div key={criterion.id} className="criterion">
              <label htmlFor={criterion.id}>
                <strong>{criterion.name}</strong>
                <span className="description">{criterion.description}</span>
              </label>
              <div className="input-group">
                <input
                  id={criterion.id}
                  type="range"
                  min="0"
                  max="10"
                  value={scores[criterion.id] || 0}
                  onChange={(e) => handleScoreChange(criterion.id, e.target.value)}
                  className="slider"
                />
                <span className="score-display">{scores[criterion.id] || 0}</span>
              </div>
            </div>
          ))}

          <button onClick={generateReport} className="btn-generate">
            Generate Report
          </button>
        </div>
      ) : (
        <div className="report-section">
          <h2>Audit Report</h2>
          <div className="score-card">
            <div className="overall-score">
              <div className="percentage">{report.percentage}%</div>
              <div className="label">Overall Score</div>
            </div>
          </div>

          <div className="breakdown">
            <h3>Breakdown by Criterion</h3>
            {rubric.criteria.map(criterion => (
              <div key={criterion.id} className="breakdown-item">
                <span>{criterion.name}</span>
                <span className="score">{report.scores[criterion.id]}/10</span>
              </div>
            ))}
          </div>

          <p className="timestamp">Report generated: {report.timestamp}</p>

          <button onClick={() => setReport(null)} className="btn-back">
            Score Another Design
          </button>
        </div>
      )}
    </div>
  );
}

export default App;