import React from 'react';
import './CertificateList.css';

const CertificateList = ({ certificates, fetchCertificates, setEditingCertificate }) => {

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/api/certificates/${id}`, { method: 'DELETE' });
      fetchCertificates();
    } catch (error) {
      console.error('Error deleting certificate:', error);
    }
  };

  return (
    <div className="certificate-list-container">
      <h2>Certificates</h2>
      {certificates.length === 0 ? (
        <p>No certificates available.</p>
      ) : (
        <div className="certificate-grid">
          {certificates.map(cert => (
            <div key={cert.id} className="certificate-card">

              {/* Structured label-value rows */}
              <div className="certificate-details">
                <div className="row"><span className="label">ID:</span> <span className="value">{cert.id}</span></div>
                <div className="row"><span className="label">Student ID:</span> <span className="value">{cert.studentId}</span></div>
                <div className="row"><span className="label">Name:</span> <span className="value">{cert.certificateName}</span></div>
                <div className="row"><span className="label">Issued By:</span> <span className="value">{cert.issuedBy}</span></div>
                <div className="row"><span className="label">Issue Date:</span> <span className="value">{cert.issueDate}</span></div>
                <div className="row"><span className="label">Expiry Date:</span> <span className="value">{cert.expiryDate}</span></div>
                <div className="row"><span className="label">Grade:</span> <span className="value">{cert.grade}</span></div>
                <div className="row"><span className="label">Type:</span> <span className="value">{cert.certificateType}</span></div>
                <div className="row"><span className="label">Remarks:</span> <span className="value">{cert.remarks}</span></div>
              </div>

              {/* Buttons centered */}
              <div className="card-buttons">
                <button onClick={() => setEditingCertificate(cert)}>Edit</button>
                <button onClick={() => handleDelete(cert.id)}>Delete</button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CertificateList;
