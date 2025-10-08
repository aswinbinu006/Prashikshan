import React, { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

const FAQ = ({ 
  questions, 
  className = '' 
}) => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {questions.map((faq, index) => (
        <div key={index} className="card">
          <button
            onClick={() => toggleQuestion(index)}
            className="w-full flex items-center justify-between text-left"
          >
            <h3 className="text-lg font-semibold text-gray-900 pr-4">
              {faq.question}
            </h3>
            {openIndex === index ? (
              <ChevronUpIcon className="h-6 w-6 text-gray-500 flex-shrink-0" />
            ) : (
              <ChevronDownIcon className="h-6 w-6 text-gray-500 flex-shrink-0" />
            )}
          </button>
          
          {openIndex === index && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-gray-600 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FAQ;
