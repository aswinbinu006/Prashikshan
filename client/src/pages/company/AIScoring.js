import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { 
  SparklesIcon,
  UserGroupIcon,
  ChartBarIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

// Components
import LoadingSpinner from '../../components/LoadingSpinner';

const AIScoring = () => {
  const [selectedInternship, setSelectedInternship] = useState('');
  const [scoringInProgress, setScoringInProgress] = useState(false);

  // Mock data for internships
  const internships = [
    { id: '1', title: 'Software Development Intern', company: 'TechCorp Solutions' },
    { id: '2', title: 'Data Science Intern', company: 'Analytics Pro' }
  ];
  const internshipsLoading = false;
  
  // Mock data for candidates
  const candidates = selectedInternship ? [
    { 
      id: '1', 
      name: 'John Doe', 
      email: 'john@example.com', 
      score: 85, 
      skills: ['JavaScript', 'React', 'Node.js'],
      experience: '2 years',
      education: 'B.Tech Computer Science',
      aiScore: null,
      scoredAt: null
    },
    { 
      id: '2', 
      name: 'Jane Smith', 
      email: 'jane@example.com', 
      score: 92, 
      skills: ['Python', 'Machine Learning', 'Statistics'],
      experience: '1 year',
      education: 'M.Tech Data Science',
      aiScore: null,
      scoredAt: null
    }
  ] : [];
  const candidatesLoading = false;

  const handleScoreAll = async () => {
    if (!candidates?.length) return;
    
    setScoringInProgress(true);
    try {
      // Simulate AI scoring process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock scoring results
      candidates.forEach(candidate => {
        candidate.aiScore = Math.floor(Math.random() * 40) + 60; // Random score between 60-100
        candidate.scoredAt = new Date().toISOString();
      });
      
      toast.success('AI scoring completed successfully!');
    } catch (error) {
      toast.error('AI scoring failed');
    } finally {
      setScoringInProgress(false);
    }
  };

  const handleScoreIndividual = async (candidateId) => {
    setScoringInProgress(true);
    try {
      // Simulate individual scoring
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const candidate = candidates.find(c => c.id === candidateId);
      if (candidate) {
        candidate.aiScore = Math.floor(Math.random() * 40) + 60;
        candidate.scoredAt = new Date().toISOString();
        toast.success('Resume scored successfully!');
      }
    } catch (error) {
      toast.error('Scoring failed');
    } finally {
      setScoringInProgress(false);
    }
  };

  if (internshipsLoading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <SparklesIcon className="h-8 w-8 text-purple-600 mr-3" />
              AI-Powered Resume Scoring
            </h1>
            <p className="text-gray-600 mt-2">
              Automatically score and rank candidates using advanced AI algorithms
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Link
              to="/company"
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              ← Back to Dashboard
            </Link>
          </div>
        </div>
      </div>

      {/* Internship Selection */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Internship</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {internships.map((internship) => (
            <div
              key={internship.id}
              className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                selectedInternship === internship.id
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setSelectedInternship(internship.id)}
            >
              <h3 className="font-semibold text-gray-900">{internship.title}</h3>
              <p className="text-gray-600">{internship.company}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Candidates List */}
      {selectedInternship && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                <UserGroupIcon className="h-5 w-5 text-blue-600 mr-2" />
                Quiz-Passed Candidates
              </h2>
              <p className="text-gray-600">
                {candidates.length} candidates ready for AI scoring
              </p>
            </div>
            <button
              onClick={handleScoreAll}
              disabled={scoringInProgress || !candidates.length}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
            >
              {scoringInProgress ? (
                <>
                  <LoadingSpinner size="sm" />
                  <span className="ml-2">Scoring...</span>
                </>
              ) : (
                <>
                  <SparklesIcon className="h-4 w-4 mr-2" />
                  Score All Candidates
                </>
              )}
            </button>
          </div>

          {candidatesLoading ? (
            <LoadingSpinner />
          ) : (
            <div className="space-y-4">
              {candidates.map((candidate) => (
                <div
                  key={candidate.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4">
                        <div>
                          <h3 className="font-semibold text-gray-900">{candidate.name}</h3>
                          <p className="text-gray-600">{candidate.email}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-500">Quiz Score:</span>
                          <span className="font-semibold text-blue-600">{candidate.score}%</span>
                        </div>
                      </div>
                      
                      <div className="mt-3 flex flex-wrap gap-2">
                        {candidate.skills.map((skill, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                      
                      <div className="mt-2 text-sm text-gray-600">
                        <span>{candidate.experience}</span> • <span>{candidate.education}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      {candidate.aiScore ? (
                        <div className="text-right">
                          <div className="flex items-center space-x-2">
                            <ChartBarIcon className="h-4 w-4 text-green-600" />
                            <span className="font-semibold text-green-600">
                              {candidate.aiScore}%
                            </span>
                          </div>
                          <p className="text-xs text-gray-500">
                            Scored {new Date(candidate.scoredAt).toLocaleDateString()}
                          </p>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleScoreIndividual(candidate.id)}
                          disabled={scoringInProgress}
                          className="bg-purple-600 text-white px-3 py-1 rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm flex items-center"
                        >
                          <SparklesIcon className="h-3 w-3 mr-1" />
                          Score
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AIScoring;