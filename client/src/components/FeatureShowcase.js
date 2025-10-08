import React from 'react';

const FeatureShowcase = ({ 
  title, 
  description, 
  features, 
  image, 
  reverse = false,
  className = ''
}) => {
  return (
    <div className={`py-16 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${reverse ? 'lg:grid-flow-col-dense' : ''}`}>
          {/* Content */}
          <div className={`${reverse ? 'lg:col-start-2' : ''}`}>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              {title}
            </h3>
            <p className="text-lg text-gray-600 mb-8">
              {description}
            </p>
            <div className="space-y-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mr-4">
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Image/Visual */}
          <div className={`${reverse ? 'lg:col-start-1' : ''}`}>
            {image ? (
              <img
                src={image}
                alt={title}
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
            ) : (
              <div className="w-full h-96 bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 rounded-2xl flex items-center justify-center">
                <div className="text-6xl">🚀</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeatureShowcase;
