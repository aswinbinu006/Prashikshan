import React, { useState } from 'react';
import { 
  DocumentTextIcon, 
  ArrowDownTrayIcon,
  EyeIcon,
  ShareIcon,
  PlusIcon,
  CheckCircleIcon,
  ClockIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';

const CourseCertificates = () => {
  const [filterStatus, setFilterStatus] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCertificate, setNewCertificate] = useState({
    title: '',
    issuer: '',
    issueDate: '',
    description: '',
    certificateUrl: '',
    verificationCode: '',
    certificateFile: null
  });

  // Mock data for demonstration - Course certificates
  const certificates = [
    {
      id: 1,
      title: 'React Development Certification',
      issuer: 'CodeAcademy',
      issueDate: '2023-12-10',
      status: 'completed',
      type: 'Online Course',
      description: 'Advanced React development and best practices',
      downloadUrl: '/certificates/react-cert.pdf',
      verificationCode: 'CA-REACT-2023-456'
    },
    {
      id: 2,
      title: 'Python Programming',
      issuer: 'University of Technology',
      issueDate: '2023-11-20',
      status: 'completed',
      type: 'Academic Course',
      description: 'Python programming fundamentals and data structures',
      downloadUrl: '/certificates/python-cert.pdf',
      verificationCode: 'UT-PYTHON-2023-789'
    }
  ];

  const filteredCertificates = certificates.filter(cert => 
    filterStatus === 'all' || cert.status === filterStatus
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircleIcon className="h-5 w-5" />;
      default: return <ClockIcon className="h-5 w-5" />;
    }
  };

  const handleDownload = (certificate) => {
    if (certificate.downloadUrl) {
      console.log('Downloading certificate:', certificate.title);
    }
  };

  const handleView = (certificate) => {
    console.log('Viewing certificate:', certificate.title);
  };

  const handleShare = (certificate) => {
    console.log('Sharing certificate:', certificate.title);
  };

  const handleSubmitCertificate = (e) => {
    e.preventDefault();
    console.log('Submitting certificate:', newCertificate);
    // Reset form
    setNewCertificate({
      title: '',
      issuer: '',
      issueDate: '',
      description: '',
      certificateUrl: '',
      verificationCode: '',
      certificateFile: null
    });
    setShowAddForm(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Course Certificates</h1>
          <p className="text-gray-600">Submit and manage your external learning certificates</p>
        </div>
        <button 
          onClick={() => setShowAddForm(true)}
          className="btn-primary"
        >
          <PlusIcon className="h-4 w-4 mr-2" />
          Submit Certificate
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">2</div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">2</div>
          <div className="text-sm text-gray-600">Total Courses</div>
        </div>
      </div>

      {/* Filter */}
      <div className="card">
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700">Filter by Status:</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="dropdown-selector"
          >
            <option value="all">All Certificates</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

       {/* Add Certificate Form Modal */}
       {showAddForm && (
         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
           <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
             {/* Modal Header */}
             <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-t-2xl">
               <div className="flex items-center justify-between">
                 <div className="flex items-center space-x-3">
                   <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                     <DocumentTextIcon className="h-6 w-6" />
                   </div>
                   <div>
                     <h3 className="text-xl font-bold">Submit New Certificate</h3>
                     <p className="text-blue-100 text-sm">Add your external learning achievements</p>
                   </div>
                 </div>
                 <button 
                   onClick={() => setShowAddForm(false)}
                   className="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-colors"
                 >
                   <XCircleIcon className="h-6 w-6" />
                 </button>
               </div>
             </div>

             {/* Modal Body */}
             <div className="p-6">
               <form onSubmit={handleSubmitCertificate} className="space-y-6">
                 {/* Basic Information Section */}
                 <div className="bg-gray-50 rounded-xl p-4">
                   <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                     <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                       <span className="text-blue-600 font-bold text-sm">1</span>
                     </div>
                     Basic Information
                   </h4>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div>
                       <label className="block text-sm font-semibold text-gray-700 mb-2">
                         Certificate Title <span className="text-red-500">*</span>
                       </label>
                       <input
                         type="text"
                         value={newCertificate.title}
                         onChange={(e) => setNewCertificate({...newCertificate, title: e.target.value})}
                         className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                         placeholder="e.g., React Development Certification"
                         required
                       />
                     </div>
                     <div>
                       <label className="block text-sm font-semibold text-gray-700 mb-2">
                         Issuing Organization <span className="text-red-500">*</span>
                       </label>
                       <input
                         type="text"
                         value={newCertificate.issuer}
                         onChange={(e) => setNewCertificate({...newCertificate, issuer: e.target.value})}
                         className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                         placeholder="e.g., CodeAcademy, Coursera"
                         required
                       />
                     </div>
                   </div>
                   <div className="mt-4">
                     <label className="block text-sm font-semibold text-gray-700 mb-2">
                       Issue Date <span className="text-red-500">*</span>
                     </label>
                     <input
                       type="date"
                       value={newCertificate.issueDate}
                       onChange={(e) => setNewCertificate({...newCertificate, issueDate: e.target.value})}
                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                       required
                     />
                   </div>
                   <div className="mt-4">
                     <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                     <textarea
                       value={newCertificate.description}
                       onChange={(e) => setNewCertificate({...newCertificate, description: e.target.value})}
                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                       rows="3"
                       placeholder="Brief description of what you learned or achieved..."
                     />
                   </div>
                 </div>

                 {/* Certificate Upload Section */}
                 <div className="bg-green-50 rounded-xl p-4">
                   <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                     <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                       <span className="text-green-600 font-bold text-sm">2</span>
                     </div>
                     Certificate Upload
                   </h4>
                   <div className="space-y-4">
                     <div>
                       <label className="block text-sm font-semibold text-gray-700 mb-2">
                         Certificate File <span className="text-red-500">*</span>
                       </label>
                       <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                         <input
                           type="file"
                           accept=".pdf,.jpg,.jpeg,.png"
                           onChange={(e) => setNewCertificate({...newCertificate, certificateFile: e.target.files[0]})}
                           className="hidden"
                           id="certificate-file"
                           required
                         />
                         <label htmlFor="certificate-file" className="cursor-pointer">
                           <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                             <DocumentTextIcon className="h-6 w-6 text-blue-600" />
                           </div>
                           <p className="text-sm font-medium text-gray-700 mb-1">Click to upload certificate</p>
                           <p className="text-xs text-gray-500">PDF, JPG, or PNG (Max 10MB)</p>
                         </label>
                       </div>
                     </div>
                     <div>
                       <label className="block text-sm font-semibold text-gray-700 mb-2">Certificate URL (Alternative)</label>
                       <input
                         type="url"
                         value={newCertificate.certificateUrl}
                         onChange={(e) => setNewCertificate({...newCertificate, certificateUrl: e.target.value})}
                         className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                         placeholder="https://example.com/certificate"
                       />
                     </div>
                   </div>
                 </div>

                 {/* Verification Section */}
                 <div className="bg-purple-50 rounded-xl p-4">
                   <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                     <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                       <span className="text-purple-600 font-bold text-sm">3</span>
                     </div>
                     Verification (Optional)
                   </h4>
                   <div>
                     <label className="block text-sm font-semibold text-gray-700 mb-2">Verification Code</label>
                     <input
                       type="text"
                       value={newCertificate.verificationCode}
                       onChange={(e) => setNewCertificate({...newCertificate, verificationCode: e.target.value})}
                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                       placeholder="Enter verification code if available"
                     />
                   </div>
                 </div>

                 {/* Action Buttons */}
                 <div className="flex space-x-4 pt-4">
                   <button 
                     type="button" 
                     onClick={() => setShowAddForm(false)}
                     className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                   >
                     Cancel
                   </button>
                   <button 
                     type="submit" 
                     className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all font-medium shadow-lg"
                   >
                     <div className="flex items-center justify-center">
                       <CheckCircleIcon className="h-5 w-5 mr-2" />
                       Submit Certificate
                     </div>
                   </button>
                 </div>
               </form>
             </div>
           </div>
         </div>
       )}

       {/* Certificates List */}
       <div className="space-y-4">
         {filteredCertificates.map((certificate) => (
           <div key={certificate.id} className="card">
             <div className="flex items-center justify-between">
               <div className="flex items-center space-x-4">
                 <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                   <DocumentTextIcon className="h-6 w-6 text-white" />
                 </div>
                 <div>
                   <h3 className="font-semibold text-gray-900">{certificate.title}</h3>
                   <p className="text-sm text-gray-600">{certificate.issuer}</p>
                   <p className="text-sm text-gray-500">{certificate.type}</p>
                 </div>
               </div>
               
               <div className="flex items-center space-x-6">
                 <div className="text-center">
                   <p className="text-sm text-gray-600">Issue Date</p>
                   <p className="text-sm font-medium text-gray-900">{certificate.issueDate}</p>
                 </div>
                 
                 <div className="text-center">
                   <p className="text-sm text-gray-600">Verification Code</p>
                   <p className="text-sm font-medium text-gray-900">{certificate.verificationCode}</p>
                 </div>
                 
                 <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getStatusColor(certificate.status)}`}>
                   {getStatusIcon(certificate.status)}
                   <span>{certificate.status.toUpperCase()}</span>
                 </div>
                 
                 <div className="flex space-x-2">
                   <button 
                     onClick={() => handleDownload(certificate)}
                     className="btn-secondary px-3 py-2 text-sm"
                     disabled={!certificate.downloadUrl}
                   >
                     <ArrowDownTrayIcon className="h-4 w-4 mr-1" />
                     Download
                   </button>
                   <button className="btn-secondary px-3 py-2 text-sm">
                     <EyeIcon className="h-4 w-4 mr-1" />
                     View
                   </button>
                   <button 
                     onClick={() => handleShare(certificate)}
                     className="btn-secondary px-3 py-2 text-sm"
                   >
                     <ShareIcon className="h-4 w-4 mr-1" />
                     Share
                   </button>
                 </div>
               </div>
             </div>
             
             <div className="mt-4 pt-4 border-t border-gray-200">
               <p className="text-sm text-gray-600">{certificate.description}</p>
             </div>
           </div>
         ))}
       </div>

       {filteredCertificates.length === 0 && (
         <div className="text-center py-12">
           <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
           <h3 className="mt-2 text-sm font-medium text-gray-900">No certificates found</h3>
           <p className="mt-1 text-sm text-gray-500">Try adjusting your filter criteria or submit a new certificate.</p>
         </div>
       )}

       {/* Certificate Verification */}
       <div className="card bg-blue-50 border-blue-200">
         <h2 className="text-lg font-semibold text-blue-900 mb-4">Certificate Verification</h2>
         <p className="text-blue-800 mb-4">
           Verify the authenticity of any certificate using the verification code.
         </p>
         <div className="flex space-x-4">
           <input
             type="text"
             placeholder="Enter verification code..."
             className="input-field flex-1"
           />
           <button className="btn-primary">
             Verify Certificate
           </button>
         </div>
       </div>
     </div>
   );
 };

export default CourseCertificates;
