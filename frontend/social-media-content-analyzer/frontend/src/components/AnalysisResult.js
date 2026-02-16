import React from 'react';
import '../styles/AnalysisResult.css';

const AnalysisResult = ({ analysis }) => {
  const sections = analysis.split('\n').filter(line => line.trim() !== '');
  
  const getScoreColor = (score) => {
    if (score >= 80) return '#4caf50';
    if (score >= 60) return '#ff9800';
    return '#f44336';
  };

  const extractScore = () => {
    const scoreLine = sections.find(s => s.includes('Score:'));
    if (scoreLine) {
      const match = scoreLine.match(/\d+/);
      return match ? parseInt(match[0]) : null;
    }
    return null;
  };

  const score = extractScore();

  return (
    <div className="analysis-container">
      <h3>📈 Engagement Analysis & Suggestions</h3>
      
      {score && (
        <div className="score-container">
          <div 
            className="score-circle" 
            style={{ 
              background: `conic-gradient(${getScoreColor(score)} ${score * 3.6}deg, #f0f0f0 0deg)` 
            }}
          >
            <span>{score}</span>
          </div>
          <p>Engagement Score</p>
        </div>
      )}
      
      <div className="analysis-content">
        {sections.map((section, index) => {
          if (section.includes('Score:')) {
            return null; // Skip as we show score separately
          }
          
          if (section.includes('Tip:') || section.includes('Suggestion:')) {
            return (
              <div key={index} className="suggestion-item">
                <span className="suggestion-icon">💡</span>
                <span>{section}</span>
              </div>
            );
          }
          
          if (section.includes('Quick Tips:')) {
            return (
              <div key={index} className="tips-header">
                <h4>🎯 Quick Tips</h4>
              </div>
            );
          }
          
          return (
            <div key={index} className="analysis-line">
              {section}
            </div>
          );
        })}
      </div>
      
      <div className="analysis-footer">
        ✨ Pro Move : Ready to level up? Try these tips to improve your engagement!
      </div>
    </div>
  );
};

export default AnalysisResult;